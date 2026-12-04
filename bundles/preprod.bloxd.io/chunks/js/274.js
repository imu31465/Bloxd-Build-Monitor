export const id = 274;
export const ids = [66, 274];
export const modules = {
  41591: (FF, cF, IF) => {
    var KF = {
      "./combat_1.png": 41595,
      "./dungeon_crumbling_crypt.png": 41600,
      "./dungeon_frozen_hollow.png": 41607,
      "./dungeon_wildwood_grove.png": 41610,
      "./dungeons.png": 41616,
      "./farming_1.png": 41624,
      "./fishing_1.png": 41633,
      "./hub.png": 41637,
      "./island.png": 41642,
      "./mining_1.png": 41648,
      "./mining_1_bridge.png": 41650,
      "./mining_1_gallery.png": 41656,
      "./mining_1_hollow.png": 41661,
      "./mining_1_village.png": 41665
    };

    function sF(FF) {
      var cF = AF(FF);
      return IF(cF)
    }

    function AF(FF) {
      if (!IF.o(KF, FF)) {
        var cF = new Error("Cannot find module '" + FF + "'");
        throw cF.code = "MODULE_NOT_FOUND", cF
      }
      return KF[FF]
    }
    sF.keys = function() {
      return Object.keys(KF)
    }, sF.resolve = AF, FF.exports = sF, sF.id = 41591
  },
  41680: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      f: () => AF
    });
    const KF = new WeakMap;

    function sF(FF, cF) {
      return KF.set(FF, cF), FF
    }

    function AF(FF) {
      var cF;
      return null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : null
    }
  },
  41556: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {
      constructor(FF, cF, IF) {
        this.YG = FF, this.beforeOpen = cF, this.afterClose = IF, this.open = !1, this.lY = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.lY && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(FF) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(FF)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.lY = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.lY || (this.snapshot = this.buildSnapshot(), this.YG(this.snapshot))
      }
    }
  },
  41696: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      SkyblockEntityFacing: () => iF,
      needsSkyblockEntityFacing: () => uF
    });
    var KF = IF(736),
      sF = IF(3339),
      AF = IF(41699);

    function uF(FF, cF) {
      if (FF.metaInfo === KF.c || "Iron Guardian" === FF.type || "Gold Guardian" === FF.type) return !0;
      if ("Pig" === FF.type) return "sitting" === FF.pose;
      if ("Person" !== FF.meshKind || void 0 === FF.meshOpts) return !1;
      let IF = null === cF || void 0 === cF ? void 0 : cF.get(FF.meshOpts);
      if (void 0 === IF) {
        var AF, uF;
        const KF = (0, sF.i)(FF);
        IF = !1, "pig_napoleon" === (null === KF || void 0 === KF || null === (AF = KF.opts.textures) || void 0 === AF ? void 0 : AF.head) ? IF = !0 : "npc_pig_head" === (null === KF || void 0 === KF || null === (uF = KF.opts.textures) || void 0 === uF ? void 0 : uF.head) && (IF = "sitting" === KF.opts.pose || "sitting"), cF && (cF.size >= 256 && cF.clear(), cF.set(FF.meshOpts, IF))
      }
      return "sitting" === IF ? "sitting" === FF.pose : IF
    }(0, AF.f)("skyblock", ((FF, cF) => {
      cF.setFacingTolerance(uF(FF) ? 0 : null)
    }));
    class iF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = FF, this.alsoVisit = cF, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = FF => {
          var cF;
          const IF = this.api.getEntityInfo(FF);
          IF && (uF(IF, this.meshFacingCache) && (this.api.setFacingTolerance(FF, 0), this.nextFacing.add(FF)), null === (cF = this.alsoVisit) || void 0 === cF || cF.call(this, FF, IF))
        }
      }
      mG() {
        const {
          api: FF
        } = this, cF = this.nextFacing;
        FF.forEachEntity(this.visit);
        for (const IF of this.facing) cF.has(IF) || FF.setFacingTolerance(IF, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = cF
      }
      dispose() {
        for (const FF of this.facing) this.api.setFacingTolerance(FF, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  41538: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => Ti
    });
    var KF = IF(41499);
    const sF = "island";
    var AF = IF(41546);

    function uF(FF, cF, IF) {
      const KF = "local" === cF,
        uF = FF.background,
        bF = cF => uF ? (0, AF.b)(cF[0] - FF.mapOrigin[0], cF[2] - FF.mapOrigin[2], uF.bounds) : [50, 50],
        oF = (FF.insideDungeon ? [] : FF.landmarks).map((FF => {
          var cF, KF;
          return {
            id: FF.id,
            name: IF(FF.visited && FF.nameKey ? null !== (cF = FF.mapLabelKey) && void 0 !== cF ? cF : FF.nameKey : "skyblockGame:mapUnknown"),
            icon: FF.visited && null !== (KF = FF.icon) && void 0 !== KF ? KF : "unknown",
            visited: FF.visited,
            current: !1,
            position: bF(FF.position),
            travelKind: "landmark",
            travelId: FF.id
          }
        })),
        rF = FF.zones.map((cF => {
          var KF;
          return {
            id: cF.id,
            name: IF(cF.visited && cF.nameKey ? cF.nameKey : "skyblockGame:mapUnknown"),
            icon: cF.visited && null !== (KF = cF.icon) && void 0 !== KF ? KF : "unknown",
            visited: cF.visited,
            current: cF.id === FF.zoneId,
            position: cF.position,
            thumbnail: cF.visited ? cF.id : void 0,
            travelKind: "zone",
            travelId: cF.id
          }
        })),
        GF = FF.insideDungeon || !uF ? [] : FF.portals.map((FF => {
          var cF;
          return {
            id: FF.id,
            name: IF(null !== (cF = FF.nameKey) && void 0 !== cF ? cF : "skyblockGame:mapUnknown"),
            icon: FF.visited ? "dungeons" === FF.destination ? "portal_orange" : "portal" : "unknown",
            visited: FF.visited,
            current: !1,
            position: bF(FF.position),
            colour: FF.colour,
            travelKind: "zone",
            travelId: FF.destination
          }
        })),
        kF = KF ? oF : rF,
        QF = kF.filter((FF => FF.visited)).length,
        YF = uF ? (uF.bounds.mapMaxX - uF.bounds.mapMinX) / (uF.bounds.mapMaxZ - uF.bounds.mapMinZ) : 2,
        zF = uF ? JSON.stringify([uF.bounds, FF.mapOrigin]) : "";
      return {
        local: KF,
        points: kF,
        portals: KF ? GF : [],
        progress: kF.length ? IF("skyblockGame:mapDiscovered", {
          current: String(QF),
          total: String(kF.length)
        }) : null,
        percent: kF.length ? 100 * QF / kF.length : 0,
        canTravel: [...kF, ...KF ? GF : []].some((FF => FF.visited && !FF.current)),
        noLandmarks: KF && !FF.insideDungeon && 0 === oF.length,
        background: uF ? {
          imageKey: uF.imageKey,
          fallbackImageKey: FF.zoneId,
          geometryKey: zF,
          label: IF(uF.labelKey),
          colour: uF.backgroundColour,
          ratio: YF
        } : null,
        connections: iF(FF.zones),
        minimap: uF ? {
          imageKey: uF.imageKey,
          fallbackImageKey: FF.zoneId,
          geometryKey: zF,
          label: IF(uF.labelKey),
          colour: uF.backgroundColour,
          caption: IF(FF.zoneId === sF ? "skyblockGame:zoneIsland" : uF.labelKey),
          width: (uF.bounds.mapMaxX - uF.bounds.mapMinX) / uF.minimapSpan * 100 + "%",
          height: (uF.bounds.mapMaxZ - uF.bounds.mapMinZ) / uF.minimapSpan * 100 + "%",
          markers: [...oF, ...GF]
        } : null
      }
    }

    function iF(FF) {
      const cF = new Set;
      return FF.flatMap((IF => IF.connections.flatMap((KF => {
        const sF = FF.find((FF => FF.id === KF)),
          AF = [IF.id, KF].sort().join("|");
        return !sF || cF.has(AF) ? [] : (cF.add(AF), [{
          id: `${IF.id}-${KF}`,
          start: IF.position,
          end: sF.position,
          explored: IF.visited && sF.visited
        }])
      }))))
    }
    var bF = IF(41556);
    class oF extends bF.c {}
    const rF = "skyblockMapView";
    class GF extends oF {
      constructor(FF, cF, IF) {
        let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(FF, sF, AF), this.requestTravel = cF, this.translate = IF, this.now = uF, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = FF => {
          this.tab = FF, this.feedbackKey = "", this.emit()
        }, this.travel = (FF, cF) => {
          if (!this.map || this.pending || this.lY) return;
          const IF = ("zone" === FF ? this.map.zones : this.map.landmarks).find((FF => FF.id === cF));
          if (IF) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in IF && !IF.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (IF.visited)
              if ("zone" === FF && cF === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const IF = ++this.nextRequestId;
                this.pending = {
                  requestId: IF,
                  expiresAt: this.now() + KF.c
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: FF,
                  mapTravelTargetId: cF,
                  mapTravelRequestId: IF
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
      setTranslator(FF) {
        this.translate = FF, this.emit()
      }
      OG(FF) {
        var cF;
        if (!this.lY)
          if ("entities" !== FF.kind)
            if ("open" !== FF.kind) {
              var IF, KF;
              if ("snapshot" === FF.kind)(null === (IF = FF.snapshot) || void 0 === IF ? void 0 : IF.zoneId) !== (null === (KF = this.map) || void 0 === KF ? void 0 : KF.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = FF.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === FF.kind) {
                var sF;
                FF.requestId === (null === (sF = this.pending) || void 0 === sF ? void 0 : sF.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (FF.requestId === (null === (cF = this.pending) || void 0 === cF ? void 0 : cF.requestId)) {
                var AF;
                this.pending = null, this.feedbackKey = null !== (AF = FF.errorKey) && void 0 !== AF ? AF : "", null === FF.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = FF.entities
      }
      mG() {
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
          presentation: this.map ? uF(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var kF = IF(450);
    const QF = 67.5 * Math.PI / 180;

    function YF(FF, cF) {
      const IF = Math.abs(FF);
      if (IF > QF || cF.trackHalfWidth <= 0) return null;
      const KF = cF.trackHalfWidth,
        sF = cF.screenHalfWidth / (cF.tanHalfFovX * Math.max(.5, Math.cos(cF.pitch))),
        AF = Math.min(Math.atan(.6 * KF / sF), .75 * QF),
        uF = sF * Math.tan(AF);
      let iF;
      if (IF <= AF) iF = sF * Math.tan(IF);
      else {
        const FF = QF - AF,
          cF = Math.max(0, sF * FF / (Math.cos(AF) ** 2 * (KF - uF)) - 1),
          bF = (IF - AF) / FF;
        iF = uF + (KF - uF) * (1 + cF) * bF / (1 + cF * bF)
      }
      return 50 + Math.sign(FF) * iF * 50 / KF
    }
    class zF {
      constructor(FF, cF) {
        this.map = FF, this.visited = cF, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = cF ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const FF = this.map.getSnapshot().map;
        return !FF || FF.insideDungeon ? [] : FF.landmarks.filter((FF => FF.visited === this.visited)).map((FF => {
          var cF, IF;
          return {
            id: `landmark:${FF.id}`,
            position: FF.position,
            icon: null !== (cF = FF.icon) && void 0 !== cF ? cF : "unknown",
            nameKey: null !== (IF = FF.nameKey) && void 0 !== IF ? IF : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class BF {
      constructor(FF, cF, IF, KF) {
        this.map = FF, this.kind = cF, this.position = IF, this.alive = KF, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = cF, this.range = "enemy" === cF ? 48 : 64, this.limit = 12
      }
      VV(FF) {
        if ("enemy" !== this.kind || this.alive(FF.FF)) return this.position(FF.FF)
      }
      getPoints() {
        const FF = [];
        for (const KF of this.map.getEntities()) {
          if (KF.kind !== this.kind || "enemy" === this.kind && !this.alive(KF.compassEntityId)) continue;
          const sF = this.position(KF.compassEntityId);
          var cF, IF;
          if (sF) FF.push({
            id: `${this.kind}:${KF.compassEntityId}`,
            FF: KF.compassEntityId,
            kind: this.kind,
            icon: null !== (cF = KF.icon) && void 0 !== cF ? cF : KF.npcSkin ? `npc_${KF.npcSkin}` : this.kind,
            displayName: KF.displayName,
            position: sF,
            nameKey: null !== (IF = KF.nameKey) && void 0 !== IF ? IF : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return FF
      }
    }
    class JF {
      constructor(FF) {
        this.map = FF, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const FF = this.map.getSnapshot().map;
        return !FF || FF.insideDungeon ? [] : FF.portals.map((FF => {
          var cF;
          return {
            id: "portal:" + FF.id,
            kind: "portal",
            position: FF.position,
            nameKey: null !== (cF = FF.nameKey) && void 0 !== cF ? cF : "skyblockGame:compassUnvisitedZone",
            icon: FF.visited ? "dungeons" === FF.destination ? "portal_orange" : "portal" : "unknown",
            colour: FF.colour
          }
        }))
      }
    }
    class SF {
      constructor(FF) {
        this.target = FF, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const FF = this.target();
        return FF ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: FF.position,
          nameKey: FF.nameKey
        }] : []
      }
    }

    function VF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.position;
      const sF = KF[0] - cF[0],
        AF = KF[2] - cF[2];
      return {
        ...FF,
        position: KF,
        offset: kF.d.computeShortestRotation(IF, (0, kF.Qb)([sF, 0, AF])),
        distance: Math.hypot(sF, KF[1] - cF[1], AF)
      }
    }
    let tF;

    function RF(FF, cF) {
      var IF;
      return (null === (IF = tF) || void 0 === IF ? void 0 : IF.locale) !== cF && (tF = {
        locale: cF,
        near: new Intl.NumberFormat(cF, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(cF, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (FF < 10 ? tF.near : tF.far).format(FF)
    }
    class pF {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(FF) {
        return this.providers.set(FF.id, FF), this.refreshAt = 0, () => {
          this.providers.get(FF.id) === FF && (this.providers.delete(FF.id), this.refreshAt = 0)
        }
      }
      frame(FF, cF, IF) {
        if (IF >= this.refreshAt) {
          this.refreshAt = IF + 200, this.candidates = [];
          for (const cF of this.providers.values()) {
            if (!cF.enabled) continue;
            const IF = cF.getPoints().map((cF => {
              const IF = cF.position;
              return {
                point: cF,
                distance: Math.hypot(IF[0] - FF[0], IF[1] - FF[1], IF[2] - FF[2])
              }
            })).filter((FF => FF.distance <= cF.range)).sort(((FF, cF) => FF.distance - cF.distance)).slice(0, cF.limit);
            for (const {
                point: FF
              }
              of IF) this.candidates.push({
              provider: cF,
              point: FF
            })
          }
        }
        const KF = [];
        for (const {
            point: sF,
            provider: AF
          }
          of this.candidates) {
          if (!AF.enabled) continue;
          const IF = AF.VV ? AF.VV(sF) : sF.position;
          if (IF) {
            const AF = VF(sF, FF, cF, IF);
            Math.abs(AF.offset) <= QF && KF.push(AF)
          }
        }
        return KF
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var fF = IF(3798),
      MF = IF(83);
    const eF = [{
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
      DF = eF.length;

    function LF(FF) {
      return FF >= DF ? 1 : FF + 1
    }
    const CF = "skyblockQuests",
      xF = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      aF = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function qF(FF) {
      let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const IF = Math.max(0, Math.floor(FF)),
        KF = Math.floor(IF % 1e3 / 100),
        sF = Math.floor(IF / 1e3),
        AF = sF % 60,
        uF = Math.floor(sF / 60),
        iF = uF % 60,
        bF = Math.floor(uF / 60),
        oF = FF => FF < 10 ? `0${FF}` : String(FF),
        rF = cF ? `.${KF}` : "";
      return bF > 0 ? `${bF}:${oF(iF)}:${oF(AF)}${rF}` : `${iF}:${oF(AF)}${rF}`
    }
    const PF = "skyblockDevQuests",
      TF = "none",
      dF = {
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
      XF = "Compressed Messy Stone",
      yF = {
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
      lF = ["Stone", "Diorite", "Andesite", "Granite"],
      HF = new Set(lF),
      OF = (Object.keys(yF), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const UF = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function hF(FF, cF) {
      const IF = Math.floor(5 * FF / (2 * cF + 1));
      return Math.min(4, Math.max(0, IF))
    }
    var mF = IF(771);
    var nF = IF(39207);
    var ZF = IF(3793),
      jF = IF(34),
      NF = IF(10880);
    const wF = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      EF = 1e3;

    function gF(FF) {
      return Math.max(0, FF)
    }

    function WF(FF) {
      return 1 + .01 * gF(FF)
    }

    function vF(FF) {
      return 1 + .005 * gF(FF)
    }

    function Fc(FF) {
      return 1 + .005 * gF(FF)
    }

    function cc(FF) {
      return .01 * gF(FF)
    }

    function Ic(FF) {
      return 150 / (150 + gF(FF))
    }

    function Kc(FF) {
      return 1 + .002 * gF(FF)
    }

    function sc(FF) {
      return Math.round(10 * FF) / 10
    }

    function Ac(FF, cF) {
      switch (FF) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: sc(100 * (vF(cF) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: sc(100 * (WF(cF) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: sc(100 * (Fc(cF) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: sc(100 * cc(cF))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: sc(100 * (1 - Ic(cF)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: sc(100 * (Kc(cF) - 1))
          }
      }
    }

    function uc(FF) {
      return "farming" === FF ? 200 : 100
    }

    function ic(FF, cF) {
      if (!Number.isSafeInteger(FF) || FF < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const IF = uc(cF),
        KF = FF => function(FF, cF) {
          return uc(FF) * cF * (cF + 1) / 2
        }(cF, FF);
      let sF = Math.min(EF, Math.floor((Math.sqrt(8 * FF / IF + 1) - 1) / 2));
      return sF < EF && KF(sF + 1) <= FF ? sF++ : KF(sF) > FF && sF--, {
        totalXp: FF,
        level: sF,
        xpIntoLevel: FF - KF(sF),
        xpForNextLevel: sF === EF ? null : IF * (sF + 1)
      }
    }
    const bc = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function oc(FF) {
      return bc.has(FF)
    }
    const rc = new Set(kF.Db);

    function Gc(FF) {
      return rc.has(FF)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const kc = {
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
      Qc = {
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
      Yc = {
        ...Qc,
        ...Object.fromEntries(Object.entries(OF).map((FF => {
          let [cF, IF] = FF;
          return [cF, 9 * Qc[IF]]
        })))
      },
      zc = {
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
      Bc = {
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
    const Jc = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Sc = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Vc(FF) {
      return `rgb(${Sc[FF].join(", ")})`
    }

    function tc(FF, cF, IF) {
      if (!IF) return FF(cF);
      const KF = {};
      for (const [sF, AF] of Object.entries(IF)) KF[sF] = "string" === typeof AF ? AF : FF(AF.translationKey);
      return FF(cF, KF)
    }
    class Rc {
      constructor(FF, cF) {
        this.now = FF, this.getJournal = cF, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.nu = !1, this.onShown = () => {}
      }
      enqueue(FF) {
        const cF = pc(FF);
        if (cF) this.pending.push(FF);
        else {
          const cF = this.pending.findIndex(pc);
          this.pending.splice(-1 === cF ? this.pending.length : cF, 0, FF)
        }
        return (null === this.current || null !== this.followUp && !cF) && (this.advance(), !0)
      }
      setHeld(FF) {
        return this.nu = FF, !FF && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      mG() {
        const FF = this.getJournal(),
          cF = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === cF ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === cF || void 0 === cF ? void 0 : cF.kind) && FF && FF.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === cF || void 0 === cF ? void 0 : cF.kind)) {
          const FF = this.findFollowUp(this.current);
          if ("step" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || FF.questId !== cF.questId || FF.step.id !== cF.step.id) return this.showFollowUp(FF, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(FF, cF, IF) {
        var KF, sF, AF, uF;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, FF, IF);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, FF);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, FF, cF);
        const {
          questCompletionKind: iF,
          questCompletionNameKey: bF
        } = this.current, oF = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, rF = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, GF = "step" === (null === (KF = this.followUp) || void 0 === KF ? void 0 : KF.kind) ? this.followUp : null, kF = "explore" === (null === (sF = this.followUp) || void 0 === sF ? void 0 : sF.kind);
        let QF;
        return QF = kF ? FF("skyblockGame:questExploreTitle") : null !== GF ? "quest" === iF ? FF("skyblockGame:questNextQuestTitle", {
          quest: FF(GF.questNameKey)
        }) : FF("skyblockGame:questNextStepTitle") : FF("started" === iF ? "skyblockGame:questStartedTitle" : "quest" === iF ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? iF : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: QF,
          name: kF ? cF("skyblockGame:questExploreName") : null !== GF ? tc(cF, GF.step.nameKey, GF.step.nameParams) : tc(cF, bF, oF),
          description: kF ? cF("skyblockGame:questExploreDescription") : null === GF ? null : tc(cF, GF.step.descriptionKey, GF.step.descriptionParams),
          reward: null === this.followUp && rF > 0 ? cF("skyblockGame:questCoinRewardSuffix", {
            amount: rF.toLocaleString(IF)
          }) : null,
          iconItem: null !== (AF = null === GF || void 0 === GF ? void 0 : GF.step.questIconItem) && void 0 !== AF ? AF : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== GF && (null === (uF = this.getJournal()) || void 0 === uF ? void 0 : uF.trackedQuestId) === GF.questId ? GF.step.nameKey : null
        }
      }
      getSkillLevelView(FF, cF, IF) {
        let {
          skill: KF,
          beforeLevel: sF,
          level: AF
        } = FF;
        const uF = Ac(KF, sF),
          iF = Ac(KF, AF);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: cF(`skyblockGame:${KF}`),
          name: cF("skyblockGame:skillLevelUp", {
            to: AF.toLocaleString(IF)
          }),
          description: uF.percent === iF.percent ? null : cF(`${iF.translationKey}Change`, {
            before: uF.percent.toLocaleString(IF),
            after: iF.percent.toLocaleString(IF)
          }),
          reward: null,
          iconItem: Jc[KF],
          accent: Vc(KF),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(FF, cF) {
        let {
          landmarkNameKey: IF
        } = FF;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: cF("skyblockGame:landmarkDiscovered"),
          name: cF(IF),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(FF, cF, IF) {
        let {
          titleKey: KF,
          textKey: sF,
          params: AF = {},
          nameKeys: uF = {},
          iconItem: iF = null
        } = FF;
        const bF = {
          ...AF
        };
        for (const [oF, rF] of Object.entries(uF)) bF[oF] = cF(rF);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: cF(KF),
          name: IF(sF, bF),
          description: null,
          reward: null,
          iconItem: iF,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var FF;
        if (null !== this.followUp) return 5600;
        switch (null === (FF = this.current) || void 0 === FF ? void 0 : FF.questCompletionKind) {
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
      showFollowUp(FF, cF) {
        null === FF || this.nu ? this.advance() : (this.followUp = FF, this.token++, this.shownAt = this.now(), this.expiresAt = null !== cF && void 0 !== cF ? cF : this.shownAt + this.durationMs())
      }
      findFollowUp(FF) {
        var cF;
        const IF = this.getJournal();
        if (!IF || this.hasPendingQuestPopup() || pc(FF)) return null;
        const KF = "started" === FF.questCompletionKind ? IF.active.some((cF => cF.id === FF.questCompletionQuestId)) : "quest" === FF.questCompletionKind ? IF.completed.some((cF => cF.id === FF.questCompletionQuestId)) : [...IF.active, ...IF.completed].some((cF => cF.id === FF.questCompletionQuestId && cF.subquests.some((cF => cF.id === FF.questCompletionStepId && "completed" === cF.status))));
        if (!KF) return null;
        if ("quest" === FF.questCompletionKind && 0 === IF.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const sF = IF.active.find((FF => FF.id === IF.trackedQuestId)),
          AF = null !== (cF = null === sF || void 0 === sF ? void 0 : sF.subquests.find((FF => "ready" === FF.status))) && void 0 !== cF ? cF : null === sF || void 0 === sF ? void 0 : sF.subquests.find((FF => "active" === FF.status));
        return AF ? {
          kind: "step",
          questId: sF.id,
          questNameKey: sF.nameKey,
          step: AF
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((FF => !pc(FF)))
      }
      advance() {
        var FF;
        this.current = this.nu ? null : null !== (FF = this.pending.shift()) && void 0 !== FF ? FF : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function pc(FF) {
      return fc(FF.questCompletionKind)
    }

    function fc(FF) {
      return "skillLevel" === FF || "landmark" === FF || "npcNote" === FF
    }
    var Mc = IF(41560),
      ec = IF(41563),
      Dc = IF(41530),
      Lc = IF(3354);
    const Cc = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function xc(FF) {
      const cF = new Lc.k(FF);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Cc.map((FF => {
          let {
            lobes: IF,
            amount: KF
          } = FF;
          return {
            lobes: IF[Math.floor(cF.next() * IF.length)],
            amount: KF[0] + cF.next() * (KF[1] - KF[0]),
            phase: 2 * cF.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function ac(FF) {
      let {
        radius: cF,
        squareness: IF,
        wobbles: KF,
        samples: sF
      } = FF;
      const AF = [];
      for (let uF = 0; uF < sF; uF++) {
        const FF = 2 * Math.PI * uF / sF,
          iF = Math.cos(FF),
          bF = Math.sin(FF),
          oF = cF * (Math.abs(iF) ** IF + Math.abs(bF) ** IF) ** (-1 / IF) * KF.reduce(((cF, IF) => {
            let {
              lobes: KF,
              amount: sF,
              phase: AF
            } = IF;
            return cF + sF * Math.sin(KF * FF + AF)
          }), 1);
        AF.push(`${(50+oF*iF).toFixed(2)} ${(50+oF*bF).toFixed(2)}`)
      }
      return `M${AF.join("L")}Z`
    }
    var qc = IF(4913);
    const Pc = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class Tc {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.lY = !1, this.mountCompass = FF => {
          var cF;
          if (null === (cF = this.stopLayout) || void 0 === cF || cF.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !FF || this.lY) return;
          const IF = FF.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: FF,
            track: IF,
            label: FF.querySelector(".SkyblockCompassLabel")
          }, IF.replaceChildren();
          for (let sF = 0; sF < 4; sF++) {
            const FF = document.createElement("span");
            FF.className = "SkyblockCompassCardinal", IF.appendChild(FF), this.cardinals.push(FF)
          }
          const KF = (0, Dc.c)(Pc, [FF], this.layout);
          this.stopLayout = () => {
            KF(), IF.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = FF => {
          this.terrain = this.lY ? null : FF, this.render(this.frame)
        }, this.mountMinimapSearchArea = FF => {
          this.mountSearchArea("minimap", FF)
        }, this.mountMapSearchArea = FF => {
          this.mountSearchArea("map", FF)
        }, this.mountPlayer = FF => {
          this.player = this.lY ? null : FF, this.render(this.frame)
        }, this.mountWaypoint = FF => {
          var cF, IF;
          if (null === (cF = this.stopWaypoint) || void 0 === cF || cF.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !FF || this.lY) return;
          const KF = FF.querySelector(".SkyblockQuestWaypointMarker");
          KF.replaceChildren((0, ec.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: FF,
            marker: KF,
            clip: FF.querySelector(".SkyblockQuestWaypointTextClip"),
            text: FF.querySelector(".SkyblockQuestWaypointText"),
            label: FF.querySelector(".SkyblockQuestWaypointLabel"),
            distance: FF.querySelector(".SkyblockQuestWaypointDistance"),
            hint: FF.querySelector(".SkyblockQuestWaypointHint")
          };
          const sF = () => {
              this.waypointMarkerSize = {
                width: KF.offsetWidth,
                height: KF.offsetHeight
              }, this.waypointInset = {
                x: KF.offsetWidth / 2 + 8,
                top: KF.offsetHeight + 8,
                bottom: 8
              }
            },
            AF = new ResizeObserver((() => {
              sF(), this.render(this.frame)
            }));
          AF.observe(KF, {
            box: "border-box"
          });
          const uF = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", uF), null === (IF = window.visualViewport) || void 0 === IF || IF.addEventListener("resize", uF), this.stopWaypoint = () => {
            var FF;
            AF.disconnect(), window.removeEventListener("resize", uF), null === (FF = window.visualViewport) || void 0 === FF || FF.removeEventListener("resize", uF)
          }, uF(), sF(), this.render(this.frame)
        }, this.mountWaypointOrigin = FF => {
          var cF;
          if (null === (cF = this.stopWaypointOrigin) || void 0 === cF || cF.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = FF && !this.lY ? Number(FF.dataset.notificationToken) : null, FF && !this.lY && !(0, qc.b)()) {
            const cF = {
              nameKey: FF.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = cF;
            const IF = () => {
                const IF = FF.getBoundingClientRect();
                cF.x = (IF.left + IF.width / 2) / window.innerWidth * 100, cF.y = (IF.top + IF.height / 2) / window.innerHeight * 100
              },
              KF = new ResizeObserver(IF);
            KF.observe(FF.parentElement), KF.observe(FF), window.addEventListener("resize", IF), this.stopWaypointOrigin = () => {
              KF.disconnect(), window.removeEventListener("resize", IF)
            }, IF()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const FF = this.compass.root,
            cF = getComputedStyle(FF),
            IF = getComputedStyle(document.documentElement),
            KF = parseFloat(IF.fontSize),
            sF = parseFloat(cF.getPropertyValue("--compass-icon-size")) * KF,
            AF = "1" === cF.getPropertyValue("--compass-fit-top").trim(),
            uF = AF ? 1 : 8,
            iF = Array.from(document.querySelectorAll(Pc), (FF => {
              var cF;
              return (null !== (cF = FF.querySelector(".MiddleTextTop")) && void 0 !== cF ? cF : FF).getBoundingClientRect()
            })).filter((FF => FF.width > 0 && FF.height > 0));
          let bF = (parseFloat(IF.getPropertyValue("--notchTop")) || 0) + uF,
            oF = "";
          if (AF) {
            const cF = window.innerWidth / 2,
              IF = FF.getBoundingClientRect().height,
              AF = [bF, ...iF.map((FF => Math.max(bF, FF.bottom + uF)))].sort(((FF, cF) => FF - cF));
            for (const FF of AF) {
              let AF = cF - 8;
              for (const KF of iF) KF.bottom + uF <= FF || KF.top >= FF + IF + uF || (AF = Math.min(AF, KF.right <= cF ? cF - KF.right - 8 : KF.left - cF - 8));
              const rF = 2 * AF - sF;
              if (rF >= 16 * KF) {
                oF = `${rF}px`, bF = FF;
                break
              }
            }
          }
          FF.style.maxWidth !== oF && (FF.style.maxWidth = oF);
          const rF = FF.getBoundingClientRect(),
            GF = this.compassSize.trackHalfWidth;
          if (rF.width > 0) {
            const FF = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: FF.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * sF / FF.width
          }
          if (!oF)
            for (const kF of iF) kF.right > rF.left - 8 && kF.left < rF.right + 8 && (bF = Math.max(bF, kF.bottom + uF));
          FF.style.top = `${bF}px`, this.compassSize.trackHalfWidth !== GF && this.render(this.frame)
        }
      }
      mountSearchArea(FF, cF) {
        this.searchAreas[FF] = this.lY ? null : cF, this.render(this.frame)
      }
      render(FF) {
        if (this.lY) return;
        if (this.frame = FF, this.compass && (dc(this.compass.root, !FF), FF)) {
          const cF = this.compassSize.trackHalfWidth / 50;
          FF.compass.cardinals.forEach(((FF, IF) => {
            const KF = this.cardinals[IF];
            KF.textContent !== FF.name && (KF.textContent = FF.name), dc(KF, FF.hidden), KF.style.translate = FF.left * cF + "px"
          }));
          const IF = new Set;
          FF.compass.markers.forEach(((KF, sF) => {
            var AF;
            IF.add(KF.id);
            let uF = this.markers.get(KF.id);
            uF || (uF = document.createElement("span"), uF.className = "SkyblockCompassMarker", this.markers.set(KF.id, uF), this.compass.track.appendChild(uF)), uF.dataset.icon !== KF.icon && (uF.dataset.icon = KF.icon, uF.replaceChildren((0, ec.c)(KF.icon))), uF.style.color = null !== (AF = KF.colour) && void 0 !== AF ? AF : "", uF.style.translate = KF.left * cF + "px", uF.style.zIndex = String(FF.compass.markers.length - sF), uF.title !== KF.name && (uF.title = KF.name)
          }));
          for (const [FF, KF] of this.markers) IF.has(FF) || (KF.remove(), this.markers.delete(FF));
          this.compass.label.textContent !== FF.compass.label && (this.compass.label.textContent = FF.compass.label)
        }
        this.terrain && (dc(this.terrain, !(null !== FF && void 0 !== FF && FF.minimap)), null !== FF && void 0 !== FF && FF.minimap && (this.terrain.style.transform = FF.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", FF.minimap.iconRotation)));
        const cF = null === FF || void 0 === FF ? void 0 : FF.searchArea;
        for (const IF of [this.searchAreas.minimap, this.searchAreas.map])
          if (IF && (dc(IF, !cF), cF)) {
            if (this.searchAreaPath.seed !== cF.shapeSeed && (this.searchAreaPath = {
                seed: cF.shapeSeed,
                d: ac(xc(cF.shapeSeed))
              }), IF.dataset.shapeSeed !== cF.shapeSeed) {
              IF.dataset.shapeSeed = cF.shapeSeed;
              for (const FF of IF.querySelectorAll("path")) FF.setAttribute("d", this.searchAreaPath.d)
            }
            IF.style.left = `${cF.left}%`, IF.style.top = `${cF.top}%`, IF.style.width = `${cF.width}%`, IF.style.height = `${cF.height}%`
          } if (this.player && (dc(this.player, !(null !== FF && void 0 !== FF && FF.player) || FF.player.hidden), null !== FF && void 0 !== FF && FF.player && (this.player.style.left = `${FF.player.left}%`, this.player.style.top = `${FF.player.top}%`, this.player.style.setProperty("--map-player-rotation", FF.player.rotation))), this.waypoint) {
          const {
            root: cF,
            marker: IF,
            clip: KF,
            text: sF,
            label: AF,
            distance: uF,
            hint: iF
          } = this.waypoint, bF = !(null !== FF && void 0 !== FF && FF.waypoint) || null !== FF.waypoint.popupToken && FF.waypoint.popupToken !== this.waypointOriginToken;
          dc(cF, bF);
          let oF = 1;
          const rF = this.waypointLaunch;
          if (!bF && rF && FF.waypoint.nameKey === rF.nameKey) {
            const FF = performance.now();
            rF.startedAt ??= FF, oF = Math.min(1, Math.max(0, (FF - rF.startedAt - 450) / 1e3)), IF.style.opacity = String(Math.min(1, (FF - rF.startedAt) / 150)), 1 === oF && (this.waypointLaunch = null)
          } else IF.style.opacity = "", rF && null !== rF.startedAt && (this.waypointLaunch = null);
          if (cF.classList.toggle("Launching", oF < 1), null !== FF && void 0 !== FF && FF.waypoint) {
            const cF = this.waypointInset,
              bF = "quest_talk" === FF.waypoint.markerIcon ? function(FF, cF, IF) {
                if (!FF.text || null === FF.blockHeight || 0 === FF.nearness) return FF;
                const KF = FF.blockHeight / 100 * IF.height,
                  sF = -FF.nearness * (Xc * KF + cF.width / 2),
                  AF = FF.nearness * (yc * KF + cF.height / 2);
                return {
                  ...FF,
                  text: {
                    x: FF.text.x + sF / IF.width * 100,
                    y: FF.text.y + AF / IF.height * 100
                  }
                }
              }(FF.waypoint, this.waypointMarkerSize, this.viewport) : FF.waypoint,
              GF = (0, Mc.d)(bF, cF, this.viewport),
              kF = oF * oF * (3 - 2 * oF),
              QF = oF < 1 ? rF.x + (GF.x - rF.x) * kF : GF.x,
              YF = oF < 1 ? rF.y + (GF.y - rF.y) * kF : GF.y;
            IF.style.translate = `${QF}vw ${YF}vh`, KF.style.clipPath = `inset(${cF.top}px ${cF.x}px ${cF.bottom}px)`, dc(sF, oF < 1 || !FF.waypoint.text), sF.style.opacity = String(1 - FF.waypoint.nearness), FF.waypoint.text && (sF.style.translate = `${FF.waypoint.text.x}vw ${FF.waypoint.text.y}vh`), AF.textContent !== FF.waypoint.name && (AF.textContent = FF.waypoint.name), this.markerIcon !== FF.waypoint.markerIcon && (this.markerIcon = FF.waypoint.markerIcon, IF.replaceChildren((0, ec.c)(this.markerIcon))), uF.textContent !== FF.waypoint.distance && (uF.textContent = FF.waypoint.distance), dc(iF, null === FF.waypoint.hint), null !== FF.waypoint.hint && iF.textContent !== FF.waypoint.hint && (iF.textContent = FF.waypoint.hint)
          }
        }
      }
      dispose() {
        var FF, cF;
        this.mountWaypointOrigin(null), this.render(null), null === (FF = this.stopLayout) || void 0 === FF || FF.call(this), this.stopLayout = null, null === (cF = this.stopWaypoint) || void 0 === cF || cF.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.lY = !0
      }
    }

    function dc(FF, cF) {
      FF.hidden !== cF && (FF.hidden = cF)
    }
    const Xc = .55,
      yc = .6;
    var lc = IF(41549);
    const Hc = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Oc {
      constructor(FF, cF, IF, KF) {
        this.map = FF, this.quests = cF, this.compass = IF, this.display = new Tc, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.lY = !1, this.snapshot = null, this.texts = new Map, this.translate = KF
      }
      setTranslator(FF, cF) {
        this.translate = FF, this.locale = cF, this.metresFormat = new Intl.NumberFormat(cF), this.texts.clear()
      }
      translateCached(FF, cF) {
        const IF = void 0 === cF ? FF : `${FF} ${cF}`;
        let KF = this.texts.get(IF);
        return void 0 === KF && (this.texts.size >= 500 && this.texts.clear(), KF = this.translate(FF, void 0 === cF ? void 0 : {
          distance: cF
        }), this.texts.set(IF, KF)), KF
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(FF, cF, IF) {
        if (this.lY) return;
        if (!FF) return this.snapshot = null, void this.display.render(null);
        const KF = this.map.getSnapshot().map,
          sF = IF.cameraHeading,
          uF = {
            ...this.display.compassSize,
            tanHalfFovX: IF.tanHalfFovX,
            pitch: IF.cameraPitch
          },
          iF = [];
        if (KF)
          for (const AF of this.compass.frame(FF, sF, cF)) {
            const FF = YF(AF.offset, uF);
            null !== FF && iF.push({
              ...AF,
              left: FF
            })
          }
        const bF = function(FF, cF) {
            const IF = [],
              KF = FF => "quest" === FF.kind ? FF.distance - 1 : FF.distance,
              sF = [...FF].sort(((FF, cF) => KF(FF) - KF(cF) || FF.id.localeCompare(cF.id)));
            for (const AF of sF) {
              let FF = !1;
              if ("quest" !== AF.kind)
                for (const KF of IF)
                  if (Math.abs(KF.left - AF.left) < cF) {
                    FF = !0;
                    break
                  } FF || IF.push(AF)
            }
            return IF
          }(iF, this.display.compassSpacing),
          oF = function(FF) {
            let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              IF = null;
            for (const KF of FF) Math.abs(KF.offset) <= cF && (!IF || KF.distance < IF.distance || KF.distance === IF.distance && Math.abs(KF.offset) < Math.abs(IF.offset)) && (IF = KF);
            return IF
          }(bF),
          rF = FF => {
            var cF;
            return null !== (cF = FF.displayName) && void 0 !== cF ? cF : this.translateCached(FF.nameKey)
          },
          GF = {
            compass: {
              markers: bF.map((FF => ({
                id: FF.id,
                icon: FF.icon,
                colour: FF.colour,
                name: rF(FF),
                left: FF.left
              }))),
              cardinals: lc.e.map((FF => {
                let {
                  name: cF,
                  bearing: IF
                } = FF;
                const KF = YF(kF.d.computeShortestRotation(sF, IF), uF);
                return {
                  name: cF,
                  left: null !== KF && void 0 !== KF ? KF : 0,
                  hidden: null === KF
                }
              })),
              label: oF ? `${rF(oF)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",RF(oF.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== KF && void 0 !== KF && KF.background) {
          const cF = FF[0] - KF.mapOrigin[0],
            IF = FF[2] - KF.mapOrigin[2],
            {
              rotation: uF,
              transform: iF
            } = (0, AF.e)(cF, IF, sF, KF.background.bounds);
          GF.minimap = {
            transform: iF,
            iconRotation: -uF + "rad"
          };
          const [bF, oF] = (0, AF.b)(cF, IF, KF.background.bounds);
          GF.player = {
            left: bF,
            top: oF,
            hidden: bF < 0 || oF < 0 || bF > 100 || oF > 100,
            rotation: -uF + "rad"
          }
        }
        const {
          waypoint: QF
        } = this.quests.getSnapshot();
        if ("search" === (null === QF || void 0 === QF ? void 0 : QF.questMarkerIcon) && null !== KF && void 0 !== KF && KF.background) {
          const {
            bounds: FF
          } = KF.background, [cF, IF] = (0, AF.b)(QF.position[0] - KF.mapOrigin[0], QF.position[2] - KF.mapOrigin[2], FF);
          GF.searchArea = {
            left: cF,
            top: IF,
            width: 6400 / (FF.mapMaxX - FF.mapMinX),
            height: 6400 / (FF.mapMaxZ - FF.mapMinZ),
            shapeSeed: QF.nameKey
          }
        }
        const zF = this.quests.getNotificationSnapshot(),
          BF = "completion" === (null === zF || void 0 === zF ? void 0 : zF.phase) && !fc(zF.kind);
        if (QF && !BF) {
          const cF = Math.hypot(...QF.position.map(((cF, IF) => cF - FF[IF]))),
            KF = Math.round(cF),
            sF = "talk" === QF.questMarkerIcon ? Math.min(1, Math.max(0, (10 - cF) / 5)) : 0,
            AF = IF.projectWorldPosToViewport(QF.position),
            uF = AF && IF.projectWorldPosToViewport([QF.position[0], QF.position[1] - 1, QF.position[2]]);
          GF.waypoint = {
            ...IF.projectWorldPosToScreenPos(QF.position),
            text: AF,
            nearness: sF * sF * (3 - 2 * sF),
            blockHeight: AF && uF ? uF.y - AF.y : null,
            name: this.translateCached(QF.nameKey),
            nameKey: QF.nameKey,
            markerIcon: QF.questMarkerIcon ? Hc[QF.questMarkerIcon] : "quest",
            popupToken: (null === zF || void 0 === zF ? void 0 : zF.waypointNameKey) === QF.nameKey ? zF.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(KF)),
            hint: "search" === QF.questMarkerIcon && Math.hypot(QF.position[0] - FF[0], QF.position[2] - FF[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = GF, this.display.render(GF)
      }
      dispose() {
        this.lY = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Uc = "skyblockSkillsView";
    class hc extends oF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          IF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF => FF,
          KF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          sF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF => FF;
        super(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = cF, this.translate = IF, this.locale = KF, this.itemName = sF, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = FF => {
          this.selected = FF, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(FF, cF, IF) {
        this.translate = FF, cF !== this.locale && (this.numberFormat = new Intl.NumberFormat(cF)), this.locale = cF, this.itemName = IF, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(FF) {
        let cF = this.skillText.get(FF);
        return cF || (cF = {
          label: this.translate(`skyblockGame:${FF}`),
          description: this.translate(`skyblockGame:${FF}Description`)
        }, this.skillText.set(FF, cF)), cF
      }
      sources(FF) {
        if ("mining" === FF || "fishing" === FF) return this.buildSources(FF);
        let cF = this.sourceText.get(FF);
        return cF || (cF = this.buildSources(FF), this.sourceText.set(FF, cF)), cF
      }
      buildSources(FF) {
        const cF = this.translate;
        return "exploration" === FF ? [cF("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), cF("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === FF ? [cF("skyblockGame:logSource", {
          xp: this.number(kc["Maple Log"])
        })] : "combat" === FF ? [cF("skyblockGame:creatureKillSource"), cF("skyblockGame:noEnvironmentalXp")] : "farming" === FF ? [cF("skyblockGame:cropSource", {
          xp: this.number(zc["Wheat|FreshlyGrown"])
        }), cF("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), cF("skyblockGame:noYoungCropXp")] : Object.entries("mining" === FF ? Yc : Bc).map((FF => {
          let [IF, KF] = FF;
          return cF("skyblockGame:itemXpSource", {
            item: this.itemName(IF),
            xp: this.number(KF)
          })
        }))
      }
      number(FF) {
        return this.numberFormat.format(FF)
      }
      benefit(FF, cF) {
        const IF = Ac(FF, cF);
        return this.translate(IF.translationKey, {
          bonus: this.number(IF.percent)
        })
      }
      OG(FF) {
        if (!this.lY) {
          if ("snapshot" === FF.kind) this.progress = FF.progress, this.pending.clear(), this.recent = null;
          else if ("award" === FF.kind && this.progress) {
            const {
              award: cF
            } = FF;
            this.progress = {
              ...this.progress,
              [cF.skill]: cF.after
            };
            for (const [FF, KF] of this.pending) KF.skill === cF.skill && this.pending.delete(FF);
            const IF = cF.after.level > cF.before.level;
            this.recordGain(cF.skill, cF.amount, IF ? ++this.nextLevelUpToken : null), IF && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: cF.skill,
              beforeLevel: cF.before.level,
              level: cF.after.level
            })
          } else {
            if ("rejectBlock" === FF.kind) return void this.rejectBlock(FF.position);
            if ("open" === FF.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(FF, cF, IF) {
        if (!this.progress || this.lY || IF) return;
        const KF = function(FF, cF) {
          const IF = FF.split("|")[0];
          return "Air" === cF || cF === `Barkless ${FF}` ? Object.hasOwn(kc, IF) ? {
            skill: "foraging",
            amount: kc[IF]
          } : "Air" !== cF ? null : Object.hasOwn(Yc, FF) ? {
            skill: "mining",
            amount: Yc[FF]
          } : oc(FF) ? {
            skill: "farming",
            amount: 10
          } : Gc(FF) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(zc, FF) ? {
            skill: "farming",
            amount: zc[FF]
          } : Object.hasOwn(yF, FF) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(cF, "Air");
        if (!KF) return;
        const sF = FF.join(",");
        if (this.pending.has(sF)) return;
        const AF = this.predictedProgress(KF.skill).totalXp + KF.amount;
        Number.isSafeInteger(AF) && (this.pending.set(sF, {
          ...KF,
          expires: this.now() + 2e3
        }), this.recordGain(KF.skill, 0), this.emit())
      }
      rejectBlock(FF) {
        this.pending.delete(FF.join(",")) && this.emit()
      }
      mG() {
        if (this.lY) return;
        let FF = !1;
        for (const [cF, IF] of this.pending) IF.expires <= this.now() && (this.pending.delete(cF), FF = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, FF = !0), FF && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(FF, cF) {
        var IF, KF;
        let sF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const AF = (null === (IF = this.recent) || void 0 === IF ? void 0 : IF.skill) === FF && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          uF = (null === (KF = this.recent) || void 0 === KF ? void 0 : KF.skill) === FF && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: FF,
          confirmed: AF + cF,
          expires: this.now() + 3e3,
          levelUpToken: null !== sF && void 0 !== sF ? sF : uF
        }
      }
      pendingXp(FF) {
        let cF = 0;
        for (const IF of this.pending.values()) IF.skill === FF && (cF += IF.amount);
        return cF
      }
      predictedProgress(FF) {
        const cF = this.progress[FF],
          IF = this.pendingXp(FF);
        return IF ? ic(cF.totalXp + IF, FF) : cF
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var FF, cF, IF;
        const KF = this.progress ? wF.map((FF => {
            const cF = this.predictedProgress(FF);
            return {
              ...this.text(FF),
              icon: Jc[FF],
              benefit: this.benefit(FF, cF.level),
              sources: this.sources(FF),
              id: FF,
              selected: FF === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(cF.level)
              }),
              xp: null === cF.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(cF.xpIntoLevel),
                target: this.number(cF.xpForNextLevel)
              }),
              percent: null === cF.xpForNextLevel ? 100 : Math.min(100, cF.xpIntoLevel / cF.xpForNextLevel * 100)
            }
          })) : [],
          sF = KF.find((FF => {
            var cF;
            return FF.id === (null === (cF = this.recent) || void 0 === cF ? void 0 : cF.skill)
          })),
          AF = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: KF,
          detail: null !== (FF = KF.find((FF => FF.selected))) && void 0 !== FF ? FF : null,
          overallLevel: this.progress ? wF.reduce(((FF, cF) => FF + this.predictedProgress(cF).level), 0) : null,
          hud: sF && AF > 0 ? {
            skill: sF,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(AF)
            }),
            levelUpToken: null !== (cF = null === (IF = this.recent) || void 0 === IF ? void 0 : IF.levelUpToken) && void 0 !== cF ? cF : null,
            colour: Vc(sF.id)
          } : null
        }
      }
    }
    const mc = Math.max(1600, 600, 950) + 400,
      nc = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Zc = "skyblockQuestsView",
      jc = "skyblockQuestNotificationView";
    class Nc extends oF {
      constructor(FF, cF, IF) {
        let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(FF, sF, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = cF, this.translate = IF, this.now = AF, this.locale = uF, this.publishNotification = iF, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var FF, cF;
          this.selected = null !== (FF = null === (cF = this.authoritative) || void 0 === cF ? void 0 : cF.trackedQuestId) && void 0 !== FF ? FF : null, this.show()
        }, this.select = FF => {
          this.selected = FF, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const FF = this.snapshot.detail;
          !this.lY && null !== FF && void 0 !== FF && FF.canTrack && (this.trackReplyDeadline = this.now() + KF.c, this.requestTracking(FF.id), this.emit())
        }, this.viewDialogue = () => {
          const FF = this.snapshot.detail;
          var cF;
          FF && (null === (cF = this.onViewDialogue) || void 0 === cF || cF.call(this, FF.id))
        }, this.notifications = new Rc(AF, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var FF, cF;
        return null !== (FF = null === (cF = this.authoritative) || void 0 === cF ? void 0 : cF.trackedQuestId) && void 0 !== FF ? FF : null
      }
      notify(FF) {
        !this.lY && this.notifications.enqueue(FF) && this.emitNotification()
      }
      setNotificationsHeld(FF) {
        (this.notifications.setHeld(FF) || FF) && this.emitNotification()
      }
      mG() {
        var FF, cF;
        if (this.lY) return;
        this.notifications.mG() && this.emitNotification();
        let IF = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, IF = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, IF = !0);
        const KF = wc(this.authoritative);
        null !== KF && void 0 !== KF && null !== (FF = KF.questClock) && void 0 !== FF && FF.running && this.clockText(KF) !== (null === (cF = this.snapshot.tracked) || void 0 === cF ? void 0 : cF.clock) && (IF = !0), IF && this.emit()
      }
      setTranslator(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = FF, this.locale = cF, this.emitNotification(), this.emit()
      }
      OG(FF) {
        if (!this.lY)
          if ("completion" === FF.kind) this.notify(FF.questCompletion);
          else if ("landmark" === FF.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: FF.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === FF.kind) {
          var cF, IF, KF;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: FF.npcNoteTitleKey,
            textKey: FF.npcNoteTextKey,
            params: null !== (cF = FF.npcNoteParams) && void 0 !== cF ? cF : {},
            nameKeys: null !== (IF = FF.npcNoteNameKeys) && void 0 !== IF ? IF : {},
            iconItem: null !== (KF = FF.npcNoteIconItem) && void 0 !== KF ? KF : null
          })
        } else if ("open" === FF.kind) this.show();
        else if ("guidance" === FF.kind) this.waypoint = FF.waypoint, this.compassTarget = FF.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === FF.kind) {
          this.authoritative = FF.snapshot, this.notifications.mG() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const cF = this.trackedStepPulse;
          this.updateTrackedStepPulse(FF.snapshot), this.emit(), this.trackedStepPulse > cF && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.lY || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var FF;
        return null !== (FF = this.translateWithIcons) && void 0 !== FF ? FF : this.translate
      }
      clockText(FF) {
        const cF = FF.questClock;
        if (!cF) return null;
        const IF = cF.elapsedMs + (cF.running ? this.now() - this.receivedAt : 0);
        return void 0 === cF.countdownFromMs ? qF(IF, !1) : qF(1e3 * Math.ceil(Math.max(0, cF.countdownFromMs - IF) / 1e3), !1)
      }
      updateTrackedStepPulse(FF) {
        var cF, IF, KF;
        const sF = wc(FF);
        if (!sF) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const AF = FF => sF.subquests.filter((cF => FF(cF.status))).map((FF => FF.id)),
          uF = AF((FF => "completed" === FF || "skipped" === FF)),
          iF = AF((FF => "locked" !== FF)),
          bF = (null === (cF = this.trackedSteps) || void 0 === cF ? void 0 : cF.questId) === sF.id && sF.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (bF) {
          const FF = uF.filter((FF => !bF.finished.has(FF))),
            cF = AF((FF => "active" === FF || "ready" === FF)).filter((FF => !bF.unlocked.has(FF)));
          FF.length > 0 && this.trackedStepPulse++, (FF.length > 0 || cF.length > 0) && (this.trackedChange = {
            finished: new Set(FF),
            unlocked: new Set(cF),
            expiresAt: this.now() + mc
          })
        } else {
          var oF;
          this.trackedStepPulse = (null === (oF = this.trackedSteps) || void 0 === oF ? void 0 : oF.questId) === sF.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: sF.id,
          progress: sF.progress,
          finished: new Set([...null !== (IF = null === bF || void 0 === bF ? void 0 : bF.finished) && void 0 !== IF ? IF : [], ...uF]),
          unlocked: new Set([...null !== (KF = null === bF || void 0 === bF ? void 0 : bF.unlocked) && void 0 !== KF ? KF : [], ...iF])
        }
      }
      entry(FF, cF) {
        var IF, KF;
        const sF = FF.id === (null === (IF = this.authoritative) || void 0 === IF ? void 0 : IF.trackedQuestId),
          AF = null !== this.trackReplyDeadline,
          uF = this.questTextTranslator(),
          iF = FF.subquests.map((cF => {
            var IF, KF, AF, iF, bF, oF;
            const rF = null !== (IF = cF.handInNpcName) && void 0 !== IF ? IF : FF.giverName,
              GF = this.translate("skyblockGame:progress", {
                current: cF.progress.toLocaleString(this.locale),
                target: cF.target.toLocaleString(this.locale)
              }),
              kF = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: rF ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [cF.status],
              QF = "active" === cF.status || "ready" === cF.status;
            return {
              id: cF.id,
              name: tc(uF, cF.nameKey, cF.nameParams),
              description: tc(uF, cF.descriptionKey, cF.descriptionParams),
              progress: GF,
              status: cF.status,
              statusLabel: kF ? this.translate(kF, {
                npc: rF
              }) : GF,
              iconItem: QF && null !== (KF = cF.questIconItem) && void 0 !== KF ? KF : null,
              barPercent: "active" === cF.status && cF.showsProgressBar ? Math.min(100, 100 * cF.progress / cF.target) : null,
              justFinished: sF && null !== (AF = null === (iF = this.trackedChange) || void 0 === iF ? void 0 : iF.finished.has(cF.id)) && void 0 !== AF && AF,
              justUnlocked: sF && null !== (bF = null === (oF = this.trackedChange) || void 0 === oF ? void 0 : oF.unlocked.has(cF.id)) && void 0 !== bF && bF
            }
          }));
        return {
          id: FF.id,
          name: tc(uF, FF.nameKey, FF.nameParams),
          description: tc(uF, FF.descriptionKey, FF.descriptionParams),
          progress: cF ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: FF.progress.toLocaleString(this.locale),
            target: FF.target.toLocaleString(this.locale)
          }),
          completed: cF,
          tracked: sF,
          selected: FF.id === this.selected,
          canTrack: !cF && !sF && !AF,
          trackLabel: this.translate(sF ? "skyblockGame:trackingQuest" : AF ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== FF.id,
          subquests: iF,
          focusStep: null !== (KF = iF.find((FF => null !== FF.barPercent))) && void 0 !== KF ? KF : null,
          clock: this.clockText(FF)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var FF, cF, IF, KF, sF, AF, uF, iF, bF, oF;
        const rF = [...null !== (FF = null === (cF = this.authoritative) || void 0 === cF ? void 0 : cF.active) && void 0 !== FF ? FF : [], ...null !== (IF = null === (KF = this.authoritative) || void 0 === KF ? void 0 : KF.completed) && void 0 !== IF ? IF : []];
        var GF, kF, QF, YF;
        rF.some((FF => FF.id === this.selected)) || (this.selected = null !== (GF = null !== (kF = null === (QF = this.authoritative) || void 0 === QF ? void 0 : QF.trackedQuestId) && void 0 !== kF ? kF : null === (YF = rF[0]) || void 0 === YF ? void 0 : YF.id) && void 0 !== GF ? GF : null);
        const zF = null !== (sF = null === (AF = this.authoritative) || void 0 === AF ? void 0 : AF.active.map((FF => this.entry(FF, !1)))) && void 0 !== sF ? sF : [];
        zF.sort(((FF, cF) => Number(cF.tracked) - Number(FF.tracked)));
        const BF = null !== (uF = null === (iF = this.authoritative) || void 0 === iF ? void 0 : iF.completed.map((FF => this.entry(FF, !0)))) && void 0 !== uF ? uF : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: zF,
          completed: BF,
          completedExpanded: this.completedExpanded,
          detail: null !== (bF = [...zF, ...BF].find((FF => FF.selected))) && void 0 !== bF ? bF : null,
          tracked: null !== (oF = zF.find((FF => FF.tracked))) && void 0 !== oF ? oF : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function wc(FF) {
      var cF;
      return null !== (cF = null === FF || void 0 === FF ? void 0 : FF.active.find((cF => cF.id === FF.trackedQuestId))) && void 0 !== cF ? cF : null
    }
    const Ec = "skyblockDungeonsView";
    class gc extends oF {
      constructor(FF, cF) {
        let IF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          KF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = cF, this.locale = IF, this.requestEnter = KF, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = FF => {
          this.selected = FF, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const FF = this.pickerEntry(),
            cF = null === FF || void 0 === FF ? void 0 : FF.difficulties[this.pageIndex];
          void 0 !== cF && null !== cF.unlockedBoss && (this.close(), this.requestEnter(FF.id, cF.difficulty))
        }
      }
      setTranslator(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = FF, this.locale = cF, this.emit()
      }
      OG(FF) {
        var cF, IF;
        if (!this.lY) return "open" === FF.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== FF.kind ? "snapshot" === FF.kind && (this.authoritative = FF.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (cF = null === (IF = this.pickerEntry()) || void 0 === IF ? void 0 : IF.difficulties.length) && void 0 !== cF ? cF : 1) - 1)), null === FF.snapshot && this.open ? this.close() : this.emit()) : this.choose(FF.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(FF) {
        var cF;
        const IF = null === (cF = this.authoritative) || void 0 === cF ? void 0 : cF.dungeons.find((cF => cF.id === FF));
        void 0 !== IF ? this.open && this.pickerDungeonId === FF || (this.pickerDungeonId = FF, this.pageIndex = Math.max(0, IF.difficulties.findLastIndex((FF => null !== FF.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${FF}`)
      }
      turnTo(FF) {
        var cF, IF;
        const KF = null !== (cF = null === (IF = this.pickerEntry()) || void 0 === IF ? void 0 : IF.difficulties.length) && void 0 !== cF ? cF : 0;
        FF < 0 || FF >= KF || FF === this.pageIndex || (this.pageIndex = FF, this.emit())
      }
      pickerEntry() {
        var FF, cF;
        return null !== (FF = null === (cF = this.authoritative) || void 0 === cF ? void 0 : cF.dungeons.find((FF => FF.id === this.pickerDungeonId))) && void 0 !== FF ? FF : null
      }
      difficulty(FF) {
        const cF = FF.completions > 0,
          IF = null === FF.bestMs ? null : qF(FF.bestMs);
        return {
          difficulty: FF.difficulty,
          label: this.translate(xF[FF.difficulty]),
          colour: aF[FF.difficulty],
          beaten: cF,
          bestTime: IF,
          completions: FF.completions,
          summary: cF ? [null === IF ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: IF
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: FF.completions.toLocaleString(this.locale)
          })].filter((FF => null !== FF)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(FF) {
        const cF = FF.difficulties.map((FF => this.difficulty(FF))),
          IF = cF.filter((FF => FF.beaten)).length;
        return {
          id: FF.id,
          name: this.translate(FF.nameKey),
          selected: FF.id === this.selected,
          beatenSummary: `${IF} / ${cF.length}`,
          difficulties: cF
        }
      }
      picker() {
        const FF = this.pickerEntry();
        if (null === FF || 0 === FF.difficulties.length) return null;
        const cF = FF.difficulties.map(((cF, IF) => {
          var KF, sF, AF, uF;
          const iF = cF.unlockedBoss,
            bF = null === iF ? this.lockedHint(FF, IF) : null;
          return {
            ...this.difficulty(cF),
            unlocked: null !== iF,
            bossName: null === iF ? null : this.translate(iF.bossNameKey),
            bossMobType: null !== (KF = null === iF || void 0 === iF ? void 0 : iF.bossMobType) && void 0 !== KF ? KF : null,
            bossMobVariation: null !== (sF = null === iF || void 0 === iF ? void 0 : iF.bossMobVariation) && void 0 !== sF ? sF : null,
            lockedHint: null !== (AF = null === bF || void 0 === bF ? void 0 : bF.text) && void 0 !== AF ? AF : null,
            lockedHintHighlight: null !== (uF = null === bF || void 0 === bF ? void 0 : bF.highlight) && void 0 !== uF ? uF : null,
            current: IF === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(FF.nameKey),
          pages: cF,
          page: cF[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < cF.length - 1
        }
      }
      lockedHint(FF, cF) {
        var IF, KF, sF;
        if (0 === cF && "number" === typeof FF.combatLevelLock) {
          const cF = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: FF.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: cF,
            colour: Vc("combat"),
            icon: Jc.combat
          })
        }
        const AF = null !== (IF = null === (KF = this.authoritative) || void 0 === KF ? void 0 : KF.dungeons) && void 0 !== IF ? IF : [],
          uF = cF > 0 ? FF : null !== (sF = AF[AF.indexOf(FF) - 1]) && void 0 !== sF ? sF : null,
          iF = cF > 0 ? FF.difficulties[cF - 1] : null === uF || void 0 === uF ? void 0 : uF.difficulties[0];
        if (null === uF || void 0 === iF) return null;
        const bF = this.translate(uF.nameKey);
        if (null === iF.unlockedBoss) return uF === FF ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, iF.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: bF
        }, iF.difficulty);
        const oF = this.translate(iF.unlockedBoss.bossNameKey);
        return uF === FF ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: oF
        }, iF.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: oF,
            dungeon: bF
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(FF, cF, IF) {
        return this.hintHighlighting(FF, cF, "difficulty", {
          name: this.translate(xF[IF]),
          colour: aF[IF],
          icon: null
        })
      }
      hintHighlighting(FF, cF, IF, KF) {
        let {
          name: sF,
          colour: AF,
          icon: uF
        } = KF;
        const iF = this.translate(FF, {
          ...cF,
          [IF]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(FF, {
            ...cF,
            [IF]: sF
          }),
          highlight: 2 === iF.length ? {
            before: iF[0],
            name: sF,
            after: iF[1],
            colour: AF,
            icon: uF
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var FF, cF, IF;
        const KF = null !== (FF = null === (cF = this.authoritative) || void 0 === cF ? void 0 : cF.dungeons) && void 0 !== FF ? FF : [];
        var sF, AF;
        KF.some((FF => FF.id === this.selected)) || (this.selected = null !== (sF = null === (AF = KF[0]) || void 0 === AF ? void 0 : AF.id) && void 0 !== sF ? sF : null);
        const uF = KF.map((FF => this.entry(FF)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: uF,
          detail: null !== (IF = uF.find((FF => FF.selected))) && void 0 !== IF ? IF : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const Wc = ["mining", "farming", "foraging", "fishing", "combat"],
      vc = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      FI = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function cI() {
      for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
      return cF.map(((FF, cF) => ({
        amount: FF,
        coins: vc[cF],
        xp: FI[cF]
      })))
    }
    const II = cI(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      KI = cI(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      sI = cI(50, 100, 250, 500, 1e3, 2500, 5e3),
      AI = cI(25, 50, 100, 250, 500, 1e3),
      uI = cI(10, 25, 50, 100, 250, 500, 1e3),
      iI = cI(1, 5, 10, 25, 50);

    function bI(FF, cF) {
      return {
        id: FF,
        category: "fishing",
        item: cF,
        drops: [cF],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uI
      }
    }
    const oI = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: KI
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: sI
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: sI
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: AI
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: AI
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: KI
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: II
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: II
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: II
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: sI
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: KI
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: KI
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: KI
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: sI
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: sI
      }, bI("wheatfish", "Wheatfish"), bI("darter", "Darter"), bI("sunset_minnow", "Sunset Minnow"), bI("root_flounder", "Root Flounder"), bI("greenfin_loach", "Greenfin Loach"), bI("red_strongfish", "Red Strongfish"), bI("green_strongfish", "Green Strongfish"), bI("boomerang_fish", "Boomerang Fish"), bI("seahorse", "Seahorse"), bI("spined_stickleback", "Spined Stickleback"), bI("moon_strongfish", "Moon Strongfish"), bI("boulder_bass", "Boulder Bass"), bI("grass_snapper", "Grass Snapper"), bI("crystal_wheatfish", "Crystalized Wheatfish", iI), bI("moonstone_pupfish", "Moonstone Pupfish", iI), bI("reedglass_minnow", "Reedglass Minnow"), bI("mangrove_herring", "Mangrove Herring"), bI("mudline_perch", "Mudline Perch"), bI("coastal_mullet", "Coastal Mullet"), bI("reef_sardine", "Reef Sardine"), bI("root_perch", "Root Perch"), bI("driftwood_catfish", "Driftwood Catfish"), bI("aether_minnow", "Aether Minnow"), bI("needlefish", "Tri-Pointed Needlefish"), bI("threadfin_bream", "Threadfin Bream"), bI("mudbelly_tilapia", "Mudbelly Tilapia"), bI("rotslab_eel", "Rotslab Eel"), bI("polarflash_electron", "Polarflash Electron"), bI("mireback_carp", "Mireback Carp"), bI("blackwater_bream", "Blackwater Bream"), bI("stone_grouper", "Stone Grouper"), bI("shadeback_ray", "Shadeback Ray"), bI("glacial_silverfish", "Glacial Silverfish"), bI("hatchetfish", "Hatchetfish"), bI("moonlit_boomerang", "Moonlit Boomerang Fish"), bI("murkborne_ray", "Murkborne Ray"), bI("bamboo_catfish", "Bamboo Catfish"), bI("mossback_arapaima", "Mossback Arapaima"), bI("murk_stingray", "Murk Stingray"), bI("channel_sawfish", "Channel Sawfish"), bI("boned_sturgeon", "Boned Sturgeon"), bI("oarfish", "Oarfish"), bI("snakehead", "Snakehead", iI), bI("eldertide_leviathan", "Eldertide Leviathan", iI), bI("pithead", "Pithead"), bI("electric_eel", "Electric Eel"), bI("shadow_darter", "Shadow Darter"), bI("abyss_carp", "Abyss Carp"), bI("nomai_moray", "Nomai Moray"), bI("silver_dragonfish", "Silver Dragonfish"), bI("giant_moray", "Giant Moray"), bI("coelacanth", "Coelacanth", iI), bI("frost_herring", "Frost Herring"), bI("permafrost_halibut", "Permafrost Halibut"), bI("glacial_lanternfish", "Glacial Lanternfish"), bI("frozen_grenadier", "Frozen Grenadier"), bI("blackfin_icefish", "Blackfin Icefish"), bI("moonfish", "Moonfish"), bI("alpha_strongfish", "Alpha Moon Strongfish"), bI("deep_lanternfish", "Deepwater Lanternfish", iI), bI("pearlescent_moonfish", "Pearlescent Moonfish", iI), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: KI
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: AI
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: AI
      }],
      rI = (new Map(oI.map((FF => [FF.id, FF]))), new Map),
      GI = new Map;
    for (const di of oI) {
      for (const [FF, cF] of Object.entries(null !== (kI = di.blocks) && void 0 !== kI ? kI : {})) {
        var kI;
        rI.set(FF, {
          collection: di,
          amount: cF
        })
      }
      for (const FF of null !== (QI = di.drops) && void 0 !== QI ? QI : []) {
        var QI;
        GI.set(FF, di)
      }
    }

    function YI(FF, cF) {
      let IF = 0;
      for (; IF < FF.tiers.length && cF >= FF.tiers[IF].amount;) IF++;
      return IF
    }
    const zI = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function BI(FF) {
      return zI[FF - 1]
    }
    const JI = "skyblockCollectionsView";
    class SI extends oF {
      constructor(FF, cF) {
        let IF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          KF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF => FF;
        super(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = cF, this.locale = IF, this.itemName = KF, this.counts = null, this.category = "mining", this.selected = oI[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = FF => {
          this.category = FF, this.selected = this.inCategory(FF)[0].id, this.emit()
        }, this.select = FF => {
          this.selected = FF, this.emit()
        }
      }
      setTranslator(FF, cF, IF) {
        this.translate = FF, this.locale = cF, this.itemName = IF, this.emit()
      }
      OG(FF) {
        if (!this.lY)
          if ("collOpen" !== FF.kind) {
            (FF.collFull || null === this.counts) && (this.counts = new Map);
            for (const [cF, IF] of FF.collCounts) this.counts.set(cF, IF);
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
        var FF;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const cF = this.inCategory(this.category).map((FF => this.collectionView(FF))),
          IF = oI.reduce(((FF, cF) => FF + this.tierOf(cF)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: Wc.map((FF => this.categoryView(FF))),
          collections: cF,
          detail: null !== (FF = cF.find((FF => FF.selected))) && void 0 !== FF ? FF : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(IF)
          })
        }
      }
      categoryView(FF) {
        const cF = this.inCategory(FF),
          IF = cF.reduce(((FF, cF) => FF + this.tierOf(cF)), 0),
          KF = cF.reduce(((FF, cF) => FF + cF.tiers.length), 0);
        return {
          id: FF,
          label: this.translate(`skyblockGame:${FF}`),
          icon: Jc[FF],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(IF),
            target: this.number(KF)
          }),
          selected: FF === this.category
        }
      }
      collectionView(FF) {
        var cF, IF;
        const KF = null !== (cF = this.counts.get(FF.id)) && void 0 !== cF ? cF : 0,
          sF = YI(FF, KF),
          AF = null !== (IF = FF.tiers[sF]) && void 0 !== IF ? IF : null,
          uF = 0 === sF ? 0 : FF.tiers[sF - 1].amount;
        return {
          id: FF.id,
          name: this.itemName(FF.item),
          icon: FF.item,
          selected: FF.id === this.selected,
          locked: 0 === KF,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(KF)
          }),
          tier: 0 === sF ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(sF),
          percent: null === AF ? 100 : Math.min(100, (KF - uF) / (AF.amount - uF) * 100),
          progress: null === AF ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(KF),
            target: this.number(AF.amount)
          }),
          nextReward: null === AF ? null : this.reward(FF, AF.coins, AF.xp)
        }
      }
      reward(FF, cF, IF) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(cF),
          xp: this.number(IF),
          skill: this.translate(`skyblockGame:${FF.category}`)
        })
      }
      tierLabel(FF) {
        return this.translate("skyblockGame:collectionTier", {
          tier: BI(FF)
        })
      }
      tierOf(FF) {
        var cF;
        return YI(FF, null !== (cF = this.counts.get(FF.id)) && void 0 !== cF ? cF : 0)
      }
      inCategory(FF) {
        return oI.filter((cF => cF.category === FF))
      }
      number(FF) {
        return FF.toLocaleString(this.locale)
      }
    }
    const VI = "skyblockPortalTransitView",
      tI = "skyblockPortalArrival";
    class RI {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.YG = FF, this.storage = cF, this.now = IF, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      OG(FF) {
        const cF = {
          zoneNameKey: FF.transitZoneNameKey,
          variation: FF.transitZoneVariation,
          colour: FF.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(tI, cF), this.show("departure", cF.zoneNameKey, cF.colour, FF.transitDurationMs, FF.transitDurationMs + 1500, (() => {
          this.storage.removeItem(tI)
        }))
      }
      resumeArrival(FF) {
        const cF = this.storage.getItem(tI);
        this.storage.removeItem(tI), null === cF || cF.variation !== FF || this.now() - cF.departedAt > 3e4 || this.show("arrival", cF.zoneNameKey, cF.colour, 3200, 2e4)
      }
      finishArrival(FF) {
        var cF;
        "arrival" === (null === (cF = this.view) || void 0 === cF ? void 0 : cF.phase) && this.view.token === FF && (this.clearTimer(), this.view = null, this.YG(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(FF, cF, IF, KF, sF, AF) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: FF,
          zoneNameKey: cF,
          colour: IF,
          durationMs: KF
        }, this.YG(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.YG(null), null === AF || void 0 === AF || AF()
        }), sF)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const pI = "skyblockDailyRewardView",
      fI = "skyblockDailyRewardCoin";
    class MI {
      constructor(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          bF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.YG = FF, this.isBusy = cF, this.holdQuestPopups = IF, this.onHeldCoinsChanged = KF, this.onCoinLanded = sF, this.onStarted = AF, this.onFinished = uF, this.onItemLanded = iF, this.now = bF, this.nu = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var FF, cF;
        return null !== (FF = null === (cF = this.playing) || void 0 === cF ? void 0 : cF.view) && void 0 !== FF ? FF : null
      }
      getHeldCoins() {
        var FF, cF;
        let IF = 0;
        for (const KF of this.nu) IF += KF.coins;
        return IF - (null !== (FF = null === (cF = this.playing) || void 0 === cF ? void 0 : cF.released) && void 0 !== FF ? FF : 0)
      }
      OG(FF) {
        "dailyRewardClaimed" !== FF.kind ? (this.queue.push(FF), this.mG()) : this.nu.push({
          coins: FF.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      mG() {
        const FF = this.now();
        if (null === this.playing) return this.releaseUnshown(FF), void this.startNext(FF);
        const cF = this.playing,
          IF = FF - cF.startedAt,
          KF = cF.view.flyingCoins,
          sF = function(FF, cF) {
            let IF = 0;
            for (; IF < cF && DI(IF, cF) <= FF;) IF++;
            return IF
          }(IF, KF);
        if (sF !== cF.landed) {
          for (let FF = sF - cF.landed > 2 ? sF - 1 : cF.landed; FF < sF; FF++) this.onCoinLanded(FF, KF);
          cF.landed = sF, cF.released = Math.round(cF.view.coins * sF / KF), this.onHeldCoinsChanged()
        }
        for (; cF.itemsLanded < cF.view.items.length && 2e3 + 160 * cF.itemsLanded + 630 <= IF;) this.onItemLanded(cF.itemsLanded), cF.itemsLanded++;
        IF >= cF.view.durationMs && (this.finish(), this.startNext(FF))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.nu = [], this.YG(null)
      }
      startNext(FF) {
        if (0 === this.queue.length || this.isBusy()) return;
        const cF = this.queue.shift();
        this.token++;
        const IF = {
          token: this.token,
          day: cF.dailyRewardDay,
          coins: cF.dailyRewardCoins,
          items: cF.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: cF.dailyRewardDay === DF ? 24 : 14
        };
        this.playing = {
          view: IF,
          startedAt: FF,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.YG(IF), this.onStarted(IF)
      }
      finish() {
        this.nu.shift(), this.playing = null, this.holdQuestPopups(!1), this.YG(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(FF) {
        if (this.queue.length > 0 || 0 === this.nu.length) return;
        const cF = this.nu.length;
        this.nu = this.nu.filter((cF => FF - cF.receivedAt < 6e4)), this.nu.length !== cF && this.onHeldCoinsChanged()
      }
    }

    function eI(FF, cF) {
      return 450 + 715 * FF / (cF - 1)
    }

    function DI(FF, cF) {
      return eI(FF, cF) + 650
    }
    const LI = "skyblockMailboxView";
    class CI {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.YG = FF, this.isBusy = cF, this.onStarted = IF, this.now = KF, this.waiting = [], this.playing = null, this.token = 0, this.itemName = FF => FF
      }
      getSnapshot() {
        var FF, cF;
        return null !== (FF = null === (cF = this.playing) || void 0 === cF ? void 0 : cF.view) && void 0 !== FF ? FF : null
      }
      setItemName(FF) {
        this.itemName = FF
      }
      OG(FF) {
        this.waiting.push(...FF.mailLetters), this.mG()
      }
      mG() {
        const FF = this.now();
        null !== this.playing && FF - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.YG(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(FF)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.YG(null)
      }
      start(FF) {
        const cF = this.waiting.slice(0, 3);
        this.token++;
        const IF = {
          token: this.token,
          letters: cF.map((FF => this.toView(FF))),
          more: this.waiting.length - cF.length,
          durationMs: 4500 + 700 * cF.length
        };
        this.waiting = [], this.playing = {
          view: IF,
          startedAt: FF
        }, this.YG(IF), this.onStarted(IF)
      }
      toView(FF) {
        return {
          coins: FF.mailCoins,
          items: FF.mailItems.map((FF => {
            var cF;
            return {
              itemName: FF.mailItemName,
              amount: FF.mailItemAmount,
              label: null !== (cF = FF.mailItemLabel) && void 0 !== cF ? cF : this.itemName(FF.mailItemName)
            }
          })),
          reasonKey: FF.mailReasonKey,
          reasonParams: FF.mailReasonParams
        }
      }
    }
    const xI = "skyblockQuestGraphView",
      aI = "skyblockDevQuestJump";

    function qI(FF) {
      if (0 === FF.length) return "";
      const cF = [`M ${FF[0].x} ${FF[0].y}`];
      for (let KF = 1; KF < FF.length - 1; KF++) {
        const IF = FF[KF + 1];
        cF.push(`Q ${FF[KF].x} ${FF[KF].y} ${(FF[KF].x+IF.x)/2} ${(FF[KF].y+IF.y)/2}`)
      }
      const IF = FF[FF.length - 1];
      return cF.push(`L ${IF.x} ${IF.y}`), cF.join(" ")
    }

    function PI(FF, cF) {
      return FF < cF ? `${FF}|${cF}` : `${cF}|${FF}`
    }
    class TI extends oF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          iF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(FF, IF, KF), this.translate = cF, this.requestJump = sF, this.requestArrive = AF, this.storage = uF, this.now = iF, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = FF => {
          FF !== this.hoveredId && (this.hoveredId = FF, this.emit())
        }, this.jump = FF => {
          this.close(), this.requestJump(FF)
        }
      }
      OG(FF) {
        if (!this.lY)
          if ("graph" !== FF.kind) {
            if ("jumping" === FF.kind) {
              const cF = {
                questId: FF.graphQuestId,
                variation: FF.graphVariation,
                completes: FF.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(aI, cF)
            }
          } else {
            const cF = ++this.graphCount;
            IF.e(139).then((() => IF(8244))).then((IF => {
              let {
                default: KF
              } = IF;
              this.lY || cF !== this.graphCount || (this.layout = function(FF, cF, IF) {
                var KF, sF;
                const AF = new FF.graphlib.Graph;
                AF.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), AF.setDefaultEdgeLabel((() => ({})));
                const uF = new Set;
                for (const rF of cF) uF.add(rF.graphQuestId), AF.setNode(rF.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const iF = IF.filter((FF => uF.has(FF.graphFromId) && uF.has(FF.graphToId) && FF.graphFromId !== FF.graphToId)),
                  bF = new Map;
                for (const rF of [...iF].sort(((FF, cF) => Number("awaits" === FF.graphEdgeKind) - Number("awaits" === cF.graphEdgeKind)))) {
                  const FF = PI(rF.graphFromId, rF.graphToId);
                  bF.has(FF) || (bF.set(FF, rF), AF.setEdge(rF.graphFromId, rF.graphToId))
                }
                FF.layout(AF);
                const oF = AF.graph();
                return {
                  width: Math.ceil(null !== (KF = oF.width) && void 0 !== KF ? KF : 0),
                  height: Math.ceil(null !== (sF = oF.height) && void 0 !== sF ? sF : 0),
                  nodes: cF.map((FF => {
                    var cF, IF;
                    const KF = AF.node(FF.graphQuestId);
                    return {
                      node: FF,
                      left: (null !== (cF = KF.x) && void 0 !== cF ? cF : 0) - 95,
                      top: (null !== (IF = KF.y) && void 0 !== IF ? IF : 0) - 26
                    }
                  })),
                  edges: iF.map((FF => {
                    var cF;
                    const IF = bF.get(PI(FF.graphFromId, FF.graphToId)),
                      KF = null !== (cF = AF.edge(IF.graphFromId, IF.graphToId).points) && void 0 !== cF ? cF : [];
                    return {
                      edge: FF,
                      key: `${FF.graphFromId}|${FF.graphToId}|${FF.graphEdgeKind}`,
                      path: qI(IF.graphFromId === FF.graphFromId ? KF : [...KF].reverse())
                    }
                  })),
                  plans: new Map(cF.map((FF => [FF.graphQuestId, new Set([FF.graphQuestId, ...FF.graphPlanIds])])))
                }
              }(KF, FF.graphNodes, FF.graphEdges), this.show())
            })).catch((FF => {
              console.error("The quest graph could not be laid out", FF)
            }))
          }
      }
      resumeJump(FF) {
        const cF = this.storage.getItem(aI);
        this.storage.removeItem(aI), null === cF || cF.variation !== FF || this.now() - cF.departedAt > 6e4 || this.requestArrive(cF.questId, cF.completes)
      }
      setTranslator(FF) {
        this.translate = FF, this.emit()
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
        var FF, cF;
        return null !== (FF = null === this.hoveredId || null === (cF = this.layout) || void 0 === cF ? void 0 : cF.plans.get(this.hoveredId)) && void 0 !== FF ? FF : new Set
      }
      buildSnapshot() {
        const FF = this.layout;
        if (null === FF) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const cF = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: FF.width,
          height: FF.height,
          nodes: FF.nodes.map((FF => {
            let {
              node: IF,
              left: KF,
              top: sF
            } = FF;
            return {
              id: IF.graphQuestId,
              name: this.translate(IF.graphNameKey),
              detail: null === IF.graphGiverName ? IF.graphZoneId : `${IF.graphGiverName} \xb7 ${IF.graphZoneId}`,
              state: IF.graphState,
              left: KF,
              top: sF,
              inPlan: cF.has(IF.graphQuestId),
              hovered: IF.graphQuestId === this.hoveredId
            }
          })),
          edges: FF.edges.map((FF => {
            let {
              edge: IF,
              key: KF,
              path: sF
            } = FF;
            return {
              key: KF,
              kind: IF.graphEdgeKind,
              path: sF,
              inPlan: cF.has(IF.graphFromId) && cF.has(IF.graphToId)
            }
          })),
          planning: cF.size > 0
        }
      }
    }
    var dI = IF(40036);
    const XI = 250,
      yI = 2150,
      lI = -2.8,
      HI = 2.2,
      OI = -27,
      UI = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      hI = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      mI = Math.round(50 + 1e3 * (hI.delay + hI.period / 2)),
      nI = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      ZI = Array.from({
        length: 26
      }, ((FF, cF) => {
        const IF = 2.39996 * cF,
          KF = .5 + .618034 * cF % 1 * .23,
          sF = cF % 3 !== 2;
        return {
          rune: sF ? nI[7 * cF % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(IF)*KF).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(IF)*KF).toFixed(3)})`,
            "--spin": 40 * (cF % 5 - 2) + "deg",
            "--size": (sF ? 1 + cF % 4 * .2 : .3 + cF % 2 * .15) + "rem",
            "--duration": `${(1.8+7*cF%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*cF%3).toFixed(2)}s`
          }
        }
      }));

    function jI(FF, cF) {
      return Array.from({
        length: 30 + 3 * FF + (cF ? 10 : 0)
      }, ((FF, cF) => {
        const IF = cF < 4,
          KF = IF ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          sF = IF ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          AF = IF ? 2.2 : .6 + Math.random(),
          uF = IF ? .3 : Math.random() < .5 ? .16 : .24,
          iF = IF ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": KF,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${sF.toFixed(2)}rem`,
          "--length": `${AF.toFixed(2)}rem`,
          "--width": `${uF}rem`,
          "--duration": `${Math.round(iF)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function NI(FF) {
      let {
        zeta: cF,
        period: IF
      } = FF;
      const KF = 2 * Math.PI / IF;
      return {
        w: KF,
        decay: cF * KF / Math.sqrt(1 - cF * cF)
      }
    }
    let wI = !1;

    function EI() {
      if (wI) return;
      wI = !0;
      const FF = document.createElement("style");
      FF.textContent = function() {
        const FF = NI(UI),
          cF = NI(hI),
          IF = cF => Math.exp(-FF.decay * cF) * Math.sin(FF.w * cF),
          KF = IF(Math.atan(FF.w / FF.decay) / FF.w),
          sF = .25,
          AF = 2.15,
          uF = Math.round(215),
          iF = [];
        for (let bF = 0; bF <= uF; bF++) {
          const FF = bF / uF * AF;
          let oF = Math.sin(Math.min(FF, sF) / sF * Math.PI / 2) ** 2,
            rF = 0,
            GF = 1,
            kF = 1 - .2 * oF,
            QF = 1;
          if (FF >= sF) {
            const uF = FF - sF,
              iF = Math.max(0, uF - .05);
            oF = Math.exp(-iF / .05), rF = IF(iF + UI.lead * (1 - Math.exp(-iF / UI.rush))) / KF;
            const bF = iF - hI.delay,
              YF = bF <= 0 ? 0 : 1 - Math.exp(-cF.decay * bF) * (Math.cos(cF.w * bF) + cF.decay / cF.w * Math.sin(cF.w * bF)),
              zF = Math.max(0, (FF - 1.77) / (AF - 1.77));
            GF = (1 + (hI.to - 1) * YF) * (1 + .08 * zF), kF = 1.1 + 1.5 * Math.exp(-uF / .07) + .3 * Math.exp(-(((1e3 * uF - mI) / 100) ** 2)) + .8 * zF, QF = 1 - zF ** 1.5
          }
          const YF = .15 * oF + lI * rF,
            zF = -.1 * oF + HI * rF,
            BF = 3 * oF + OI * rF;
          iF.push(`${(bF/uF*100).toFixed(3)}% { opacity: ${QF.toFixed(3)}; transform: translate(${YF.toFixed(3)}rem, ${zF.toFixed(3)}rem) rotate(${BF.toFixed(2)}deg) scale(${GF.toFixed(3)}); filter: brightness(${kF.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${iF.join(" ")} }`
      }(), document.head.append(FF)
    }
    const gI = "skyblockForgeView",
      WI = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class vI extends oF {
      constructor(FF, cF, IF, sF, AF) {
        super(FF, IF, sF), this.translate = cF, this.requestForge = AF, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (FF, cF) => {
          var IF, KF;
          null !== this.forging || (null !== (IF = this.owned[(0, dI.p)(cF, FF)]) && void 0 !== IF ? IF : 0) <= 0 || (this.selected[FF] = this.selected[FF] === cF ? null : cF, this.status = null, null === (KF = this.onPartSelected) || void 0 === KF || KF.call(this), this.emit())
        }, this.forge = FF => {
          var cF, IF;
          const sF = this.selectedParts();
          if (null === sF || this.awaitingReply || null !== this.forging || !this.open) return;
          const AF = (0, dI.m)(sF);
          if (null === AF || AF.coalCost > this.coal) return;
          const uF = this.preview(AF),
            iF = null !== (cF = null === (IF = this.onForgeStarted) || void 0 === IF ? void 0 : IF.call(this, uF.tier, uF.named, FF)) && void 0 !== cF ? cF : () => {};
          if (this.dropArrival(), FF) {
            const FF = {
              id: ++this.forgeId,
              preview: uF,
              timers: [],
              stopSounds: iF,
              landed: !1,
              reply: null
            };
            FF.timers.push(setTimeout((() => {
              FF.landed = !0, null !== FF.reply && (this.apply(FF.reply), FF.reply = null, this.emit())
            }), XI), setTimeout((() => {
              this.finishForge(FF)
            }), yI)), this.forging = FF
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), KF.c), this.emit(), this.requestForge(sF)
        }, this.snapshot = this.buildSnapshot()
      }
      OG(FF) {
        var cF;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === FF.forgeMessageKind) return this.dropForge(), this.apply(FF), this.status = null, this.show(), void(null === (cF = this.onOpened) || void 0 === cF || cF.call(this));
        const IF = this.forging;
        if (null !== IF && null !== FF.forgeRefusalKey) this.dropForge();
        else if (null !== IF && !IF.landed) return void(IF.reply = FF);
        this.apply(FF), this.emit()
      }
      apply(FF) {
        if (this.owned = FF.forgeOwnedParts, this.coal = FF.forgeCoalOwned, this.keepSelectionOwned("open" === FF.forgeMessageKind), null !== FF.forgeForgedSwordId) {
          var cF;
          const IF = (0, dI.m)(FF.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (cF = null === IF || void 0 === IF ? void 0 : IF.displayName) && void 0 !== cF ? cF : ""
            }
          }
        } else null !== FF.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: FF.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(FF) {
        this.translate = FF, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(FF) {
        var cF;
        this.forging = null;
        const IF = this.selectedParts(),
          KF = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: FF.id,
          sameSword: null !== IF && (null === (cF = (0, dI.m)(IF)) || void 0 === cF ? void 0 : cF.displayName) === FF.preview.name,
          timer: KF
        }, this.emit()
      }
      dropForge() {
        const FF = this.forging;
        if (null !== FF) {
          this.forging = null;
          for (const cF of FF.timers) clearTimeout(cF);
          FF.stopSounds(), null !== FF.reply && this.apply(FF.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var FF, cF, IF;
        const KF = this.selectedParts(),
          sF = null === KF ? null : (0, dI.m)(KF),
          AF = null !== (FF = null === (cF = this.forging) || void 0 === cF ? void 0 : cF.preview) && void 0 !== FF ? FF : null === sF ? null : this.preview(sF);
        return {
          enabled: this.received,
          open: this.open,
          slots: dI.i.map((FF => ({
            kind: FF,
            label: this.translate(WI[FF]),
            parts: this.partsFor(FF)
          }))),
          coalOwned: this.coal,
          preview: AF,
          unformedSword: dI.g[null !== (IF = this.selected.Blade) && void 0 !== IF ? IF : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((FF => FF > 0)),
          canForge: null !== AF && !AF.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(FF) {
        return {
          name: FF.displayName,
          lore: FF.lore,
          baseSword: FF.baseSword,
          enchantmentTier: FF.enchantmentTier,
          tier: Number(FF.enchantmentTier.slice(-1)),
          named: FF.named,
          stats: this.stats(FF),
          effects: FF.effects,
          coalCost: FF.coalCost,
          coalShort: null === this.forging && FF.coalCost > this.coal
        }
      }
      partsFor(FF) {
        const cF = [];
        for (const KF of dI.c) {
          var IF;
          const sF = (0, dI.p)(KF, FF),
            AF = null !== (IF = this.owned[sF]) && void 0 !== IF ? IF : 0;
          AF > 0 && cF.push({
            material: KF,
            itemName: sF,
            owned: AF,
            selected: this.selected[FF] === KF,
            placeholder: !1
          })
        }
        if (0 === cF.length) {
          const IF = dI.c[0];
          cF.push({
            material: IF,
            itemName: (0, dI.p)(IF, FF),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return cF
      }
      stats(FF) {
        const cF = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${FF.powerMultiplier.toFixed(2)}`,
          better: FF.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${FF.damageMultiplier.toFixed(2)}`,
          better: FF.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/FF.cooldownMultiplier).toFixed(2)}`,
          better: FF.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${FF.knockbackMultiplier.toFixed(2)}`,
          better: FF.knockbackMultiplier > 1
        }];
        return FF.reachBonus > 0 && cF.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${FF.reachBonus.toFixed(1)}`,
          better: !0
        }), FF.damageReduction > 0 && cF.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*FF.damageReduction)}%`,
          better: !0
        }), cF
      }
      selectedParts() {
        const {
          Blade: FF,
          Guard: cF,
          Handle: IF
        } = this.selected;
        return null === FF || null === cF || null === IF ? null : {
          blade: FF,
          guard: cF,
          handle: IF
        }
      }
      keepSelectionOwned(FF) {
        for (const IF of dI.i) {
          var cF;
          const KF = this.selected[IF];
          if (null !== KF && (null !== (cF = this.owned[(0, dI.p)(KF, IF)]) && void 0 !== cF ? cF : 0) > 0) continue;
          if (!FF) {
            this.selected[IF] = null;
            continue
          }
          const sF = [...dI.c].reverse().find((FF => {
            var cF;
            return (null !== (cF = this.owned[(0, dI.p)(FF, IF)]) && void 0 !== cF ? cF : 0) > 0
          }));
          this.selected[IF] = null !== sF && void 0 !== sF ? sF : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const FK = "skyblockSmugglerView",
      cK = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class IK extends oF {
      constructor(FF, cF, IF, sF, AF) {
        super(FF, IF, sF), this.translate = cF, this.requestBuy = AF, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = FF => FF, this.onBought = null, this.buy = FF => {
          const cF = this.deals[FF];
          void 0 !== cF && !this.awaitingReply && this.open && !this.soldOut.has(FF) && this.canAfford(cF) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), KF.c), this.emit(), this.requestBuy(this.day, FF))
        }, this.snapshot = this.buildSnapshot()
      }
      OG(FF) {
        if (this.received = !0, this.day = FF.smugglerDay, this.deals = FF.smugglerDeals, this.rivets = FF.smugglerRivetsOwned, this.crests = FF.smugglerCrestsOwned, this.soldOut = new Set(FF.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + FF.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === FF.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = FF.smugglerBoughtSlot, null !== FF.smugglerBoughtSlot) {
          var cF, IF;
          const KF = this.deals[FF.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === KF ? "" : this.dealName(KF),
              amount: String(null !== (cF = null === KF || void 0 === KF ? void 0 : KF.smugglerDealAmount) && void 0 !== cF ? cF : 0)
            }
          }, this.boughtCount++, null === (IF = this.onBought) || void 0 === IF || IF.call(this)
        } else null !== FF.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: FF.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(FF, cF, IF) {
        this.translate = FF, void 0 !== IF && (this.itemName = IF), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(FF) {
        if (null !== FF.smugglerDealUniqueName) return FF.smugglerDealUniqueName;
        const cF = cK[FF.smugglerDealItem];
        return void 0 === cF ? this.itemName(FF.smugglerDealItem) : this.translate(cF)
      }
      canAfford(FF) {
        return FF.smugglerDealRivets <= this.rivets && FF.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((FF, cF) => ({
            slot: cF,
            itemName: FF.smugglerDealItem,
            displayName: this.dealName(FF),
            enchantmentTier: FF.smugglerDealEnchantmentTier,
            amount: FF.smugglerDealAmount,
            rivets: FF.smugglerDealRivets,
            crests: FF.smugglerDealCrests,
            soldOut: this.soldOut.has(cF),
            justBought: this.boughtSlot === cF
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
    const KK = "skyblockPassageView",
      sK = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function AK(FF, cF) {
      return FF(sK[cF])
    }

    function uK(FF, cF, IF, KF) {
      const sF = Math.ceil((IF - KF) / 864e5),
        AF = AK(FF, cF);
      return sF > 1 ? FF("skyblockGame:passageNextDays", {
        phase: AF,
        days: String(sF)
      }) : FF("skyblockGame:passageNextSoon", {
        phase: AF
      })
    }
    class iK extends oF {
      constructor(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(FF, IF, KF), this.translate = cF, this.now = sF, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = FF => FF, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      OG(FF) {
        this.message = FF, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(FF, cF, IF) {
        this.translate = FF, void 0 !== IF && (this.itemName = IF), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(FF) {
        return {
          itemName: FF.passageFish,
          displayName: this.itemName(FF.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(FF.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const FF = this.message;
        return null === FF ? {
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
          phase: FF.passagePhase,
          phaseName: AK(this.translate, FF.passagePhase),
          visitors: FF.passageVisitors.map((FF => this.describe(FF))),
          resting: this.describe(FF.passageResting),
          nextPhase: FF.passageNextPhase,
          next: uK(this.translate, FF.passageNextPhase, FF.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const bK = "skyblockKeepersChairView";
    class oK extends oF {
      constructor(FF, cF, IF, sF, AF) {
        let uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(FF, IF, sF), this.translate = cF, this.requestAim = AF, this.now = uF, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = FF => FF, this.aim = FF => {
          !this.awaitingReply && this.open && this.atChair && FF !== this.favoured && (null === FF || this.islands.some((cF => cF.keepersChairIslandId === FF && cF.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), KF.c), this.emit(), this.requestAim(FF))
        }, this.snapshot = this.buildSnapshot()
      }
      OG(FF) {
        var cF, IF;
        this.received = !0;
        const KF = this.favoured,
          sF = this.atChair;
        var AF;
        return this.islands = FF.keepersChairIslands, this.favoured = FF.keepersChairFavoured, this.passage = null !== (cF = FF.keepersChairPassage) && void 0 !== cF ? cF : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (IF = FF.keepersChairAtChair) || void 0 === IF || IF, "place" === FF.keepersChairMessageKind ? (!sF && this.atChair && "refused" === (null === (AF = this.status) || void 0 === AF ? void 0 : AF.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === FF.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== FF.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: FF.keepersChairRefusalKey,
          island: null
        } : this.favoured !== KF && (this.status = null === this.favoured ? {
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
      receivePassage(FF) {
        this.received && (this.passage = FF, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(FF, cF, IF) {
        this.translate = FF, void 0 !== IF && (this.itemName = IF), this.emit()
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
      islandName(FF) {
        const cF = this.islands.find((cF => cF.keepersChairIslandId === FF));
        return void 0 === cF ? FF : this.translate(cF.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const FF = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          cF = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((FF => {
            const cF = FF.keepersChairFeaturedFish;
            return {
              id: FF.keepersChairIslandId,
              name: this.translate(FF.keepersChairIslandNameKey),
              relit: FF.keepersChairIslandRelit,
              featuredFish: null === cF ? null : {
                itemName: cF,
                displayName: this.itemName(cF)
              },
              favoured: FF.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === FF ? null : {
            tone: FF.tone,
            text: this.translate(FF.key, null === FF.island ? void 0 : {
              island: this.islandName(FF.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === cF ? null : {
            phase: cF.keepersChairPassagePhase,
            phaseName: AK(this.translate, cF.keepersChairPassagePhase),
            nextPhase: cF.keepersChairPassageNextPhase,
            next: uK(this.translate, cF.keepersChairPassageNextPhase, cF.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const rK = "skyblockReachLogView",
      GK = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      kK = "Caught Fish",
      QK = [1, 2, 4];

    function YK(FF, cF) {
      return FF.map((FF => ({
        ...FF,
        reachLogPageFish: FF.reachLogPageFish.map((FF => ({
          ...FF,
          reachLogFishFresh: cF(FF)
        })))
      })))
    }
    class zK extends oF {
      constructor(FF, cF, IF, sF, AF) {
        super(FF, IF, sF), this.translate = cF, this.requestOpen = AF, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = FF => FF, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), KF.c), this.emit(), this.requestOpen()))
        }, this.selectPage = FF => {
          this.pages.some((cF => cF.reachLogIslandId === FF)) && (this.selected = FF, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      OG(FF) {
        if (this.received = !0, "status" === FF.reachLogMessageKind) return !0 === FF.reachLogNews && this.markNews(), this.serverFresh = FF.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const cF = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== FF.reachLogMessageKind)
          if (this.pageViews = null, this.pages = YK(FF.reachLogPages, (FF => FF.reachLogFishFresh || this.heldFresh.has(FF.reachLogFishItem))), this.letGoShown = FF.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, cF) this.showPages();
          else {
            for (const FF of this.pages)
              for (const cF of FF.reachLogPageFish) cF.reachLogFishFresh && this.heldFresh.add(cF.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(FF, cF, IF) {
        this.translate = FF, this.pageViews = null, void 0 !== IF && (this.itemName = IF), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = YK(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var FF, cF, IF, KF;
        const sF = this.pages.find((FF => FF.reachLogPageFish.some((FF => FF.reachLogFishFresh))));
        if (void 0 !== sF) return sF.reachLogIslandId;
        if (null !== this.selected && this.pages.some((FF => FF.reachLogIslandId === this.selected))) return this.selected;
        return null !== (FF = null !== (cF = null === (IF = this.pages.filter((FF => FF.reachLogIslandAwake)).at(-1)) || void 0 === IF ? void 0 : IF.reachLogIslandId) && void 0 !== cF ? cF : null === (KF = this.pages[0]) || void 0 === KF ? void 0 : KF.reachLogIslandId) && void 0 !== FF ? FF : null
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
        return this.pages.map((FF => {
          var cF;
          return {
            id: FF.reachLogIslandId,
            name: this.translate(FF.reachLogIslandNameKey),
            awake: FF.reachLogIslandAwake,
            gold: FF.reachLogPageGold,
            caught: FF.reachLogPageFish.filter((FF => FF.reachLogFishCaught && !FF.reachLogFishVisitor)).length,
            total: FF.reachLogPageFish.filter((FF => !FF.reachLogFishVisitor)).length,
            fish: FF.reachLogPageFish.map((FF => {
              const cF = FF.reachLogFishBestKg;
              return {
                itemName: FF.reachLogFishItem,
                name: FF.reachLogFishCaught ? this.itemName(FF.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: FF.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / FF.reachLogFishChance))
                }),
                best: FF.reachLogFishCaught ? null === cF ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: cF.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: FF.reachLogFishMarks,
                ribbons: QK.map((cF => 0 !== (FF.reachLogFishRibbons & cF))),
                glimmer: 0 !== (8 & FF.reachLogFishRibbons),
                halo: 0 !== (32 & FF.reachLogFishRibbons),
                fresh: FF.reachLogFishFresh,
                visitor: FF.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (cF = FF.reachLogPageReturner) && void 0 !== cF ? cF : null)
          }
        }))
      }
      buildReturner(FF) {
        return null === FF ? null : {
          itemName: FF.reachLogReturnerFishItem,
          line: this.translate(FF.reachLogReturnerLineKey, {
            name: this.translate(FF.reachLogReturnerNameKey),
            trinket: this.translate(FF.reachLogReturnerTrinketKey)
          }),
          back: FF.reachLogReturnerBack
        }
      }
      receivePassagePhase(FF) {
        null !== this.passagePhase && this.passagePhase !== FF && (this.pagesCurrent = !1), this.passagePhase = FF
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const BK = "skyblockLampLightView";
    class JK {
      constructor(FF, cF, IF) {
        this.YG = FF, this.translate = cF, this.requestCommand = IF, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.lY = !1, this.getSnapshot = () => this.snapshot, this.setRelease = FF => {
          FF ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = FF => {
          this.send("buy", FF)
        }, this.socket = FF => {
          this.send("socket", null !== FF && void 0 !== FF ? FF : TF)
        }, this.wearTint = FF => {
          this.send("tint", null !== FF && void 0 !== FF ? FF : TF)
        }, this.setSituation = FF => {
          this.situation = FF, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      OG(FF) {
        if (this.message = FF, null !== FF.lampLightShop && (this.shop = FF.lampLightShop), "open" === FF.lampLightKind && (this.refusalKey = null), "reply" === FF.lampLightKind) {
          var cF, IF;
          const AF = FF.lampLightReplyTag,
            uF = null !== AF && AF === (null === (cF = this.pendingOff) || void 0 === cF ? void 0 : cF.tag);
          var KF, sF;
          if (uF ? this.settleOff() : null !== AF && AF === (null === (IF = this.pending) || void 0 === IF ? void 0 : IF.tag) && this.settleReply(), this.refusalKey = FF.lampLightRefusalKey, null !== FF.lampLightBought && !uF) this.sparkle = {
            id: FF.lampLightBought,
            count: (null !== (KF = null === (sF = this.sparkle) || void 0 === sF ? void 0 : sF.count) && void 0 !== KF ? KF : 0) + 1
          }
        }
        FF.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === FF.lampLightKind && (this.lastGained = FF.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(FF) {
        FF !== this.atChair && (this.atChair = FF, FF && (this.refusalKey = null), this.emit())
      }
      setTranslator(FF, cF) {
        this.translate = FF, this.locale = null !== cF && void 0 !== cF ? cF : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.lY = !0
      }
      send(FF, cF) {
        var IF;
        null === this.pending && "ready" === (null === (IF = this.message) || void 0 === IF ? void 0 : IF.lampLightStatus) && this.atChair && (this.pending = this.request(FF, cF, (() => {
          this.pending = null
        })), this.emit())
      }
      request(FF, cF, IF) {
        const sF = ++this.lastTag,
          AF = setTimeout((() => {
            IF(), this.emit()
          }), KF.c);
        return this.requestCommand({
          lampLightVerb: FF,
          lampLightChoice: cF,
          lampLightCommandTag: sF
        }), {
          tag: sF,
          timeout: AF
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.lY || (this.snapshot = this.buildSnapshot(), this.YG(this.snapshot))
      }
      formatLight(FF) {
        return Math.floor(FF).toLocaleString(this.locale)
      }
      formatPercent(FF) {
        const cF = 100 * FF;
        return cF >= 10 ? Math.round(cF).toLocaleString(this.locale) : cF.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(FF, cF) {
        if ("bite" === FF) return this.translate("skyblockGame:lampLightBite", {
          seconds: (cF.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === FF) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(cF.lampLightRareChance)
        });
        if ("notice" === FF) return null === cF.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(cF.lampLightNoticeChance)
        });
        const IF = "meter" === FF ? cF.lampLightMeterCatches : cF.lampLightBloomCatches;
        return null === IF ? null : this.translate("meter" === FF ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(IF))
        })
      }
      oddsLines(FF, cF) {
        const IF = (FF, cF) => {
            var IF;
            return null !== (IF = {
              bite: cF.lampLightBiteMs,
              rare: cF.lampLightRareChance,
              meter: cF.lampLightMeterCatches,
              bloom: cF.lampLightBloomCatches,
              notice: cF.lampLightNoticeChance
            } [FF]) && void 0 !== IF ? IF : 0
          },
          KF = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          sF = [];
        for (const AF of ["bite", "rare", "meter", "bloom", "notice"]) {
          const uF = this.formatOdds(AF, FF),
            iF = this.formatOdds(AF, cF);
          if (null === uF || null === iF || "bite" !== AF && "rare" !== AF && uF === iF) continue;
          const bF = IF(AF, cF) - IF(AF, FF),
            oF = KF[AF] ? bF < 0 : bF > 0;
          sF.push({
            label: AF,
            before: uF,
            after: iF,
            tone: uF === iF ? "same" : oF ? "better" : "worse"
          })
        }
        return sF
      }
      charmView(FF, cF, IF) {
        const KF = FF.lampLightCharmId.charAt(0).toUpperCase() + FF.lampLightCharmId.slice(1),
          sF = "bloom" === this.situation;
        return {
          id: FF.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${KF}`),
          effect: this.translate(`skyblockGame:lampLightCharm${KF}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(FF.lampLightCharmCost)
          }),
          owned: FF.lampLightCharmOwned,
          affordable: IF >= FF.lampLightCharmCost,
          socketed: cF.lampLightSocketed === FF.lampLightCharmId,
          lines: this.oddsLines(sF ? cF.lampLightBareBloom : cF.lampLightBareOpen, sF ? FF.lampLightCharmBloom : FF.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var FF, cF, IF, KF;
        const sF = this.message,
          AF = "ready" === (null === sF || void 0 === sF ? void 0 : sF.lampLightStatus) ? this.shop : null,
          uF = null !== (FF = null === sF || void 0 === sF ? void 0 : sF.lampLightBalance) && void 0 !== FF ? FF : 0,
          iF = this.atChair,
          bF = "loading" === (null === sF || void 0 === sF ? void 0 : sF.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === sF || void 0 === sF ? void 0 : sF.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          oF = "ready" !== (null === sF || void 0 === sF ? void 0 : sF.lampLightStatus) || iF ? null !== (cF = this.refusalKey) && void 0 !== cF ? cF : bF : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== sF && "locked" !== sF.lampLightStatus,
          status: null !== (IF = null === sF || void 0 === sF ? void 0 : sF.lampLightStatus) && void 0 !== IF ? IF : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(uF)
          }),
          releasing: null !== (KF = null === sF || void 0 === sF ? void 0 : sF.lampLightReleasing) && void 0 !== KF && KF,
          gained: null === sF || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === sF || void 0 === sF ? void 0 : sF.lampLightStatus) && iF && null === this.pending,
          situation: this.situation,
          shop: null === AF ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: AF.lampLightOddsRod,
              island: this.translate(AF.lampLightIslandNameKey)
            }),
            heldRod: null !== AF.lampLightHeldRod,
            charms: AF.lampLightCharms.map((FF => this.charmView(FF, AF, uF))),
            tints: AF.lampLightTints.map((FF => {
              const cF = FF.lampLightTintId,
                [IF, KF, sF] = FF.lampLightTintColour;
              return {
                id: cF,
                name: this.translate(`skyblockGame:lampLightTint${cF.charAt(0).toUpperCase()}${cF.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(FF.lampLightTintCost)
                }),
                owned: FF.lampLightTintOwned,
                affordable: uF >= FF.lampLightTintCost,
                wearing: AF.lampLightTint === cF,
                colour: `rgb(${IF}, ${KF}, ${sF})`
              }
            })),
            wearingIslandColours: null === AF.lampLightTint
          },
          notice: null === oF ? null : this.translate(oF),
          sparkle: this.sparkle
        }
      }
    }
    const SK = "skyblockMagmawardView";
    class VK {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.YG = FF, this.now = cF, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = UF.map((() => 0)), this.wornAt = UF.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      OG(FF) {
        var cF, IF;
        const KF = UF.map(((cF, IF) => !0 === FF.magmawardPiecesWorn[IF]));
        if (!KF.includes(!0)) return this.snapshot = null, void this.YG(null);
        const sF = this.now(),
          AF = this.snapshot;
        null === AF && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const uF = FF.magmawardFuelCarried,
          iF = !KF.includes(!1);
        let bF = null !== (cF = null === AF || void 0 === AF ? void 0 : AF.pulse) && void 0 !== cF ? cF : null,
          oF = null !== (IF = null === AF || void 0 === AF ? void 0 : AF.flare) && void 0 !== IF ? IF : null;
        FF.magmawardFuelBurned ? (bF = "burn", oF = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = sF, this.flareAt = sF) : null !== AF && uF > AF.fuel && (bF = "gain", this.pulseToken++, this.pulseAt = sF), iF && null !== AF && !AF.fullSet && (oF = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = sF, this.setLitAt = sF);
        const rF = UF.map(((FF, cF) => (KF[cF] && null !== AF && !AF.pieces[cF].worn && (this.wornTokens[cF]++, this.wornAt[cF] = sF), {
          itemName: FF,
          worn: KF[cF],
          wornToken: this.wornTokens[cF],
          justWorn: KF[cF] && this.isPlaying(this.wornAt[cF], sF)
        })));
        this.snapshot = {
          pieces: rF,
          wornCount: KF.filter(Boolean).length,
          fullSet: iF,
          fuel: uF,
          fuelState: uF <= 0 ? "empty" : uF <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, sF) ? bF : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, sF) ? oF : null,
          flareToken: this.flareToken,
          setLit: iF && this.isPlaying(this.setLitAt, sF),
          setLitToken: this.setLitToken
        }, this.YG(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.YG(null)
      }
      isPlaying(FF, cF) {
        return cF - FF < 1200
      }
    }
    const tK = "skyblockGlowtideView";
    class RK {
      constructor(FF) {
        this.YG = FF, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = FF => {
          this.arrow = FF, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      OG(FF) {
        this.bloom = FF.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.YG(null))
      }
      afterRender(FF, cF) {
        const IF = this.bloom;
        if (null === IF || null === FF) return;
        const KF = IF.glowtideBloomX - FF[0],
          sF = IF.glowtideBloomZ - FF[2],
          AF = Math.hypot(KF, sF),
          uF = this.snapshot,
          iF = null !== uF && void 0 !== uF && uF.inRange ? 1 : 0,
          bF = AF <= 12.5 + iF && FF[1] - IF.glowtideBloomY <= 10 + iF;
        !bF || null !== uF && void 0 !== uF && uF.inRange || this.inRangeToken++;
        const oF = {
          colour: IF.glowtideBloomColour,
          inRange: bF,
          distance: Math.round(AF),
          inRangeToken: this.inRangeToken
        };
        (null === uF || oF.colour !== uF.colour || oF.inRange !== uF.inRange || !bF && oF.distance !== uF.distance) && (this.snapshot = oF, this.YG(oF));
        const rF = kF.d.computeShortestRotation(cF, (0, kF.Qb)([KF, 0, sF]));
        null === this.arrow || Math.abs(rF - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${rF}rad)`, this.arrowTurn = rF)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.YG(null)
      }
    }
    const pK = "skyblockGlowMeterView";
    class fK {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.YG = FF, this.now = cF, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      OG(FF) {
        const cF = this.now(),
          {
            glowMeterFill: IF,
            glowMeterCapacity: KF
          } = FF,
          sF = IF >= KF,
          AF = this.snapshot;
        null !== AF && (sF && !AF.full && (this.fullToken++, this.fullAt = cF), AF.full && !sF ? (this.burstToken++, this.burstAt = cF) : IF > AF.fill && (this.gainToken++, this.gainAt = cF)), this.snapshot = {
          fill: IF,
          capacity: KF,
          ratio: Math.min(1, Math.max(0, IF / KF)),
          full: sF,
          rares: FF.glowMeterRares,
          ready: sF && this.isPlaying(this.fullAt, cF),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, cF),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, cF),
          gainToken: this.gainToken
        }, this.YG(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.YG(null)
      }
      isPlaying(FF, cF) {
        return cF - FF < 2e3
      }
    }
    const MK = "skyblockHushWaitView";
    class eK {
      constructor(FF) {
        this.YG = FF, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      OG(FF) {
        let {
          hushWaitMs: cF,
          hushWaitTotalMs: IF,
          hushWaitLines: KF
        } = FF;
        if (this.clearTimers(), this.token++, 0 === KF.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (cF <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: KF[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const sF = Math.max(null !== IF && void 0 !== IF ? IF : cF, cF),
          AF = sF - cF,
          uF = FF => sF * FF / KF.length,
          iF = FF => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: sF,
              elapsedMs: AF,
              line: KF[FF],
              lineIndex: FF
            })
          };
        let bF = 0;
        for (; bF + 1 < KF.length && uF(bF + 1) <= AF;) bF++;
        iF(bF);
        for (let oF = bF + 1; oF < KF.length; oF++) this.later(uF(oF) - AF, (() => {
          iF(oF)
        }));
        this.later(cF, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(FF) {
        this.snapshot = FF, this.YG(FF)
      }
      later(FF, cF) {
        this.timers.push(setTimeout(cF, FF))
      }
      clearTimers() {
        for (const FF of this.timers) clearTimeout(FF);
        this.timers = []
      }
    }
    const DK = "skyblockTideChartsView",
      LK = 36e5,
      CK = 864e5;

    function xK(FF, cF, IF) {
      const [KF, sF, AF, uF] = FF.tideChartArea, iF = Math.floor(cF), bF = Math.floor(IF);
      return iF >= KF && iF <= AF && bF >= sF && bF <= uF
    }

    function aK(FF, cF, IF) {
      const [KF, sF, AF, uF] = FF.tideChartWater;
      return function(FF, cF, IF, KF, sF, AF) {
        const uF = 4 - hF(Math.floor(sF) - (FF - IF), IF);
        return 5 * hF(Math.floor(AF) - (cF - KF), KF) + uF
      }(KF, sF, AF, uF, cF, IF)
    }

    function qK(FF, cF, IF) {
      const KF = FF.tideCharts;
      for (let sF = 0; sF < KF.length; sF++)
        if (xK(KF[sF], cF, IF)) return KF[sF];
      return null
    }

    function PK(FF, cF, IF) {
      const KF = Math.max(0, cF - IF);
      return KF > CK ? FF("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(KF / CK))
      }) : KF > LK ? FF("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(KF / LK))
      }) : FF("skyblockGame:tideChartsTurnSoon")
    }
    class TK extends oF {
      constructor(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(FF, IF, KF), this.translate = cF, this.now = sF, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.qQ = FF => {
          this.picked = FF, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      OG(FF) {
        const cF = this.message;
        if (null !== cF)
          for (const KF of FF.tideCharts) {
            var IF;
            const FF = cF.tideCharts.find((FF => FF.tideChartIsland === KF.tideChartIsland)),
              sF = KF.tideChartLit & ~(null !== (IF = null === FF || void 0 === FF ? void 0 : FF.tideChartLit) && void 0 !== IF ? IF : 0);
            void 0 !== FF && 0 !== sF && (this.pulse = {
              island: KF.tideChartIsland,
              cells: sF,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = FF, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(FF, cF) {
        var IF;
        const KF = null === this.message || Number.isNaN(FF) ? null : qK(this.message, FF, cF),
          sF = null !== (IF = null === KF || void 0 === KF ? void 0 : KF.tideChartIsland) && void 0 !== IF ? IF : null,
          AF = null === KF ? -1 : function(FF, cF, IF) {
            const [KF, sF, AF, uF] = FF.tideChartWater;
            return function(FF, cF, IF, KF, sF, AF, uF) {
              return ((sF - FF) / (IF + uF)) ** 2 + ((AF - cF) / (KF + uF)) ** 2 <= 1
            }(KF, sF, AF, uF, cF, IF, 2) ? aK(FF, cF, IF) : -1
          }(KF, FF, cF);
        return (sF !== this.hereIsland || AF !== this.hereCell) && (this.hereIsland = sF, this.hereCell = AF, null !== sF && (this.lastIsland = sF), !0)
      }
      afterRender(FF) {
        if (null === this.message) return;
        this.lastX = null === FF ? Number.NaN : FF[0], this.lastZ = null === FF ? Number.NaN : FF[2];
        const cF = this.locate(this.lastX, this.lastZ),
          IF = this.expirePulses();
        (cF || IF || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const FF = this.now();
        return !(!this.open || FF - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = FF, PK(this.translate, this.message.tideChartTurnsInMs, FF - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(FF, cF) {
        const IF = null === this.message ? null : qK(this.message, FF, cF);
        if (null === IF) return;
        const KF = aK(IF, FF, cF);
        0 === (IF.tideChartPreBlank & 1 << KF) && (this.cast = {
          island: IF.tideChartIsland,
          cell: KF,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const FF = this.now();
        let cF = !1;
        return 0 !== this.pulse.cells && FF - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, cF = !0), null !== this.cast && FF - this.cast.atMs >= 1500 && (this.cast = null, cF = !0), cF
      }
      setTranslator(FF) {
        this.translate = FF, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(FF, cF) {
        var IF;
        return null !== (IF = FF.tideCharts.find((FF => FF.tideChartIsland === cF))) && void 0 !== IF ? IF : null
      }
      describe(FF) {
        var cF, IF, KF;
        const sF = FF.tideChartIsland,
          AF = [];
        for (let QF = 0; QF < 25; QF++) {
          const cF = 1 << QF;
          0 !== (FF.tideChartLit & cF) ? AF.push("lit") : 0 !== (FF.tideChartClear & cF) ? AF.push("clear") : 0 !== (FF.tideChartPreBlank & cF) ? AF.push("shore") : AF.push("water")
        }
        const uF = function(FF) {
            let cF = 0;
            for (let IF = FF >>> 0; 0 !== IF; IF &= IF - 1) cF++;
            return cF
          }(FF.tideChartLit),
          iF = FF.tideChartInkCount,
          bF = this.translate(FF.tideChartIslandNameKey),
          oF = this.translate("skyblockGame:tideChartsLit", {
            lit: String(uF),
            ink: String(iF)
          }),
          rF = null === FF.tideChartPictureNameKey ? null : this.translate(FF.tideChartPictureNameKey),
          GF = this.hereIsland === sF && -1 !== this.hereCell ? this.hereCell : null,
          kF = [`${bF}: ${oF}.`];
        if (null !== rF && kF.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: rF
          })), null !== GF) {
          const FF = Math.floor(GF / 5) + 1,
            cF = GF % 5 + 1;
          kF.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(FF),
            column: String(cF)
          }))
        }
        return {
          island: sF,
          islandName: bF,
          cells: AF,
          hereCell: GF,
          lit: uF,
          ink: iF,
          litText: oF,
          pictureName: rF,
          gridLabel: kF.join(" "),
          pulseCells: this.pulse.island === sF ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (cF = this.cast) || void 0 === cF ? void 0 : cF.island) === sF ? this.cast.cell : null,
          castToken: null !== (IF = null === (KF = this.cast) || void 0 === KF ? void 0 : KF.token) && void 0 !== IF ? IF : 0
        }
      }
      buildSnapshot() {
        var FF, cF, IF;
        const KF = this.message;
        if (null === KF || 0 === KF.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const sF = this.findChart(KF, this.hereIsland),
          AF = null !== (FF = null !== (cF = null !== (IF = this.findChart(KF, this.open ? this.picked : null)) && void 0 !== IF ? IF : sF) && void 0 !== cF ? cF : this.findChart(KF, this.lastIsland)) && void 0 !== FF ? FF : KF.tideCharts[0],
          uF = null === sF ? null : this.describe(sF);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: uF,
          card: AF === sF ? uF : this.describe(AF),
          turnsText: PK(this.translate, KF.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(KF.tideChartBookCount)
          }),
          tabs: KF.tideCharts.map((FF => ({
            island: FF.tideChartIsland,
            name: this.translate(FF.tideChartIslandNameKey),
            selected: FF.tideChartIsland === AF.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const dK = "skyblockRegularsView",
      XK = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      yK = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function lK(FF, cF) {
      return "given" === FF ? cF.given : "owed" === FF ? cF.owed : cF.goal
    }
    class HK extends oF {
      constructor(FF, cF, IF, KF) {
        super(FF, IF, KF), this.translate = cF, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = FF => FF, this.openIsland = FF => {
          this.selected = FF, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = FF => {
          this.selected = FF, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      OG(FF) {
        this.message = FF, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const FF = this.openedFromReachLog;
        return this.openedFromReachLog = !1, FF
      }
      setTranslator(FF, cF, IF) {
        this.translate = FF, void 0 !== IF && (this.itemName = IF), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(FF, cF, IF) {
        return {
          text: this.translate(lK(FF, cF), IF),
          given: "given" === FF
        }
      }
      describeRegular(FF, cF) {
        const IF = this.translate,
          KF = null !== FF.regularKg,
          sF = FF.regularMeetings,
          AF = KF ? 0 === sF ? IF("skyblockGame:regularsNotMet") : 1 === sF ? IF("skyblockGame:regularsMeetingsOne") : IF("skyblockGame:regularsMeetings", {
            count: sF
          }) : "";
        return {
          id: FF.regularId,
          name: IF(FF.regularNameKey),
          line: IF(FF.regularLineKey),
          itemName: FF.regularFishItem,
          fishName: this.itemName(FF.regularFishItem),
          tagged: KF,
          size: null === FF.regularKg ? IF("skyblockGame:regularsNotTagged") : IF("skyblockGame:regularsSize", {
            kg: FF.regularKg.toFixed(1)
          }),
          meetings: AF,
          chance: IF("skyblockGame:regularsChance", {
            count: FF.regularOneInCasts
          }),
          resting: FF.regularRestingToday,
          gifts: [{
            text: IF("skyblockGame:regularsGiftFlare"),
            given: sF >= 3
          }, this.describeGift(FF.regularTintGift, XK, {
            tint: IF(FF.regularTintNameKey)
          })],
          history: [...FF.regularHistory].reverse().map((FF => {
            const KF = FF.regularMeetingKg.toFixed(1),
              sF = cF - FF.regularMeetingDay;
            return sF <= 0 ? IF("skyblockGame:regularsToday", {
              kg: KF
            }) : IF("skyblockGame:regularsDaysAgo", {
              days: sF,
              kg: KF
            })
          }))
        }
      }
      describeIsland(FF, cF) {
        return {
          id: FF.regularsIslandId,
          name: this.translate(FF.regularsIslandNameKey),
          charm: this.describeGift(FF.regularsCharmGift, yK, {
            charm: this.translate(FF.regularsCharmNameKey)
          }),
          regulars: FF.regularsList.map((FF => this.describeRegular(FF, cF)))
        }
      }
      buildSnapshot() {
        var FF, cF, IF, KF;
        const sF = this.message;
        if (null === sF) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const AF = sF.regularsIslands.map((FF => this.describeIsland(FF, sF.regularsToday))),
          uF = null !== (FF = null !== (cF = null === (IF = AF.find((FF => FF.id === this.selected))) || void 0 === IF ? void 0 : IF.id) && void 0 !== cF ? cF : null === (KF = AF[0]) || void 0 === KF ? void 0 : KF.id) && void 0 !== FF ? FF : "";
        return {
          enabled: !0,
          open: this.open,
          selected: uF,
          islands: AF
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const OK = "skyblockHiddenWatersView";
    class UK {
      constructor(FF) {
        this.YG = FF, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      OG(FF) {
        this.snapshot = function(FF) {
          const [cF, IF] = FF.hiddenWatersMapSize, KF = (FF, KF) => ({
            left: 1 - FF / cF,
            top: KF / IF
          }), sF = new Map;
          for (const [uF, iF] of FF.hiddenWatersGlimpses) {
            var AF;
            const FF = null !== (AF = sF.get(uF)) && void 0 !== AF ? AF : [];
            FF.push(iF), sF.set(uF, FF)
          }
          return {
            found: FF.hiddenWatersFound,
            total: FF.hiddenWatersTotal,
            aspect: IF / cF,
            pins: FF.hiddenWatersPins.map((FF => {
              let [cF, IF] = FF;
              return KF(cF, IF)
            })),
            islands: FF.hiddenWatersIslands.map((FF => {
              let [sF, AF, uF, iF] = FF;
              const {
                left: bF,
                top: oF
              } = KF(uF + 1, AF);
              return {
                left: bF,
                top: oF,
                width: (uF + 1 - sF) / cF,
                height: (iF + 1 - AF) / IF
              }
            })),
            glimpses: sF
          }
        }(FF), this.YG(this.snapshot)
      }
    }
    const hK = "skyblockDialogueView";
    class mK extends oF {
      constructor(FF, cF, IF, KF, sF) {
        super(FF, IF, KF), this.translate = cF, this.requestDialogue = sF, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = FF => {
          this.selection = {
            kind: "quest",
            questId: FF
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = FF => {
          this.selection = {
            kind: "character",
            npcId: FF
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      OG(FF) {
        this.received = !0, this.scripts = FF.questDialogueScripts, this.speakers = new Map(FF.questDialogueSpeakers.map((FF => [FF.dialogueSpeakerId, FF]))), this.emit()
      }
      setTranslator(FF) {
        this.translate = FF, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var FF;
        const cF = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...cF,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const IF = this.selection;
        if ("quest" === IF.kind) {
          const FF = this.scripts.find((FF => FF.dialogueQuestId === IF.questId));
          return {
            ...cF,
            characters: [],
            questFocus: IF.questId,
            conversations: FF ? [this.conversation(FF)] : []
          }
        }
        const KF = [];
        for (let AF = this.scripts.length - 1; AF >= 0; AF--) {
          const FF = this.scripts[AF].dialogueLines;
          for (let cF = FF.length - 1; cF >= 0; cF--) KF.includes(FF[cF].dialogueSpeakerId) || KF.push(FF[cF].dialogueSpeakerId)
        }
        const sF = null !== IF.npcId && KF.includes(IF.npcId) ? IF.npcId : null !== (FF = KF[0]) && void 0 !== FF ? FF : null;
        return {
          ...cF,
          characters: KF.map((FF => {
            var cF, IF;
            return {
              id: FF,
              styling: null !== (cF = null === (IF = this.speakers.get(FF)) || void 0 === IF ? void 0 : IF.dialogueSpeakerStyling) && void 0 !== cF ? cF : FF,
              selected: FF === sF
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((FF => FF.dialogueLines.some((FF => FF.dialogueSpeakerId === sF)))).map((FF => this.conversation(FF))).reverse()
        }
      }
      conversation(FF) {
        let cF = null;
        return {
          questId: FF.dialogueQuestId,
          questName: this.translate(FF.dialogueQuestNameKey),
          completed: FF.dialogueQuestCompleted,
          lines: FF.dialogueLines.map(((FF, IF) => {
            var KF;
            const sF = FF.dialogueSpeakerId === cF || null === (KF = this.speakers.get(FF.dialogueSpeakerId)) || void 0 === KF ? void 0 : KF.dialogueSpeakerStyling;
            return cF = FF.dialogueSpeakerId, {
              key: IF,
              display: {
                line: {
                  translationKey: FF.dialogueLineKey,
                  params: this.params(FF.dialogueLineParams)
                },
                speakerName: sF,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(FF) {
        if (void 0 !== FF) return Object.fromEntries(Object.entries(FF).map((FF => {
          let [cF, IF] = FF;
          return [cF, "string" === typeof IF ? IF : this.translate(IF.translationKey)]
        })))
      }
    }
    var nK = IF(718),
      ZK = IF(1467),
      jK = IF(120);
    const NK = "skyblockAutographsView";

    function wK(FF) {
      const cF = nK.n[FF];
      return {
        label: cF.chatTag.map((FF => FF.str)).join(""),
        icon: cF.icon,
        colour: cF.mainRGB
      }
    }
    class EK extends oF {
      constructor(FF) {
        let cF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = cF, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      OG(FF) {
        this.signatures = FF.autographSignatures, FF.autographOpen ? this.show() : this.emit()
      }
      setTranslator(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = cF, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var FF;
        const cF = null !== (FF = this.signatures) && void 0 !== FF ? FF : [],
          IF = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          KF = [...cF].sort(((FF, cF) => Number(null !== cF.autographRank) - Number(null !== FF.autographRank) || cF.autographSignedAtMs - FF.autographSignedAtMs)).map((FF => ({
            key: `${FF.autographSignedAtMs}|${FF.autographSignerName}`,
            name: (0, ZK.d)(FF.autographSignerName, !jK.featureFlags.canSeeRealPlayerNames),
            rank: null === FF.autographRank ? null : wK(FF.autographRank),
            signedOn: IF.format(FF.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: KF,
          total: KF.length,
          rankTotal: KF.filter((FF => null !== FF.rank)).length
        }
      }
    }
    const gK = "skyblockHudView",
      WK = () => {},
      vK = {
        getItem: () => null,
        setItem: WK,
        removeItem: WK
      };
    class Fs {
      constructor(FF) {
        let {
          translate: cF,
          translateWithIcons: IF,
          setMenuOpen: KF = WK,
          dismissMenu: sF = () => {
            KF(!1)
          },
          publishSkills: AF = WK,
          publishQuests: uF = WK,
          publishQuestNotification: iF = WK,
          publishDungeons: bF = WK,
          publishCollections: oF = WK,
          publishMap: rF = WK,
          publishHud: kF = WK,
          publishPortalTransit: QF = WK,
          publishDailyReward: YF = WK,
          publishMailbox: zF = WK,
          publishQuestGraph: BF = WK,
          publishForge: JF = WK,
          publishSmuggler: SF = WK,
          publishKeepersChair: VF = WK,
          publishReachLog: tF = WK,
          publishLampLight: RF = WK,
          publishMagmaward: fF = WK,
          publishGlowtide: MF = WK,
          publishGlowMeter: eF = WK,
          publishHushWait: DF = WK,
          publishPassage: LF = WK,
          publishTideCharts: CF = WK,
          publishRegulars: xF = WK,
          publishHiddenWaters: aF = WK,
          publishDialogue: qF = WK,
          publishAutographs: PF = WK,
          isLoadingScreenUp: TF = () => !1,
          onDailyRewardCoinLanded: dF = WK,
          onDailyRewardStarted: XF = WK,
          onDailyRewardFinished: yF = WK,
          onDailyRewardItemLanded: lF = WK,
          onMailboxStarted: HF = WK,
          journeyStorage: OF = vK,
          requestTracking: UF = WK,
          requestTravel: hF = WK,
          requestDungeonEnter: mF = WK,
          requestQuestJump: nF = WK,
          requestQuestArrive: ZF = WK,
          requestForge: jF = WK,
          requestSmuggle: NF = WK,
          requestKeepersChairAim: wF = WK,
          requestReachLogOpen: EF = WK,
          requestLampLight: gF = WK,
          requestDialogue: WF = WK
        } = FF;
        this.navigation = void 0, this.map = void 0, this.compass = new pF, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = FF => FF, this.close = () => {
          for (const FF of this.panels) FF.close()
        }, this.setMenuOpen = KF, this.publishHud = kF, this.portalTransit = new RI(QF, OF), this.magmaward = new VK(fF), this.glowtide = new RK(MF), this.glowMeter = new fK(eF), this.hushWait = new eK(DF), this.dailyReward = new MI(YF, (() => TF() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (FF => {
          this.quests.setNotificationsHeld(FF)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), dF, XF, yF, lF);
        const vF = FF => {
          this.panels.some((FF => FF.isOpen())) || (FF ? sF() : this.setMenuOpen(!1))
        };
        this.skills = new hc(AF, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), cF, void 0, void 0, vF), this.quests = new Nc(uF, UF, cF, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, vF, iF), this.dungeons = new gc(bF, cF, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, vF, mF), this.collections = new SI(oF, cF, (() => {
          this.beforePanelOpen(this.collections)
        }), vF), this.map = new GF(rF, hF, cF, (() => {
          this.beforePanelOpen(this.map)
        }), vF), this.questGraph = new TI(BF, cF, (() => {
          this.beforePanelOpen(this.questGraph)
        }), vF, nF, ZF, OF), this.forge = new vI(JF, cF, (() => {
          this.beforePanelOpen(this.forge)
        }), vF, jF), this.smuggler = new IK(SF, cF, (() => {
          this.beforePanelOpen(this.smuggler)
        }), vF, NF), this.lampLight = new JK(RF, cF, gF), this.keepersChair = new oK(VF, cF, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (FF => {
          this.lampLight.onChairClosed(), vF(FF)
        }), wF), this.reachLog = new zK(tF, cF, (() => {
          this.beforePanelOpen(this.reachLog)
        }), vF, EF), this.passage = new iK(LF, cF, (() => {
          this.beforePanelOpen(this.passage)
        }), vF), this.tideCharts = new TK(CF, cF, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), vF), this.regulars = new HK(xF, cF, (() => {
          this.beforePanelOpen(this.regulars)
        }), (FF => {
          this.regulars.takeReturnToReachLog() && !FF && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), vF(FF)
        })), this.hiddenWaters = new UK(aF), this.dialogue = new mK(qF, cF, (() => {
          this.beforePanelOpen(this.dialogue)
        }), vF, WF), this.autographs = new EK(PF, (() => {
          this.beforePanelOpen(this.autographs)
        }), vF), this.mailbox = new CI(zF, (() => TF() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), HF), this.quests.translateWithIcons = null !== IF && void 0 !== IF ? IF : null, this.skills.onLevelUp = FF => {
          this.quests.notify(FF)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Oc(this.map, this.quests, this.compass, cF)
      }
      getHudSnapshot() {
        const FF = this.hudSnapshot,
          cF = this.dailyReward.getHeldCoins();
        return null === FF || cF <= 0 || !("hudPurseCoins" in FF) ? FF : {
          ...FF,
          hudPurseCoins: Math.max(0, FF.hudPurseCoins - cF)
        }
      }
      receiveHud(FF) {
        this.hudSnapshot = FF, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(FF) {
        this.setMenuOpen(!0);
        const cF = FF === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = FF;
        for (const IF of this.panels) IF === FF || cF && IF === this.reachLog || IF.close();
        this.openingPanel = null
      }
      setTranslator(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cF => this.resolveItemName(cF, FF);
        this.quests.translateWithIcons = null !== IF && void 0 !== IF ? IF : null, this.navigation.setTranslator(FF, cF), this.lampLight.setTranslator(FF, cF), this.mailbox.setItemName(KF);
        for (const sF of this.panels) sF.setTranslator(FF, cF, KF)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const FF of this.panels) FF.dispose()
      }
    }
    var cs = IF(1294),
      Is = IF.n(cs),
      Ks = IF(26),
      ss = IF(39651),
      As = IF(5187),
      us = IF(2441),
      is = IF(2249),
      bs = IF(36521),
      os = IF(1393),
      rs = IF(1710),
      Gs = IF(1490);

    function ks(FF) {
      let {
        controller: cF,
        minimap: IF,
        children: KF
      } = FF;
      const sF = (0, rs.g)(gK, cF.getHudSnapshot()),
        [AF, uF] = (0, MF.useState)(cF.skills.getSnapshot().overallLevel);
      (0, rs.e)(Uc, (FF => {
        uF(FF.overallLevel)
      }));
      const iF = (0, MF.useRef)(null);
      (0, rs.e)(fI, (FF => {
        ! function(FF, cF) {
          if (null === FF || "function" !== typeof FF.animate) return;
          const IF = cF ? 1.35 : 1.15;
          FF.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${IF})`
          }, {
            transform: "scale(1)"
          }], {
            duration: cF ? 320 : 160,
            easing: "ease-out"
          }), FF.classList.toggle("Receiving", !cF), cF && (FF.classList.remove("Shine"), FF.offsetWidth, FF.classList.add("Shine"))
        }(iF.current, FF)
      }));
      const {
        t: bF
      } = (0, os.F)(), {
        isTouchScreen: oF
      } = (0, Ks.n)(["isTouchScreen"]), [rF, GF] = (0, MF.useState)(null);
      return (0, As.i)(rF, ".SkyblockRightHud"), null !== sF || IF ? (0, Gs.jsx)(ss.i, {
        placement: "topRight",
        children: (0, Gs.jsxs)("div", {
          className: Is()("SkyblockRightHud", {
            TouchScreen: oF
          }),
          children: [IF, null !== sF && (0, Gs.jsxs)("div", {
            ref: GF,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in sF ? (0, Gs.jsx)("div", {
              className: "SkyblockHudHelp",
              children: sF.hudHelpText
            }) : (0, Gs.jsxs)(Gs.Fragment, {
              children: [(0, Gs.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Gs.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Gs.jsx)("strong", {
                    style: {
                      color: kF.M.cyanUiText
                    },
                    children: bF(sF.hudZoneNameKey)
                  }), null !== AF && (0, Gs.jsx)("span", {
                    style: {
                      color: kF.M.goldUiText
                    },
                    children: bF("skyblockGame:level", {
                      level: (0, bs.e)(AF)
                    })
                  })]
                }), (0, Gs.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: iF,
                  children: [(0, Gs.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Gs.jsx)(us.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, bs.e)(sF.hudPurseCoins)]
                })]
              }), sF.hudClockText.length > 0 && (0, Gs.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Gs.jsx)(is.d, {
                  text: sF.hudClockText
                })
              })]
            }), KF, "hudZoneNameKey" in sF && (0, Gs.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Qs = IF(41584);

    function Ys(FF) {
      let {
        controller: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)();
      return (0, Gs.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: cF.display.mountPlayer,
        title: IF("skyblockGame:mapYouAreHere"),
        children: (0, Gs.jsx)(Qs.d, {
          icon: "player"
        })
      })
    }
    const zs = IF(41591),
      Bs = Object.fromEntries(zs.keys().map((FF => [FF.replace(/^\.\/(.*)\.png$/, "$1"), zs(FF)])));

    function Ss(FF, cF) {
      var IF;
      return null !== (IF = Bs[FF]) && void 0 !== IF ? IF : Bs[cF]
    }

    function Vs(FF) {
      let {
        imageKey: cF,
        fallbackImageKey: IF,
        geometryKey: KF,
        alt: sF,
        className: AF
      } = FF;
      const [uF, iF] = (0, MF.useState)((() => function(FF, cF) {
        return [{
          id: 0,
          imageKey: FF,
          geometryKey: cF,
          phase: "shown"
        }]
      }(cF, KF))), bF = function(FF, cF, IF) {
        const KF = FF[FF.length - 1];
        if (KF.imageKey === cF && KF.geometryKey === IF) return FF;
        const sF = {
          id: KF.id + 1,
          imageKey: cF,
          geometryKey: IF,
          phase: "entering"
        };
        return KF.geometryKey === IF ? [{
          ...KF,
          phase: "leaving"
        }, sF] : [sF]
      }(uF, cF, KF);
      return bF !== uF && iF(bF), (0, Gs.jsx)(Gs.Fragment, {
        children: bF.map((FF => (0, Gs.jsx)("img", {
          className: Is()("SkyblockMapTerrainImage", AF, {
            Entering: "entering" === FF.phase,
            Leaving: "leaving" === FF.phase
          }),
          src: Ss(FF.imageKey, IF),
          alt: "leaving" === FF.phase ? "" : sF,
          onAnimationEnd: () => {
            iF((cF => function(FF, cF) {
              return FF.flatMap((FF => FF.id !== cF ? [FF] : "leaving" === FF.phase ? [] : [{
                ...FF,
                phase: "shown"
              }]))
            }(cF, FF.id)))
          }
        }, FF.id)))
      })
    }
    var ts = IF(5858),
      Rs = IF(1714);

    function ps(FF) {
      if ("Tab" !== FF.key) return;
      const cF = Array.from(FF.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        IF = cF.indexOf(document.activeElement);
      var KF;
      if (FF.shiftKey && IF <= 0) FF.preventDefault(), null === (KF = cF.at(-1)) || void 0 === KF || KF.focus();
      else if (!FF.shiftKey && (-1 === IF || IF === cF.length - 1)) {
        var sF;
        FF.preventDefault(), null === (sF = cF[0]) || void 0 === sF || sF.focus()
      }
    }

    function fs() {
      const FF = (0, MF.useRef)(null);
      return (0, MF.useCallback)((cF => {
        var IF;
        cF ? (FF.current = document.activeElement, cF.focus()) : null === (IF = FF.current) || void 0 === IF || IF.focus()
      }), [])
    }

    function Ms(FF) {
      let {
        percent: cF,
        label: IF,
        levelUpToken: KF,
        colour: sF
      } = FF;
      return (0, Gs.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": IF,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": cF,
        "aria-valuetext": IF,
        children: [(0, Gs.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${cF/100})`
          }
        }), null !== KF && void 0 !== KF && (0, Gs.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": sF
          }
        }, KF)]
      })
    }

    function es(FF) {
      let {
        mount: cF
      } = FF;
      return (0, Gs.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: cF,
        hidden: !0,
        children: (0, Gs.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Gs.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Gs.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Ds(FF, cF, IF, KF) {
      (0, MF.useLayoutEffect)((() => {
        const sF = FF.current;
        if (!IF || null === cF || void 0 === cF || !cF.local || !sF) return;
        const AF = Array.from(sF.querySelectorAll(".SkyblockMapNode")),
          uF = [...cF.points, ...cF.portals],
          iF = () => {
            const FF = sF.clientWidth,
              IF = sF.clientHeight,
              iF = AF.map(((sF, AF) => {
                const iF = uF[AF];
                return {
                  id: iF.id,
                  portal: AF >= cF.points.length,
                  x: iF.position[0] * FF / 100,
                  y: iF.position[1] * IF / 100,
                  width: sF.offsetWidth / KF,
                  height: sF.offsetHeight / KF
                }
              })),
              bF = new Map(uF.map(((FF, cF) => [FF.id, AF[cF]])));
            for (const cF of function(FF, cF, IF) {
                const KF = [],
                  sF = [...FF].sort(((FF, cF) => Number(cF.portal) - Number(FF.portal) || FF.id.localeCompare(cF.id)));
                for (const AF of sF) {
                  const FF = FF => Math.max(AF.width / 2, Math.min(cF - AF.width / 2, FF)),
                    sF = FF => Math.max(AF.height / 2, Math.min(IF - AF.height / 2, FF)),
                    uF = [FF(AF.x)],
                    iF = [sF(AF.y)];
                  for (const cF of KF) uF.push(FF(cF.x - (cF.width + AF.width) / 2 - 4), FF(cF.x + (cF.width + AF.width) / 2 + 4)), iF.push(sF(cF.y - (cF.height + AF.height) / 2 - 4), sF(cF.y + (cF.height + AF.height) / 2 + 4));
                  let bF = {
                      ...AF,
                      x: uF[0],
                      y: iF[0]
                    },
                    oF = 1 / 0,
                    rF = 1 / 0;
                  for (const cF of new Set(uF))
                    for (const FF of new Set(iF)) {
                      let IF = 0;
                      for (const uF of KF) IF += Math.max(0, (AF.width + uF.width) / 2 + 4 - Math.abs(cF - uF.x)) * Math.max(0, (AF.height + uF.height) / 2 + 4 - Math.abs(FF - uF.y));
                      const sF = (cF - AF.x) ** 2 + (FF - AF.y) ** 2;
                      (IF < oF || IF === oF && sF < rF) && (bF = {
                        ...AF,
                        x: cF,
                        y: FF
                      }, oF = IF, rF = sF)
                    }
                  KF.push(bF)
                }
                return KF
              }(iF, FF, IF)) {
              const FF = bF.get(cF.id);
              FF.style.left = `${cF.x}px`, FF.style.top = `${cF.y}px`
            }
          };
        iF();
        const bF = new ResizeObserver(iF);
        bF.observe(sF);
        for (const FF of AF) bF.observe(FF);
        return () => {
          bF.disconnect()
        }
      }), [FF, cF, IF, KF])
    }
    var Ls = IF(41669),
      Cs = IF(41677);

    function xs(FF) {
      var cF, IF, KF, sF;
      let {
        controller: AF,
        navigation: uF
      } = FF;
      const iF = (0, rs.g)(rF, AF.getSnapshot()),
        {
          t: bF
        } = (0, os.F)(),
        oF = fs(),
        GF = iF.presentation,
        kF = (0, MF.useRef)(null),
        QF = (0, MF.useRef)(null),
        YF = Boolean(iF.open && (null === GF || void 0 === GF ? void 0 : GF.local) && GF.background),
        zF = (0, Ls.d)(kF, YF, `${iF.open}|${iF.tab}|${null===GF||void 0===GF||null===(cF=GF.background)||void 0===cF?void 0:cF.geometryKey}`, null !== (IF = null === GF || void 0 === GF || null === (KF = GF.background) || void 0 === KF ? void 0 : KF.ratio) && void 0 !== IF ? IF : 2);
      if (Ds(QF, GF, iF.open, zF.view.zoom), !GF || !iF.open) return null;
      const BF = GF.local ? GF.background : null,
        JF = {
          "--map-ratio": String(null !== (sF = null === BF || void 0 === BF ? void 0 : BF.ratio) && void 0 !== sF ? sF : 2),
          backgroundColor: null === BF || void 0 === BF ? void 0 : BF.colour
        },
        SF = {
          "--map-zoom": String(zF.view.zoom),
          transform: `translate(${100*zF.view.x}%, ${100*zF.view.y}%) scale(${zF.view.zoom})`
        };
      return (0, Gs.jsx)(ts.c, {
        show: iF.open,
        close: AF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: oF,
          onKeyDown: ps,
          children: [(0, Gs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Gs.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockMapTitle",
                children: bF("skyblockGame:map")
              }), GF.minimap && (0, Gs.jsx)("p", {
                children: GF.minimap.caption
              })]
            }), (0, Gs.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((FF => (0, Gs.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": FF === iF.tab ? "true" : void 0,
                className: Is()({
                  Selected: FF === iF.tab
                }),
                "aria-pressed": FF === iF.tab,
                onClick: () => {
                  AF.selectTab(FF)
                },
                children: bF("local" === FF ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, FF)))
            }), (0, Gs.jsx)(Rs.j, {
              padIgnore: !0,
              onClick: AF.dismiss
            })]
          }), (0, Gs.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, Gs.jsxs)("div", {
              ref: kF,
              className: Is()("SkyblockMapCanvas", {
                Local: GF.local,
                Overview: !GF.local,
                Zoomed: zF.view.zoom > 1
              }),
              style: JF,
              children: [(0, Gs.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: YF ? SF : void 0,
                children: (0, Gs.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: QF,
                  children: [BF && (0, Gs.jsx)(Vs, {
                    className: "SkyblockMapTerrain",
                    imageKey: BF.imageKey,
                    fallbackImageKey: BF.fallbackImageKey,
                    geometryKey: BF.geometryKey,
                    alt: BF.label
                  }), GF.local && (0, Gs.jsx)(es, {
                    mount: uF.display.mountMapSearchArea
                  }), !GF.local && (0, Gs.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: GF.connections.map((FF => (0, Gs.jsx)("line", {
                      className: Is()({
                        Explored: FF.explored
                      }),
                      x1: FF.start[0],
                      y1: FF.start[1],
                      x2: FF.end[0],
                      y2: FF.end[1]
                    }, FF.id)))
                  }), GF.points.map((FF => {
                    const cF = !GF.local && FF.thumbnail ? Bs[FF.thumbnail] : void 0;
                    return (0, Gs.jsxs)("div", {
                      className: Is()("SkyblockMapNode", {
                        Current: FF.current
                      }),
                      style: {
                        left: `${FF.position[0]}%`,
                        top: `${FF.position[1]}%`
                      },
                      children: [(0, Gs.jsxs)(Rs.e, {
                        className: Is()("SkyblockMapPin", {
                          Unknown: !FF.visited,
                          Current: FF.current
                        }),
                        disabled: iF.pending,
                        onClick: () => {
                          AF.travel(FF.travelKind, FF.travelId)
                        },
                        children: [cF && (0, Gs.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: cF,
                          alt: ""
                        }), !cF && (0, Gs.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Gs.jsx)(Qs.d, {
                            icon: FF.icon
                          })
                        }), (0, Gs.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: FF.name
                        })]
                      }), FF.current && (0, Gs.jsx)("span", {
                        className: Is()("SkyblockMapHereBadge", {
                          Above: FF.position[1] > 50
                        }),
                        children: bF("skyblockGame:mapYouAreHere")
                      })]
                    }, FF.id)
                  })), GF.portals.map((FF => (0, Gs.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${FF.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${FF.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Gs.jsxs)(Rs.e, {
                      className: "SkyblockMapPin",
                      disabled: iF.pending,
                      onClick: () => {
                        AF.travel(FF.travelKind, FF.travelId)
                      },
                      children: [(0, Gs.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: FF.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Gs.jsx)(Qs.d, {
                          icon: FF.icon
                        })
                      }), (0, Gs.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: FF.name
                      })]
                    })
                  }, FF.id))), GF.local && (0, Gs.jsx)(Ys, {
                    controller: uF
                  })]
                })
              }), YF && (0, Gs.jsx)(Cs.c, {
                zoom: zF,
                zoomInLabel: bF("skyblockGame:mapZoomIn"),
                zoomOutLabel: bF("skyblockGame:mapZoomOut")
              }), (0, Gs.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: iF.feedback
              })]
            })
          }), (0, Gs.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [GF.progress && (0, Gs.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Gs.jsx)("span", {
                children: GF.progress
              }), (0, Gs.jsx)(Ms, {
                percent: GF.percent,
                label: GF.progress
              })]
            }), GF.noLandmarks && (0, Gs.jsx)("span", {
              children: bF("skyblockGame:mapNoLandmarks")
            }), GF.canTravel && (0, Gs.jsx)("span", {
              className: "SkyblockMapHint",
              children: bF("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function as(FF) {
      let {
        view: cF,
        controller: IF,
        navigation: KF
      } = FF;
      const {
        t: sF
      } = (0, os.F)(), {
        isTouchScreen: AF
      } = (0, Ks.n)(["isTouchScreen"]);
      return (0, Gs.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": sF("skyblockGame:mapLocal"),
        children: [AF && (0, Gs.jsx)(Rs.e, {
          className: "SkyblockMinimapOpen",
          onClick: IF.showLocal,
          children: sF("skyblockGame:map")
        }), (0, Gs.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: cF.colour
          },
          children: [(0, Gs.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: KF.display.mountTerrain,
            style: {
              width: cF.width,
              height: cF.height
            },
            children: [(0, Gs.jsx)(Vs, {
              imageKey: cF.imageKey,
              fallbackImageKey: cF.fallbackImageKey,
              geometryKey: cF.geometryKey,
              alt: cF.label
            }), (0, Gs.jsx)(es, {
              mount: KF.display.mountMinimapSearchArea
            }), cF.markers.map((FF => (0, Gs.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${FF.position[0]}%`,
                top: `${FF.position[1]}%`,
                color: FF.colour
              },
              title: FF.name,
              children: (0, Gs.jsx)(Qs.d, {
                icon: FF.icon
              })
            }, FF.id)))]
          }), (0, Gs.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: sF("skyblockGame:mapYouAreHere"),
            children: (0, Gs.jsx)(Qs.d, {
              icon: "player"
            })
          })]
        }), (0, Gs.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: cF.caption
        })]
      })
    }

    function qs(FF) {
      let {
        controller: cF
      } = FF;
      return (0, Gs.jsxs)("div", {
        className: "SkyblockCompass",
        ref: cF.display.mountCompass,
        children: [(0, Gs.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Gs.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Gs.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Ps(FF) {
      let {
        controller: cF,
        surface: IF
      } = FF;
      const {
        t: KF
      } = (0, os.F)(), sF = (0, rs.g)(Uc, cF.getSnapshot()), AF = fs();
      return sF.enabled ? (0, Gs.jsxs)(Gs.Fragment, {
        children: ["hud" === IF && (0, Gs.jsx)(ss.i, {
          placement: "statBars",
          children: sF.hud && (0, Gs.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": sF.hud.colour
            },
            children: [(0, Gs.jsx)(Ms, {
              percent: sF.hud.skill.percent,
              label: sF.hud.skill.xp,
              levelUpToken: sF.hud.levelUpToken,
              colour: sF.hud.colour
            }), (0, Gs.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Gs.jsxs)("span", {
                children: [sF.hud.skill.label, " \xb7 ", sF.hud.skill.level]
              }), (0, Gs.jsx)("span", {
                children: sF.hud.gain
              })]
            })]
          })
        }), "hud" === IF && (0, Gs.jsx)(ss.i, {
          children: sF.hud && (0, Gs.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Gs.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Gs.jsx)("strong", {
                children: sF.hud.skill.label
              }), (0, Gs.jsx)("span", {
                children: sF.hud.gain
              })]
            }), (0, Gs.jsx)(Ms, {
              percent: sF.hud.skill.percent,
              label: sF.hud.skill.xp,
              levelUpToken: sF.hud.levelUpToken,
              colour: sF.hud.colour
            }), (0, Gs.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Gs.jsx)("span", {
                children: sF.hud.skill.level
              }), (0, Gs.jsx)("span", {
                children: sF.hud.skill.xp
              })]
            })]
          })
        }), "menu" === IF && (0, Gs.jsx)(ts.c, {
          show: sF.open,
          close: cF.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Gs.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: AF,
            onKeyDown: ps,
            children: [(0, Gs.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Gs.jsxs)("div", {
                children: [(0, Gs.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: KF("skyblockGame:skills")
                }), (0, Gs.jsx)("p", {
                  children: KF("skyblockGame:skillsIntro")
                })]
              }), (0, Gs.jsx)(Rs.j, {
                padIgnore: !0,
                onClick: cF.dismiss
              })]
            }), (0, Gs.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Gs.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: sF.skills.map((FF => (0, Gs.jsxs)(Rs.e, {
                  className: Is()("SkyblockSkillCard", {
                    Selected: FF.selected
                  }),
                  ariaPressed: FF.selected,
                  onClick: () => {
                    cF.select(FF.id)
                  },
                  children: [(0, Gs.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Gs.jsx)(us.c, {
                      itemName: FF.icon,
                      amount: 0
                    })
                  }), (0, Gs.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Gs.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Gs.jsx)("strong", {
                        children: FF.label
                      }), (0, Gs.jsx)("span", {
                        children: FF.level
                      })]
                    }), (0, Gs.jsx)(Ms, {
                      percent: FF.percent,
                      label: `${FF.label}: ${FF.xp}`
                    }), (0, Gs.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: FF.xp
                    })]
                  })]
                }, FF.id)))
              }), sF.detail && (0, Gs.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Gs.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Gs.jsx)(us.c, {
                    itemName: sF.detail.icon,
                    amount: 0
                  })
                }), (0, Gs.jsx)("h3", {
                  children: sF.detail.label
                }), (0, Gs.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: sF.detail.level
                }), (0, Gs.jsx)("p", {
                  children: sF.detail.description
                }), (0, Gs.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Gs.jsx)("strong", {
                    children: KF("skyblockGame:currentBenefit")
                  }), (0, Gs.jsx)("span", {
                    children: sF.detail.benefit
                  })]
                }), (0, Gs.jsx)(Ms, {
                  percent: sF.detail.percent,
                  label: sF.detail.xp
                }), (0, Gs.jsx)("p", {
                  children: sF.detail.xp
                }), (0, Gs.jsx)("h4", {
                  children: KF("skyblockGame:earnXp")
                }), (0, Gs.jsx)("ul", {
                  children: sF.detail.sources.map((FF => (0, Gs.jsx)("li", {
                    children: FF
                  }, FF)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ts = IF(1600),
      ds = IF(6544),
      Xs = IF(440);

    function ys(FF) {
      let {
        item: cF
      } = FF;
      return (0, Gs.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Gs.jsx)(us.c, {
          itemName: cF,
          amount: 0
        })
      })
    }

    function ls(FF) {
      let {
        name: cF,
        percent: IF,
        progress: KF
      } = FF;
      return (0, Gs.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Gs.jsx)(Ms, {
          percent: IF,
          label: `${(0,Xs.Cb)(cF)}: ${KF}`
        }), (0, Gs.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: KF
        })]
      })
    }

    function Hs(FF) {
      let {
        subquests: cF,
        showDescriptions: IF = !1
      } = FF;
      return (0, Gs.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: cF.map((FF => {
          const cF = IF && "completed" === FF.status,
            KF = (0, Gs.jsxs)("li", {
              className: Is()("SkyblockQuestStep", FF.status, {
                JustFinished: FF.justFinished,
                JustUnlocked: FF.justUnlocked
              }),
              tabIndex: cF ? 0 : void 0,
              children: [null !== FF.iconItem && (0, Gs.jsx)(ys, {
                item: FF.iconItem
              }), null === FF.iconItem && (0, Gs.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === FF.status ? "\u2713" : "skipped" === FF.status ? "\u2212" : "\u25cb"
              }), (0, Gs.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Gs.jsx)("strong", {
                  children: (0, Gs.jsx)(ds.e, {
                    text: FF.name
                  })
                }), IF && !cF && (0, Gs.jsx)("span", {
                  children: (0, Gs.jsx)(ds.e, {
                    text: FF.description
                  })
                }), null !== FF.barPercent && (0, Gs.jsx)(ls, {
                  name: FF.name,
                  percent: FF.barPercent,
                  progress: FF.progress
                }), null === FF.barPercent && !cF && (0, Gs.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: FF.statusLabel
                })]
              })]
            }, FF.id);
          return cF ? (0, Gs.jsx)(Ts.h, {
            delayShow: 200,
            tooltipInner: (0, Gs.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Gs.jsx)("span", {
                children: (0, Gs.jsx)(ds.e, {
                  text: FF.description
                })
              }), (0, Gs.jsx)("strong", {
                children: FF.statusLabel
              })]
            }),
            children: KF
          }, FF.id) : KF
        }))
      })
    }

    function Os(FF) {
      let {
        quest: cF,
        select: IF
      } = FF;
      const {
        t: KF
      } = (0, os.F)(), sF = cF.focusStep;
      return (0, Gs.jsxs)(Rs.e, {
        className: Is()("SkyblockQuestCard", {
          Selected: cF.selected,
          Tracked: cF.tracked
        }),
        onClick: () => {
          IF(cF.id)
        },
        children: [(0, Gs.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Gs.jsx)("strong", {
            children: (0, Gs.jsx)(ds.e, {
              text: cF.name
            })
          }), cF.tracked && (0, Gs.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: KF("skyblockGame:currentQuest")
          })]
        }), sF && (0, Gs.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== sF.iconItem && (0, Gs.jsx)(ys, {
            item: sF.iconItem
          }), (0, Gs.jsx)(ls, {
            name: sF.name,
            percent: sF.barPercent,
            progress: sF.progress
          })]
        }), (0, Gs.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: cF.progress
        })]
      })
    }

    function Us(FF) {
      let {
        controller: cF,
        surface: IF
      } = FF;
      const KF = (0, rs.g)(Zc, cF.getSnapshot()),
        {
          t: sF
        } = (0, os.F)(),
        AF = fs();
      return KF.enabled ? (0, Gs.jsxs)(Gs.Fragment, {
        children: ["hud" === IF && (0, Gs.jsx)(Gs.Fragment, {
          children: KF.tracked && (0, Gs.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: nc,
            children: (0, Gs.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [KF.trackedStepPulse > 0 && (0, Gs.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, KF.trackedStepPulse), (0, Gs.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: sF("skyblockGame:currentQuest")
              }), (0, Gs.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Gs.jsx)("strong", {
                  children: (0, Gs.jsx)(ds.e, {
                    text: KF.tracked.name
                  })
                }), null !== KF.tracked.clock && (0, Gs.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: KF.tracked.clock
                })]
              }), (0, Gs.jsx)(Hs, {
                subquests: KF.tracked.subquests
              })]
            })
          })
        }), "menu" === IF && (0, Gs.jsx)(ts.c, {
          show: KF.open,
          close: cF.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Gs.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: AF,
            onKeyDown: ps,
            children: [(0, Gs.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Gs.jsx)("div", {
                children: (0, Gs.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: sF("skyblockGame:quests")
                })
              }), (0, Gs.jsx)(Rs.j, {
                padIgnore: !0,
                onClick: cF.dismiss
              })]
            }), (0, Gs.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Gs.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Gs.jsx)("h3", {
                  children: sF("skyblockGame:current")
                }), 0 === KF.active.length && (0, Gs.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: sF("skyblockGame:noActiveQuests")
                }), KF.active.map((FF => (0, Gs.jsx)(Os, {
                  quest: FF,
                  select: cF.select
                }, FF.id))), (0, Gs.jsx)("h3", {
                  children: (0, Gs.jsxs)("button", {
                    type: "button",
                    className: Is()("SkyblockQuestSectionToggle", {
                      Expanded: KF.completedExpanded
                    }),
                    "aria-expanded": KF.completedExpanded,
                    onClick: cF.toggleCompleted,
                    children: [(0, Gs.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), sF("skyblockGame:completed"), (0, Gs.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: KF.completed.length
                    })]
                  })
                }), KF.completedExpanded && 0 === KF.completed.length && (0, Gs.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: sF("skyblockGame:noCompletedQuests")
                }), KF.completedExpanded && KF.completed.map((FF => (0, Gs.jsx)(Os, {
                  quest: FF,
                  select: cF.select
                }, FF.id)))]
              }), KF.detail && (0, Gs.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [KF.detail.completed && (0, Gs.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: sF("skyblockGame:completedQuest")
                }), (0, Gs.jsx)("h3", {
                  children: (0, Gs.jsx)(ds.e, {
                    text: KF.detail.name
                  })
                }), (0, Gs.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Gs.jsx)(ds.e, {
                    text: KF.detail.description
                  })
                }), (0, Gs.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [KF.detail.progress, null !== KF.detail.clock && (0, Gs.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: KF.detail.clock
                  })]
                }), (0, Gs.jsx)(Hs, {
                  subquests: KF.detail.subquests,
                  showDescriptions: !0
                }), KF.detail.tracked && (0, Gs.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: KF.detail.trackLabel
                }), !KF.detail.completed && !KF.detail.tracked && (0, Gs.jsx)(Rs.m, {
                  onClick: cF.trackSelected,
                  disabled: !KF.detail.canTrack,
                  children: KF.detail.trackLabel
                }), KF.detail.canViewDialogue && (0, Gs.jsx)(Rs.e, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: cF.viewDialogue,
                  children: sF("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var hs = IF(1625),
      ms = IF(4094);

    function ns(FF, cF, IF, KF, sF) {
      const AF = FF => "linear" === sF ? FF : {
          kF: sF,
          point: FF
        },
        uF = {};
      for (const [iF, bF] of KF)
        for (const [cF, IF] of Object.entries(FF(iF, bF, AF))) uF[cF] ??= {
          timeline: []
        }, uF[cF].timeline.push(IF);
      return {
        iF: cF,
        loop: IF,
        oF: uF
      }
    }
    const Zs = .547,
      Ns = .022,
      ws = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      Es = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function gs(FF, cF, IF) {
      const {
        drop: KF = 0,
        shift: sF = 0,
        torso: AF = 0,
        nod: uF = 0,
        tilt: iF = 0,
        legs: bF = [0, 0],
        arms: oF = 0,
        spread: rF = 0
      } = cF, GF = Zs * Math.cos(AF) - Ns * Math.sin(AF), kF = Zs * Math.sin(AF) + Ns * Math.cos(AF), QF = IF([0, -KF, sF]);
      return {
        LowerBody: {
          timeFraction: FF,
          position: QF,
          rotation: IF([0, 0, 0])
        },
        UpperBody: {
          timeFraction: FF,
          position: QF,
          rotation: IF([AF, 0, iF])
        },
        HeadMesh: {
          timeFraction: FF,
          position: IF([0, GF - Zs - KF, kF - Ns + sF]),
          rotation: IF([AF + uF, 0, iF])
        },
        LegLeftMesh: {
          timeFraction: FF,
          rotation: IF([bF[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: FF,
          rotation: IF([bF[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: FF,
          rotation: IF([oF, 0, rF])
        },
        ArmRightMesh: {
          timeFraction: FF,
          rotation: IF([oF, 0, -rF])
        }
      }
    }

    function Ws(FF, cF, IF) {
      return ns(gs, FF, cF, IF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function vs(FF) {
      return "number" === typeof FF ? [FF, FF] : FF
    }

    function FA(FF, cF, IF) {
      const {
        rise: KF = 0,
        shift: sF = 0,
        torso: AF = 0,
        twist: uF = 0,
        tilt: iF = 0,
        nod: bF = 0,
        cock: oF = 0,
        arms: rF = 0,
        spread: GF = 0
      } = cF, [kF, QF] = vs(rF), [YF, zF] = vs(GF);
      return {
        TorsoNode: {
          timeFraction: FF,
          position: IF([0, KF, sF]),
          rotation: IF([AF, uF, iF])
        },
        HeadMesh: {
          timeFraction: FF,
          rotation: IF([bF, 0, oF])
        },
        ArmLeftMesh: {
          timeFraction: FF,
          rotation: IF([kF, 0, YF])
        },
        ArmRightMesh: {
          timeFraction: FF,
          rotation: IF([QF, 0, -zF])
        }
      }
    }
    const cA = [1.0625, -1, 0];

    function IA(FF) {
      return "number" === typeof FF ? [FF, FF] : FF
    }

    function KA(FF, cF, IF) {
      const {
        drop: KF = 0,
        shift: sF = 0,
        torso: AF = 0,
        tilt: uF = 0,
        nod: iF = 0,
        cock: bF = 0,
        legs: oF = [0, 0],
        arms: rF = 0,
        spread: GF = 0
      } = cF, [kF, QF] = IA(rF), [YF, zF] = IA(GF), BF = -AF, JF = -uF, [SF, VF, tF] = function(FF, cF) {
        const [IF, KF, sF] = [-cA[0], cA[1], -cA[2]], AF = IF * Math.cos(cF) - KF * Math.sin(cF), uF = IF * Math.sin(cF) + KF * Math.cos(cF);
        return [AF - IF, -(uF * Math.cos(FF) - sF * Math.sin(FF) - KF), uF * Math.sin(FF) + sF * Math.cos(FF) - sF]
      }(BF, JF), RF = IF([0, -KF, sF]);
      return {
        TorsoNode: {
          timeFraction: FF,
          position: IF([SF, VF - KF, tF + sF]),
          rotation: IF([BF, 0, JF])
        },
        HeadMesh: {
          timeFraction: FF,
          rotation: IF([-iF, 0, -bF])
        },
        ArmLeftMesh: {
          timeFraction: FF,
          rotation: IF([-kF, 0, -YF])
        },
        ArmRightMesh: {
          timeFraction: FF,
          rotation: IF([-QF, 0, zF])
        },
        LegLeftMesh: {
          timeFraction: FF,
          position: RF,
          rotation: IF([-oF[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: FF,
          position: RF,
          rotation: IF([-oF[1], 0, 0])
        }
      }
    }
    var sA = IF(40133),
      AA = IF(41471),
      uA = IF(41680);

    function iA(FF, cF, IF) {
      var KF, sF;
      const AF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return FF + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - FF) * IF
        },
        [uF, iF] = null !== (KF = FF.legs) && void 0 !== KF ? KF : [0, 0],
        [bF, oF] = null !== (sF = cF.legs) && void 0 !== sF ? sF : [0, 0];
      return {
        drop: AF(FF.drop, cF.drop),
        shift: AF(FF.shift, cF.shift),
        torso: AF(FF.torso, cF.torso),
        nod: AF(FF.nod, cF.nod),
        tilt: AF(FF.tilt, cF.tilt),
        legs: [AF(uF, bF), AF(iF, oF)],
        arms: AF(FF.arms, cF.arms),
        spread: AF(FF.spread, cF.spread)
      }
    }
    const bA = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      oA = Ws(4400, !0, [
        [0, bA],
        [.16, {
          ...bA,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, bA],
        [.44, {
          ...bA,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, iA(bA, ws, .7)],
        [.66, iA(bA, ws, .78)],
        [.74, iA(bA, Es, .65)],
        [.86, {
          ...bA,
          drop: .14
        }],
        [1, bA]
      ], "catmull-rom-spline"),
      rA = {
        ...bA,
        drop: .14,
        torso: .3,
        spread: .4
      },
      GA = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      kA = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      QA = {
        caveGolem: oA,
        magmaGolem: Ws(3600, !0, [
          [0, rA],
          [.12, {
            ...rA,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...rA,
            tilt: -.08
          }],
          [.4, {
            ...rA,
            tilt: .06,
            drop: .11
          }],
          [.52, iA(rA, ws, .9)],
          [.62, iA(rA, Es, .8)],
          [.7, iA(rA, Es, .45)],
          [.78, iA(rA, Es, .85)],
          [.9, {
            ...rA,
            drop: .17
          }],
          [1, rA]
        ], "catmull-rom-spline"),
        frostWraith: function(FF, cF, IF) {
          return ns(FA, FF, cF, IF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, GA],
          [.14, {
            ...GA,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...GA,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...GA,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...GA,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...GA,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...GA,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...GA,
            rise: .16,
            tilt: -.04
          }],
          [1, GA]
        ], "catmull-rom-spline"),
        tikiTerror: function(FF, cF, IF) {
          return ns(KA, FF, cF, IF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, kA],
          [.16, {
            ...kA,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, kA],
          [.44, {
            ...kA,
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
            ...kA,
            drop: .1
          }],
          [1, kA]
        ], "catmull-rom-spline")
      },
      YA = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      zA = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      BA = Object.fromEntries(Object.entries(QA).map((FF => {
        let [cF, IF] = FF;
        return [cF, (0, uA.c)((0, sA.d)(IF), cF)]
      })));

    function JA(FF) {
      const cF = function(FF) {
        var cF;
        const IF = (0, AA.g)(FF).poseRig;
        return null !== (cF = zA[FF]) && void 0 !== cF ? cF : void 0 === IF ? null : YA[IF]
      }(FF);
      return null === cF ? null : BA[cF]
    }

    function SA(FF) {
      return {
        "--difficulty-colour": FF
      }
    }
    const VA = (0, MF.lazy)((() => (0, ms.d)(IF.e(248).then((() => IF(56368))), (FF => FF.MobPreview))));

    function tA(FF) {
      var cF, IF, KF;
      let {
        picker: sF,
        controller: AF
      } = FF;
      const {
        t: uF
      } = (0, os.F)(), iF = fs(), {
        page: bF
      } = sF;
      return (0, Gs.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: iF,
        onKeyDown: FF => {
          "ArrowLeft" === FF.key ? (FF.preventDefault(), FF.stopPropagation(), AF.previous()) : "ArrowRight" === FF.key ? (FF.preventDefault(), FF.stopPropagation(), AF.next()) : ps(FF)
        },
        style: SA(bF.colour),
        children: [(0, Gs.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Gs.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: sF.dungeonName
          }), (0, Gs.jsx)(Rs.j, {
            padIgnore: !0,
            onClick: AF.dismiss
          })]
        }), (0, Gs.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Gs.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Gs.jsx)(Rs.e, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !sF.canPrevious,
              onClick: AF.previous,
              children: (0, Gs.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Gs.jsx)(hs.b, {
                  name: "angle-up"
                })
              })
            }), (0, Gs.jsxs)("div", {
              className: Is()("SkyblockBossPickerBoss", {
                Locked: !bF.unlocked
              }),
              children: [null !== bF.bossMobType && (0, Gs.jsx)(MF.Suspense, {
                fallback: (0, Gs.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Gs.jsx)(VA, {
                  className: "SkyblockBossPickerModel",
                  mobType: bF.bossMobType,
                  variation: bF.bossMobVariation,
                  animation: null !== (cF = JA(bF.bossMobType)) && void 0 !== cF ? cF : void 0
                })
              }), null === bF.bossMobType && (0, Gs.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Gs.jsx)(Rs.e, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !sF.canNext,
              onClick: AF.next,
              children: (0, Gs.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Gs.jsx)(hs.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Gs.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [bF.beaten && (0, Gs.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), bF.label]
            }), (0, Gs.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (IF = bF.bossName) && void 0 !== IF ? IF : "???"
            }), (0, Gs.jsxs)("span", {
              className: Is()("SkyblockBossPickerRecord", {
                Locked: null !== bF.lockedHint
              }),
              children: [null !== bF.lockedHintHighlight && (0, Gs.jsxs)(Gs.Fragment, {
                children: [bF.lockedHintHighlight.before, (0, Gs.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: SA(bF.lockedHintHighlight.colour),
                  children: [null !== bF.lockedHintHighlight.icon && (0, Gs.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Gs.jsx)(us.c, {
                      itemName: bF.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), bF.lockedHintHighlight.name]
                }), bF.lockedHintHighlight.after]
              }), null === bF.lockedHintHighlight && (null !== (KF = bF.lockedHint) && void 0 !== KF ? KF : bF.summary)]
            })]
          }), (0, Gs.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: sF.pages.map((FF => (0, Gs.jsx)("span", {
              className: Is()("SkyblockBossPickerDot", {
                Current: FF.current,
                Locked: !FF.unlocked
              }),
              style: SA(FF.colour)
            }, FF.difficulty)))
          }), (0, Gs.jsx)(Rs.p, {
            className: "SkyblockBossPickerFight",
            disabled: !bF.unlocked,
            onClick: AF.enter,
            children: uF("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function RA(FF) {
      let {
        dungeon: cF,
        select: IF
      } = FF;
      return (0, Gs.jsxs)(Rs.e, {
        className: Is()("SkyblockDungeonCard", {
          Selected: cF.selected
        }),
        onClick: () => {
          IF(cF.id)
        },
        children: [(0, Gs.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Gs.jsx)("strong", {
            children: cF.name
          }), (0, Gs.jsx)("span", {
            children: cF.beatenSummary
          })]
        }), (0, Gs.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: cF.difficulties.map((FF => (0, Gs.jsxs)("span", {
            className: Is()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: FF.beaten
            }),
            style: SA(FF.colour),
            title: FF.summary,
            children: [FF.beaten && (0, Gs.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), FF.label]
          }, FF.difficulty)))
        })]
      })
    }

    function pA(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(Ec, cF.getSnapshot()),
        {
          t: KF
        } = (0, os.F)(),
        sF = fs();
      return IF.enabled ? (0, Gs.jsxs)(ts.c, {
        show: IF.open,
        close: cF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [IF.picker && (0, Gs.jsx)(tA, {
          picker: IF.picker,
          controller: cF
        }), !IF.picker && (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: sF,
          onKeyDown: ps,
          children: [(0, Gs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: KF("skyblockGame:dungeons")
              }), (0, Gs.jsx)("p", {
                children: KF("skyblockGame:dungeonsIntro")
              })]
            }), (0, Gs.jsx)(Rs.j, {
              padIgnore: !0,
              onClick: cF.dismiss
            })]
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Gs.jsx)("div", {
              className: "SkyblockDungeonList",
              children: IF.dungeons.map((FF => (0, Gs.jsx)(RA, {
                dungeon: FF,
                select: cF.select
              }, FF.id)))
            }), IF.detail && (0, Gs.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Gs.jsx)("h3", {
                children: IF.detail.name
              }), (0, Gs.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: IF.detail.difficulties.map((FF => (0, Gs.jsxs)("li", {
                  className: Is()("SkyblockDungeonRecord", {
                    Beaten: FF.beaten
                  }),
                  children: [(0, Gs.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: SA(FF.colour),
                    children: [FF.beaten && (0, Gs.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), FF.label]
                  }), (0, Gs.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: FF.summary
                  })]
                }, FF.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function fA(FF) {
      let {
        collection: cF,
        select: IF
      } = FF;
      return (0, Gs.jsxs)(Rs.e, {
        className: Is()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: cF.selected,
          Locked: cF.locked
        }),
        ariaPressed: cF.selected,
        onClick: () => {
          IF(cF.id)
        },
        children: [(0, Gs.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Gs.jsx)(us.c, {
            itemName: cF.icon,
            amount: 0
          })
        }), (0, Gs.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Gs.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Gs.jsx)("strong", {
              children: cF.name
            }), (0, Gs.jsx)("span", {
              children: cF.tier
            })]
          }), (0, Gs.jsx)(Ms, {
            percent: cF.percent,
            label: `${cF.name}: ${cF.progress}`
          }), (0, Gs.jsx)("span", {
            className: "SkyblockSkillXp",
            children: cF.progress
          })]
        })]
      })
    }

    function MA(FF) {
      let {
        collection: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)();
      return (0, Gs.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Gs.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Gs.jsx)(us.c, {
            itemName: cF.icon,
            amount: 0
          })
        }), (0, Gs.jsx)("h3", {
          children: cF.name
        }), (0, Gs.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: cF.tier
        }), (0, Gs.jsx)("p", {
          children: cF.locked ? IF("skyblockGame:collectionLocked") : cF.count
        }), null !== cF.nextReward && (0, Gs.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Gs.jsx)("strong", {
            children: IF("skyblockGame:collectionNextReward")
          }), (0, Gs.jsx)("span", {
            children: cF.nextReward
          })]
        }), (0, Gs.jsx)(Ms, {
          percent: cF.percent,
          label: cF.progress
        }), (0, Gs.jsx)("p", {
          children: cF.progress
        })]
      })
    }

    function eA(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(JI, cF.getSnapshot()),
        {
          t: KF
        } = (0, os.F)(),
        sF = fs();
      return IF.enabled ? (0, Gs.jsx)(ts.c, {
        show: IF.open,
        close: cF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: sF,
          onKeyDown: ps,
          children: [(0, Gs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: KF("skyblockGame:collections")
              }), (0, Gs.jsxs)("p", {
                children: [KF("skyblockGame:collectionsIntro"), " ", IF.tiersUnlocked]
              })]
            }), (0, Gs.jsx)(Rs.j, {
              padIgnore: !0,
              onClick: cF.dismiss
            })]
          }), (0, Gs.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: IF.categories.map((FF => (0, Gs.jsxs)(Rs.e, {
              className: Is()("SkyblockCollectionCategory", {
                Selected: FF.selected
              }),
              ariaPressed: FF.selected,
              padTabSelected: FF.selected,
              onClick: () => {
                cF.selectCategory(FF.id)
              },
              children: [(0, Gs.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Gs.jsx)(us.c, {
                  itemName: FF.icon,
                  amount: 0
                })
              }), (0, Gs.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Gs.jsx)("strong", {
                  children: FF.label
                }), (0, Gs.jsx)("span", {
                  children: FF.tiers
                })]
              })]
            }, FF.id)))
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, Gs.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: IF.collections.map((FF => (0, Gs.jsx)(fA, {
                collection: FF,
                select: cF.select
              }, FF.id)))
            }), IF.detail && (0, Gs.jsx)(MA, {
              collection: IF.detail
            })]
          })]
        })
      }) : null
    }
    const DA = ["completed", "active", "available", "locked"],
      LA = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function CA(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(xI, cF.getSnapshot()),
        {
          t: KF
        } = (0, os.F)(),
        sF = fs();
      return IF.enabled ? (0, Gs.jsx)(ts.c, {
        show: IF.open,
        close: cF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: sF,
          onKeyDown: ps,
          children: [(0, Gs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: KF("skyblockDevQuests:title")
              }), (0, Gs.jsx)("p", {
                children: KF("skyblockDevQuests:intro")
              })]
            }), (0, Gs.jsx)(Rs.j, {
              onClick: cF.dismiss
            })]
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [DA.map((FF => (0, Gs.jsx)("span", {
              className: Is()("SkyblockQuestGraphLegendState", FF),
              children: KF(`skyblockDevQuests:state_${FF}`)
            }, FF))), LA.map((FF => (0, Gs.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Gs.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Gs.jsx)("line", {
                  className: Is()("SkyblockQuestGraphEdge", FF),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), KF(`skyblockDevQuests:edge_${FF}`)]
            }, FF)))]
          }), (0, Gs.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Gs.jsxs)("div", {
              className: Is()("SkyblockQuestGraphCanvas", {
                Planning: IF.planning
              }),
              style: {
                width: IF.width,
                height: IF.height
              },
              children: [(0, Gs.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: IF.width,
                height: IF.height,
                "aria-hidden": "true",
                children: [(0, Gs.jsx)("defs", {
                  children: (0, Gs.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Gs.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), IF.edges.map((FF => (0, Gs.jsx)("path", {
                  className: Is()("SkyblockQuestGraphEdge", FF.kind, {
                    InPlan: FF.inPlan
                  }),
                  d: FF.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, FF.key)))]
              }), IF.nodes.map((FF => (0, Gs.jsxs)("button", {
                type: "button",
                className: Is()("SkyblockQuestGraphNode", FF.state, {
                  InPlan: FF.inPlan,
                  Hovered: FF.hovered
                }),
                style: {
                  left: FF.left,
                  top: FF.top,
                  width: 190,
                  height: 52
                },
                title: FF.id,
                onMouseEnter: () => {
                  cF.hover(FF.id)
                },
                onMouseLeave: () => {
                  cF.hover(null)
                },
                onFocus: () => {
                  cF.hover(FF.id)
                },
                onBlur: () => {
                  cF.hover(null)
                },
                onClick: () => {
                  cF.jump(FF.id)
                },
                children: [(0, Gs.jsx)("strong", {
                  children: FF.name
                }), (0, Gs.jsx)("span", {
                  children: FF.detail
                })]
              }, FF.id)))]
            })
          })]
        })
      }) : null
    }
    const xA = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      aA = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${mI}ms`,
        "--forge-duration": "2150ms"
      },
      qA = Array.from({
        length: 18
      }, ((FF, cF) => ({
        "--ember-left": `${(4+92*(.618034*cF%1)).toFixed(1)}%`,
        "--ember-size": 3 + cF % 3 * 2 + "px",
        "--ember-drift": 14 * (cF % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*cF%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*cF%8).toFixed(2)}s`
      })));

    function PA(FF) {
      if (FF.style.removeProperty("--part-size"), null === FF.parentElement || "wrap" === getComputedStyle(FF.parentElement).flexWrap) return;
      const cF = [...FF.children],
        IF = getComputedStyle(FF),
        KF = parseFloat(IF.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        sF = (FF.clientHeight - parseFloat(IF.rowGap) * (cF.length - 1)) / cF.length,
        AF = cF.map((FF => {
          const cF = getComputedStyle(FF),
            IF = FF.querySelector("h3"),
            AF = FF.querySelector(".SkyblockForgeParts");
          if (null === IF || null === AF) return KF;
          const uF = sF - parseFloat(cF.paddingTop) - parseFloat(cF.paddingBottom) - IF.offsetHeight - parseFloat(getComputedStyle(IF).marginBottom),
            iF = parseFloat(getComputedStyle(AF).columnGap),
            bF = AF.children.length;
          let oF = 0;
          for (let KF = 1; KF <= bF; KF++) {
            const FF = Math.ceil(bF / KF);
            oF = Math.max(oF, Math.min((AF.clientWidth - iF * (KF - 1)) / KF, (uF - iF * (FF - 1)) / FF))
          }
          return oF
        }));
      FF.style.setProperty("--part-size", `${Math.floor(Math.max(KF,Math.min(...AF)))}px`)
    }

    function TA(FF) {
      var cF, IF, KF, sF, AF;
      let {
        controller: uF
      } = FF;
      const iF = (0, rs.g)(gI, uF.getSnapshot()),
        {
          t: bF
        } = (0, os.F)(),
        oF = fs(),
        rF = function() {
          const FF = (0, MF.useRef)(null),
            cF = (0, MF.useRef)(null);
          return (0, MF.useLayoutEffect)((() => {
            null !== FF.current && PA(FF.current)
          })), (0, MF.useCallback)((IF => {
            var KF;
            null === (KF = cF.current) || void 0 === KF || KF.disconnect(), cF.current = null, FF.current = IF, null !== IF && (cF.current = new ResizeObserver((() => {
              PA(IF)
            })), cF.current.observe(IF))
          }), [])
        }(),
        GF = function(FF) {
          const cF = (0, MF.useRef)(null);
          return (0, MF.useLayoutEffect)((() => {
            const FF = cF.current;
            if (null !== FF) {
              FF.style.removeProperty("font-size");
              for (let cF = 1.7; cF > 1.1 && FF.scrollWidth > FF.clientWidth; cF -= .1) FF.style.fontSize = cF - .1 + "rem"
            }
          }), [FF]), (0, MF.useCallback)((FF => {
            cF.current = FF
          }), [])
        }(null === (cF = iF.preview) || void 0 === cF ? void 0 : cF.name),
        QF = (0, MF.useRef)(null),
        YF = (0, MF.useRef)({}),
        zF = iF.forging,
        BF = null !== (IF = null === zF || void 0 === zF ? void 0 : zF.preview.tier) && void 0 !== IF ? IF : 0,
        JF = null !== (KF = null === zF || void 0 === zF ? void 0 : zF.preview.named) && void 0 !== KF && KF,
        SF = (0, MF.useMemo)((() => {
          return null === zF ? null : {
            flames: (FF = BF, cF = JF, Array.from({
              length: 26 + 6 * FF + (cF ? 20 : 0)
            }, ((FF, cF) => {
              const IF = cF < 6,
                KF = Math.random() * Math.PI * 2,
                sF = IF ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                AF = Math.cos(KF) * sF,
                uF = Math.sin(KF) * sF - 2 - 3 * Math.random(),
                iF = Math.random(),
                [bF, oF, rF] = IF ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : iF < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : iF < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [iF < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": bF,
                "--x0": `${(.15*AF).toFixed(2)}rem`,
                "--y0": `${(.15*uF).toFixed(2)}rem`,
                "--x": `${AF.toFixed(2)}rem`,
                "--y": `${uF.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${oF.toFixed(2)}rem`,
                "--duration": `${Math.round(rF)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: jI(BF, JF)
          };
          var FF, cF
        }), [null === zF || void 0 === zF ? void 0 : zF.id]);
      if (!iF.enabled) return null;
      const VF = iF.preview,
        tF = iF.arriving,
        RF = null !== tF && !tF.sameSword,
        pF = null !== VF && (0, Gs.jsx)(us.c, {
          itemName: VF.baseSword,
          amount: 0,
          enchantmentTier: VF.enchantmentTier
        });
      return (0, Gs.jsx)(ts.c, {
        show: iF.open,
        close: uF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: oF,
          onKeyDown: ps,
          children: [(0, Gs.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: qA.map(((FF, cF) => (0, Gs.jsx)("span", {
              style: FF
            }, cF)))
          }), (0, Gs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: bF("skyblockGame:forgeTitle")
              }), (0, Gs.jsx)("p", {
                children: bF("skyblockGame:forgeIntro")
              })]
            }), (0, Gs.jsx)(Rs.j, {
              onClick: uF.dismiss
            })]
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Gs.jsx)("div", {
              ref: rF,
              className: Is()("SkyblockForgeSlots", {
                Locked: null !== zF
              }),
              children: iF.slots.map((FF => (0, Gs.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Gs.jsx)("h3", {
                  children: FF.label
                }), (0, Gs.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: FF.parts.map((cF => (0, Gs.jsx)("button", {
                    type: "button",
                    className: Is()("SkyblockForgePart", {
                      Selected: cF.selected,
                      Missing: cF.placeholder
                    }),
                    disabled: cF.placeholder,
                    title: cF.placeholder ? bF("skyblockGame:forgePickParts") : cF.itemName,
                    "aria-pressed": cF.selected,
                    onClick: () => {
                      uF.select(FF.kind, cF.material)
                    },
                    children: (0, Gs.jsx)(us.c, {
                      itemName: cF.itemName,
                      amount: cF.owned
                    })
                  }, cF.material)))
                })]
              }, FF.kind)))
            }), (0, Gs.jsxs)("div", {
              className: Is()("SkyblockForgeAnvil", {
                Named: null === VF || void 0 === VF ? void 0 : VF.named
              }),
              style: {
                "--tier": null === VF ? "transparent" : kF.yb[VF.enchantmentTier]
              },
              children: [(0, Gs.jsxs)("div", {
                className: Is()("SkyblockForgeAltar", {
                  Forging: null !== zF
                }),
                style: null === zF ? void 0 : aA,
                children: [(0, Gs.jsxs)("div", {
                  className: Is()("SkyblockForgeMount", {
                    Arrive: null !== tF
                  }),
                  children: [null === VF && (0, Gs.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Gs.jsx)(us.c, {
                      itemName: iF.unformedSword,
                      amount: 0
                    })
                  }), null !== VF && (0, Gs.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== VF && null === zF && (0, Gs.jsx)("div", {
                    ref: QF,
                    className: "SkyblockForgeFloat",
                    children: (0, Gs.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: pF
                    })
                  }), null !== VF && (0, Gs.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: ZI.map(((FF, cF) => (0, Gs.jsx)("span", {
                      className: Is()({
                        Rune: "" !== FF.rune
                      }),
                      style: FF.style,
                      children: FF.rune
                    }, cF)))
                  }), null !== zF && null !== SF && (0, Gs.jsxs)(Gs.Fragment, {
                    children: [(0, Gs.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Gs.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: SF.flames.map(((FF, cF) => (0, Gs.jsx)("span", {
                        style: FF
                      }, cF)))
                    }), (0, Gs.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: YF.current,
                      children: (0, Gs.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: pF
                      })
                    }), (0, Gs.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Gs.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (BF >= 4 || JF) && (0, Gs.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Gs.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: SF.sparks.map(((FF, cF) => (0, Gs.jsx)("span", {
                        style: FF
                      }, cF)))
                    }), (0, Gs.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Gs.jsx)("p", {
                  className: Is()("SkyblockForgeStatus", null === (sF = iF.status) || void 0 === sF ? void 0 : sF.tone),
                  children: null === (AF = iF.status) || void 0 === AF ? void 0 : AF.text
                })]
              }), null === VF && (0, Gs.jsx)("p", {
                className: Is()("SkyblockForgeName Waiting", {
                  ArriveText: RF
                }),
                children: bF(iF.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== VF && (0, Gs.jsx)("h3", {
                ref: GF,
                className: Is()("SkyblockForgeName", {
                  ArriveText: RF
                }),
                title: VF.name,
                children: VF.name
              }), (null === VF || void 0 === VF ? void 0 : VF.named) && (0, Gs.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: bF("skyblockGame:forgeSecret")
              }), (0, Gs.jsxs)(Rs.p, {
                className: "SkyblockForgeButton",
                disabled: !iF.canForge,
                title: null === VF ? void 0 : bF("skyblockGame:forgeCoalOwned", {
                  owned: String(iF.coalOwned)
                }),
                onClick: () => {
                  YF.current = function(FF) {
                    const cF = null === FF ? "none" : getComputedStyle(FF).transform,
                      IF = new DOMMatrixReadOnly("none" === cF ? void 0 : cF);
                    return {
                      "--settle-y": `${IF.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(IF.b,IF.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(QF.current), EI(), uF.forge(!(0, qc.b)())
                },
                children: [bF("skyblockGame:forgeButton"), null !== VF && (0, Gs.jsxs)("span", {
                  className: Is()("SkyblockForgeCost", {
                    Short: VF.coalShort
                  }),
                  children: [(0, Gs.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Gs.jsx)(us.c, {
                      itemName: dI.b,
                      amount: 0
                    })
                  }), VF.coalCost]
                })]
              })]
            }), (0, Gs.jsxs)("div", {
              className: Is()("SkyblockForgeDetails", {
                Named: null === VF || void 0 === VF ? void 0 : VF.named
              }),
              children: [(0, Gs.jsx)("p", {
                className: Is()("SkyblockForgeLore", {
                  ArriveText: RF
                }),
                title: null === VF || void 0 === VF ? void 0 : VF.lore,
                children: null === VF || void 0 === VF ? void 0 : VF.lore
              }), (0, Gs.jsxs)("dl", {
                className: Is()("SkyblockForgeStats", {
                  ArriveText: RF
                }),
                children: [null === VF && xA.map((FF => (0, Gs.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Gs.jsx)("dt", {
                    children: bF(FF)
                  }), (0, Gs.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, FF))), null === VF || void 0 === VF ? void 0 : VF.stats.map((FF => (0, Gs.jsxs)("div", {
                  className: Is()("SkyblockForgeStat", {
                    Better: FF.better
                  }),
                  children: [(0, Gs.jsx)("dt", {
                    children: FF.label
                  }), (0, Gs.jsx)("dd", {
                    children: FF.value
                  })]
                }, FF.label)))]
              }), (0, Gs.jsx)("ul", {
                className: Is()("SkyblockForgeEffects", {
                  ArriveText: RF
                }),
                children: null === VF || void 0 === VF ? void 0 : VF.effects.map((FF => (0, Gs.jsx)("li", {
                  children: FF
                }, FF)))
              })]
            })]
          })]
        })
      })
    }
    var dA = IF(41683);

    function XA(FF) {
      let {
        itemName: cF,
        amount: IF,
        owned: KF
      } = FF;
      return (0, Gs.jsxs)("span", {
        className: Is()("SmugglerPackPrice", {
          Short: IF > KF
        }),
        children: [(0, Gs.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, Gs.jsx)(us.c, {
            itemName: cF,
            amount: 0
          })
        }), (0, Gs.jsx)("span", {
          children: (0, bs.e)(IF)
        })]
      })
    }

    function yA(FF, cF) {
      return cF.justBought ? FF.justBought : cF.soldOut ? FF.soldOut : FF.buy
    }

    function lA(FF) {
      let {
        keys: cF,
        deal: IF,
        pending: KF,
        boughtCount: sF,
        onBuy: AF
      } = FF;
      const {
        t: uF
      } = (0, os.F)(), iF = function(FF) {
        return FF.prices.every((FF => {
          let {
            amount: cF,
            owned: IF
          } = FF;
          return cF <= IF
        }))
      }(IF);
      return (0, Gs.jsxs)("div", {
        className: Is()("SmugglerPackPocket", {
          Bought: IF.justBought,
          Unaffordable: !iF,
          SoldOut: IF.soldOut && !IF.justBought
        }),
        children: [(0, Gs.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, Gs.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, Gs.jsx)(us.c, {
            itemName: IF.itemName,
            amount: 0,
            enchantmentTier: IF.enchantmentTier
          }), IF.amount > 1 && (0, Gs.jsx)("span", {
            className: "SmugglerPackAmount",
            children: uF(cF.amount, {
              amount: IF.amount
            })
          })]
        }), (0, Gs.jsx)("h3", {
          children: IF.displayName
        }), (0, Gs.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, Gs.jsx)("div", {
            className: "SmugglerPackPrices",
            children: IF.prices.map((FF => (0, Gs.jsx)(XA, {
              ...FF
            }, FF.itemName)))
          }), (0, Gs.jsx)(Rs.e, {
            className: "SmugglerPackBuy",
            disabled: IF.soldOut || !iF || KF,
            onClick: () => {
              AF(IF.slot)
            },
            children: uF(yA(cF, IF))
          })]
        })]
      }, IF.justBought ? sF : 0)
    }

    function HA(FF) {
      let {
        keys: cF,
        open: IF,
        onDismiss: KF,
        wallet: sF,
        deals: AF,
        rotatesAtMs: uF,
        status: iF,
        pending: bF,
        boughtCount: oF,
        onBuy: rF,
        panelRef: GF,
        onKeyDown: kF
      } = FF;
      const {
        t: QF
      } = (0, os.F)(), YF = (0, dA.b)(cF, uF, IF);
      return (0, Gs.jsx)(ts.c, {
        show: IF,
        close: KF,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, Gs.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: GF,
          onKeyDown: kF,
          children: [(0, Gs.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, Gs.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, Gs.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "smugglerPackTitle",
                children: QF(cF.title)
              }), (0, Gs.jsx)("p", {
                children: QF(cF.intro)
              })]
            }), (0, Gs.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, Gs.jsx)("div", {
                className: "SmugglerPackWallet",
                children: sF.map((FF => {
                  let {
                    itemName: cF,
                    amount: IF
                  } = FF;
                  return (0, Gs.jsx)(XA, {
                    itemName: cF,
                    amount: IF,
                    owned: IF
                  }, cF)
                }))
              }), (0, Gs.jsx)(Rs.j, {
                onClick: KF
              })]
            })]
          }), (0, Gs.jsx)("div", {
            className: "SmugglerPackPockets",
            children: AF.map((FF => (0, Gs.jsx)(lA, {
              keys: cF,
              deal: FF,
              pending: bF,
              boughtCount: oF,
              onBuy: rF
            }, FF.slot)))
          }), (0, Gs.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, Gs.jsx)("span", {
              className: "SmugglerPackRotates",
              children: YF
            }), null !== iF && (0, Gs.jsx)("span", {
              className: Is()("SmugglerPackStatus", iF.tone),
              children: iF.text
            })]
          })]
        })
      })
    }
    const OA = "Doom Rivet",
      UA = "Doom Crest",
      hA = {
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

    function mA(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(FK, cF.getSnapshot()),
        KF = fs();
      return IF.enabled ? (0, Gs.jsx)(HA, {
        keys: hA,
        open: IF.open,
        onDismiss: cF.dismiss,
        wallet: [{
          itemName: OA,
          amount: IF.rivetsOwned
        }, {
          itemName: UA,
          amount: IF.crestsOwned
        }],
        deals: IF.deals.map((FF => ({
          ...FF,
          prices: [{
            itemName: OA,
            amount: FF.rivets,
            owned: IF.rivetsOwned
          }, {
            itemName: UA,
            amount: FF.crests,
            owned: IF.crestsOwned
          }].filter((FF => {
            let {
              amount: cF
            } = FF;
            return cF > 0
          }))
        }))),
        rotatesAtMs: IF.rotatesAtMs,
        status: IF.status,
        pending: IF.pending,
        boughtCount: IF.boughtCount,
        onBuy: cF.buy,
        panelRef: KF,
        onKeyDown: ps
      }) : null
    }

    function nA(FF) {
      let {
        phase: cF,
        className: IF
      } = FF;
      return (0, Gs.jsx)("span", {
        className: Is()("SkyblockMoon", `Moon-${cF}`, IF),
        "aria-hidden": "true"
      })
    }

    function ZA(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(KK, cF.getSnapshot()),
        {
          t: KF
        } = (0, os.F)();
      return IF.enabled ? (0, Gs.jsx)(ss.i, {
        placement: "statBars",
        children: (0, Gs.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Is()("SkyblockPassageChip", IF.open && "Open"),
          "aria-label": KF("skyblockGame:passageChipLabel", {
            phase: IF.phaseName
          }),
          title: KF("skyblockGame:passageChipLabel", {
            phase: IF.phaseName
          }),
          onMouseDown: FF => {
            FF.preventDefault()
          },
          onClick: cF.toggle,
          children: (0, Gs.jsx)(nA, {
            phase: IF.phase
          }, IF.phase)
        })
      }) : null
    }

    function jA(FF) {
      let {
        fish: cF
      } = FF;
      return (0, Gs.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Gs.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Gs.jsx)(us.c, {
            itemName: cF.itemName,
            amount: 0
          })
        }), (0, Gs.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: cF.displayName
          }), (0, Gs.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: cF.where
          })]
        })]
      })
    }

    function NA(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(KK, cF.getSnapshot()),
        {
          t: KF
        } = (0, os.F)(),
        sF = fs();
      return IF.enabled ? (0, Gs.jsx)(ts.c, {
        show: IF.open,
        close: cF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: sF,
          onKeyDown: ps,
          children: [(0, Gs.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Gs.jsx)(nA, {
              phase: IF.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: KF("skyblockGame:passageTitle")
              }), (0, Gs.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: IF.phaseName
              })]
            }), (0, Gs.jsx)(Rs.j, {
              padIgnore: !0,
              onClick: cF.dismiss
            })]
          }), (0, Gs.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: KF("skyblockGame:passageIntro")
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Gs.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Gs.jsx)("h3", {
                children: KF("skyblockGame:passageVisiting")
              }), (0, Gs.jsx)("ul", {
                className: "SkyblockPassageList",
                children: IF.visitors.map((FF => (0, Gs.jsx)(jA, {
                  fish: FF
                }, FF.itemName)))
              })]
            }), (0, Gs.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== IF.resting && (0, Gs.jsxs)(Gs.Fragment, {
                children: [(0, Gs.jsx)("h3", {
                  children: KF("skyblockGame:passageResting")
                }), (0, Gs.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Gs.jsx)(jA, {
                    fish: IF.resting
                  })
                })]
              }), (0, Gs.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Gs.jsx)(nA, {
                  phase: IF.nextPhase
                }), (0, Gs.jsx)("span", {
                  children: IF.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function wA() {
      return (0, Gs.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((FF => (0, Gs.jsx)("i", {
          style: {
            "--sparkle-index": FF
          }
        }, FF)))
      })
    }

    function EA(FF) {
      var cF;
      let {
        charm: IF,
        view: KF,
        controller: sF
      } = FF;
      const {
        t: AF
      } = (0, os.F)(), uF = KF.shop, iF = (null === (cF = KF.sparkle) || void 0 === cF ? void 0 : cF.id) === IF.id;
      return (0, Gs.jsxs)("li", {
        className: Is()("SkyblockLampLightCharm", IF.owned && "Owned", IF.socketed && "Socketed"),
        children: [iF && (0, Gs.jsx)(wA, {}, KF.sparkle.count), (0, Gs.jsx)("h4", {
          children: IF.name
        }), (0, Gs.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: IF.effect
        }), (0, Gs.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: IF.lines.map((FF => (0, Gs.jsxs)("li", {
            className: Is()("SkyblockLampLightOddsLine", "better" === FF.tone ? "Better" : "worse" === FF.tone ? "Worse" : "Same"),
            children: [(0, Gs.jsx)("span", {
              className: "Before",
              children: FF.before
            }), (0, Gs.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Gs.jsx)("span", {
              className: "After",
              children: FF.after
            })]
          }, FF.label)))
        }), (0, Gs.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: IF.owned ? IF.socketed ? (0, Gs.jsxs)(Gs.Fragment, {
            children: [(0, Gs.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: AF("skyblockGame:lampLightSocketed")
            }), (0, Gs.jsx)(Rs.T, {
              disabled: !KF.canCommand,
              ariaLabel: AF("skyblockGame:lampLightRemoveLabel", {
                charm: IF.name
              }),
              onClick: () => {
                sF.socket(null)
              },
              children: AF("skyblockGame:lampLightRemove")
            })]
          }) : (0, Gs.jsx)(Rs.e, {
            disabled: !KF.canCommand || !uF.heldRod,
            ariaLabel: AF("skyblockGame:lampLightSocketLabel", {
              charm: IF.name
            }),
            onClick: () => {
              sF.socket(IF.id)
            },
            children: AF("skyblockGame:lampLightSocket")
          }) : (0, Gs.jsx)(Rs.e, {
            disabled: !KF.canCommand || !IF.affordable,
            ariaLabel: AF("skyblockGame:lampLightBuyLabel", {
              item: IF.name,
              cost: IF.cost
            }),
            onClick: () => {
              sF.buy(IF.id)
            },
            children: IF.cost
          })
        })]
      })
    }

    function gA(FF) {
      var cF;
      let {
        tint: IF,
        view: KF,
        controller: sF
      } = FF;
      const {
        t: AF
      } = (0, os.F)();
      return (0, Gs.jsxs)("li", {
        className: Is()("SkyblockLampLightTint", IF.wearing && "Wearing"),
        style: {
          "--tint-colour": IF.colour
        },
        children: [(null === (cF = KF.sparkle) || void 0 === cF ? void 0 : cF.id) === IF.id && (0, Gs.jsx)(wA, {}, KF.sparkle.count), (0, Gs.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Gs.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: IF.name
        }), IF.wearing ? (0, Gs.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: AF("skyblockGame:lampLightWearing")
        }) : (0, Gs.jsx)(Rs.e, {
          disabled: !KF.canCommand || !IF.owned && !IF.affordable,
          ariaLabel: IF.owned ? AF("skyblockGame:lampLightWearLabel", {
            tint: IF.name
          }) : AF("skyblockGame:lampLightBuyLabel", {
            item: IF.name,
            cost: IF.cost
          }),
          onClick: () => {
            IF.owned ? sF.wearTint(IF.id) : sF.buy(IF.id)
          },
          children: IF.owned ? AF("skyblockGame:lampLightWear") : IF.cost
        })]
      })
    }

    function WA(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(BK, cF.getSnapshot()),
        {
          t: KF
        } = (0, os.F)(),
        sF = IF.shop;
      return (0, Gs.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Gs.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: IF.balance
          }), (0, Gs.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": IF.releasing,
            className: Is()("SkyblockLampLightSwitch", IF.releasing && "On"),
            disabled: IF.releasing ? "ready" !== IF.status : !IF.canCommand,
            onClick: () => {
              cF.setRelease(!IF.releasing)
            },
            children: [(0, Gs.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Gs.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), KF("skyblockGame:lampLightRelease")]
          }), (0, Gs.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: KF("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== IF.notice && (0, Gs.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: IF.notice
        }), null !== sF && (0, Gs.jsxs)(Gs.Fragment, {
          children: [(0, Gs.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Gs.jsx)("h3", {
              children: KF("skyblockGame:lampLightCharms")
            }), (0, Gs.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: sF.oddsFor
            }), (0, Gs.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((FF => (0, Gs.jsx)("button", {
                type: "button",
                "aria-pressed": IF.situation === FF,
                className: Is()("SkyblockLampLightSituation", IF.situation === FF && "Selected"),
                onClick: () => {
                  cF.setSituation(FF)
                },
                children: KF("open" === FF ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, FF)))
            })]
          }), !sF.heldRod && (0, Gs.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: KF("skyblockGame:lampLightHoldRod")
          }), (0, Gs.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: sF.charms.map((FF => (0, Gs.jsx)(EA, {
              charm: FF,
              view: IF,
              controller: cF
            }, FF.id)))
          }), (0, Gs.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Gs.jsx)("h3", {
              children: KF("skyblockGame:lampLightTints")
            })
          }), (0, Gs.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Gs.jsxs)("li", {
              className: Is()("SkyblockLampLightTint", "Islands", sF.wearingIslandColours && "Wearing"),
              children: [(0, Gs.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Gs.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: KF("skyblockGame:lampLightIslandColours")
              }), sF.wearingIslandColours ? (0, Gs.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: KF("skyblockGame:lampLightWearing")
              }) : (0, Gs.jsx)(Rs.e, {
                disabled: !IF.canCommand,
                ariaLabel: KF("skyblockGame:lampLightWearLabel", {
                  tint: KF("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  cF.wearTint(null)
                },
                children: KF("skyblockGame:lampLightWear")
              })]
            }), sF.tints.map((FF => (0, Gs.jsx)(gA, {
              tint: FF,
              view: IF,
              controller: cF
            }, FF.id)))]
          })]
        })]
      })
    }

    function vA(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(BK, cF.getSnapshot()),
        {
          t: KF
        } = (0, os.F)();
      return IF.releasing ? (0, Gs.jsx)(ss.i, {
        children: (0, Gs.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            cF.setRelease(!1)
          },
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Gs.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [KF("skyblockGame:lampLightReleasing"), " \xb7 ", IF.balance]
          }), (0, Gs.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: KF("skyblockGame:lampLightKeepCatches")
          }), null !== IF.gained && (0, Gs.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: IF.gained.text
          }, IF.gained.count)]
        })
      }) : null
    }

    function Fu(FF) {
      let {
        island: cF,
        view: IF,
        aim: KF
      } = FF;
      const {
        t: sF
      } = (0, os.F)(), AF = cF.featuredFish;
      return (0, Gs.jsxs)("li", {
        className: Is()("SkyblockKeepersChairIsland", `Island-${cF.id}`, cF.favoured && "Aimed", !cF.relit && "Dark"),
        children: [(0, Gs.jsx)("h3", {
          children: cF.name
        }), cF.relit && null !== AF ? (0, Gs.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: sF("skyblockGame:keepersChairTideNotice")
          }), (0, Gs.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Gs.jsx)(us.c, {
              itemName: AF.itemName,
              amount: 0
            })
          }), (0, Gs.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: AF.displayName
          })]
        }) : (0, Gs.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Gs.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: sF("skyblockGame:keepersChairDark")
          })
        }), cF.relit && (cF.favoured ? (0, Gs.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: sF("skyblockGame:keepersChairAimed")
        }) : (0, Gs.jsx)(Rs.e, {
          className: "SkyblockKeepersChairAim",
          disabled: !IF.canAim,
          ariaLabel: sF("skyblockGame:keepersChairAimLabel", {
            island: cF.name
          }),
          onClick: () => {
            KF(cF.id)
          },
          children: sF("skyblockGame:keepersChairAim")
        }))]
      }, cF.favoured ? IF.aimedCount : 0)
    }

    function cu(FF) {
      let {
        controller: cF,
        lampLight: IF
      } = FF;
      const KF = (0, rs.g)(bK, cF.getSnapshot()),
        sF = (0, rs.g)(BK, IF.getSnapshot()),
        [AF, uF] = (0, MF.useState)("lamp"),
        {
          t: iF
        } = (0, os.F)(),
        bF = fs();
      if (!KF.enabled) return null;
      const oF = "light" === AF && sF.enabled;
      return (0, Gs.jsx)(ts.c, {
        show: KF.open,
        close: cF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Gs.jsxs)("section", {
          className: Is()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", oF && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: bF,
          onKeyDown: ps,
          children: [(0, Gs.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: iF("skyblockGame:keepersChairTitle")
              }), (0, Gs.jsx)("p", {
                children: iF(oF ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Gs.jsx)(Rs.j, {
              padIgnore: !0,
              ariaLabel: iF("skyblockGame:keepersChairClose"),
              onClick: cF.dismiss
            })]
          }), sF.enabled && (0, Gs.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((FF => (0, Gs.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === FF === oF,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === FF === oF ? "true" : void 0,
              className: Is()("SkyblockKeepersChairTab", "light" === FF === oF && "Selected"),
              onClick: () => {
                uF(FF)
              },
              children: [iF("lamp" === FF ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === FF && (0, Gs.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: sF.balance
              })]
            }, FF)))
          }), oF ? (0, Gs.jsx)(WA, {
            controller: IF
          }) : (0, Gs.jsx)(Iu, {
            view: KF,
            controller: cF
          })]
        })
      })
    }

    function Iu(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, os.F)();
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [(0, Gs.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: cF.islands.map((FF => (0, Gs.jsx)(Fu, {
            island: FF,
            view: cF,
            aim: IF.aim
          }, FF.id)))
        }), null !== cF.almanac && (0, Gs.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: KF("skyblockGame:passageTitle")
          }), (0, Gs.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Gs.jsx)(nA, {
              phase: cF.almanac.phase
            }), cF.almanac.phaseName]
          }), (0, Gs.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Gs.jsx)(nA, {
              phase: cF.almanac.nextPhase
            }), cF.almanac.next]
          })]
        }), (0, Gs.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: KF("skyblockGame:keepersChairFavour")
          }), cF.aimed && (0, Gs.jsx)(Rs.T, {
            className: "SkyblockKeepersChairRest",
            disabled: !cF.canAim,
            onClick: () => {
              IF.aim(null)
            },
            children: KF("skyblockGame:keepersChairRest")
          })]
        }), null !== cF.status && (0, Gs.jsx)("p", {
          className: Is()("SkyblockKeepersChairStatus", "refused" === cF.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: cF.status.text
        })]
      })
    }

    function Ku(FF) {
      let {
        controller: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)(), KF = (0, rs.g)(rK, cF.getSnapshot());
      if (!KF.enabled) return null;
      const sF = KF.freshCount > 0 ? IF("skyblockGame:reachLogOpenNews", {
        count: KF.freshCount
      }) : IF("skyblockGame:reachLogOpen");
      return (0, Gs.jsx)(ss.i, {
        placement: "statBars",
        children: (0, Gs.jsxs)("button", {
          type: "button",
          className: Is()("SkyblockReachLogButton", KF.freshCount > 0 && "HasNews", KF.pending && "Pending"),
          "aria-label": sF,
          title: sF,
          onClick: cF.ask,
          children: [KF.news && (0, Gs.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${KF.newsToken}`), (0, Gs.jsx)("span", {
            className: Is()("SkyblockReachLogIcon", KF.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Gs.jsx)(us.c, {
              itemName: kK,
              amount: 0
            })
          }, `icon:${KF.newsToken}`), KF.freshCount > 0 && (0, Gs.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: KF.freshCount
          })]
        })
      })
    }

    function su(FF) {
      let {
        gift: cF
      } = FF;
      return (0, Gs.jsx)("li", {
        className: Is()("SkyblockRegularsGift", cF.given && "Given"),
        children: cF.text
      })
    }

    function Au(FF) {
      let {
        regular: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)();
      return (0, Gs.jsxs)("li", {
        className: Is()("SkyblockRegularsCard", cF.tagged ? "Tagged" : "Untagged", cF.resting && "Resting"),
        children: [(0, Gs.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: cF.fishName,
            children: (0, Gs.jsx)(us.c, {
              itemName: cF.itemName,
              amount: 0
            })
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Gs.jsx)("h3", {
              children: cF.name
            }), (0, Gs.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: cF.fishName
            })]
          })]
        }), (0, Gs.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: cF.line
        }), (0, Gs.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: cF.size
          }), cF.tagged && (0, Gs.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: cF.resting ? IF("skyblockGame:regularsResting") : cF.meetings
          })]
        }), (0, Gs.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: cF.chance
        }), (0, Gs.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: cF.gifts.map((FF => (0, Gs.jsx)(su, {
            gift: FF
          }, FF.text)))
        }), cF.history.length > 0 && (0, Gs.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: cF.history.map(((FF, cF) => (0, Gs.jsx)("li", {
            children: FF
          }, cF)))
        })]
      })
    }

    function uu(FF) {
      let {
        controller: cF,
        island: IF
      } = FF;
      const {
        t: KF
      } = (0, os.F)(), sF = (0, rs.g)(dK, cF.getSnapshot()), AF = sF.islands.find((FF => FF.id === IF));
      if (!sF.enabled || void 0 === AF) return null;
      const uF = KF("skyblockGame:regularsOpen");
      return (0, Gs.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": uF,
        title: uF,
        onClick: () => {
          cF.openIsland(IF)
        },
        children: [(0, Gs.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: KF("skyblockGame:regularsTitle")
        }), AF.regulars.map((FF => (0, Gs.jsx)("span", {
          className: Is()("SkyblockRegularsStripIcon", FF.tagged && "Tagged"),
          title: FF.name,
          children: (0, Gs.jsx)(us.c, {
            itemName: FF.itemName,
            amount: 0
          })
        }, FF.id)))]
      })
    }

    function iu(FF) {
      var cF;
      let {
        controller: IF
      } = FF;
      const KF = (0, rs.g)(dK, IF.getSnapshot()),
        {
          t: sF
        } = (0, os.F)(),
        AF = fs();
      if (!KF.enabled) return null;
      const uF = null !== (cF = KF.islands.find((FF => FF.id === KF.selected))) && void 0 !== cF ? cF : null;
      return (0, Gs.jsx)(ts.c, {
        show: KF.open,
        close: IF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: AF,
          onKeyDown: ps,
          children: [(0, Gs.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: sF("skyblockGame:regularsTitle")
              }), (0, Gs.jsx)("p", {
                children: sF("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Gs.jsx)(Rs.j, {
              padIgnore: !0,
              onClick: IF.dismiss
            })]
          }), (0, Gs.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: KF.islands.map((FF => {
              const cF = FF.id === KF.selected;
              return (0, Gs.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": cF,
                "data-pad-tab": !0,
                "data-pad-selected": cF ? "true" : void 0,
                className: Is()("SkyblockReachLogTab", `Island-${FF.id}`, cF && "Selected", FF.charm.given && "GoldPage"),
                onClick: () => {
                  IF.selectIsland(FF.id)
                },
                children: (0, Gs.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: FF.name
                })
              }, FF.id)
            }))
          }), (0, Gs.jsxs)("div", {
            className: Is()("SkyblockRegularsPage", null !== uF && `Island-${uF.id}`),
            role: "tabpanel",
            children: [(0, Gs.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: sF("skyblockGame:regularsHow")
            }), null !== uF && (0, Gs.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: uF.regulars.map((FF => (0, Gs.jsx)(Au, {
                regular: FF
              }, FF.id)))
            })]
          }), null !== uF && (0, Gs.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Gs.jsx)("span", {
              className: Is()("SkyblockRegularsCharm", uF.charm.given && "Given"),
              children: uF.charm.text
            })
          })]
        })
      })
    }
    const bu = [{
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
      ou = Array.from({
        length: 6
      }, ((FF, cF) => ({
        "--x": `${(88*(.618034*cF%1)).toFixed(1)}%`,
        "--y": `${(10+37*cF%70).toFixed(1)}%`,
        "--size": 7 + cF % 3 * 3 + "rem",
        "--drift-x": 3 * (cF % 3 - 1) + "rem",
        "--drift-y": 2 * (cF % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + cF % 4 * 3 + "s",
        "--delay": 2.5 * -cF + "s"
      }))),
      ru = Array.from({
        length: 14
      }, ((FF, cF) => ({
        "--left": `${(3+94*((.618034*cF+.3)%1)).toFixed(1)}%`,
        "--size": 4 + cF % 4 * 2 + "px",
        "--sway": cF % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*cF%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*cF%12).toFixed(2)}s`
      }))),
      Gu = (0, MF.memo)((function(FF) {
        let {
          island: cF
        } = FF;
        return (0, Gs.jsxs)("div", {
          className: Is()("SkyblockReachLogDepths", null !== cF && `Island-${cF}`),
          "aria-hidden": "true",
          children: [bu.map(((FF, cF) => (0, Gs.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: FF
          }, `shaft${cF}`))), ou.map(((FF, cF) => (0, Gs.jsx)("span", {
            className: Is()("SkyblockReachLogMote", cF % 2 === 1 && "Violet"),
            style: FF
          }, `mote${cF}`))), ru.map(((FF, cF) => (0, Gs.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: FF
          }, `bubble${cF}`)))]
        })
      })),
      ku = 100;

    function Qu(FF) {
      let {
        view: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)();
      if (null === cF || 0 === cF.total) return null;
      const KF = ku * cF.aspect,
        sF = IF("skyblockGame:hiddenWatersCount", {
          found: cF.found,
          total: cF.total
        });
      return (0, Gs.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${IF("skyblockGame:hiddenWatersTitle")}: ${sF}`,
        children: [(0, Gs.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${KF}`,
          "aria-hidden": "true",
          children: [cF.islands.map(((FF, cF) => (0, Gs.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (FF.left + FF.width / 2) * ku,
            cy: (FF.top + FF.height / 2) * KF,
            rx: FF.width / 2 * ku,
            ry: FF.height / 2 * KF
          }, cF))), cF.pins.map(((FF, cF) => (0, Gs.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: FF.left * ku,
            cy: FF.top * KF,
            r: 13
          }, cF)))]
        }), (0, Gs.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: IF("skyblockGame:hiddenWatersTitle")
          }), (0, Gs.jsx)("span", {
            className: cF.found === cF.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: sF
          })]
        })]
      })
    }

    function Yu(FF) {
      let {
        view: cF,
        island: IF
      } = FF;
      const {
        t: KF
      } = (0, os.F)(), sF = null === cF || void 0 === cF ? void 0 : cF.glimpses.get(IF);
      return void 0 === sF || 0 === sF.length ? null : (0, Gs.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Gs.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: KF("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Gs.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: sF.map((FF => (0, Gs.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Gs.jsx)(us.c, {
              itemName: FF,
              amount: 0
            })
          }, FF)))
        })]
      })
    }
    const zu = ["Bronze", "Silver", "Gold"],
      Bu = [{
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
      Ju = Bu.slice(0, 2);

    function Su(FF) {
      return FF ? Bu : Ju
    }

    function Vu(FF) {
      let {
        fish: cF,
        letGoShown: IF
      } = FF;
      const {
        t: KF
      } = (0, os.F)();
      return (0, Gs.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [zu.map(((FF, IF) => {
          const sF = IF < cF.marks;
          return (0, Gs.jsx)("span", {
            className: Is()("SkyblockReachLogPip", FF, sF && "Earned", sF && cF.fresh && IF === cF.marks - 1 && "Newest"),
            title: KF(GK[IF])
          }, FF)
        })), (0, Gs.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Su(IF).map(((FF, IF) => (0, Gs.jsx)("span", {
          className: Is()("SkyblockReachLogRibbon", FF.className, !0 === cF.ribbons[IF] && "Earned"),
          title: KF(FF.titleKey)
        }, FF.className)))]
      })
    }

    function tu(FF) {
      let {
        letGoShown: cF,
        haloShown: IF
      } = FF;
      const {
        t: KF
      } = (0, os.F)();
      return (0, Gs.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Gs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: KF("skyblockGame:reachLogMarks"),
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), KF("skyblockGame:reachLogLegendMarks")]
        }), Su(cF).map((FF => (0, Gs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: KF(FF.titleKey),
          children: [(0, Gs.jsx)("span", {
            className: Is()("SkyblockReachLogRibbon", FF.className, "Earned")
          }), KF(FF.legendKey)]
        }, FF.className))), (0, Gs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: KF("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), KF("skyblockGame:reachLogLegendGlimmer")]
        }), IF && (0, Gs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: KF("skyblockGame:reachLogHaloTitle"),
          children: [(0, Gs.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), KF("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Ru(FF) {
      let {
        returner: cF
      } = FF;
      return (0, Gs.jsxs)("div", {
        className: Is()("SkyblockReachLogReturner", cF.back && "Back"),
        children: [(0, Gs.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Gs.jsx)(us.c, {
            itemName: cF.itemName,
            amount: 0
          })
        }), (0, Gs.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: cF.line
        })]
      })
    }

    function pu(FF) {
      let {
        fish: cF,
        letGoShown: IF
      } = FF;
      const {
        t: KF
      } = (0, os.F)();
      return (0, Gs.jsxs)("li", {
        className: Is()("SkyblockReachLogCard", cF.caught ? "Caught" : "Unknown", cF.marks >= 3 && "GoldCard", cF.fresh && "Fresh", cF.visitor && "Visitor"),
        children: [cF.visitor && (0, Gs.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: KF("skyblockGame:reachLogVisitor")
        }), cF.fresh && Array.from({
          length: 4
        }, ((FF, cF) => (0, Gs.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, cF))), (0, Gs.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [cF.halo && (0, Gs.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: KF("skyblockGame:reachLogHaloTitle")
          }), (0, Gs.jsx)(us.c, {
            itemName: cF.itemName,
            amount: 0
          }), cF.glimmer && (0, Gs.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: KF("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Gs.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: cF.name
        }), (0, Gs.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: cF.chance
        }), (0, Gs.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: cF.best
        }), (0, Gs.jsx)(Vu, {
          fish: cF,
          letGoShown: IF
        })]
      })
    }

    function fu(FF) {
      let {
        page: cF,
        letGoShown: IF,
        hiddenWaters: KF
      } = FF;
      const {
        t: sF
      } = (0, os.F)();
      return cF.awake ? (0, Gs.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: cF.fish.map((FF => (0, Gs.jsx)(pu, {
          fish: FF,
          letGoShown: IF
        }, FF.itemName)))
      }) : (0, Gs.jsxs)(Gs.Fragment, {
        children: [(0, Gs.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: sF("skyblockGame:reachLogAsleep")
        }), (0, Gs.jsx)(Yu, {
          view: KF,
          island: cF.id
        })]
      })
    }

    function Mu(FF) {
      var cF, IF;
      let {
        controller: KF,
        regulars: sF,
        hiddenWaters: AF
      } = FF;
      const uF = (0, rs.g)(rK, KF.getSnapshot()),
        iF = function(FF) {
          return (0, rs.g)(OK, FF.getSnapshot())
        }(AF),
        bF = (0, rs.g)(dK, sF.getSnapshot()),
        {
          t: oF
        } = (0, os.F)(),
        rF = fs();
      if (!uF.enabled) return null;
      const GF = null !== (cF = uF.pages.find((FF => FF.id === uF.selected))) && void 0 !== cF ? cF : null;
      return (0, Gs.jsx)(ts.c, {
        show: uF.open,
        close: KF.dismiss,
        togglePointerLock: !1,
        className: Is()("SkyblockSkillsOverlay", bF.open && "SkyblockReachLogUnderLedger"),
        children: (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: rF,
          onKeyDown: ps,
          children: [(0, Gs.jsx)(Gu, {
            island: null !== (IF = null === GF || void 0 === GF ? void 0 : GF.id) && void 0 !== IF ? IF : null
          }), (0, Gs.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: oF("skyblockGame:reachLogTitle")
              }), (0, Gs.jsx)("p", {
                children: oF("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Gs.jsx)(Qu, {
              view: iF
            }), (0, Gs.jsx)(Rs.j, {
              padIgnore: !0,
              onClick: KF.dismiss
            })]
          }), (0, Gs.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: uF.pages.map((FF => {
              const cF = FF.id === uF.selected,
                IF = FF.fish.some((FF => FF.fresh));
              return (0, Gs.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": cF,
                "data-pad-tab": !0,
                "data-pad-selected": cF ? "true" : void 0,
                className: Is()("SkyblockReachLogTab", `Island-${FF.id}`, cF && "Selected", !FF.awake && "Asleep", FF.gold && "GoldPage", IF && "HasNews"),
                onClick: () => {
                  KF.selectPage(FF.id)
                },
                children: [(0, Gs.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: FF.name
                }), FF.awake && (0, Gs.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: oF("skyblockGame:reachLogCaughtCount", {
                    caught: FF.caught,
                    total: FF.total
                  })
                })]
              }, FF.id)
            }))
          }), (0, Gs.jsxs)("div", {
            className: Is()("SkyblockReachLogPage", null !== GF && `Island-${GF.id}`),
            role: "tabpanel",
            children: [null !== GF && (0, Gs.jsx)(fu, {
              page: GF,
              letGoShown: uF.letGoShown,
              hiddenWaters: iF
            }), !0 === (null === GF || void 0 === GF ? void 0 : GF.awake) && null !== GF.returner && (0, Gs.jsx)(Ru, {
              returner: GF.returner
            }), !0 === (null === GF || void 0 === GF ? void 0 : GF.awake) && (0, Gs.jsx)(uu, {
              controller: sF,
              island: GF.id
            })]
          }), (0, Gs.jsx)("footer", {
            className: Is()("SkyblockReachLogFooter", null !== GF && `Island-${GF.id}`, !0 === (null === GF || void 0 === GF ? void 0 : GF.gold) && "GoldPage"),
            children: !0 === (null === GF || void 0 === GF ? void 0 : GF.gold) ? (0, Gs.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: oF("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Gs.jsxs)(Gs.Fragment, {
              children: [(0, Gs.jsx)(tu, {
                letGoShown: uF.letGoShown,
                haloShown: !0 === (null === GF || void 0 === GF ? void 0 : GF.fish.some((FF => FF.halo)))
              }), (0, Gs.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: oF("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var eu = IF(6536);

    function Du(FF) {
      let {
        conversation: cF,
        completedLabel: IF
      } = FF;
      return (0, Gs.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Gs.jsxs)("header", {
          children: [(0, Gs.jsx)("h3", {
            children: cF.questName
          }), cF.completed && (0, Gs.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: IF
          })]
        }), cF.lines.map((FF => (0, Gs.jsx)(eu.b, {
          display: FF.display
        }, FF.key)))]
      })
    }

    function Lu(FF) {
      let {
        controller: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)(), KF = (0, rs.g)(hK, cF.getSnapshot()), sF = fs();
      if (!KF.enabled) return null;
      const AF = !KF.loading && 0 === KF.conversations.length;
      return (0, Gs.jsx)(ts.c, {
        show: KF.open,
        close: cF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: sF,
          onKeyDown: ps,
          children: [(0, Gs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: IF("skyblockDialogue:title")
              }), (0, Gs.jsx)("p", {
                children: IF("skyblockDialogue:intro")
              })]
            }), (0, Gs.jsx)(Rs.j, {
              padIgnore: !0,
              onClick: cF.dismiss
            })]
          }), (0, Gs.jsxs)("div", {
            className: Is()("SkyblockDialogueBody", {
              SingleColumn: null !== KF.questFocus || 0 === KF.characters.length
            }),
            children: [null === KF.questFocus && KF.characters.length > 0 && (0, Gs.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: KF.characters.map((FF => (0, Gs.jsx)(Rs.e, {
                className: Is()("SkyblockDialogueCharacter", {
                  Selected: FF.selected
                }),
                onClick: () => {
                  cF.selectCharacter(FF.id)
                },
                children: (0, Gs.jsx)(is.d, {
                  text: FF.styling
                })
              }, FF.id)))
            }), (0, Gs.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== KF.questFocus && (0, Gs.jsx)(Rs.e, {
                className: "SkyblockDialogueBack",
                onClick: cF.showCharacters,
                children: IF("skyblockDialogue:allCharacters")
              }), KF.loading && (0, Gs.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: IF("skyblockDialogue:loading")
              }), AF && (0, Gs.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: IF(null === KF.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), KF.conversations.map((FF => (0, Gs.jsx)(Du, {
                conversation: FF,
                completedLabel: KF.completedLabel
              }, FF.questId)))]
            })]
          })]
        })
      })
    }

    function Cu(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(NK, cF.getSnapshot()),
        {
          t: KF
        } = (0, os.F)(),
        sF = fs();
      return IF.enabled ? (0, Gs.jsx)(ts.c, {
        show: IF.open,
        close: cF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: sF,
          onKeyDown: ps,
          children: [(0, Gs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: KF("skyblockGame:autographBook")
              }), (0, Gs.jsx)("p", {
                children: KF("skyblockGame:autographBookIntro")
              })]
            }), (0, Gs.jsx)(Rs.j, {
              padIgnore: !0,
              onClick: cF.dismiss
            })]
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Gs.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Gs.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Gs.jsx)("strong", {
                  children: IF.total
                }), (0, Gs.jsx)("span", {
                  children: KF("skyblockGame:autographTotal")
                })]
              }), (0, Gs.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Gs.jsx)("strong", {
                  children: IF.rankTotal
                }), (0, Gs.jsx)("span", {
                  children: KF("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === IF.entries.length ? (0, Gs.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: KF("skyblockGame:autographBookEmpty")
            }) : (0, Gs.jsx)("ul", {
              className: "SkyblockAutographList",
              children: IF.entries.map((FF => (0, Gs.jsxs)("li", {
                className: Is()("SkyblockAutograph", {
                  Ranked: null !== FF.rank
                }),
                style: null === FF.rank ? void 0 : {
                  color: FF.rank.colour
                },
                children: [null !== FF.rank && (0, Gs.jsx)(hs.b, {
                  className: "SkyblockAutographRankIcon",
                  name: FF.rank.icon,
                  kit: (0, hs.c)(FF.rank.icon)
                }), (0, Gs.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Gs.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: FF.name
                  }), (0, Gs.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== FF.rank && (0, Gs.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: FF.rank.label
                    }), (0, Gs.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: FF.signedOn
                    })]
                  })]
                })]
              }, FF.key)))
            })]
          })]
        })
      }) : null
    }
    const xu = (0, MF.memo)((function(FF) {
        let {
          controller: cF
        } = FF;
        return (0, Gs.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: cF.display.mountWaypoint,
          children: [(0, Gs.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Gs.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Gs.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Gs.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Gs.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Gs.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      au = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function qu(FF) {
      return "next" === FF.phase ? "\u2192" : au[FF.kind]
    }
    const Pu = (0, MF.memo)((function(FF) {
      let {
        controller: cF,
        display: IF
      } = FF;
      const KF = (0, rs.g)(jc, cF.getNotificationSnapshot()),
        [sF, AF] = (0, MF.useState)(!1);
      return (0, rs.e)("qteStateUpdated", (FF => {
        AF(FF.isActive)
      })), (0, Gs.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (sF ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [KF && (0, Gs.jsxs)("div", {
          className: `SkyblockQuestNotification ${KF.kind} ${KF.phase}`,
          style: {
            "--quest-notification-duration": `${KF.durationMs}ms`,
            ...KF.accent && {
              "--quest-notification-accent": KF.accent
            }
          },
          children: [(0, Gs.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (KF.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Gs.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: qu(KF)
            }), KF.iconItem && (0, Gs.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Gs.jsx)(us.c, {
                itemName: KF.iconItem,
                amount: 0
              })
            })]
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Gs.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: KF.title
            }), (0, Gs.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Gs.jsx)(ds.e, {
                text: KF.name
              })
            }), KF.description && (0, Gs.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Gs.jsx)(ds.e, {
                text: KF.description
              })
            }), KF.reward && (0, Gs.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Gs.jsx)(ds.e, {
                text: KF.reward
              })
            })]
          })]
        }, KF.token), (null === KF || void 0 === KF ? void 0 : KF.waypointNameKey) && (0, Gs.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": KF.waypointNameKey,
          "data-notification-token": KF.token,
          ref: IF.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${KF.token}`)]
      })
    }));

    function Tu(FF) {
      const cF = parseInt(FF.replace("#", ""), 16);
      return `${cF>>16&255}, ${cF>>8&255}, ${255&cF}`
    }
    const du = (0, MF.memo)((function(FF) {
      let {
        controller: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)(), KF = (0, rs.g)(VI, cF.getSnapshot());
      if (!KF) return null;
      const sF = "arrival" === KF.phase;
      return (0, Gs.jsxs)("div", {
        className: Is()("SkyblockPortalTransit", {
          Departure: !sF,
          Arrival: sF
        }),
        style: {
          "--portal-rgb": Tu(KF.colour),
          "--portal-duration": `${KF.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Gs.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Gs.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            cF.finishArrival(KF.token)
          }
        }), (0, Gs.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Gs.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !sF && (0, Gs.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: IF("skyblockGame:portalTransitHeading")
          }), (0, Gs.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: IF(KF.zoneNameKey)
          })]
        })]
      }, KF.token)
    }));

    function Xu() {
      const FF = document.querySelector(".SkyblockHudCoins"),
        cF = null === FF || void 0 === FF ? void 0 : FF.getBoundingClientRect();
      return cF && cF.width > 0 ? {
        x: cF.left + Math.min(cF.width, 24) / 2,
        y: cF.top + cF.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function yu(FF) {
      return {
        x: FF.left + FF.width / 2,
        y: FF.top + FF.height / 2
      }
    }

    function lu() {
      var FF;
      const cF = null === (FF = document.querySelector(".HotBar")) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
      return cF && cF.width > 0 ? yu(cF) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Hu(FF) {
      let {
        items: cF,
        origins: IF,
        target: KF
      } = FF;
      return (0, Gs.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: cF.map(((FF, cF) => {
          const sF = IF[cF];
          return (0, Gs.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${sF.x}px`,
              top: `${sF.y}px`,
              "--item-dx": KF.x - sF.x + "px",
              "--item-dy": KF.y - sF.y + "px",
              "--item-delay": 2e3 + 160 * cF + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Gs.jsx)(us.c, {
              itemName: FF.dailyRewardItemName,
              amount: 0
            })
          }, FF.dailyRewardItemName)
        }))
      })
    }

    function Ou(FF, cF) {
      const IF = -Math.PI / 2 + 1.25 * (FF / (cF - 1) * 2 - 1),
        KF = 70 + FF % 3 * 22;
      return {
        x: Math.cos(IF) * KF,
        y: Math.sin(IF) * KF * .7
      }
    }

    function Uu(FF) {
      let {
        origin: cF,
        target: IF,
        count: KF
      } = FF;
      const sF = [];
      for (let AF = 0; AF < KF; AF++) {
        const FF = Ou(AF, KF);
        sF.push((0, Gs.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${cF.x}px`,
            top: `${cF.y}px`,
            "--coin-bx": `${FF.x}px`,
            "--coin-by": `${FF.y}px`,
            "--coin-dx": IF.x - cF.x + "px",
            "--coin-dy": IF.y - cF.y + "px",
            "--coin-delay": `${eI(AF,KF)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Gs.jsx)(us.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, AF))
      }
      return (0, Gs.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: sF
      })
    }

    function hu(FF) {
      let {
        day: cF
      } = FF;
      const IF = eF[cF - 1];
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [(0, Gs.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Gs.jsx)(us.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, bs.e)(IF.dailyRewardCoins)]
        }), IF.dailyRewardItems.map((FF => (0, Gs.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Gs.jsx)(us.c, {
            itemName: FF.dailyRewardItemName,
            amount: 0
          }), "\xd7", FF.dailyRewardItemAmount]
        }, FF.dailyRewardItemName)))]
      })
    }

    function mu(FF) {
      let {
        day: cF
      } = FF;
      const IF = LF(cF);
      return (0, Gs.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: eF.map(((FF, KF) => {
          const sF = KF + 1;
          return (0, Gs.jsxs)("li", {
            className: Is()("SkyblockDailyRewardTile", {
              Claimed: sF < cF && sF !== IF,
              Today: sF === cF,
              Tomorrow: sF === IF,
              Jackpot: sF === DF
            }),
            children: [(0, Gs.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: sF
            }), (0, Gs.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Gs.jsx)(us.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, bs.e)(FF.dailyRewardCoins)]
            }), FF.dailyRewardItems.map((FF => (0, Gs.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Gs.jsx)(us.c, {
                itemName: FF.dailyRewardItemName,
                amount: 0
              }), "\xd7", FF.dailyRewardItemAmount]
            }, FF.dailyRewardItemName)))]
          }, sF)
        }))
      })
    }

    function nu(FF) {
      let {
        view: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)(), KF = (0, MF.useRef)(null), sF = (0, MF.useRef)(null), [AF, uF] = (0, MF.useState)(null);
      (0, MF.useLayoutEffect)((() => {
        var FF;
        const cF = null === (FF = KF.current) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
        if (cF) {
          var IF, AF;
          const FF = Array.from(null !== (IF = null === (AF = sF.current) || void 0 === AF ? void 0 : AF.children) && void 0 !== IF ? IF : [], (FF => yu(FF.getBoundingClientRect())));
          uF({
            origin: yu(cF),
            target: Xu(),
            itemOrigins: FF,
            itemTarget: lu()
          })
        }
      }), []);
      const iF = LF(cF.day),
        bF = function(FF, cF) {
          const [IF, KF] = (0, MF.useState)((() => (0, qc.b)() ? FF : 0));
          return (0, MF.useEffect)((() => {
            if ((0, qc.b)()) return;
            const IF = performance.now();
            let sF = 0;
            const AF = uF => {
              const iF = Math.min(Math.max((uF - IF) / cF, 0), 1);
              KF(Math.round(FF * (1 - (1 - iF) ** 3))), iF < 1 && (sF = requestAnimationFrame(AF))
            };
            return sF = requestAnimationFrame(AF), () => {
              cancelAnimationFrame(sF)
            }
          }), [FF, cF]), IF
        }(cF.coins, 450);
      return (0, Gs.jsxs)("div", {
        className: Is()("SkyblockDailyReward", {
          Jackpot: cF.day === DF
        }),
        style: {
          "--daily-duration": `${cF.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Gs.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Gs.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Gs.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Gs.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: IF("skyblockGame:dailyRewardTitle")
            }), (0, Gs.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: IF("skyblockGame:dailyRewardDay", {
                day: String(cF.day)
              })
            })]
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: KF,
            children: [(0, Gs.jsx)(us.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Gs.jsxs)("span", {
              children: ["+", (0, bs.e)(bF)]
            })]
          }), cF.items.length > 0 && (0, Gs.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: sF,
            children: cF.items.map((FF => (0, Gs.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Gs.jsx)(us.c, {
                itemName: FF.dailyRewardItemName,
                amount: 0
              }), "\xd7", FF.dailyRewardItemAmount]
            }, FF.dailyRewardItemName)))
          }), (0, Gs.jsx)(mu, {
            day: cF.day
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [IF("skyblockGame:dailyRewardComeBack"), (0, Gs.jsx)(hu, {
              day: iF
            })]
          })]
        }), null !== AF && (0, Gs.jsx)(Uu, {
          origin: AF.origin,
          target: AF.target,
          count: cF.flyingCoins
        }), null !== AF && AF.itemOrigins.length === cF.items.length && (0, Gs.jsx)(Hu, {
          items: cF.items,
          origins: AF.itemOrigins,
          target: AF.itemTarget
        })]
      })
    }
    const Zu = (0, MF.memo)((function(FF) {
        let {
          controller: cF
        } = FF;
        const IF = (0, rs.g)(pI, cF.getSnapshot());
        return IF ? (0, Gs.jsx)(nu, {
          view: IF
        }, IF.token) : null
      })),
      ju = "Gold Coin";

    function Nu(FF) {
      return 650 + 220 * FF
    }

    function wu(FF) {
      return {
        "--letter-delay": `${Nu(FF)}ms`,
        "--letter-land": `${Nu(FF)+300}ms`
      }
    }

    function Eu(FF) {
      let {
        letterCount: cF
      } = FF;
      return (0, Gs.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Gs.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Gs.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Gs.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: cF
        }, ((FF, cF) => (0, Gs.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: wu(cF),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, cF)))]
      })
    }

    function gu(FF) {
      var cF, IF, KF;
      let {
        letter: sF,
        index: AF
      } = FF;
      const {
        t: uF
      } = (0, os.F)(), iF = null !== (cF = null === (IF = sF.items[0]) || void 0 === IF ? void 0 : IF.itemName) && void 0 !== cF ? cF : ju;
      return (0, Gs.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: wu(AF),
        children: [(0, Gs.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Gs.jsx)(us.c, {
            itemName: iF,
            amount: 0
          })
        }), (0, Gs.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: uF(sF.reasonKey, null !== (KF = sF.reasonParams) && void 0 !== KF ? KF : void 0)
        }), (0, Gs.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [sF.coins > 0 && (0, Gs.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Gs.jsx)(us.c, {
              itemName: ju,
              amount: 0
            }), "+", (0, bs.e)(sF.coins)]
          }), sF.items.map(((FF, cF) => (0, Gs.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Gs.jsx)(us.c, {
              itemName: FF.itemName,
              amount: 0
            }), FF.label, " \xd7", FF.amount]
          }, cF)))]
        })]
      })
    }

    function Wu(FF) {
      let {
        view: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)();
      return (0, Gs.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${cF.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${Nu(cF.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Gs.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Gs.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Gs.jsx)(Eu, {
              letterCount: cF.letters.length
            }), (0, Gs.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: IF("skyblockGame:mailboxTitle")
            })]
          }), (0, Gs.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: cF.letters.map(((FF, cF) => (0, Gs.jsx)(gu, {
              letter: FF,
              index: cF
            }, cF)))
          }), cF.more > 0 && (0, Gs.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: IF("skyblockGame:mailboxMore", {
              count: String(cF.more)
            })
          })]
        })
      })
    }
    const vu = (0, MF.memo)((function(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(LI, cF.getSnapshot());
      return IF ? (0, Gs.jsx)(Wu, {
        view: IF
      }, IF.token) : null
    }));

    function Fi(FF) {
      let {
        controller: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)(), KF = (0, rs.g)(SK, cF.getSnapshot());
      if (null === KF) return null;
      const sF = KF.fullSet ? "empty" === KF.fuelState ? {
        text: IF("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: IF("skyblockGame:magmawardHudFullSet", {
          worn: String(KF.wornCount)
        }),
        tone: "partial"
      };
      return (0, Gs.jsx)(ss.i, {
        placement: "statBars",
        children: (0, Gs.jsxs)("div", {
          className: Is()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${KF.fuelState}`, {
            "SkyblockMagmawardHud-partial": !KF.fullSet,
            "SkyblockMagmawardHud-armed": KF.fullSet && "empty" !== KF.fuelState
          }),
          children: [null !== KF.flare && (0, Gs.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${KF.flare}`
          }, `flare:${KF.flareToken}`), (0, Gs.jsx)("div", {
            className: Is()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: KF.setLit
            }),
            children: KF.pieces.map(((FF, cF) => (0, Gs.jsx)("div", {
              className: Is()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: FF.worn,
                SkyblockMagmawardPieceJustWorn: FF.justWorn
              }),
              children: (0, Gs.jsx)(us.c, {
                itemName: FF.itemName,
                amount: 0
              })
            }, `${cF}:${FF.wornToken}`)))
          }, `pieces:${KF.setLitToken}`), (0, Gs.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Gs.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Gs.jsxs)("div", {
              className: Is()("SkyblockMagmawardFuelCounter", KF.pulse && `SkyblockMagmawardFuelCounter-${KF.pulse}`),
              children: [(0, Gs.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Gs.jsx)(us.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Gs.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: KF.fuel
              })]
            }, `counter:${KF.pulseToken}`), "burn" === KF.pulse && (0, Gs.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${KF.pulseToken}`)]
          }), sF && (0, Gs.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${sF.tone} SmallTextBold`,
            children: sF.text
          })]
        })
      })
    }

    function ci(FF) {
      let {
        controller: cF
      } = FF;
      const {
        t: IF,
        selectedLanguage: KF
      } = (0, os.F)(), sF = (0, rs.g)(tK, cF.getSnapshot());
      return null === sF ? null : (0, Gs.jsx)(ss.i, {
        placement: "statBars",
        children: (0, Gs.jsxs)("div", {
          className: Is()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: sF.inRange
          }),
          style: {
            "--glowtide-colour": sF.colour
          },
          "aria-label": IF("skyblockGame:glowtideChipLabel"),
          children: [(0, Gs.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), sF.inRange ? (0, Gs.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: IF("skyblockGame:glowtideChipInRange")
          }, `call:${sF.inRangeToken}`) : (0, Gs.jsxs)(Gs.Fragment, {
            children: [(0, Gs.jsx)("div", {
              ref: cF.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Gs.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: IF("skyblockGame:waypointDistance", {
                distance: RF(sF.distance, KF.code)
              })
            })]
          })]
        })
      })
    }

    function Ii(FF) {
      let {
        controller: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)(), KF = (0, rs.g)(pK, cF.getSnapshot());
      return null === KF ? null : (0, Gs.jsx)(ss.i, {
        placement: "statBars",
        children: (0, Gs.jsxs)("div", {
          className: Is()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: KF.full
          }),
          "aria-label": IF("skyblockGame:glowMeterLabel", {
            fill: String(KF.fill),
            capacity: String(KF.capacity)
          }),
          children: [KF.burst && (0, Gs.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${KF.burstToken}`), (0, Gs.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Gs.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${KF.ratio})`
              }
            }), KF.gained && (0, Gs.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${KF.gainToken}`), KF.full && Array.from({
              length: 5
            }, ((FF, cF) => (0, Gs.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, cF)))]
          }), KF.full && KF.rares.map((FF => (0, Gs.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Gs.jsx)(us.c, {
              itemName: FF,
              amount: 0
            })
          }, FF))), KF.ready && (0, Gs.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Gs.jsx)("span", {
              children: IF("skyblockGame:glowMeterReady")
            })
          }, `ready:${KF.fullToken}`)]
        })
      })
    }

    function Ki(FF) {
      let {
        controller: cF
      } = FF;
      const {
        t: IF
      } = (0, os.F)(), KF = (0, rs.g)(MK, cF.getSnapshot());
      if (null === KF) return null;
      const sF = "waiting" === KF.phase,
        AF = {
          animationDuration: `${KF.waitMs}ms`,
          animationDelay: -KF.elapsedMs + "ms"
        },
        uF = sF ? void 0 : {
          animationDuration: `${KF.waitMs}ms`
        };
      return (0, Gs.jsxs)("div", {
        className: sF ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [sF && (0, Gs.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((FF, cF) => (0, Gs.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, cF))), (0, Gs.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: AF
          }), (0, Gs.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Gs.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Gs.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: AF
            })]
          }), (0, Gs.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Gs.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: uF,
          children: IF(KF.line)
        }, KF.lineIndex)]
      }, KF.token)
    }

    function si(FF) {
      let {
        chart: cF,
        showHere: IF,
        className: KF
      } = FF;
      return (0, Gs.jsx)("div", {
        className: Is()("SkyblockTideChartGrid", KF, null !== cF.pictureName && "Complete"),
        "aria-hidden": "true",
        children: cF.cells.map(((FF, KF) => {
          const sF = 0 !== (cF.pulseCells & 1 << KF),
            AF = cF.castCell === KF;
          return (0, Gs.jsx)("span", {
            className: Is()("SkyblockTideChartCell", `Cell-${FF}`, sF && "Pulse", AF && "Cast", IF && cF.hereCell === KF && "Here")
          }, `${KF}:${sF?`p${cF.pulseToken}`:""}:${AF?`c${cF.castToken}`:""}`)
        }))
      })
    }

    function Ai(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(DK, cF.getSnapshot()),
        {
          t: KF
        } = (0, os.F)(),
        sF = IF.chip;
      if (!IF.enabled || null === sF) return null;
      const AF = KF("skyblockGame:tideChartsChipLabel", {
        island: sF.islandName,
        lit: String(sF.lit),
        ink: String(sF.ink)
      });
      return (0, Gs.jsx)(ss.i, {
        placement: "statBars",
        children: (0, Gs.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Is()("SkyblockTideChartsChip", IF.open && "Open", null !== sF.pictureName && "Complete"),
          "aria-label": AF,
          title: AF,
          onMouseDown: FF => {
            FF.preventDefault()
          },
          onClick: cF.toggle,
          children: [(0, Gs.jsx)(si, {
            chart: sF,
            showHere: !1,
            className: "Mini"
          }), (0, Gs.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [sF.lit, "/", sF.ink]
          })]
        })
      })
    }

    function ui(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, rs.g)(DK, cF.getSnapshot()),
        {
          t: KF
        } = (0, os.F)(),
        sF = fs(),
        AF = IF.card;
      return IF.enabled && null !== AF ? (0, Gs.jsx)(ts.c, {
        show: IF.open,
        close: cF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Gs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: sF,
          onKeyDown: ps,
          children: [(0, Gs.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Gs.jsxs)("div", {
              children: [(0, Gs.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: KF("skyblockGame:tideChartsTitle")
              }), (0, Gs.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: KF("skyblockGame:tideChartsIntro")
              })]
            }), (0, Gs.jsx)(Rs.j, {
              padIgnore: !0,
              ariaLabel: KF("skyblockGame:tideChartsClose"),
              onClick: cF.dismiss
            })]
          }), IF.tabs.length > 1 && (0, Gs.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": KF("skyblockGame:tideChartsIslands"),
            children: IF.tabs.map((FF => (0, Gs.jsx)("button", {
              type: "button",
              className: Is()("SkyblockTideChartsTab", FF.selected && "Selected"),
              "aria-pressed": FF.selected,
              onClick: () => {
                cF.qQ(FF.island)
              },
              children: FF.name
            }, FF.island)))
          }), (0, Gs.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Gs.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": AF.gridLabel,
              children: (0, Gs.jsx)(si, {
                chart: AF,
                showHere: !0,
                className: "Large"
              })
            }), (0, Gs.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Gs.jsx)("h3", {
                children: AF.islandName
              }), (0, Gs.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: AF.litText
              }), null === AF.pictureName ? (0, Gs.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: KF("skyblockGame:tideChartsPictureHidden")
              }) : (0, Gs.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: KF("skyblockGame:tideChartsPictureRevealed", {
                  picture: AF.pictureName
                })
              }, AF.pictureName), (0, Gs.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Gs.jsxs)("li", {
                  children: [(0, Gs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), KF("skyblockGame:tideChartsLegendLit")]
                }), (0, Gs.jsxs)("li", {
                  children: [(0, Gs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), KF("skyblockGame:tideChartsLegendClear")]
                }), null !== AF.hereCell && (0, Gs.jsxs)("li", {
                  children: [(0, Gs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), KF("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Gs.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Gs.jsx)("span", {
                  children: IF.turnsText
                }), (0, Gs.jsx)("span", {
                  children: IF.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function ii(FF) {
      var cF;
      let {
        controller: IF
      } = FF;
      const {
        selectedLanguage: KF
      } = (0, os.F)(), sF = KF.code;
      (0, MF.useEffect)((() => {
        IF.setTranslator(((FF, cF) => (0, os.x)(sF, FF, cF)), sF, ((FF, cF) => (0, os.s)(sF, FF, cF)))
      }), [IF, sF]);
      const AF = (0, rs.g)(rF, IF.map.getSnapshot()),
        {
          openInGameMenuName: uF
        } = (0, Ks.n)(["openInGameMenuName"]);
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [(0, Gs.jsx)(Pu, {
          controller: IF.quests,
          display: IF.navigation.display
        }), AF.enabled && !uF && (0, Gs.jsx)(qs, {
          controller: IF.navigation
        }), (0, Gs.jsx)(ks, {
          controller: IF,
          minimap: AF.enabled && (null === (cF = AF.presentation) || void 0 === cF ? void 0 : cF.minimap) && (0, Gs.jsx)(as, {
            view: AF.presentation.minimap,
            navigation: IF.navigation,
            controller: IF.map
          }),
          children: (0, Gs.jsx)(Us, {
            controller: IF.quests,
            surface: "hud"
          })
        }), (0, Gs.jsx)(xu, {
          controller: IF.navigation
        }), (0, Gs.jsx)(du, {
          controller: IF.portalTransit
        }), (0, Gs.jsx)(Zu, {
          controller: IF.dailyReward
        }), (0, Gs.jsx)(vu, {
          controller: IF.mailbox
        }), (0, Gs.jsx)(Fi, {
          controller: IF.magmaward
        }), (0, Gs.jsx)(ci, {
          controller: IF.glowtide
        }), (0, Gs.jsx)(ZA, {
          controller: IF.passage
        }), (0, Gs.jsx)(Ai, {
          controller: IF.tideCharts
        }), (0, Gs.jsx)(Ii, {
          controller: IF.glowMeter
        }), (0, Gs.jsx)(Ku, {
          controller: IF.reachLog
        }), (0, Gs.jsx)(Ki, {
          controller: IF.hushWait
        }), (0, Gs.jsx)(vA, {
          controller: IF.lampLight
        }), (0, Gs.jsx)(Ps, {
          controller: IF.skills,
          surface: "hud"
        })]
      })
    }

    function bi(FF) {
      let {
        controller: cF
      } = FF;
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [(0, Gs.jsx)(xs, {
          controller: cF.map,
          navigation: cF.navigation
        }), (0, Gs.jsx)(Ps, {
          controller: cF.skills,
          surface: "menu"
        }), (0, Gs.jsx)(Us, {
          controller: cF.quests,
          surface: "menu"
        }), (0, Gs.jsx)(pA, {
          controller: cF.dungeons
        }), (0, Gs.jsx)(eA, {
          controller: cF.collections
        }), (0, Gs.jsx)(CA, {
          controller: cF.questGraph
        }), (0, Gs.jsx)(TA, {
          controller: cF.forge
        }), (0, Gs.jsx)(mA, {
          controller: cF.smuggler
        }), (0, Gs.jsx)(cu, {
          controller: cF.keepersChair,
          lampLight: cF.lampLight
        }), (0, Gs.jsx)(Mu, {
          controller: cF.reachLog,
          regulars: cF.regulars,
          hiddenWaters: cF.hiddenWaters
        }), (0, Gs.jsx)(iu, {
          controller: cF.regulars
        }), (0, Gs.jsx)(NA, {
          controller: cF.passage
        }), (0, Gs.jsx)(ui, {
          controller: cF.tideCharts
        }), (0, Gs.jsx)(Lu, {
          controller: cF.dialogue
        }), (0, Gs.jsx)(Cu, {
          controller: cF.autographs
        })]
      })
    }
    var oi = IF(39344);
    const ri = XI + mI;

    function Gi(FF, cF) {
      const IF = [{
        sound: "rpgKnifeSlice1",
        beat: XI,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: XI,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: XI,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: XI,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: XI,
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
        qQ: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: ri + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        qQ: !0,
        beat: ri + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: ri + 60,
        lead: 180,
        volume: .5 + .06 * FF,
        rate: .82 + .07 * FF
      }];
      return FF >= 4 && IF.push({
        sound: "exp_levelup",
        beat: ri + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), cF && IF.push({
        sound: "trumpetFlare",
        beat: ri + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), IF.push({
        sound: "harp_pling",
        beat: yI,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), IF
    }
    class ki {
      constructor(FF) {
        this.deps = FF, this.pending = new Map, this.localHook = null
      }
      hookWaiting(FF, cF) {
        this.pending.delete(FF);
        const IF = this.deps.now();
        if (null === cF) {
          var KF;
          if ((null === (KF = this.localHook) || void 0 === KF ? void 0 : KF.hookId) === FF) {
            const FF = IF >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(FF)
          }
          return
        }
        const sF = IF + cF;
        this.settle(FF, sF) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(FF, {
          untilMs: IF + 1e3,
          biteAtMs: sF
        }))
      }
      getLocalHook() {
        var FF, cF;
        return null !== (FF = null === (cF = this.localHook) || void 0 === cF ? void 0 : cF.hookId) && void 0 !== FF ? FF : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const FF = this.deps.now();
        for (const [cF, {
            untilMs: IF,
            biteAtMs: KF
          }] of this.pending)(this.settle(cF, KF) || FF > IF) && this.pending.delete(cF)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(FF, cF) {
        const IF = this.deps.getLineOwner(FF);
        if (null === IF) return !1;
        if (!this.deps.isLocalPlayer(IF)) return !0;
        if (this.localHook = {
            hookId: FF,
            biteAtMs: cF
          }, !this.deps.isHushWaiting()) {
          const [cF, IF] = this.deps.getHookPosition(FF);
          this.deps.onCastLanded(cF, IF)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Qi = IF(3339);
    const Yi = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      zi = {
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
    class Bi {
      constructor(FF) {
        this.deps = FF, this.tell = null
      }
      receiveTell(FF) {
        let {
          biteTellTier: cF
        } = FF;
        this.tell = {
          tier: cF,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(FF) {
        const cF = this.tell;
        if (this.tell = null, !FF) return;
        const IF = null !== cF && this.deps.now() - cF.atMs <= 3e3 ? cF.tier : 0;
        this.deps.vibrate(Yi[IF])
      }
      burstAtHook() {
        const FF = this.tell,
          cF = this.deps.getLocalHookPosition();
        null === FF || FF.burst || null === cF || (FF.burst = !0, this.deps.playParticles(function(FF, cF) {
          let [IF, KF, sF] = cF;
          const {
            count: AF,
            rise: uF,
            colour: iF
          } = zi[FF], [bF, oF, rF] = iF;
          return {
            texture: "glint",
            pos1: [IF - .3, KF, sF - .3],
            pos2: [IF + .3, KF + .2, sF + .3],
            dir1: [-.6, uF, -.6],
            dir2: [.6, 1.4 * uF, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: AF,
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
              minColor: [bF, oF, rF, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [bF, oF, rF, 0],
              maxColor: [bF, oF, rF, 0]
            }],
            blendMode: Qi.g.Add,
            hideDist: 48
          }
        }(FF.tier, cF)))
      }
    }
    var Ji = IF(1442),
      Si = IF(2306),
      Vi = IF(49),
      ti = IF(41689),
      Ri = IF(879);
    const fi = Ri.g.MJ * Ri.g.playerEyeToHeightRatio;
    class Mi {
      constructor(FF) {
        this.host = FF, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      OG(FF) {
        this.lava = FF, this.nextUpdateAt = 0
      }
      mG() {
        var FF;
        const cF = this.host.now();
        if (cF < this.nextUpdateAt) return;
        this.nextUpdateAt = cF + 250;
        const IF = this.host.playerPosition(),
          KF = IF && this.findNearest([IF[0], IF[1] + fi, IF[2]]);
        if (!KF || KF.distance >= 40) return void this.stop();
        const sF = .5 * Math.min(1, (40 - KF.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(sF) : this.loop = this.host.play("lavaFlow", sF, KF.position, 40 + fi, 9, !0), null === (FF = this.loop) || void 0 === FF || FF.setPosition(KF.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var FF;
        null === (FF = this.loop) || void 0 === FF || FF.stop(), this.loop = null
      }
      findNearest(FF) {
        let cF = -1,
          IF = 1 / 0;
        for (let KF = 0; KF < this.lava.length; KF += 3) {
          const sF = this.lava[KF] - FF[0],
            AF = this.lava[KF + 1] - FF[1],
            uF = this.lava[KF + 2] - FF[2],
            iF = sF * sF + AF * AF + uF * uF;
          iF < IF && (IF = iF, cF = KF)
        }
        return cF < 0 ? null : {
          position: [this.lava[cF], this.lava[cF + 1], this.lava[cF + 2]],
          distance: Math.sqrt(IF)
        }
      }
    }
    var ei = IF(2438),
      Di = IF(41696);
    const Li = {
      "Grey Portal": "Gray"
    };
    for (const di of kF.Zc) Li[`${di} Portal`] = di;
    const Ci = Object.keys(Li),
      xi = Object.fromEntries(Ci.map((FF => [FF, (0, kF.X)(kF.M[`${(0,kF.Xe)(Li[FF])}Team`])])));
    Object.fromEntries(Ci.map((FF => [FF, kF.M[`${(0,kF.Xe)(Li[FF])}UiText`]])));
    class ai {
      constructor(FF, cF) {
        this.presentation = FF, this.portal = cF, this.unlocked = void 0
      }
      OG(FF) {
        const cF = !1 === this.unlocked && FF;
        this.unlocked = FF, this.mG();
        const {
          min: IF,
          max: KF,
          unlockedBlock: sF
        } = this.portal;
        if (cF && this.presentation.hasChunk(...IF)) {
          const [FF, cF, AF] = xi[sF];
          this.presentation.playParticles({
            pos1: [...IF],
            pos2: KF.map((FF => FF + 1)),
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
              minColor: [FF, cF, AF, 1],
              maxColor: [Math.min(255, FF + 55), Math.min(255, cF + 55), Math.min(255, AF + 90), 1]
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
      mG() {
        var FF;
        const cF = this.unlocked ? this.portal.unlockedBlock : null !== (FF = this.portal.lockedBlock) && void 0 !== FF ? FF : "Light Gray Portal",
          {
            min: IF,
            max: KF
          } = this.portal;
        for (let sF = IF[0]; sF <= KF[0]; sF++)
          for (let FF = IF[1]; FF <= KF[1]; FF++)
            for (let AF = IF[2]; AF <= KF[2]; AF++) this.presentation.hasChunk(sF, FF, AF) && this.presentation.kS(sF, FF, AF) !== cF && this.presentation.IJ(sF, FF, AF, cF)
      }
    }
    var qi = IF(41581);
    IF(41567);
    const Pi = {
        farming_1: {
          raises: FF => "NPC" === FF.type && "chef" === FF.variation,
          rise: .4
        },
        fishing_1: {
          raises: FF => "Draugr Warper" === FF.type,
          rise: .4
        }
      },
      Ti = (FF, cF, IF, KF) => {
        let {
          localPlayerId: AF
        } = KF;
        const uF = new Fs({
          translate: (FF, cF) => (0, os.x)(Ji.h.get().getCurrentLanguageCode(), FF, cF),
          translateWithIcons: (FF, cF) => (0, os.s)(Ji.h.get().getCurrentLanguageCode(), FF, cF),
          setMenuOpen: FF => {
            FF ? (0, ZF.N)() : (0, ZF.m)()
          },
          dismissMenu: ZF.p,
          publishSkills: FF => {
            jF.k.YG(Uc, FF, !0)
          },
          publishQuests: FF => {
            jF.k.YG(Zc, FF, !0)
          },
          publishQuestNotification: FF => {
            jF.k.YG(jc, FF, !0)
          },
          publishDungeons: FF => {
            jF.k.YG(Ec, FF, !0)
          },
          publishCollections: FF => {
            jF.k.YG(JI, FF, !0)
          },
          publishMap: FF => {
            jF.k.YG(rF, FF, !0)
          },
          publishHud: FF => {
            jF.k.YG(gK, FF, !0)
          },
          publishPortalTransit: FF => {
            jF.k.YG(VI, FF, !0)
          },
          isLoadingScreenUp: () => Ks.c.get("loadingOverlayVisible"),
          publishDailyReward: FF => {
            jF.k.YG(pI, FF, !0)
          },
          publishMailbox: FF => {
            jF.k.YG(LI, FF, !0)
          },
          publishQuestGraph: FF => {
            jF.k.YG(xI, FF, !0)
          },
          publishForge: FF => {
            jF.k.YG(gI, FF, !0)
          },
          publishSmuggler: FF => {
            jF.k.YG(FK, FF, !0)
          },
          publishKeepersChair: FF => {
            jF.k.YG(bK, FF, !0)
          },
          publishReachLog: FF => {
            jF.k.YG(rK, FF, !0)
          },
          publishLampLight: FF => {
            jF.k.YG(BK, FF, !0)
          },
          publishMagmaward: FF => {
            jF.k.YG(SK, FF, !0)
          },
          publishGlowtide: FF => {
            jF.k.YG(tK, FF, !0)
          },
          publishGlowMeter: FF => {
            jF.k.YG(pK, FF, !0)
          },
          publishHushWait: FF => {
            jF.k.YG(MK, FF, !0)
          },
          publishPassage: FF => {
            jF.k.YG(KK, FF, !0)
          },
          publishTideCharts: FF => {
            jF.k.YG(DK, FF, !0)
          },
          publishRegulars: FF => {
            jF.k.YG(dK, FF, !0)
          },
          publishHiddenWaters: FF => {
            jF.k.YG(OK, FF, !0)
          },
          publishDialogue: FF => {
            jF.k.YG(hK, FF, !0)
          },
          publishAutographs: FF => {
            jF.k.YG(NK, FF, !0)
          },
          onDailyRewardStarted: FF => {
            aF.playSound(AF, FF.day === DF ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (FF, cF) => {
            aF.playSound(AF, "exp_collect", .35, 1 + .6 * FF / (cF - 1)), jF.k.YG(fI, FF === cF - 1)
          },
          onDailyRewardItemLanded: FF => {
            aF.playSound(AF, "pickUp", .6, 1 + .15 * FF)
          },
          onMailboxStarted: () => {
            aF.playSound(AF, "rpgMetalClick", .6, 1), aF.playSound(AF, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            aF.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: Vi.i,
          requestTracking: FF => {
            aF.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: FF
            })
          },
          requestDungeonEnter: (FF, cF) => {
            aF.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: FF,
              dungeonEnterDifficulty: cF
            })
          },
          requestQuestJump: FF => {
            aF.sendMessageToServer(PF, {
              devQuestsAction: "jump",
              devQuestsQuestId: FF
            })
          },
          requestQuestArrive: (FF, cF) => {
            aF.sendMessageToServer(PF, {
              devQuestsAction: "arrive",
              devQuestsQuestId: FF,
              devQuestsCompletes: cF
            })
          },
          requestForge: FF => {
            let {
              blade: cF,
              guard: IF,
              handle: KF
            } = FF;
            aF.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: cF,
              forgeGuard: IF,
              forgeHandle: KF
            })
          },
          requestDialogue: () => {
            aF.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (FF, cF) => {
            aF.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: FF,
              smugglerSlot: cF
            })
          },
          requestKeepersChairAim: FF => {
            aF.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: FF
            })
          },
          requestReachLogOpen: () => {
            aF.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: FF => {
            aF.sendMessageToServer("skyblockLampLightCommand", FF)
          },
          requestTravel: FF => {
            aF.sendMessageToServer("skyblockMapTravel", FF)
          }
        });
        let iF, bF, oF, GF, QF, YF, VF, tF, RF, pF, eF, LF, xF, aF, qF = null;
        const TF = Pi[null !== IF && void 0 !== IF ? IF : ""],
          lF = (FF, cF) => {
            null !== TF && void 0 !== TF && TF.raises(cF) && aF.setNametagOffset(FF, TF.rise)
          },
          UF = new Bi({
            getLocalHookPosition: () => {
              const FF = hF.getLocalHook();
              return null !== FF && aF.checkValid(FF) ? aF.VV(FF) : null
            },
            playParticles: FF => {
              aF.playParticleEffect(FF)
            },
            vibrate: FF => {
              NF.h.play("fishBite", FF)
            },
            now: () => performance.now()
          }),
          hF = new ki({
            getLineOwner: FF => aF.checkValid(FF) ? aF.getLineOwner(FF) : null,
            isLocalPlayer: FF => aF.isLocalPlayer(FF),
            getHookPosition: FF => {
              const [cF, , IF] = aF.VV(FF);
              return [cF, IF]
            },
            isHushWaiting: () => {
              var FF;
              return "waiting" === (null === (FF = uF.hushWait.getSnapshot()) || void 0 === FF ? void 0 : FF.phase)
            },
            onCastLanded: (FF, cF) => {
              uF.tideCharts.castLanded(FF, cF)
            },
            onLocalHookSettled: () => {
              UF.onLocalHookSettled()
            },
            onLocalWaitEnded: FF => {
              UF.onLocalWaitEnded(FF)
            },
            now: () => performance.now()
          }),
          wF = new Mi({
            now: () => performance.now(),
            playerPosition: () => aF.checkValid(AF) ? aF.VV(AF) : null,
            play: (FF, cF, IF, KF, sF, uF) => aF.playSound(AF, FF, cF, 1, {
              vA: IF,
              maxHearDist: KF,
              refDistance: sF
            }, uF)
          }),
          EF = new Map;
        let gF;
        return {
          onCreate: FF => {
            aF = FF, qF = new Di.SkyblockEntityFacing(FF, TF ? lF : null), uF.portalTransit.resumeArrival(null !== IF && void 0 !== IF ? IF : null), (null !== IF && void 0 !== IF ? IF : sF) === sF && (gF = jF.k.subscribe("toggleMenu", (FF => {
              "inventory|Workbench" === FF && "cross_to_hub" === uF.quests.getTrackedQuestId() && aF.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [KF, sF] of Object.entries(null !== (cF = dF[null !== IF && void 0 !== IF ? IF : ""]) && void 0 !== cF ? cF : {})) {
              var cF;
              EF.set(KF, new ai({
                hasChunk: (cF, IF, KF) => FF.isBlockInLoadedChunk(cF, IF, KF),
                kS: (cF, IF, KF) => FF.blockIdToBlockName(FF.getBlockId(cF, IF, KF)),
                IJ: (cF, IF, KF, sF) => {
                  FF.IJ(cF, IF, KF, sF)
                },
                playParticles: cF => {
                  FF.playParticleEffect(cF)
                }
              }, sF))
            }
            xF = (0, ei.h)((FF => (0, ec.f)(FF) ? (0, ec.c)(FF) : null)), uF.resolveItemName = (cF, IF) => {
              const KF = FF.getItemStat(AF, cF, "displayName");
              return KF && "object" === typeof KF && "translationKey" in KF ? IF(KF.translationKey, (0, os.q)(KF.params, Si.c.shown)) : "string" === typeof KF ? IF(KF) : cF
            }, uF.quests.notifications.onShown = FF => {
              "quest" === FF ? aF.playSound(AF, "magicAccent1", 1, 1) : "skillLevel" === FF ? aF.playSound(AF, "magicAccent1", 1, .6) : "landmark" === FF ? aF.playSound(AF, "trumpetFlare", 1, .6) : "npcNote" === FF ? aF.playSound(AF, "magicAccent2", .8, 1.1) : "started" === FF ? aF.playSound(AF, (0, oi.h)("bigDrumSwish"), 1, 1) : aF.playSound(AF, (0, oi.h)("rpgHandleSmallLeather"), 1, 1)
            }, uF.forge.onPartSelected = () => {
              aF.playSound(AF, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, uF.forge.onOpened = () => {
              ! function(FF) {
                FF.preloadSounds(Gi(4, !0).map((FF => FF.sound)))
              }(FF)
            }, uF.forge.onForgeStarted = (cF, IF, KF) => function(FF, cF, IF, KF, sF) {
              const AF = [],
                uF = [],
                iF = IF => {
                  const KF = FF.playSound(cF, IF.qQ ? (0, oi.h)(IF.sound) : IF.sound, IF.volume, IF.rate);
                  KF && (uF.push(KF), void 0 !== IF.cutAfter && AF.push(setTimeout((() => {
                    KF.fade(KF.getVolume(), 0, 300)
                  }), IF.cutAfter)))
                };
              for (const bF of Gi(IF, KF)) sF ? AF.push(setTimeout((() => {
                iF(bF)
              }), Math.max(0, bF.beat - bF.lead / bF.rate))) : bF.beat !== XI && "magicAccent2" !== bF.sound && "trumpetFlare" !== bF.sound || iF(bF);
              return () => {
                for (const FF of AF) clearTimeout(FF);
                for (const FF of uF) FF.fade(FF.getVolume(), 0, 120)
              }
            }(FF, AF, cF, IF, KF), uF.smuggler.onBought = () => {
              (0, ti.b)(aF, AF)
            }, uF.compass.register(new zF(uF.map, !0)), uF.compass.register(new zF(uF.map, !1)), uF.compass.register(new JF(uF.map)), uF.compass.register(new SF((() => uF.quests.getSnapshot().compassTarget)));
            for (const IF of ["enemy", "npc"]) uF.compass.register(new BF(uF.map, IF, (cF => FF.checkValid(cF) ? FF.VV(cF) : void 0), (cF => FF.isAlive(cF))))
          },
          onAfterRender: (FF, cF) => {
            const IF = aF.checkValid(AF) ? aF.VV(AF) : null;
            uF.navigation.afterRender(IF, performance.now(), cF), uF.glowtide.afterRender(IF, cF.cameraHeading), uF.tideCharts.afterRender(IF), hF.afterRender()
          },
          onClose: () => {
            var FF, cF, IF, KF, sF, AF, rF, kF, YF, zF, BF, JF, SF, fF, MF;
            gF && jF.k.unsubscribe(gF), null === (FF = xF) || void 0 === FF || FF(), wF.dispose(), null === (cF = qF) || void 0 === cF || cF.dispose(), hF.dispose(), uF.dispose(), null === (IF = iF) || void 0 === IF || IF(), null === (KF = bF) || void 0 === KF || KF(), null === (sF = oF) || void 0 === sF || sF(), null === (AF = GF) || void 0 === AF || AF(), null === (rF = QF) || void 0 === rF || rF(), null === (kF = VF) || void 0 === kF || kF(), null === (YF = undefined) || void 0 === YF || YF(), null === (zF = tF) || void 0 === zF || zF(), null === (BF = RF) || void 0 === BF || BF(), null === (JF = pF) || void 0 === JF || JF(), null === (SF = eF) || void 0 === SF || SF(), null === (fF = undefined) || void 0 === fF || fF(), null === (MF = LF) || void 0 === MF || MF()
          },
          onPlayerChangeBlock: (FF, cF, KF, sF, iF, bF) => {
            if (FF === AF && "Air" === bF) {
              const FF = aF.getClientOption(AF, "creative");
              uF.skills.predictBlock([cF, KF, sF], iF, FF);
              const bF = function(FF, cF) {
                  if ("hub" === cF || "farming_1" === cF || "mining_1" === cF) return !HF.has(FF) || "hub" !== cF && "mining_1" !== cF ? Object.hasOwn(yF, FF) ? yF[FF] : void 0 : XF
                }(iF, IF),
                oF = ("hub" === IF || "mining_1" === IF) && (kF.Pd.some((FF => FF === iF)) || Object.hasOwn(OF, iF) || "mining_1" === IF && "Block of Coal" === iF);
              FF || void 0 === bF && !oF || aF.IJ(cF, KF, sF, null !== bF && void 0 !== bF ? bF : XF)
            }
          },
          onPlayerAttackEntity: (FF, cF) => {
            if (FF !== AF || "Player" !== aF.getEntityType(cF)) return;
            const [IF, KF, sF] = aF.VV(cF);
            aF.burstParticlePreset("critical", [IF, KF + 1, sF], 10)
          },
          onChangeBlockFail: FF => {
            for (const {
                FI: cF
              }
              of FF) uF.skills.rejectBlock(cF)
          },
          onReceivedMessageFromServer: (FF, cF) => {
            if ("skyblockGatedPortal" === FF) {
              var IF;
              const [FF, KF] = cF;
              return void(null === (IF = EF.get(FF)) || void 0 === IF || IF.OG(KF))
            }
            if ("skyblockDailyReward" === FF) return void uF.dailyReward.OG(cF);
            if ("skyblockMailbox" === FF) return void uF.mailbox.OG(cF);
            if ("skyblockPortalTransit" === FF) return void uF.portalTransit.OG(cF);
            if ("skyblockLava" === FF) return void wF.OG(cF);
            if ("skyblockForge" === FF) return void uF.forge.OG(cF);
            if ("skyblockMagmaward" === FF) return void uF.magmaward.OG(cF);
            if ("skyblockGlowtide" === FF) return void uF.glowtide.OG(cF);
            if ("skyblockGlowMeter" === FF) return void uF.glowMeter.OG(cF);
            if ("skyblockHushWait" === FF) return void uF.hushWait.OG(cF);
            if ("skyblockPassage" === FF) {
              const FF = cF;
              return uF.passage.OG(FF), uF.reachLog.receivePassagePhase(FF.passagePhase), pF ??= (0, fF.t)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: uF.passage.show
              }), void uF.keepersChair.receivePassage({
                keepersChairPassagePhase: FF.passagePhase,
                keepersChairPassageNextPhase: FF.passageNextPhase,
                keepersChairPassageTurnsInMs: FF.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === FF) {
              const FF = cF;
              return uF.tideCharts.OG(FF), void(FF.tideCharts.length > 0 && (eF ??= (0, fF.t)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: uF.tideCharts.show
              })))
            }
            if (FF === mF.y) {
              var KF;
              const {
                hookId: FF,
                waiting: IF
              } = cF;
              return void hF.hookWaiting(FF, null !== (KF = null === IF || void 0 === IF ? void 0 : IF.remainingMs) && void 0 !== KF ? KF : null)
            }
            if ("skyblockBiteTell" === FF) return void UF.receiveTell(cF);
            if ("skyblockSmuggler" === FF) return void uF.smuggler.OG(cF);
            if ("skyblockKeepersChair" === FF) return uF.keepersChair.OG(cF), void uF.lampLight.setAtChair(uF.keepersChair.isAtChair());
            if ("skyblockLampLight" === FF) {
              const FF = cF;
              var sF;
              if (uF.lampLight.OG(FF), FF.lampLightReleasing) RF ??= (0, fF.t)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  uF.lampLight.setRelease(!1)
                }
              });
              else null === (sF = RF) || void 0 === sF || sF(), RF = void 0;
              return
            }
            if ("skyblockRegulars" === FF) return void uF.regulars.OG(cF);
            if ("skyblockHiddenWaters" === FF) return void uF.hiddenWaters.OG(cF);
            if ("skyblockReachLog" === FF) return uF.reachLog.OG(cF), void(tF ??= (0, fF.t)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: kK
              },
              onClick: uF.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === FF) {
              for (const [FF, IF, KF, sF] of cF) aF.IJ(FF, IF, KF, sF);
              return
            }
            if ("skyblockHud" === FF) uF.receiveHud(cF);
            else if ("skyblockMap" === FF) uF.map.OG(cF);
            else if (FF === nF.g) uF.skills.OG(cF);
            else if (FF === CF && "dialogue" === cF.kind) uF.dialogue.OG(cF);
            else if (FF === CF) uF.quests.OG(cF);
            else if ("skyblockDungeons" === FF) uF.dungeons.OG(cF);
            else if ("sbCollections" === FF) uF.collections.OG(cF);
            else if ("skyblockQuestGraph" === FF) uF.questGraph.OG(cF);
            else {
              if ("skyblockAutographs" !== FF) return;
              uF.autographs.OG(cF)
            }
            if (!bF && uF.map.getSnapshot().enabled) {
              const FF = (0, fF.t)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: uF.map.show
                }),
                cF = (0, ZF.U)(uF.map.show);
              bF = () => {
                FF(), cF()
              }
            }!oF && uF.skills.getSnapshot().enabled && (oF = (0, fF.t)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: uF.skills.show
            })), !VF && uF.collections.getSnapshot().enabled && (VF = (0, fF.t)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: uF.collections.show
            })), !GF && uF.quests.getSnapshot().enabled && (GF = (0, fF.t)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: uF.quests.show
            })), !LF && uF.autographs.getSnapshot().enabled && (LF = (0, fF.t)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: uF.autographs.show
            }));
            const AF = uF.dungeons.getSnapshot().enabled;
            var rF;
            (oF || GF || AF) && YF !== AF && (YF = AF, null === (rF = QF) || void 0 === rF || rF(), QF = (0, fF.t)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: qi
              },
              disabled: !AF,
              panel: !0,
              onClick: uF.dungeons.show
            }));
            iF || (iF = (0, ZF.Y)((0, MF.createElement)(ii, {
              controller: uF
            }), {
              content: (0, MF.createElement)(bi, {
                controller: uF
              }),
              onClose: uF.close
            }))
          },
          mG: () => {
            var FF;
            for (const cF of EF.values()) cF.mG();
            wF.mG(), null === (FF = qF) || void 0 === FF || FF.mG(), uF.skills.mG(), uF.quests.mG(), uF.dailyReward.mG(), uF.mailbox.mG(), uF.map.mG()
          }
        }
      }
  },
  41549: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      h: () => sF
    });
    var KF = IF(450);
    const sF = (0, KF.Qb)([0, 0, -1]),
      AF = [{
        name: "S",
        bearing: (0, KF.Qb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, KF.Qb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: sF
      }, {
        name: "W",
        bearing: (0, KF.Qb)([1, 0, 0])
      }]
  },
  41546: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      e: () => AF
    });
    var KF = IF(41549);

    function sF(FF, cF, IF) {
      return [100 * (IF.mapMaxX - FF) / (IF.mapMaxX - IF.mapMinX), 100 * (cF - IF.mapMinZ) / (IF.mapMaxZ - IF.mapMinZ)]
    }

    function AF(FF, cF, IF, AF) {
      const [uF, iF] = sF(FF, cF, AF), bF = KF.h - IF;
      return {
        rotation: bF,
        transform: `rotate(${bF}rad) translate(-${uF}%, -${iF}%)`
      }
    }
  },
  39207: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      g: () => KF
    });
    const KF = "skyblockSkills",
      sF = "skills_test_gym"
  },
  41595: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  41600: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  41607: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  41610: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  41616: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  41624: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  41633: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  41637: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  41642: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  41648: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  41650: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  41656: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  41661: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41665: (FF, cF, IF) => {
    FF.exports = IF.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);