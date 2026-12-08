export const id = 281;
export const ids = [66, 281];
export const modules = {
  42539: (PP, JP, RP) => {
    var AP = {
      "./combat_1.png": 42548,
      "./dungeon_crumbling_crypt.png": 42554,
      "./dungeon_frozen_hollow.png": 42560,
      "./dungeon_wildwood_grove.png": 42568,
      "./dungeons.png": 42571,
      "./farming_1.png": 42579,
      "./fishing_1.png": 42586,
      "./hub.png": 42591,
      "./island.png": 42593,
      "./mining_1.png": 42599,
      "./mining_1_bridge.png": 42605,
      "./mining_1_gallery.png": 42613,
      "./mining_1_hollow.png": 42621,
      "./mining_1_village.png": 42623
    };

    function fP(PP) {
      var JP = sP(PP);
      return RP(JP)
    }

    function sP(PP) {
      if (!RP.o(AP, PP)) {
        var JP = new Error("Cannot find module '" + PP + "'");
        throw JP.code = "MODULE_NOT_FOUND", JP
      }
      return AP[PP]
    }
    fP.keys = function() {
      return Object.keys(AP)
    }, fP.resolve = sP, PP.exports = fP, fP.id = 42539
  },
  42643: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      e: () => sP
    });
    const AP = new WeakMap;

    function fP(PP, JP) {
      return AP.set(PP, JP), PP
    }

    function sP(PP) {
      var JP;
      return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
    }
  },
  42477: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    class AP {
      constructor(PP, JP, RP) {
        this.lg = PP, this.beforeOpen = JP, this.afterClose = RP, this.open = !1, this.Yy = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Yy && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(PP) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(PP)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Yy = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Yy || (this.snapshot = this.buildSnapshot(), this.lg(this.snapshot))
      }
    }
  },
  42664: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      SkyblockEntityFacing: () => GP,
      needsSkyblockEntityFacing: () => SP
    });
    var AP = RP(762),
      fP = RP(3587),
      sP = RP(42671);

    function SP(PP, JP) {
      if (PP.metaInfo === AP.b || "Iron Guardian" === PP.type || "Gold Guardian" === PP.type) return !0;
      if ("Pig" === PP.type) return "sitting" === PP.pose;
      if ("Person" !== PP.meshKind || void 0 === PP.meshOpts) return !1;
      let RP = null === JP || void 0 === JP ? void 0 : JP.get(PP.meshOpts);
      if (void 0 === RP) {
        var sP, SP;
        const AP = (0, fP.j)(PP);
        RP = !1, "pig_napoleon" === (null === AP || void 0 === AP || null === (sP = AP.opts.textures) || void 0 === sP ? void 0 : sP.head) ? RP = !0 : "npc_pig_head" === (null === AP || void 0 === AP || null === (SP = AP.opts.textures) || void 0 === SP ? void 0 : SP.head) && (RP = "sitting" === AP.opts.pose || "sitting"), JP && (JP.size >= 256 && JP.clear(), JP.set(PP.meshOpts, RP))
      }
      return "sitting" === RP ? "sitting" === PP.pose : RP
    }(0, sP.e)("skyblock", ((PP, JP) => {
      JP.setFacingTolerance(SP(PP) ? 0 : null)
    }));
    class GP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = PP, this.alsoVisit = JP, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = PP => {
          var JP;
          const RP = this.api.getEntityInfo(PP);
          RP && (SP(RP, this.meshFacingCache) && (this.api.setFacingTolerance(PP, 0), this.nextFacing.add(PP)), null === (JP = this.alsoVisit) || void 0 === JP || JP.call(this, PP, RP))
        }
      }
      cg() {
        const {
          api: PP
        } = this, JP = this.nextFacing;
        PP.forEachEntity(this.visit);
        for (const RP of this.facing) JP.has(RP) || PP.setFacingTolerance(RP, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = JP
      }
      dispose() {
        for (const PP of this.facing) this.api.setFacingTolerance(PP, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  42463: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => cG
    });
    var AP = RP(42420);
    const fP = "island";
    var sP = RP(42465);

    function SP(PP, JP, RP) {
      const AP = "local" === JP,
        SP = PP.background,
        lP = JP => SP ? (0, sP.c)(JP[0] - PP.mapOrigin[0], JP[2] - PP.mapOrigin[2], SP.bounds) : [50, 50],
        wP = (PP.insideDungeon ? [] : PP.landmarks).map((PP => {
          var JP, AP;
          return {
            id: PP.id,
            name: RP(PP.visited && PP.nameKey ? null !== (JP = PP.mapLabelKey) && void 0 !== JP ? JP : PP.nameKey : "skyblockGame:mapUnknown"),
            icon: PP.visited && null !== (AP = PP.icon) && void 0 !== AP ? AP : "unknown",
            visited: PP.visited,
            current: !1,
            position: lP(PP.position),
            travelKind: "landmark",
            travelId: PP.id
          }
        })),
        IP = PP.zones.map((JP => {
          var AP;
          return {
            id: JP.id,
            name: RP(JP.visited && JP.nameKey ? JP.nameKey : "skyblockGame:mapUnknown"),
            icon: JP.visited && null !== (AP = JP.icon) && void 0 !== AP ? AP : "unknown",
            visited: JP.visited,
            current: JP.id === PP.zoneId,
            position: JP.position,
            thumbnail: JP.visited ? JP.id : void 0,
            travelKind: "zone",
            travelId: JP.id
          }
        })),
        gP = PP.insideDungeon || !SP ? [] : PP.portals.map((PP => {
          var JP;
          return {
            id: PP.id,
            name: RP(null !== (JP = PP.nameKey) && void 0 !== JP ? JP : "skyblockGame:mapUnknown"),
            icon: PP.visited ? "dungeons" === PP.destination ? "portal_orange" : "portal" : "unknown",
            visited: PP.visited,
            current: !1,
            position: lP(PP.position),
            colour: PP.colour,
            travelKind: "zone",
            travelId: PP.destination
          }
        })),
        jP = AP ? wP : IP,
        vP = jP.filter((PP => PP.visited)).length,
        yP = SP ? (SP.bounds.mapMaxX - SP.bounds.mapMinX) / (SP.bounds.mapMaxZ - SP.bounds.mapMinZ) : 2,
        zP = SP ? JSON.stringify([SP.bounds, PP.mapOrigin]) : "";
      return {
        local: AP,
        points: jP,
        portals: AP ? gP : [],
        progress: jP.length ? RP("skyblockGame:mapDiscovered", {
          current: String(vP),
          total: String(jP.length)
        }) : null,
        percent: jP.length ? 100 * vP / jP.length : 0,
        canTravel: [...jP, ...AP ? gP : []].some((PP => PP.visited && !PP.current)),
        noLandmarks: AP && !PP.insideDungeon && 0 === wP.length,
        background: SP ? {
          imageKey: SP.imageKey,
          fallbackImageKey: PP.zoneId,
          geometryKey: zP,
          label: RP(SP.labelKey),
          colour: SP.backgroundColour,
          ratio: yP
        } : null,
        connections: GP(PP.zones),
        minimap: SP ? {
          imageKey: SP.imageKey,
          fallbackImageKey: PP.zoneId,
          geometryKey: zP,
          label: RP(SP.labelKey),
          colour: SP.backgroundColour,
          caption: RP(PP.zoneId === fP ? "skyblockGame:zoneIsland" : SP.labelKey),
          width: (SP.bounds.mapMaxX - SP.bounds.mapMinX) / SP.minimapSpan * 100 + "%",
          height: (SP.bounds.mapMaxZ - SP.bounds.mapMinZ) / SP.minimapSpan * 100 + "%",
          markers: [...wP, ...gP]
        } : null
      }
    }

    function GP(PP) {
      const JP = new Set;
      return PP.flatMap((RP => RP.connections.flatMap((AP => {
        const fP = PP.find((PP => PP.id === AP)),
          sP = [RP.id, AP].sort().join("|");
        return !fP || JP.has(sP) ? [] : (JP.add(sP), [{
          id: `${RP.id}-${AP}`,
          start: RP.position,
          end: fP.position,
          explored: RP.visited && fP.visited
        }])
      }))))
    }
    var lP = RP(42477);
    class wP extends lP.b {}
    const IP = "skyblockMapView";
    class gP extends wP {
      constructor(PP, JP, RP) {
        let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(PP, fP, sP), this.requestTravel = JP, this.translate = RP, this.now = SP, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = PP => {
          this.tab = PP, this.feedbackKey = "", this.emit()
        }, this.travel = (PP, JP) => {
          if (!this.map || this.pending || this.Yy) return;
          const RP = ("zone" === PP ? this.map.zones : this.map.landmarks).find((PP => PP.id === JP));
          if (RP) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in RP && !RP.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (RP.visited)
              if ("zone" === PP && JP === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const RP = ++this.nextRequestId;
                this.pending = {
                  requestId: RP,
                  expiresAt: this.now() + AP.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: PP,
                  mapTravelTargetId: JP,
                  mapTravelRequestId: RP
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
      setTranslator(PP) {
        this.translate = PP, this.emit()
      }
      Xg(PP) {
        var JP;
        if (!this.Yy)
          if ("entities" !== PP.kind)
            if ("open" !== PP.kind) {
              var RP, AP;
              if ("snapshot" === PP.kind)(null === (RP = PP.snapshot) || void 0 === RP ? void 0 : RP.zoneId) !== (null === (AP = this.map) || void 0 === AP ? void 0 : AP.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = PP.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === PP.kind) {
                var fP;
                PP.requestId === (null === (fP = this.pending) || void 0 === fP ? void 0 : fP.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (PP.requestId === (null === (JP = this.pending) || void 0 === JP ? void 0 : JP.requestId)) {
                var sP;
                this.pending = null, this.feedbackKey = null !== (sP = PP.errorKey) && void 0 !== sP ? sP : "", null === PP.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = PP.entities
      }
      cg() {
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
          presentation: this.map ? SP(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var jP = RP(457);
    const vP = 67.5 * Math.PI / 180;

    function yP(PP, JP) {
      const RP = Math.abs(PP);
      if (RP > vP || JP.trackHalfWidth <= 0) return null;
      const AP = JP.trackHalfWidth,
        fP = JP.screenHalfWidth / (JP.tanHalfFovX * Math.max(.5, Math.cos(JP.pitch))),
        sP = Math.min(Math.atan(.6 * AP / fP), .75 * vP),
        SP = fP * Math.tan(sP);
      let GP;
      if (RP <= sP) GP = fP * Math.tan(RP);
      else {
        const PP = vP - sP,
          JP = Math.max(0, fP * PP / (Math.cos(sP) ** 2 * (AP - SP)) - 1),
          lP = (RP - sP) / PP;
        GP = SP + (AP - SP) * (1 + JP) * lP / (1 + JP * lP)
      }
      return 50 + Math.sign(PP) * GP * 50 / AP
    }
    class zP {
      constructor(PP, JP) {
        this.map = PP, this.visited = JP, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = JP ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const PP = this.map.getSnapshot().map;
        return !PP || PP.insideDungeon ? [] : PP.landmarks.filter((PP => PP.visited === this.visited)).map((PP => {
          var JP, RP;
          return {
            id: `landmark:${PP.id}`,
            position: PP.position,
            icon: null !== (JP = PP.icon) && void 0 !== JP ? JP : "unknown",
            nameKey: null !== (RP = PP.nameKey) && void 0 !== RP ? RP : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class pP {
      constructor(PP, JP, RP, AP) {
        this.map = PP, this.kind = JP, this.position = RP, this.alive = AP, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = JP, this.range = "enemy" === JP ? 48 : 64, this.limit = 12
      }
      YH(PP) {
        if ("enemy" !== this.kind || this.alive(PP.vP)) return this.position(PP.vP)
      }
      getPoints() {
        const PP = [];
        for (const AP of this.map.getEntities()) {
          if (AP.kind !== this.kind || "enemy" === this.kind && !this.alive(AP.compassEntityId)) continue;
          const fP = this.position(AP.compassEntityId);
          var JP, RP;
          if (fP) PP.push({
            id: `${this.kind}:${AP.compassEntityId}`,
            vP: AP.compassEntityId,
            kind: this.kind,
            icon: null !== (JP = AP.icon) && void 0 !== JP ? JP : AP.npcSkin ? `npc_${AP.npcSkin}` : this.kind,
            displayName: AP.displayName,
            position: fP,
            nameKey: null !== (RP = AP.nameKey) && void 0 !== RP ? RP : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return PP
      }
    }
    class xP {
      constructor(PP) {
        this.map = PP, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const PP = this.map.getSnapshot().map;
        return !PP || PP.insideDungeon ? [] : PP.portals.map((PP => {
          var JP;
          return {
            id: "portal:" + PP.id,
            kind: "portal",
            position: PP.position,
            nameKey: null !== (JP = PP.nameKey) && void 0 !== JP ? JP : "skyblockGame:compassUnvisitedZone",
            icon: PP.visited ? "dungeons" === PP.destination ? "portal_orange" : "portal" : "unknown",
            colour: PP.colour
          }
        }))
      }
    }
    class LP {
      constructor(PP) {
        this.target = PP, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const PP = this.target();
        return PP ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: PP.position,
          nameKey: PP.nameKey
        }] : []
      }
    }

    function HP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP.position;
      const fP = AP[0] - JP[0],
        sP = AP[2] - JP[2];
      return {
        ...PP,
        position: AP,
        offset: jP.b.computeShortestRotation(RP, (0, jP.Ob)([fP, 0, sP])),
        distance: Math.hypot(fP, AP[1] - JP[1], sP)
      }
    }
    let ZP;

    function nP(PP, JP) {
      var RP;
      return (null === (RP = ZP) || void 0 === RP ? void 0 : RP.locale) !== JP && (ZP = {
        locale: JP,
        near: new Intl.NumberFormat(JP, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(JP, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (PP < 10 ? ZP.near : ZP.far).format(PP)
    }
    class DP {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(PP) {
        return this.providers.set(PP.id, PP), this.refreshAt = 0, () => {
          this.providers.get(PP.id) === PP && (this.providers.delete(PP.id), this.refreshAt = 0)
        }
      }
      frame(PP, JP, RP) {
        if (RP >= this.refreshAt) {
          this.refreshAt = RP + 200, this.candidates = [];
          for (const JP of this.providers.values()) {
            if (!JP.enabled) continue;
            const RP = JP.getPoints().map((JP => {
              const RP = JP.position;
              return {
                point: JP,
                distance: Math.hypot(RP[0] - PP[0], RP[1] - PP[1], RP[2] - PP[2])
              }
            })).filter((PP => PP.distance <= JP.range)).sort(((PP, JP) => PP.distance - JP.distance)).slice(0, JP.limit);
            for (const {
                point: PP
              }
              of RP) this.candidates.push({
              provider: JP,
              point: PP
            })
          }
        }
        const AP = [];
        for (const {
            point: fP,
            provider: sP
          }
          of this.candidates) {
          if (!sP.enabled) continue;
          const RP = sP.YH ? sP.YH(fP) : fP.position;
          if (RP) {
            const sP = HP(fP, PP, JP, RP);
            Math.abs(sP.offset) <= vP && AP.push(sP)
          }
        }
        return AP
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var TP = RP(3904),
      hP = RP(71);
    const aP = [{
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
      YP = aP.length;

    function iP(PP) {
      return PP >= YP ? 1 : PP + 1
    }
    const WP = "skyblockQuests",
      mP = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      OP = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function rP(PP) {
      let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const RP = Math.max(0, Math.floor(PP)),
        AP = Math.floor(RP % 1e3 / 100),
        fP = Math.floor(RP / 1e3),
        sP = fP % 60,
        SP = Math.floor(fP / 60),
        GP = SP % 60,
        lP = Math.floor(SP / 60),
        wP = PP => PP < 10 ? `0${PP}` : String(PP),
        IP = JP ? `.${AP}` : "";
      return lP > 0 ? `${lP}:${wP(GP)}:${wP(sP)}${IP}` : `${GP}:${wP(sP)}${IP}`
    }
    const XP = "skyblockDevQuests",
      oP = "none",
      NP = {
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
      cP = "Compressed Messy Stone",
      FP = {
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
      kP = ["Stone", "Diorite", "Andesite", "Granite"],
      qP = new Set(kP),
      eP = (Object.keys(FP), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const dP = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function KP(PP, JP) {
      const RP = Math.floor(5 * PP / (2 * JP + 1));
      return Math.min(4, Math.max(0, RP))
    }
    var BP = RP(795);
    var QP = RP(39891);
    var CP = RP(42481),
      MP = RP(3902),
      UP = RP(23),
      tP = RP(11235);
    const bP = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      VP = 1e3;

    function EP(PP) {
      return Math.max(0, PP)
    }

    function uP(PP) {
      return 1 + .01 * EP(PP)
    }

    function PJ(PP) {
      return 1 + .005 * EP(PP)
    }

    function JJ(PP) {
      return 1 + .005 * EP(PP)
    }

    function RJ(PP) {
      return .01 * EP(PP)
    }

    function AJ(PP) {
      return 150 / (150 + EP(PP))
    }

    function fJ(PP) {
      return 1 + .002 * EP(PP)
    }

    function sJ(PP) {
      return Math.round(10 * PP) / 10
    }

    function SJ(PP, JP) {
      switch (PP) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: sJ(100 * (PJ(JP) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: sJ(100 * (uP(JP) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: sJ(100 * (JJ(JP) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: sJ(100 * RJ(JP))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: sJ(100 * (1 - AJ(JP)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: sJ(100 * (fJ(JP) - 1))
          }
      }
    }

    function GJ(PP) {
      return "farming" === PP ? 200 : 100
    }

    function lJ(PP, JP) {
      if (!Number.isSafeInteger(PP) || PP < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const RP = GJ(JP),
        AP = PP => function(PP, JP) {
          return GJ(PP) * JP * (JP + 1) / 2
        }(JP, PP);
      let fP = Math.min(VP, Math.floor((Math.sqrt(8 * PP / RP + 1) - 1) / 2));
      return fP < VP && AP(fP + 1) <= PP ? fP++ : AP(fP) > PP && fP--, {
        totalXp: PP,
        level: fP,
        xpIntoLevel: PP - AP(fP),
        xpForNextLevel: fP === VP ? null : RP * (fP + 1)
      }
    }
    const wJ = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function IJ(PP) {
      return wJ.has(PP)
    }
    const gJ = new Set(jP.Bb);

    function jJ(PP) {
      return gJ.has(PP)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const vJ = {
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
      zJ = {
        ...yJ,
        ...Object.fromEntries(Object.entries(eP).map((PP => {
          let [JP, RP] = PP;
          return [JP, 9 * yJ[RP]]
        })))
      },
      pJ = {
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
      xJ = {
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
    const LJ = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      HJ = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function ZJ(PP) {
      return `rgb(${HJ[PP].join(", ")})`
    }

    function nJ(PP, JP, RP) {
      if (!RP) return PP(JP);
      const AP = {};
      for (const [fP, sP] of Object.entries(RP)) AP[fP] = "string" === typeof sP ? sP : PP(sP.translationKey);
      return PP(JP, AP)
    }
    class DJ {
      constructor(PP, JP) {
        this.now = PP, this.getJournal = JP, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(PP) {
        const JP = TJ(PP);
        if (JP) this.pending.push(PP);
        else {
          const JP = this.pending.findIndex(TJ);
          this.pending.splice(-1 === JP ? this.pending.length : JP, 0, PP)
        }
        return (null === this.current || null !== this.followUp && !JP) && (this.advance(), !0)
      }
      setHeld(PP) {
        return this.held = PP, !PP && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      cg() {
        const PP = this.getJournal(),
          JP = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === JP ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === JP || void 0 === JP ? void 0 : JP.kind) && PP && PP.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === JP || void 0 === JP ? void 0 : JP.kind)) {
          const PP = this.findFollowUp(this.current);
          if ("step" !== (null === PP || void 0 === PP ? void 0 : PP.kind) || PP.questId !== JP.questId || PP.step.id !== JP.step.id) return this.showFollowUp(PP, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(PP, JP, RP) {
        var AP, fP, sP, SP;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, PP, RP);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, PP);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, PP, JP);
        const {
          questCompletionKind: GP,
          questCompletionNameKey: lP
        } = this.current, wP = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, IP = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, gP = "step" === (null === (AP = this.followUp) || void 0 === AP ? void 0 : AP.kind) ? this.followUp : null, jP = "explore" === (null === (fP = this.followUp) || void 0 === fP ? void 0 : fP.kind);
        let vP;
        return vP = jP ? PP("skyblockGame:questExploreTitle") : null !== gP ? "quest" === GP ? PP("skyblockGame:questNextQuestTitle", {
          quest: PP(gP.questNameKey)
        }) : PP("skyblockGame:questNextStepTitle") : PP("started" === GP ? "skyblockGame:questStartedTitle" : "quest" === GP ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? GP : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: vP,
          name: jP ? JP("skyblockGame:questExploreName") : null !== gP ? nJ(JP, gP.step.nameKey, gP.step.nameParams) : nJ(JP, lP, wP),
          description: jP ? JP("skyblockGame:questExploreDescription") : null === gP ? null : nJ(JP, gP.step.descriptionKey, gP.step.descriptionParams),
          reward: null === this.followUp && IP > 0 ? JP("skyblockGame:questCoinRewardSuffix", {
            amount: IP.toLocaleString(RP)
          }) : null,
          iconItem: null !== (sP = null === gP || void 0 === gP ? void 0 : gP.step.questIconItem) && void 0 !== sP ? sP : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== gP && (null === (SP = this.getJournal()) || void 0 === SP ? void 0 : SP.trackedQuestId) === gP.questId ? gP.step.nameKey : null
        }
      }
      getSkillLevelView(PP, JP, RP) {
        let {
          skill: AP,
          beforeLevel: fP,
          level: sP
        } = PP;
        const SP = SJ(AP, fP),
          GP = SJ(AP, sP);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: JP(`skyblockGame:${AP}`),
          name: JP("skyblockGame:skillLevelUp", {
            to: sP.toLocaleString(RP)
          }),
          description: SP.percent === GP.percent ? null : JP(`${GP.translationKey}Change`, {
            before: SP.percent.toLocaleString(RP),
            after: GP.percent.toLocaleString(RP)
          }),
          reward: null,
          iconItem: LJ[AP],
          accent: ZJ(AP),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(PP, JP) {
        let {
          landmarkNameKey: RP
        } = PP;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: JP("skyblockGame:landmarkDiscovered"),
          name: JP(RP),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(PP, JP, RP) {
        let {
          titleKey: AP,
          textKey: fP,
          params: sP = {},
          nameKeys: SP = {},
          iconItem: GP = null
        } = PP;
        const lP = {
          ...sP
        };
        for (const [wP, IP] of Object.entries(SP)) lP[wP] = JP(IP);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: JP(AP),
          name: RP(fP, lP),
          description: null,
          reward: null,
          iconItem: GP,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var PP;
        if (null !== this.followUp) return 5600;
        switch (null === (PP = this.current) || void 0 === PP ? void 0 : PP.questCompletionKind) {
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
      showFollowUp(PP, JP) {
        null === PP || this.held ? this.advance() : (this.followUp = PP, this.token++, this.shownAt = this.now(), this.expiresAt = null !== JP && void 0 !== JP ? JP : this.shownAt + this.durationMs())
      }
      findFollowUp(PP) {
        var JP;
        const RP = this.getJournal();
        if (!RP || this.hasPendingQuestPopup() || TJ(PP)) return null;
        const AP = "started" === PP.questCompletionKind ? RP.active.some((JP => JP.id === PP.questCompletionQuestId)) : "quest" === PP.questCompletionKind ? RP.completed.some((JP => JP.id === PP.questCompletionQuestId)) : [...RP.active, ...RP.completed].some((JP => JP.id === PP.questCompletionQuestId && JP.subquests.some((JP => JP.id === PP.questCompletionStepId && "completed" === JP.status))));
        if (!AP) return null;
        if ("quest" === PP.questCompletionKind && 0 === RP.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const fP = RP.active.find((PP => PP.id === RP.trackedQuestId)),
          sP = null !== (JP = null === fP || void 0 === fP ? void 0 : fP.subquests.find((PP => "ready" === PP.status))) && void 0 !== JP ? JP : null === fP || void 0 === fP ? void 0 : fP.subquests.find((PP => "active" === PP.status));
        return sP ? {
          kind: "step",
          questId: fP.id,
          questNameKey: fP.nameKey,
          step: sP
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((PP => !TJ(PP)))
      }
      advance() {
        var PP;
        this.current = this.held ? null : null !== (PP = this.pending.shift()) && void 0 !== PP ? PP : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function TJ(PP) {
      return hJ(PP.questCompletionKind)
    }

    function hJ(PP) {
      return "skillLevel" === PP || "landmark" === PP || "npcNote" === PP
    }
    var aJ = RP(42497),
      YJ = RP(42506),
      iJ = RP(42452),
      WJ = RP(3604);
    const mJ = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function OJ(PP) {
      const JP = new WJ.g(PP);
      return {
        radius: 45,
        squareness: 3,
        wobbles: mJ.map((PP => {
          let {
            lobes: RP,
            amount: AP
          } = PP;
          return {
            lobes: RP[Math.floor(JP.next() * RP.length)],
            amount: AP[0] + JP.next() * (AP[1] - AP[0]),
            phase: 2 * JP.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function rJ(PP) {
      let {
        radius: JP,
        squareness: RP,
        wobbles: AP,
        samples: fP
      } = PP;
      const sP = [];
      for (let SP = 0; SP < fP; SP++) {
        const PP = 2 * Math.PI * SP / fP,
          GP = Math.cos(PP),
          lP = Math.sin(PP),
          wP = JP * (Math.abs(GP) ** RP + Math.abs(lP) ** RP) ** (-1 / RP) * AP.reduce(((JP, RP) => {
            let {
              lobes: AP,
              amount: fP,
              phase: sP
            } = RP;
            return JP + fP * Math.sin(AP * PP + sP)
          }), 1);
        sP.push(`${(50+wP*GP).toFixed(2)} ${(50+wP*lP).toFixed(2)}`)
      }
      return `M${sP.join("L")}Z`
    }
    var XJ = RP(4500);
    const oJ = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class NJ {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Yy = !1, this.mountCompass = PP => {
          var JP;
          if (null === (JP = this.stopLayout) || void 0 === JP || JP.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !PP || this.Yy) return;
          const RP = PP.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: PP,
            track: RP,
            label: PP.querySelector(".SkyblockCompassLabel")
          }, RP.replaceChildren();
          for (let fP = 0; fP < 4; fP++) {
            const PP = document.createElement("span");
            PP.className = "SkyblockCompassCardinal", RP.appendChild(PP), this.cardinals.push(PP)
          }
          const AP = (0, iJ.d)(oJ, [PP], this.layout);
          this.stopLayout = () => {
            AP(), RP.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = PP => {
          this.terrain = this.Yy ? null : PP, this.render(this.frame)
        }, this.mountMinimapSearchArea = PP => {
          this.mountSearchArea("minimap", PP)
        }, this.mountMapSearchArea = PP => {
          this.mountSearchArea("map", PP)
        }, this.mountPlayer = PP => {
          this.player = this.Yy ? null : PP, this.render(this.frame)
        }, this.mountWaypoint = PP => {
          var JP, RP;
          if (null === (JP = this.stopWaypoint) || void 0 === JP || JP.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !PP || this.Yy) return;
          const AP = PP.querySelector(".SkyblockQuestWaypointMarker");
          AP.replaceChildren((0, YJ.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: PP,
            marker: AP,
            clip: PP.querySelector(".SkyblockQuestWaypointTextClip"),
            text: PP.querySelector(".SkyblockQuestWaypointText"),
            label: PP.querySelector(".SkyblockQuestWaypointLabel"),
            distance: PP.querySelector(".SkyblockQuestWaypointDistance"),
            hint: PP.querySelector(".SkyblockQuestWaypointHint")
          };
          const fP = () => {
              this.waypointMarkerSize = {
                width: AP.offsetWidth,
                height: AP.offsetHeight
              }, this.waypointInset = {
                x: AP.offsetWidth / 2 + 8,
                top: AP.offsetHeight + 8,
                bottom: 8
              }
            },
            sP = new ResizeObserver((() => {
              fP(), this.render(this.frame)
            }));
          sP.observe(AP, {
            box: "border-box"
          });
          const SP = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", SP), null === (RP = window.visualViewport) || void 0 === RP || RP.addEventListener("resize", SP), this.stopWaypoint = () => {
            var PP;
            sP.disconnect(), window.removeEventListener("resize", SP), null === (PP = window.visualViewport) || void 0 === PP || PP.removeEventListener("resize", SP)
          }, SP(), fP(), this.render(this.frame)
        }, this.mountWaypointOrigin = PP => {
          var JP;
          if (null === (JP = this.stopWaypointOrigin) || void 0 === JP || JP.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = PP && !this.Yy ? Number(PP.dataset.notificationToken) : null, PP && !this.Yy && !(0, XJ.b)()) {
            const JP = {
              nameKey: PP.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = JP;
            const RP = () => {
                const RP = PP.getBoundingClientRect();
                JP.x = (RP.left + RP.width / 2) / window.innerWidth * 100, JP.y = (RP.top + RP.height / 2) / window.innerHeight * 100
              },
              AP = new ResizeObserver(RP);
            AP.observe(PP.parentElement), AP.observe(PP), window.addEventListener("resize", RP), this.stopWaypointOrigin = () => {
              AP.disconnect(), window.removeEventListener("resize", RP)
            }, RP()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const PP = this.compass.root,
            JP = getComputedStyle(PP),
            RP = getComputedStyle(document.documentElement),
            AP = parseFloat(RP.fontSize),
            fP = parseFloat(JP.getPropertyValue("--compass-icon-size")) * AP,
            sP = "1" === JP.getPropertyValue("--compass-fit-top").trim(),
            SP = sP ? 1 : 8,
            GP = Array.from(document.querySelectorAll(oJ), (PP => {
              var JP;
              return (null !== (JP = PP.querySelector(".MiddleTextTop")) && void 0 !== JP ? JP : PP).getBoundingClientRect()
            })).filter((PP => PP.width > 0 && PP.height > 0));
          let lP = (parseFloat(RP.getPropertyValue("--notchTop")) || 0) + SP,
            wP = "";
          if (sP) {
            const JP = window.innerWidth / 2,
              RP = PP.getBoundingClientRect().height,
              sP = [lP, ...GP.map((PP => Math.max(lP, PP.bottom + SP)))].sort(((PP, JP) => PP - JP));
            for (const PP of sP) {
              let sP = JP - 8;
              for (const AP of GP) AP.bottom + SP <= PP || AP.top >= PP + RP + SP || (sP = Math.min(sP, AP.right <= JP ? JP - AP.right - 8 : AP.left - JP - 8));
              const IP = 2 * sP - fP;
              if (IP >= 16 * AP) {
                wP = `${IP}px`, lP = PP;
                break
              }
            }
          }
          PP.style.maxWidth !== wP && (PP.style.maxWidth = wP);
          const IP = PP.getBoundingClientRect(),
            gP = this.compassSize.trackHalfWidth;
          if (IP.width > 0) {
            const PP = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: PP.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * fP / PP.width
          }
          if (!wP)
            for (const jP of GP) jP.right > IP.left - 8 && jP.left < IP.right + 8 && (lP = Math.max(lP, jP.bottom + SP));
          PP.style.top = `${lP}px`, this.compassSize.trackHalfWidth !== gP && this.render(this.frame)
        }
      }
      mountSearchArea(PP, JP) {
        this.searchAreas[PP] = this.Yy ? null : JP, this.render(this.frame)
      }
      render(PP) {
        if (this.Yy) return;
        if (this.frame = PP, this.compass && (cJ(this.compass.root, !PP), PP)) {
          const JP = this.compassSize.trackHalfWidth / 50;
          PP.compass.cardinals.forEach(((PP, RP) => {
            const AP = this.cardinals[RP];
            AP.textContent !== PP.name && (AP.textContent = PP.name), cJ(AP, PP.hidden), AP.style.translate = PP.left * JP + "px"
          }));
          const RP = new Set;
          PP.compass.markers.forEach(((AP, fP) => {
            var sP;
            RP.add(AP.id);
            let SP = this.markers.get(AP.id);
            SP || (SP = document.createElement("span"), SP.className = "SkyblockCompassMarker", this.markers.set(AP.id, SP), this.compass.track.appendChild(SP)), SP.dataset.icon !== AP.icon && (SP.dataset.icon = AP.icon, SP.replaceChildren((0, YJ.e)(AP.icon))), SP.style.color = null !== (sP = AP.colour) && void 0 !== sP ? sP : "", SP.style.translate = AP.left * JP + "px", SP.style.zIndex = String(PP.compass.markers.length - fP), SP.title !== AP.name && (SP.title = AP.name)
          }));
          for (const [PP, AP] of this.markers) RP.has(PP) || (AP.remove(), this.markers.delete(PP));
          this.compass.label.textContent !== PP.compass.label && (this.compass.label.textContent = PP.compass.label)
        }
        this.terrain && (cJ(this.terrain, !(null !== PP && void 0 !== PP && PP.minimap)), null !== PP && void 0 !== PP && PP.minimap && (this.terrain.style.transform = PP.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", PP.minimap.iconRotation)));
        const JP = null === PP || void 0 === PP ? void 0 : PP.searchArea;
        for (const RP of [this.searchAreas.minimap, this.searchAreas.map])
          if (RP && (cJ(RP, !JP), JP)) {
            if (this.searchAreaPath.seed !== JP.shapeSeed && (this.searchAreaPath = {
                seed: JP.shapeSeed,
                d: rJ(OJ(JP.shapeSeed))
              }), RP.dataset.shapeSeed !== JP.shapeSeed) {
              RP.dataset.shapeSeed = JP.shapeSeed;
              for (const PP of RP.querySelectorAll("path")) PP.setAttribute("d", this.searchAreaPath.d)
            }
            RP.style.left = `${JP.left}%`, RP.style.top = `${JP.top}%`, RP.style.width = `${JP.width}%`, RP.style.height = `${JP.height}%`
          } if (this.player && (cJ(this.player, !(null !== PP && void 0 !== PP && PP.player) || PP.player.hidden), null !== PP && void 0 !== PP && PP.player && (this.player.style.left = `${PP.player.left}%`, this.player.style.top = `${PP.player.top}%`, this.player.style.setProperty("--map-player-rotation", PP.player.rotation))), this.waypoint) {
          const {
            root: JP,
            marker: RP,
            clip: AP,
            text: fP,
            label: sP,
            distance: SP,
            hint: GP
          } = this.waypoint, lP = !(null !== PP && void 0 !== PP && PP.waypoint) || null !== PP.waypoint.popupToken && PP.waypoint.popupToken !== this.waypointOriginToken;
          cJ(JP, lP);
          let wP = 1;
          const IP = this.waypointLaunch;
          if (!lP && IP && PP.waypoint.nameKey === IP.nameKey) {
            const PP = performance.now();
            IP.startedAt ??= PP, wP = Math.min(1, Math.max(0, (PP - IP.startedAt - 450) / 1e3)), RP.style.opacity = String(Math.min(1, (PP - IP.startedAt) / 150)), 1 === wP && (this.waypointLaunch = null)
          } else RP.style.opacity = "", IP && null !== IP.startedAt && (this.waypointLaunch = null);
          if (JP.classList.toggle("Launching", wP < 1), null !== PP && void 0 !== PP && PP.waypoint) {
            const JP = this.waypointInset,
              lP = "quest_talk" === PP.waypoint.markerIcon ? function(PP, JP, RP) {
                if (!PP.text || null === PP.blockHeight || 0 === PP.nearness) return PP;
                const AP = PP.blockHeight / 100 * RP.height,
                  fP = -PP.nearness * (FJ * AP + JP.width / 2),
                  sP = PP.nearness * (kJ * AP + JP.height / 2);
                return {
                  ...PP,
                  text: {
                    x: PP.text.x + fP / RP.width * 100,
                    y: PP.text.y + sP / RP.height * 100
                  }
                }
              }(PP.waypoint, this.waypointMarkerSize, this.viewport) : PP.waypoint,
              gP = (0, aJ.b)(lP, JP, this.viewport),
              jP = wP * wP * (3 - 2 * wP),
              vP = wP < 1 ? IP.x + (gP.x - IP.x) * jP : gP.x,
              yP = wP < 1 ? IP.y + (gP.y - IP.y) * jP : gP.y;
            RP.style.translate = `${vP}vw ${yP}vh`, AP.style.clipPath = `inset(${JP.top}px ${JP.x}px ${JP.bottom}px)`, cJ(fP, wP < 1 || !PP.waypoint.text), fP.style.opacity = String(1 - PP.waypoint.nearness), PP.waypoint.text && (fP.style.translate = `${PP.waypoint.text.x}vw ${PP.waypoint.text.y}vh`), sP.textContent !== PP.waypoint.name && (sP.textContent = PP.waypoint.name), this.markerIcon !== PP.waypoint.markerIcon && (this.markerIcon = PP.waypoint.markerIcon, RP.replaceChildren((0, YJ.e)(this.markerIcon))), SP.textContent !== PP.waypoint.distance && (SP.textContent = PP.waypoint.distance), cJ(GP, null === PP.waypoint.hint), null !== PP.waypoint.hint && GP.textContent !== PP.waypoint.hint && (GP.textContent = PP.waypoint.hint)
          }
        }
      }
      dispose() {
        var PP, JP;
        this.mountWaypointOrigin(null), this.render(null), null === (PP = this.stopLayout) || void 0 === PP || PP.call(this), this.stopLayout = null, null === (JP = this.stopWaypoint) || void 0 === JP || JP.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Yy = !0
      }
    }

    function cJ(PP, JP) {
      PP.hidden !== JP && (PP.hidden = JP)
    }
    const FJ = .55,
      kJ = .6;
    var qJ = RP(42472);
    const eJ = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class dJ {
      constructor(PP, JP, RP, AP) {
        this.map = PP, this.quests = JP, this.compass = RP, this.display = new NJ, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Yy = !1, this.snapshot = null, this.texts = new Map, this.translate = AP
      }
      setTranslator(PP, JP) {
        this.translate = PP, this.locale = JP, this.metresFormat = new Intl.NumberFormat(JP), this.texts.clear()
      }
      translateCached(PP, JP) {
        const RP = void 0 === JP ? PP : `${PP} ${JP}`;
        let AP = this.texts.get(RP);
        return void 0 === AP && (this.texts.size >= 500 && this.texts.clear(), AP = this.translate(PP, void 0 === JP ? void 0 : {
          distance: JP
        }), this.texts.set(RP, AP)), AP
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(PP, JP, RP) {
        if (this.Yy) return;
        if (!PP) return this.snapshot = null, void this.display.render(null);
        const AP = this.map.getSnapshot().map,
          fP = RP.cameraHeading,
          SP = {
            ...this.display.compassSize,
            tanHalfFovX: RP.tanHalfFovX,
            pitch: RP.cameraPitch
          },
          GP = [];
        if (AP)
          for (const sP of this.compass.frame(PP, fP, JP)) {
            const PP = yP(sP.offset, SP);
            null !== PP && GP.push({
              ...sP,
              left: PP
            })
          }
        const lP = function(PP, JP) {
            const RP = [],
              AP = PP => "quest" === PP.kind ? PP.distance - 1 : PP.distance,
              fP = [...PP].sort(((PP, JP) => AP(PP) - AP(JP) || PP.id.localeCompare(JP.id)));
            for (const sP of fP) {
              let PP = !1;
              if ("quest" !== sP.kind)
                for (const AP of RP)
                  if (Math.abs(AP.left - sP.left) < JP) {
                    PP = !0;
                    break
                  } PP || RP.push(sP)
            }
            return RP
          }(GP, this.display.compassSpacing),
          wP = function(PP) {
            let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              RP = null;
            for (const AP of PP) Math.abs(AP.offset) <= JP && (!RP || AP.distance < RP.distance || AP.distance === RP.distance && Math.abs(AP.offset) < Math.abs(RP.offset)) && (RP = AP);
            return RP
          }(lP),
          IP = PP => {
            var JP;
            return null !== (JP = PP.displayName) && void 0 !== JP ? JP : this.translateCached(PP.nameKey)
          },
          gP = {
            compass: {
              markers: lP.map((PP => ({
                id: PP.id,
                icon: PP.icon,
                colour: PP.colour,
                name: IP(PP),
                left: PP.left
              }))),
              cardinals: qJ.b.map((PP => {
                let {
                  name: JP,
                  bearing: RP
                } = PP;
                const AP = yP(jP.b.computeShortestRotation(fP, RP), SP);
                return {
                  name: JP,
                  left: null !== AP && void 0 !== AP ? AP : 0,
                  hidden: null === AP
                }
              })),
              label: wP ? `${IP(wP)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",nP(wP.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== AP && void 0 !== AP && AP.background) {
          const JP = PP[0] - AP.mapOrigin[0],
            RP = PP[2] - AP.mapOrigin[2],
            {
              rotation: SP,
              transform: GP
            } = (0, sP.f)(JP, RP, fP, AP.background.bounds);
          gP.minimap = {
            transform: GP,
            iconRotation: -SP + "rad"
          };
          const [lP, wP] = (0, sP.c)(JP, RP, AP.background.bounds);
          gP.player = {
            left: lP,
            top: wP,
            hidden: lP < 0 || wP < 0 || lP > 100 || wP > 100,
            rotation: -SP + "rad"
          }
        }
        const {
          waypoint: vP
        } = this.quests.getSnapshot();
        if ("search" === (null === vP || void 0 === vP ? void 0 : vP.questMarkerIcon) && null !== AP && void 0 !== AP && AP.background) {
          const {
            bounds: PP
          } = AP.background, [JP, RP] = (0, sP.c)(vP.position[0] - AP.mapOrigin[0], vP.position[2] - AP.mapOrigin[2], PP);
          gP.searchArea = {
            left: JP,
            top: RP,
            width: 6400 / (PP.mapMaxX - PP.mapMinX),
            height: 6400 / (PP.mapMaxZ - PP.mapMinZ),
            shapeSeed: vP.nameKey
          }
        }
        const zP = this.quests.getNotificationSnapshot(),
          pP = "completion" === (null === zP || void 0 === zP ? void 0 : zP.phase) && !hJ(zP.kind);
        if (vP && !pP) {
          const JP = Math.hypot(...vP.position.map(((JP, RP) => JP - PP[RP]))),
            AP = Math.round(JP),
            fP = "talk" === vP.questMarkerIcon ? Math.min(1, Math.max(0, (10 - JP) / 5)) : 0,
            sP = RP.projectWorldPosToViewport(vP.position),
            SP = sP && RP.projectWorldPosToViewport([vP.position[0], vP.position[1] - 1, vP.position[2]]);
          gP.waypoint = {
            ...RP.projectWorldPosToScreenPos(vP.position),
            text: sP,
            nearness: fP * fP * (3 - 2 * fP),
            blockHeight: sP && SP ? SP.y - sP.y : null,
            name: this.translateCached(vP.nameKey),
            nameKey: vP.nameKey,
            markerIcon: vP.questMarkerIcon ? eJ[vP.questMarkerIcon] : "quest",
            popupToken: (null === zP || void 0 === zP ? void 0 : zP.waypointNameKey) === vP.nameKey ? zP.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(AP)),
            hint: "search" === vP.questMarkerIcon && Math.hypot(vP.position[0] - PP[0], vP.position[2] - PP[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = gP, this.display.render(gP)
      }
      dispose() {
        this.Yy = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const KJ = "skyblockSkillsView";
    class BJ extends wP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          RP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PP => PP,
          AP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          fP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : PP => PP;
        super(PP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = JP, this.translate = RP, this.locale = AP, this.itemName = fP, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = PP => {
          this.selected = PP, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(PP, JP, RP) {
        this.translate = PP, JP !== this.locale && (this.numberFormat = new Intl.NumberFormat(JP)), this.locale = JP, this.itemName = RP, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(PP) {
        let JP = this.skillText.get(PP);
        return JP || (JP = {
          label: this.translate(`skyblockGame:${PP}`),
          description: this.translate(`skyblockGame:${PP}Description`)
        }, this.skillText.set(PP, JP)), JP
      }
      sources(PP) {
        if ("mining" === PP || "fishing" === PP) return this.buildSources(PP);
        let JP = this.sourceText.get(PP);
        return JP || (JP = this.buildSources(PP), this.sourceText.set(PP, JP)), JP
      }
      buildSources(PP) {
        const JP = this.translate;
        return "exploration" === PP ? [JP("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), JP("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === PP ? [JP("skyblockGame:logSource", {
          xp: this.number(vJ["Maple Log"])
        })] : "combat" === PP ? [JP("skyblockGame:creatureKillSource"), JP("skyblockGame:noEnvironmentalXp")] : "farming" === PP ? [JP("skyblockGame:cropSource", {
          xp: this.number(pJ["Wheat|FreshlyGrown"])
        }), JP("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), JP("skyblockGame:noYoungCropXp")] : Object.entries("mining" === PP ? zJ : xJ).map((PP => {
          let [RP, AP] = PP;
          return JP("skyblockGame:itemXpSource", {
            item: this.itemName(RP),
            xp: this.number(AP)
          })
        }))
      }
      number(PP) {
        return this.numberFormat.format(PP)
      }
      benefit(PP, JP) {
        const RP = SJ(PP, JP);
        return this.translate(RP.translationKey, {
          bonus: this.number(RP.percent)
        })
      }
      Xg(PP) {
        if (!this.Yy) {
          if ("snapshot" === PP.kind) this.progress = PP.progress, this.pending.clear(), this.recent = null;
          else if ("award" === PP.kind && this.progress) {
            const {
              award: JP
            } = PP;
            this.progress = {
              ...this.progress,
              [JP.skill]: JP.after
            };
            for (const [PP, AP] of this.pending) AP.skill === JP.skill && this.pending.delete(PP);
            const RP = JP.after.level > JP.before.level;
            this.recordGain(JP.skill, JP.amount, RP ? ++this.nextLevelUpToken : null), RP && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: JP.skill,
              beforeLevel: JP.before.level,
              level: JP.after.level
            })
          } else {
            if ("rejectBlock" === PP.kind) return void this.rejectBlock(PP.position);
            if ("open" === PP.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(PP, JP, RP) {
        if (!this.progress || this.Yy || RP) return;
        const AP = function(PP, JP) {
          const RP = PP.split("|")[0];
          return "Air" === JP || JP === `Barkless ${PP}` ? Object.hasOwn(vJ, RP) ? {
            skill: "foraging",
            amount: vJ[RP]
          } : "Air" !== JP ? null : Object.hasOwn(zJ, PP) ? {
            skill: "mining",
            amount: zJ[PP]
          } : IJ(PP) ? {
            skill: "farming",
            amount: 10
          } : jJ(PP) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(pJ, PP) ? {
            skill: "farming",
            amount: pJ[PP]
          } : Object.hasOwn(FP, PP) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(JP, "Air");
        if (!AP) return;
        const fP = PP.join(",");
        if (this.pending.has(fP)) return;
        const sP = this.predictedProgress(AP.skill).totalXp + AP.amount;
        Number.isSafeInteger(sP) && (this.pending.set(fP, {
          ...AP,
          expires: this.now() + 2e3
        }), this.recordGain(AP.skill, 0), this.emit())
      }
      rejectBlock(PP) {
        this.pending.delete(PP.join(",")) && this.emit()
      }
      cg() {
        if (this.Yy) return;
        let PP = !1;
        for (const [JP, RP] of this.pending) RP.expires <= this.now() && (this.pending.delete(JP), PP = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, PP = !0), PP && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(PP, JP) {
        var RP, AP;
        let fP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const sP = (null === (RP = this.recent) || void 0 === RP ? void 0 : RP.skill) === PP && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          SP = (null === (AP = this.recent) || void 0 === AP ? void 0 : AP.skill) === PP && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: PP,
          confirmed: sP + JP,
          expires: this.now() + 3e3,
          levelUpToken: null !== fP && void 0 !== fP ? fP : SP
        }
      }
      pendingXp(PP) {
        let JP = 0;
        for (const RP of this.pending.values()) RP.skill === PP && (JP += RP.amount);
        return JP
      }
      predictedProgress(PP) {
        const JP = this.progress[PP],
          RP = this.pendingXp(PP);
        return RP ? lJ(JP.totalXp + RP, PP) : JP
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var PP, JP, RP;
        const AP = this.progress ? bP.map((PP => {
            const JP = this.predictedProgress(PP);
            return {
              ...this.text(PP),
              icon: LJ[PP],
              benefit: this.benefit(PP, JP.level),
              sources: this.sources(PP),
              id: PP,
              selected: PP === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(JP.level)
              }),
              xp: null === JP.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(JP.xpIntoLevel),
                target: this.number(JP.xpForNextLevel)
              }),
              percent: null === JP.xpForNextLevel ? 100 : Math.min(100, JP.xpIntoLevel / JP.xpForNextLevel * 100)
            }
          })) : [],
          fP = AP.find((PP => {
            var JP;
            return PP.id === (null === (JP = this.recent) || void 0 === JP ? void 0 : JP.skill)
          })),
          sP = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: AP,
          detail: null !== (PP = AP.find((PP => PP.selected))) && void 0 !== PP ? PP : null,
          overallLevel: this.progress ? bP.reduce(((PP, JP) => PP + this.predictedProgress(JP).level), 0) : null,
          hud: fP && sP > 0 ? {
            skill: fP,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(sP)
            }),
            levelUpToken: null !== (JP = null === (RP = this.recent) || void 0 === RP ? void 0 : RP.levelUpToken) && void 0 !== JP ? JP : null,
            colour: ZJ(fP.id)
          } : null
        }
      }
    }
    const QJ = Math.max(1600, 600, 950) + 400,
      CJ = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      MJ = "skyblockQuestsView",
      UJ = "skyblockQuestNotificationView";
    class tJ extends wP {
      constructor(PP, JP, RP) {
        let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(PP, fP, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = JP, this.translate = RP, this.now = sP, this.locale = SP, this.publishNotification = GP, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var PP, JP;
          this.selected = null !== (PP = null === (JP = this.authoritative) || void 0 === JP ? void 0 : JP.trackedQuestId) && void 0 !== PP ? PP : null, this.show()
        }, this.select = PP => {
          this.selected = PP, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const PP = this.snapshot.detail;
          !this.Yy && null !== PP && void 0 !== PP && PP.canTrack && (this.trackReplyDeadline = this.now() + AP.b, this.requestTracking(PP.id), this.emit())
        }, this.viewDialogue = () => {
          const PP = this.snapshot.detail;
          var JP;
          PP && (null === (JP = this.onViewDialogue) || void 0 === JP || JP.call(this, PP.id))
        }, this.notifications = new DJ(sP, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var PP, JP;
        return null !== (PP = null === (JP = this.authoritative) || void 0 === JP ? void 0 : JP.trackedQuestId) && void 0 !== PP ? PP : null
      }
      notify(PP) {
        !this.Yy && this.notifications.enqueue(PP) && this.emitNotification()
      }
      setNotificationsHeld(PP) {
        (this.notifications.setHeld(PP) || PP) && this.emitNotification()
      }
      cg() {
        var PP, JP;
        if (this.Yy) return;
        this.notifications.cg() && this.emitNotification();
        let RP = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, RP = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, RP = !0);
        const AP = bJ(this.authoritative);
        null !== AP && void 0 !== AP && null !== (PP = AP.questClock) && void 0 !== PP && PP.running && this.clockText(AP) !== (null === (JP = this.snapshot.tracked) || void 0 === JP ? void 0 : JP.clock) && (RP = !0), RP && this.emit()
      }
      setTranslator(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = PP, this.locale = JP, this.emitNotification(), this.emit()
      }
      Xg(PP) {
        if (!this.Yy)
          if ("completion" === PP.kind) this.notify(PP.questCompletion);
          else if ("landmark" === PP.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: PP.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === PP.kind) {
          var JP, RP, AP;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: PP.npcNoteTitleKey,
            textKey: PP.npcNoteTextKey,
            params: null !== (JP = PP.npcNoteParams) && void 0 !== JP ? JP : {},
            nameKeys: null !== (RP = PP.npcNoteNameKeys) && void 0 !== RP ? RP : {},
            iconItem: null !== (AP = PP.npcNoteIconItem) && void 0 !== AP ? AP : null
          })
        } else if ("open" === PP.kind) this.show();
        else if ("guidance" === PP.kind) this.waypoint = PP.waypoint, this.compassTarget = PP.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === PP.kind) {
          this.authoritative = PP.snapshot, this.notifications.cg() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const JP = this.trackedStepPulse;
          this.updateTrackedStepPulse(PP.snapshot), this.emit(), this.trackedStepPulse > JP && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Yy || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var PP;
        return null !== (PP = this.translateWithIcons) && void 0 !== PP ? PP : this.translate
      }
      clockText(PP) {
        const JP = PP.questClock;
        if (!JP) return null;
        const RP = JP.elapsedMs + (JP.running ? this.now() - this.receivedAt : 0);
        return void 0 === JP.countdownFromMs ? rP(RP, !1) : rP(1e3 * Math.ceil(Math.max(0, JP.countdownFromMs - RP) / 1e3), !1)
      }
      updateTrackedStepPulse(PP) {
        var JP, RP, AP;
        const fP = bJ(PP);
        if (!fP) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const sP = PP => fP.subquests.filter((JP => PP(JP.status))).map((PP => PP.id)),
          SP = sP((PP => "completed" === PP || "skipped" === PP)),
          GP = sP((PP => "locked" !== PP)),
          lP = (null === (JP = this.trackedSteps) || void 0 === JP ? void 0 : JP.questId) === fP.id && fP.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (lP) {
          const PP = SP.filter((PP => !lP.finished.has(PP))),
            JP = sP((PP => "active" === PP || "ready" === PP)).filter((PP => !lP.unlocked.has(PP)));
          PP.length > 0 && this.trackedStepPulse++, (PP.length > 0 || JP.length > 0) && (this.trackedChange = {
            finished: new Set(PP),
            unlocked: new Set(JP),
            expiresAt: this.now() + QJ
          })
        } else {
          var wP;
          this.trackedStepPulse = (null === (wP = this.trackedSteps) || void 0 === wP ? void 0 : wP.questId) === fP.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: fP.id,
          progress: fP.progress,
          finished: new Set([...null !== (RP = null === lP || void 0 === lP ? void 0 : lP.finished) && void 0 !== RP ? RP : [], ...SP]),
          unlocked: new Set([...null !== (AP = null === lP || void 0 === lP ? void 0 : lP.unlocked) && void 0 !== AP ? AP : [], ...GP])
        }
      }
      entry(PP, JP) {
        var RP, AP;
        const fP = PP.id === (null === (RP = this.authoritative) || void 0 === RP ? void 0 : RP.trackedQuestId),
          sP = null !== this.trackReplyDeadline,
          SP = this.questTextTranslator(),
          GP = PP.subquests.map((JP => {
            var RP, AP, sP, GP, lP, wP;
            const IP = null !== (RP = JP.handInNpcName) && void 0 !== RP ? RP : PP.giverName,
              gP = this.translate("skyblockGame:progress", {
                current: JP.progress.toLocaleString(this.locale),
                target: JP.target.toLocaleString(this.locale)
              }),
              jP = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: IP ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [JP.status],
              vP = "active" === JP.status || "ready" === JP.status;
            return {
              id: JP.id,
              name: nJ(SP, JP.nameKey, JP.nameParams),
              description: nJ(SP, JP.descriptionKey, JP.descriptionParams),
              progress: gP,
              status: JP.status,
              statusLabel: jP ? this.translate(jP, {
                npc: IP
              }) : gP,
              iconItem: vP && null !== (AP = JP.questIconItem) && void 0 !== AP ? AP : null,
              barPercent: "active" === JP.status && JP.showsProgressBar ? Math.min(100, 100 * JP.progress / JP.target) : null,
              justFinished: fP && null !== (sP = null === (GP = this.trackedChange) || void 0 === GP ? void 0 : GP.finished.has(JP.id)) && void 0 !== sP && sP,
              justUnlocked: fP && null !== (lP = null === (wP = this.trackedChange) || void 0 === wP ? void 0 : wP.unlocked.has(JP.id)) && void 0 !== lP && lP
            }
          }));
        return {
          id: PP.id,
          name: nJ(SP, PP.nameKey, PP.nameParams),
          description: nJ(SP, PP.descriptionKey, PP.descriptionParams),
          progress: JP ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: PP.progress.toLocaleString(this.locale),
            target: PP.target.toLocaleString(this.locale)
          }),
          completed: JP,
          tracked: fP,
          selected: PP.id === this.selected,
          canTrack: !JP && !fP && !sP,
          trackLabel: this.translate(fP ? "skyblockGame:trackingQuest" : sP ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== PP.id,
          subquests: GP,
          focusStep: null !== (AP = GP.find((PP => null !== PP.barPercent))) && void 0 !== AP ? AP : null,
          clock: this.clockText(PP)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var PP, JP, RP, AP, fP, sP, SP, GP, lP, wP;
        const IP = [...null !== (PP = null === (JP = this.authoritative) || void 0 === JP ? void 0 : JP.active) && void 0 !== PP ? PP : [], ...null !== (RP = null === (AP = this.authoritative) || void 0 === AP ? void 0 : AP.completed) && void 0 !== RP ? RP : []];
        var gP, jP, vP, yP;
        IP.some((PP => PP.id === this.selected)) || (this.selected = null !== (gP = null !== (jP = null === (vP = this.authoritative) || void 0 === vP ? void 0 : vP.trackedQuestId) && void 0 !== jP ? jP : null === (yP = IP[0]) || void 0 === yP ? void 0 : yP.id) && void 0 !== gP ? gP : null);
        const zP = null !== (fP = null === (sP = this.authoritative) || void 0 === sP ? void 0 : sP.active.map((PP => this.entry(PP, !1)))) && void 0 !== fP ? fP : [];
        zP.sort(((PP, JP) => Number(JP.tracked) - Number(PP.tracked)));
        const pP = null !== (SP = null === (GP = this.authoritative) || void 0 === GP ? void 0 : GP.completed.map((PP => this.entry(PP, !0)))) && void 0 !== SP ? SP : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: zP,
          completed: pP,
          completedExpanded: this.completedExpanded,
          detail: null !== (lP = [...zP, ...pP].find((PP => PP.selected))) && void 0 !== lP ? lP : null,
          tracked: null !== (wP = zP.find((PP => PP.tracked))) && void 0 !== wP ? wP : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function bJ(PP) {
      var JP;
      return null !== (JP = null === PP || void 0 === PP ? void 0 : PP.active.find((JP => JP.id === PP.trackedQuestId))) && void 0 !== JP ? JP : null
    }
    const VJ = "skyblockDungeonsView";
    class EJ extends wP {
      constructor(PP, JP) {
        let RP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          AP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(PP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = JP, this.locale = RP, this.requestEnter = AP, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = PP => {
          this.selected = PP, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const PP = this.pickerEntry(),
            JP = null === PP || void 0 === PP ? void 0 : PP.difficulties[this.pageIndex];
          void 0 !== JP && null !== JP.unlockedBoss && (this.close(), this.requestEnter(PP.id, JP.difficulty))
        }
      }
      setTranslator(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = PP, this.locale = JP, this.emit()
      }
      Xg(PP) {
        var JP, RP;
        if (!this.Yy) return "open" === PP.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== PP.kind ? "snapshot" === PP.kind && (this.authoritative = PP.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (JP = null === (RP = this.pickerEntry()) || void 0 === RP ? void 0 : RP.difficulties.length) && void 0 !== JP ? JP : 1) - 1)), null === PP.snapshot && this.open ? this.close() : this.emit()) : this.choose(PP.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(PP) {
        var JP;
        const RP = null === (JP = this.authoritative) || void 0 === JP ? void 0 : JP.dungeons.find((JP => JP.id === PP));
        void 0 !== RP ? this.open && this.pickerDungeonId === PP || (this.pickerDungeonId = PP, this.pageIndex = Math.max(0, RP.difficulties.findLastIndex((PP => null !== PP.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${PP}`)
      }
      turnTo(PP) {
        var JP, RP;
        const AP = null !== (JP = null === (RP = this.pickerEntry()) || void 0 === RP ? void 0 : RP.difficulties.length) && void 0 !== JP ? JP : 0;
        PP < 0 || PP >= AP || PP === this.pageIndex || (this.pageIndex = PP, this.emit())
      }
      pickerEntry() {
        var PP, JP;
        return null !== (PP = null === (JP = this.authoritative) || void 0 === JP ? void 0 : JP.dungeons.find((PP => PP.id === this.pickerDungeonId))) && void 0 !== PP ? PP : null
      }
      difficulty(PP) {
        const JP = PP.completions > 0,
          RP = null === PP.bestMs ? null : rP(PP.bestMs);
        return {
          difficulty: PP.difficulty,
          label: this.translate(mP[PP.difficulty]),
          colour: OP[PP.difficulty],
          beaten: JP,
          bestTime: RP,
          completions: PP.completions,
          summary: JP ? [null === RP ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: RP
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: PP.completions.toLocaleString(this.locale)
          })].filter((PP => null !== PP)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(PP) {
        const JP = PP.difficulties.map((PP => this.difficulty(PP))),
          RP = JP.filter((PP => PP.beaten)).length;
        return {
          id: PP.id,
          name: this.translate(PP.nameKey),
          selected: PP.id === this.selected,
          beatenSummary: `${RP} / ${JP.length}`,
          difficulties: JP
        }
      }
      picker() {
        const PP = this.pickerEntry();
        if (null === PP || 0 === PP.difficulties.length) return null;
        const JP = PP.difficulties.map(((JP, RP) => {
          var AP, fP, sP, SP;
          const GP = JP.unlockedBoss,
            lP = null === GP ? this.lockedHint(PP, RP) : null;
          return {
            ...this.difficulty(JP),
            unlocked: null !== GP,
            bossName: null === GP ? null : this.translate(GP.bossNameKey),
            bossMobType: null !== (AP = null === GP || void 0 === GP ? void 0 : GP.bossMobType) && void 0 !== AP ? AP : null,
            bossMobVariation: null !== (fP = null === GP || void 0 === GP ? void 0 : GP.bossMobVariation) && void 0 !== fP ? fP : null,
            lockedHint: null !== (sP = null === lP || void 0 === lP ? void 0 : lP.text) && void 0 !== sP ? sP : null,
            lockedHintHighlight: null !== (SP = null === lP || void 0 === lP ? void 0 : lP.highlight) && void 0 !== SP ? SP : null,
            current: RP === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(PP.nameKey),
          pages: JP,
          page: JP[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < JP.length - 1
        }
      }
      lockedHint(PP, JP) {
        var RP, AP, fP;
        if (0 === JP && "number" === typeof PP.combatLevelLock) {
          const JP = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: PP.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: JP,
            colour: ZJ("combat"),
            icon: LJ.combat
          })
        }
        const sP = null !== (RP = null === (AP = this.authoritative) || void 0 === AP ? void 0 : AP.dungeons) && void 0 !== RP ? RP : [],
          SP = JP > 0 ? PP : null !== (fP = sP[sP.indexOf(PP) - 1]) && void 0 !== fP ? fP : null,
          GP = JP > 0 ? PP.difficulties[JP - 1] : null === SP || void 0 === SP ? void 0 : SP.difficulties[0];
        if (null === SP || void 0 === GP) return null;
        const lP = this.translate(SP.nameKey);
        if (null === GP.unlockedBoss) return SP === PP ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, GP.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: lP
        }, GP.difficulty);
        const wP = this.translate(GP.unlockedBoss.bossNameKey);
        return SP === PP ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: wP
        }, GP.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: wP,
            dungeon: lP
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(PP, JP, RP) {
        return this.hintHighlighting(PP, JP, "difficulty", {
          name: this.translate(mP[RP]),
          colour: OP[RP],
          icon: null
        })
      }
      hintHighlighting(PP, JP, RP, AP) {
        let {
          name: fP,
          colour: sP,
          icon: SP
        } = AP;
        const GP = this.translate(PP, {
          ...JP,
          [RP]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(PP, {
            ...JP,
            [RP]: fP
          }),
          highlight: 2 === GP.length ? {
            before: GP[0],
            name: fP,
            after: GP[1],
            colour: sP,
            icon: SP
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var PP, JP, RP;
        const AP = null !== (PP = null === (JP = this.authoritative) || void 0 === JP ? void 0 : JP.dungeons) && void 0 !== PP ? PP : [];
        var fP, sP;
        AP.some((PP => PP.id === this.selected)) || (this.selected = null !== (fP = null === (sP = AP[0]) || void 0 === sP ? void 0 : sP.id) && void 0 !== fP ? fP : null);
        const SP = AP.map((PP => this.entry(PP)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: SP,
          detail: null !== (RP = SP.find((PP => PP.selected))) && void 0 !== RP ? RP : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const uJ = ["mining", "farming", "foraging", "fishing", "combat"],
      PR = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      JR = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function RR() {
      for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
      return JP.map(((PP, JP) => ({
        amount: PP,
        coins: PR[JP],
        xp: JR[JP]
      })))
    }
    const AR = RR(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      fR = RR(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      sR = RR(50, 100, 250, 500, 1e3, 2500, 5e3),
      SR = RR(25, 50, 100, 250, 500, 1e3),
      GR = RR(10, 25, 50, 100, 250, 500, 1e3),
      lR = RR(1, 5, 10, 25, 50);

    function wR(PP, JP) {
      return {
        id: PP,
        category: "fishing",
        item: JP,
        drops: [JP],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GR
      }
    }
    const IR = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: fR
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: sR
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: sR
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: SR
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: SR
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: fR
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: AR
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: AR
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: AR
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: sR
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: fR
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: fR
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: fR
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: sR
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: sR
      }, wR("wheatfish", "Wheatfish"), wR("darter", "Darter"), wR("sunset_minnow", "Sunset Minnow"), wR("root_flounder", "Root Flounder"), wR("greenfin_loach", "Greenfin Loach"), wR("red_strongfish", "Red Strongfish"), wR("green_strongfish", "Green Strongfish"), wR("boomerang_fish", "Boomerang Fish"), wR("seahorse", "Seahorse"), wR("spined_stickleback", "Spined Stickleback"), wR("moon_strongfish", "Moon Strongfish"), wR("boulder_bass", "Boulder Bass"), wR("grass_snapper", "Grass Snapper"), wR("crystal_wheatfish", "Crystalized Wheatfish", lR), wR("moonstone_pupfish", "Moonstone Pupfish", lR), wR("reedglass_minnow", "Reedglass Minnow"), wR("mangrove_herring", "Mangrove Herring"), wR("mudline_perch", "Mudline Perch"), wR("coastal_mullet", "Coastal Mullet"), wR("reef_sardine", "Reef Sardine"), wR("root_perch", "Root Perch"), wR("driftwood_catfish", "Driftwood Catfish"), wR("aether_minnow", "Aether Minnow"), wR("needlefish", "Tri-Pointed Needlefish"), wR("threadfin_bream", "Threadfin Bream"), wR("mudbelly_tilapia", "Mudbelly Tilapia"), wR("rotslab_eel", "Rotslab Eel"), wR("polarflash_electron", "Polarflash Electron"), wR("mireback_carp", "Mireback Carp"), wR("blackwater_bream", "Blackwater Bream"), wR("stone_grouper", "Stone Grouper"), wR("shadeback_ray", "Shadeback Ray"), wR("glacial_silverfish", "Glacial Silverfish"), wR("hatchetfish", "Hatchetfish"), wR("moonlit_boomerang", "Moonlit Boomerang Fish"), wR("murkborne_ray", "Murkborne Ray"), wR("bamboo_catfish", "Bamboo Catfish"), wR("mossback_arapaima", "Mossback Arapaima"), wR("murk_stingray", "Murk Stingray"), wR("channel_sawfish", "Channel Sawfish"), wR("boned_sturgeon", "Boned Sturgeon"), wR("oarfish", "Oarfish"), wR("snakehead", "Snakehead", lR), wR("eldertide_leviathan", "Eldertide Leviathan", lR), wR("pithead", "Pithead"), wR("electric_eel", "Electric Eel"), wR("shadow_darter", "Shadow Darter"), wR("abyss_carp", "Abyss Carp"), wR("nomai_moray", "Nomai Moray"), wR("silver_dragonfish", "Silver Dragonfish"), wR("giant_moray", "Giant Moray"), wR("coelacanth", "Coelacanth", lR), wR("frost_herring", "Frost Herring"), wR("permafrost_halibut", "Permafrost Halibut"), wR("glacial_lanternfish", "Glacial Lanternfish"), wR("frozen_grenadier", "Frozen Grenadier"), wR("blackfin_icefish", "Blackfin Icefish"), wR("moonfish", "Moonfish"), wR("alpha_strongfish", "Alpha Moon Strongfish"), wR("deep_lanternfish", "Deepwater Lanternfish", lR), wR("pearlescent_moonfish", "Pearlescent Moonfish", lR), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: fR
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: SR
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: SR
      }],
      gR = (new Map(IR.map((PP => [PP.id, PP]))), new Map),
      jR = new Map;
    for (const FG of IR) {
      for (const [PP, JP] of Object.entries(null !== (vR = FG.blocks) && void 0 !== vR ? vR : {})) {
        var vR;
        gR.set(PP, {
          collection: FG,
          amount: JP
        })
      }
      for (const PP of null !== (yR = FG.drops) && void 0 !== yR ? yR : []) {
        var yR;
        jR.set(PP, FG)
      }
    }

    function zR(PP, JP) {
      let RP = 0;
      for (; RP < PP.tiers.length && JP >= PP.tiers[RP].amount;) RP++;
      return RP
    }
    const pR = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function xR(PP) {
      return pR[PP - 1]
    }
    const LR = "skyblockCollectionsView";
    class HR extends wP {
      constructor(PP, JP) {
        let RP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          AP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : PP => PP;
        super(PP, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = JP, this.locale = RP, this.itemName = AP, this.counts = null, this.category = "mining", this.selected = IR[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = PP => {
          this.category = PP, this.selected = this.inCategory(PP)[0].id, this.emit()
        }, this.select = PP => {
          this.selected = PP, this.emit()
        }
      }
      setTranslator(PP, JP, RP) {
        this.translate = PP, this.locale = JP, this.itemName = RP, this.emit()
      }
      Xg(PP) {
        if (!this.Yy)
          if ("collOpen" !== PP.kind) {
            (PP.collFull || null === this.counts) && (this.counts = new Map);
            for (const [JP, RP] of PP.collCounts) this.counts.set(JP, RP);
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
        var PP;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const JP = this.inCategory(this.category).map((PP => this.collectionView(PP))),
          RP = IR.reduce(((PP, JP) => PP + this.tierOf(JP)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: uJ.map((PP => this.categoryView(PP))),
          collections: JP,
          detail: null !== (PP = JP.find((PP => PP.selected))) && void 0 !== PP ? PP : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(RP)
          })
        }
      }
      categoryView(PP) {
        const JP = this.inCategory(PP),
          RP = JP.reduce(((PP, JP) => PP + this.tierOf(JP)), 0),
          AP = JP.reduce(((PP, JP) => PP + JP.tiers.length), 0);
        return {
          id: PP,
          label: this.translate(`skyblockGame:${PP}`),
          icon: LJ[PP],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(RP),
            target: this.number(AP)
          }),
          selected: PP === this.category
        }
      }
      collectionView(PP) {
        var JP, RP;
        const AP = null !== (JP = this.counts.get(PP.id)) && void 0 !== JP ? JP : 0,
          fP = zR(PP, AP),
          sP = null !== (RP = PP.tiers[fP]) && void 0 !== RP ? RP : null,
          SP = 0 === fP ? 0 : PP.tiers[fP - 1].amount;
        return {
          id: PP.id,
          name: this.itemName(PP.item),
          icon: PP.item,
          selected: PP.id === this.selected,
          locked: 0 === AP,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(AP)
          }),
          tier: 0 === fP ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(fP),
          percent: null === sP ? 100 : Math.min(100, (AP - SP) / (sP.amount - SP) * 100),
          progress: null === sP ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(AP),
            target: this.number(sP.amount)
          }),
          nextReward: null === sP ? null : this.reward(PP, sP.coins, sP.xp)
        }
      }
      reward(PP, JP, RP) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(JP),
          xp: this.number(RP),
          skill: this.translate(`skyblockGame:${PP.category}`)
        })
      }
      tierLabel(PP) {
        return this.translate("skyblockGame:collectionTier", {
          tier: xR(PP)
        })
      }
      tierOf(PP) {
        var JP;
        return zR(PP, null !== (JP = this.counts.get(PP.id)) && void 0 !== JP ? JP : 0)
      }
      inCategory(PP) {
        return IR.filter((JP => JP.category === PP))
      }
      number(PP) {
        return PP.toLocaleString(this.locale)
      }
    }
    const ZR = "skyblockPortalTransitView",
      nR = "skyblockPortalArrival";
    class DR {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.lg = PP, this.storage = JP, this.now = RP, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Xg(PP) {
        const JP = {
          zoneNameKey: PP.transitZoneNameKey,
          variation: PP.transitZoneVariation,
          colour: PP.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(nR, JP), this.show("departure", JP.zoneNameKey, JP.colour, PP.transitDurationMs, PP.transitDurationMs + 1500, (() => {
          this.storage.removeItem(nR)
        }))
      }
      resumeArrival(PP) {
        const JP = this.storage.getItem(nR);
        this.storage.removeItem(nR), null === JP || JP.variation !== PP || this.now() - JP.departedAt > 3e4 || this.show("arrival", JP.zoneNameKey, JP.colour, 3200, 2e4)
      }
      finishArrival(PP) {
        var JP;
        "arrival" === (null === (JP = this.view) || void 0 === JP ? void 0 : JP.phase) && this.view.token === PP && (this.clearTimer(), this.view = null, this.lg(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(PP, JP, RP, AP, fP, sP) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: PP,
          zoneNameKey: JP,
          colour: RP,
          durationMs: AP
        }, this.lg(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.lg(null), null === sP || void 0 === sP || sP()
        }), fP)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const TR = "skyblockDailyRewardView",
      hR = "skyblockDailyRewardCoin";
    class aR {
      constructor(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          lP = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.lg = PP, this.isBusy = JP, this.holdQuestPopups = RP, this.onHeldCoinsChanged = AP, this.onCoinLanded = fP, this.onStarted = sP, this.onFinished = SP, this.onItemLanded = GP, this.now = lP, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var PP, JP;
        return null !== (PP = null === (JP = this.playing) || void 0 === JP ? void 0 : JP.view) && void 0 !== PP ? PP : null
      }
      getHeldCoins() {
        var PP, JP;
        let RP = 0;
        for (const AP of this.held) RP += AP.coins;
        return RP - (null !== (PP = null === (JP = this.playing) || void 0 === JP ? void 0 : JP.released) && void 0 !== PP ? PP : 0)
      }
      Xg(PP) {
        "dailyRewardClaimed" !== PP.kind ? (this.queue.push(PP), this.cg()) : this.held.push({
          coins: PP.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      cg() {
        const PP = this.now();
        if (null === this.playing) return this.releaseUnshown(PP), void this.startNext(PP);
        const JP = this.playing,
          RP = PP - JP.startedAt,
          AP = JP.view.flyingCoins,
          fP = function(PP, JP) {
            let RP = 0;
            for (; RP < JP && iR(RP, JP) <= PP;) RP++;
            return RP
          }(RP, AP);
        if (fP !== JP.landed) {
          for (let PP = fP - JP.landed > 2 ? fP - 1 : JP.landed; PP < fP; PP++) this.onCoinLanded(PP, AP);
          JP.landed = fP, JP.released = Math.round(JP.view.coins * fP / AP), this.onHeldCoinsChanged()
        }
        for (; JP.itemsLanded < JP.view.items.length && 2e3 + 160 * JP.itemsLanded + 630 <= RP;) this.onItemLanded(JP.itemsLanded), JP.itemsLanded++;
        RP >= JP.view.durationMs && (this.finish(), this.startNext(PP))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.lg(null)
      }
      startNext(PP) {
        if (0 === this.queue.length || this.isBusy()) return;
        const JP = this.queue.shift();
        this.token++;
        const RP = {
          token: this.token,
          day: JP.dailyRewardDay,
          coins: JP.dailyRewardCoins,
          items: JP.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: JP.dailyRewardDay === YP ? 24 : 14
        };
        this.playing = {
          view: RP,
          startedAt: PP,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.lg(RP), this.onStarted(RP)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.lg(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(PP) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const JP = this.held.length;
        this.held = this.held.filter((JP => PP - JP.receivedAt < 6e4)), this.held.length !== JP && this.onHeldCoinsChanged()
      }
    }

    function YR(PP, JP) {
      return 450 + 715 * PP / (JP - 1)
    }

    function iR(PP, JP) {
      return YR(PP, JP) + 650
    }
    const WR = "skyblockMailboxView";
    class mR {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.lg = PP, this.isBusy = JP, this.onStarted = RP, this.now = AP, this.waiting = [], this.playing = null, this.token = 0, this.itemName = PP => PP
      }
      getSnapshot() {
        var PP, JP;
        return null !== (PP = null === (JP = this.playing) || void 0 === JP ? void 0 : JP.view) && void 0 !== PP ? PP : null
      }
      setItemName(PP) {
        this.itemName = PP
      }
      Xg(PP) {
        this.waiting.push(...PP.mailLetters), this.cg()
      }
      cg() {
        const PP = this.now();
        null !== this.playing && PP - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.lg(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(PP)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.lg(null)
      }
      start(PP) {
        const JP = this.waiting.slice(0, 3);
        this.token++;
        const RP = {
          token: this.token,
          letters: JP.map((PP => this.toView(PP))),
          more: this.waiting.length - JP.length,
          durationMs: 4500 + 700 * JP.length
        };
        this.waiting = [], this.playing = {
          view: RP,
          startedAt: PP
        }, this.lg(RP), this.onStarted(RP)
      }
      toView(PP) {
        return {
          coins: PP.mailCoins,
          items: PP.mailItems.map((PP => {
            var JP;
            return {
              itemName: PP.mailItemName,
              amount: PP.mailItemAmount,
              label: null !== (JP = PP.mailItemLabel) && void 0 !== JP ? JP : this.itemName(PP.mailItemName)
            }
          })),
          reasonKey: PP.mailReasonKey,
          reasonParams: PP.mailReasonParams
        }
      }
    }
    const OR = "skyblockQuestGraphView",
      rR = "skyblockDevQuestJump";

    function XR(PP) {
      if (0 === PP.length) return "";
      const JP = [`M ${PP[0].x} ${PP[0].y}`];
      for (let AP = 1; AP < PP.length - 1; AP++) {
        const RP = PP[AP + 1];
        JP.push(`Q ${PP[AP].x} ${PP[AP].y} ${(PP[AP].x+RP.x)/2} ${(PP[AP].y+RP.y)/2}`)
      }
      const RP = PP[PP.length - 1];
      return JP.push(`L ${RP.x} ${RP.y}`), JP.join(" ")
    }

    function oR(PP, JP) {
      return PP < JP ? `${PP}|${JP}` : `${JP}|${PP}`
    }
    class NR extends wP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          GP = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(PP, RP, AP), this.translate = JP, this.requestJump = fP, this.requestArrive = sP, this.storage = SP, this.now = GP, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = PP => {
          PP !== this.hoveredId && (this.hoveredId = PP, this.emit())
        }, this.jump = PP => {
          this.close(), this.requestJump(PP)
        }
      }
      Xg(PP) {
        if (!this.Yy)
          if ("graph" !== PP.kind) {
            if ("jumping" === PP.kind) {
              const JP = {
                questId: PP.graphQuestId,
                variation: PP.graphVariation,
                completes: PP.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(rR, JP)
            }
          } else {
            const JP = ++this.graphCount;
            RP.e(144).then((() => RP(8505))).then((RP => {
              let {
                default: AP
              } = RP;
              this.Yy || JP !== this.graphCount || (this.layout = function(PP, JP, RP) {
                var AP, fP;
                const sP = new PP.graphlib.Graph;
                sP.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), sP.setDefaultEdgeLabel((() => ({})));
                const SP = new Set;
                for (const IP of JP) SP.add(IP.graphQuestId), sP.setNode(IP.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const GP = RP.filter((PP => SP.has(PP.graphFromId) && SP.has(PP.graphToId) && PP.graphFromId !== PP.graphToId)),
                  lP = new Map;
                for (const IP of [...GP].sort(((PP, JP) => Number("awaits" === PP.graphEdgeKind) - Number("awaits" === JP.graphEdgeKind)))) {
                  const PP = oR(IP.graphFromId, IP.graphToId);
                  lP.has(PP) || (lP.set(PP, IP), sP.setEdge(IP.graphFromId, IP.graphToId))
                }
                PP.layout(sP);
                const wP = sP.graph();
                return {
                  width: Math.ceil(null !== (AP = wP.width) && void 0 !== AP ? AP : 0),
                  height: Math.ceil(null !== (fP = wP.height) && void 0 !== fP ? fP : 0),
                  nodes: JP.map((PP => {
                    var JP, RP;
                    const AP = sP.node(PP.graphQuestId);
                    return {
                      node: PP,
                      left: (null !== (JP = AP.x) && void 0 !== JP ? JP : 0) - 95,
                      top: (null !== (RP = AP.y) && void 0 !== RP ? RP : 0) - 26
                    }
                  })),
                  edges: GP.map((PP => {
                    var JP;
                    const RP = lP.get(oR(PP.graphFromId, PP.graphToId)),
                      AP = null !== (JP = sP.edge(RP.graphFromId, RP.graphToId).points) && void 0 !== JP ? JP : [];
                    return {
                      edge: PP,
                      key: `${PP.graphFromId}|${PP.graphToId}|${PP.graphEdgeKind}`,
                      path: XR(RP.graphFromId === PP.graphFromId ? AP : [...AP].reverse())
                    }
                  })),
                  plans: new Map(JP.map((PP => [PP.graphQuestId, new Set([PP.graphQuestId, ...PP.graphPlanIds])])))
                }
              }(AP, PP.graphNodes, PP.graphEdges), this.show())
            })).catch((PP => {
              console.error("The quest graph could not be laid out", PP)
            }))
          }
      }
      resumeJump(PP) {
        const JP = this.storage.getItem(rR);
        this.storage.removeItem(rR), null === JP || JP.variation !== PP || this.now() - JP.departedAt > 6e4 || this.requestArrive(JP.questId, JP.completes)
      }
      setTranslator(PP) {
        this.translate = PP, this.emit()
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
        var PP, JP;
        return null !== (PP = null === this.hoveredId || null === (JP = this.layout) || void 0 === JP ? void 0 : JP.plans.get(this.hoveredId)) && void 0 !== PP ? PP : new Set
      }
      buildSnapshot() {
        const PP = this.layout;
        if (null === PP) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const JP = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: PP.width,
          height: PP.height,
          nodes: PP.nodes.map((PP => {
            let {
              node: RP,
              left: AP,
              top: fP
            } = PP;
            return {
              id: RP.graphQuestId,
              name: this.translate(RP.graphNameKey),
              detail: null === RP.graphGiverName ? RP.graphZoneId : `${RP.graphGiverName} \xb7 ${RP.graphZoneId}`,
              state: RP.graphState,
              left: AP,
              top: fP,
              inPlan: JP.has(RP.graphQuestId),
              hovered: RP.graphQuestId === this.hoveredId
            }
          })),
          edges: PP.edges.map((PP => {
            let {
              edge: RP,
              key: AP,
              path: fP
            } = PP;
            return {
              key: AP,
              kind: RP.graphEdgeKind,
              path: fP,
              inPlan: JP.has(RP.graphFromId) && JP.has(RP.graphToId)
            }
          })),
          planning: JP.size > 0
        }
      }
    }
    var cR = RP(40930);
    const FR = 250,
      kR = 2150,
      qR = -2.8,
      eR = 2.2,
      dR = -27,
      KR = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      BR = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      QR = Math.round(50 + 1e3 * (BR.delay + BR.period / 2)),
      CR = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      MR = Array.from({
        length: 26
      }, ((PP, JP) => {
        const RP = 2.39996 * JP,
          AP = .5 + .618034 * JP % 1 * .23,
          fP = JP % 3 !== 2;
        return {
          rune: fP ? CR[7 * JP % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(RP)*AP).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(RP)*AP).toFixed(3)})`,
            "--spin": 40 * (JP % 5 - 2) + "deg",
            "--size": (fP ? 1 + JP % 4 * .2 : .3 + JP % 2 * .15) + "rem",
            "--duration": `${(1.8+7*JP%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*JP%3).toFixed(2)}s`
          }
        }
      }));

    function UR(PP, JP) {
      return Array.from({
        length: 30 + 3 * PP + (JP ? 10 : 0)
      }, ((PP, JP) => {
        const RP = JP < 4,
          AP = RP ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          fP = RP ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          sP = RP ? 2.2 : .6 + Math.random(),
          SP = RP ? .3 : Math.random() < .5 ? .16 : .24,
          GP = RP ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": AP,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${fP.toFixed(2)}rem`,
          "--length": `${sP.toFixed(2)}rem`,
          "--width": `${SP}rem`,
          "--duration": `${Math.round(GP)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function tR(PP) {
      let {
        zeta: JP,
        period: RP
      } = PP;
      const AP = 2 * Math.PI / RP;
      return {
        w: AP,
        decay: JP * AP / Math.sqrt(1 - JP * JP)
      }
    }
    let bR = !1;

    function VR() {
      if (bR) return;
      bR = !0;
      const PP = document.createElement("style");
      PP.textContent = function() {
        const PP = tR(KR),
          JP = tR(BR),
          RP = JP => Math.exp(-PP.decay * JP) * Math.sin(PP.w * JP),
          AP = RP(Math.atan(PP.w / PP.decay) / PP.w),
          fP = .25,
          sP = 2.15,
          SP = Math.round(215),
          GP = [];
        for (let lP = 0; lP <= SP; lP++) {
          const PP = lP / SP * sP;
          let wP = Math.sin(Math.min(PP, fP) / fP * Math.PI / 2) ** 2,
            IP = 0,
            gP = 1,
            jP = 1 - .2 * wP,
            vP = 1;
          if (PP >= fP) {
            const SP = PP - fP,
              GP = Math.max(0, SP - .05);
            wP = Math.exp(-GP / .05), IP = RP(GP + KR.lead * (1 - Math.exp(-GP / KR.rush))) / AP;
            const lP = GP - BR.delay,
              yP = lP <= 0 ? 0 : 1 - Math.exp(-JP.decay * lP) * (Math.cos(JP.w * lP) + JP.decay / JP.w * Math.sin(JP.w * lP)),
              zP = Math.max(0, (PP - 1.77) / (sP - 1.77));
            gP = (1 + (BR.to - 1) * yP) * (1 + .08 * zP), jP = 1.1 + 1.5 * Math.exp(-SP / .07) + .3 * Math.exp(-(((1e3 * SP - QR) / 100) ** 2)) + .8 * zP, vP = 1 - zP ** 1.5
          }
          const yP = .15 * wP + qR * IP,
            zP = -.1 * wP + eR * IP,
            pP = 3 * wP + dR * IP;
          GP.push(`${(lP/SP*100).toFixed(3)}% { opacity: ${vP.toFixed(3)}; transform: translate(${yP.toFixed(3)}rem, ${zP.toFixed(3)}rem) rotate(${pP.toFixed(2)}deg) scale(${gP.toFixed(3)}); filter: brightness(${jP.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${GP.join(" ")} }`
      }(), document.head.append(PP)
    }
    const ER = "skyblockForgeView",
      uR = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class PA extends wP {
      constructor(PP, JP, RP, fP, sP) {
        super(PP, RP, fP), this.translate = JP, this.requestForge = sP, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (PP, JP) => {
          var RP, AP;
          null !== this.forging || (null !== (RP = this.owned[(0, cR.n)(JP, PP)]) && void 0 !== RP ? RP : 0) <= 0 || (this.selected[PP] = this.selected[PP] === JP ? null : JP, this.status = null, null === (AP = this.onPartSelected) || void 0 === AP || AP.call(this), this.emit())
        }, this.forge = PP => {
          var JP, RP;
          const fP = this.selectedParts();
          if (null === fP || this.awaitingReply || null !== this.forging || !this.open) return;
          const sP = (0, cR.j)(fP);
          if (null === sP || sP.coalCost > this.coal) return;
          const SP = this.preview(sP),
            GP = null !== (JP = null === (RP = this.onForgeStarted) || void 0 === RP ? void 0 : RP.call(this, SP.tier, SP.named, PP)) && void 0 !== JP ? JP : () => {};
          if (this.dropArrival(), PP) {
            const PP = {
              id: ++this.forgeId,
              preview: SP,
              timers: [],
              stopSounds: GP,
              landed: !1,
              reply: null
            };
            PP.timers.push(setTimeout((() => {
              PP.landed = !0, null !== PP.reply && (this.apply(PP.reply), PP.reply = null, this.emit())
            }), FR), setTimeout((() => {
              this.finishForge(PP)
            }), kR)), this.forging = PP
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), AP.b), this.emit(), this.requestForge(fP)
        }, this.snapshot = this.buildSnapshot()
      }
      Xg(PP) {
        var JP;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === PP.forgeMessageKind) return this.dropForge(), this.apply(PP), this.status = null, this.show(), void(null === (JP = this.onOpened) || void 0 === JP || JP.call(this));
        const RP = this.forging;
        if (null !== RP && null !== PP.forgeRefusalKey) this.dropForge();
        else if (null !== RP && !RP.landed) return void(RP.reply = PP);
        this.apply(PP), this.emit()
      }
      apply(PP) {
        if (this.owned = PP.forgeOwnedParts, this.coal = PP.forgeCoalOwned, this.keepSelectionOwned("open" === PP.forgeMessageKind), null !== PP.forgeForgedSwordId) {
          var JP;
          const RP = (0, cR.j)(PP.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (JP = null === RP || void 0 === RP ? void 0 : RP.displayName) && void 0 !== JP ? JP : ""
            }
          }
        } else null !== PP.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: PP.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(PP) {
        this.translate = PP, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(PP) {
        var JP;
        this.forging = null;
        const RP = this.selectedParts(),
          AP = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: PP.id,
          sameSword: null !== RP && (null === (JP = (0, cR.j)(RP)) || void 0 === JP ? void 0 : JP.displayName) === PP.preview.name,
          timer: AP
        }, this.emit()
      }
      dropForge() {
        const PP = this.forging;
        if (null !== PP) {
          this.forging = null;
          for (const JP of PP.timers) clearTimeout(JP);
          PP.stopSounds(), null !== PP.reply && this.apply(PP.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var PP, JP, RP;
        const AP = this.selectedParts(),
          fP = null === AP ? null : (0, cR.j)(AP),
          sP = null !== (PP = null === (JP = this.forging) || void 0 === JP ? void 0 : JP.preview) && void 0 !== PP ? PP : null === fP ? null : this.preview(fP);
        return {
          enabled: this.received,
          open: this.open,
          slots: cR.i.map((PP => ({
            kind: PP,
            label: this.translate(uR[PP]),
            parts: this.partsFor(PP)
          }))),
          coalOwned: this.coal,
          preview: sP,
          unformedSword: cR.h[null !== (RP = this.selected.Blade) && void 0 !== RP ? RP : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((PP => PP > 0)),
          canForge: null !== sP && !sP.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(PP) {
        return {
          name: PP.displayName,
          lore: PP.lore,
          baseSword: PP.baseSword,
          enchantmentTier: PP.enchantmentTier,
          tier: Number(PP.enchantmentTier.slice(-1)),
          named: PP.named,
          stats: this.stats(PP),
          effects: PP.effects,
          coalCost: PP.coalCost,
          coalShort: null === this.forging && PP.coalCost > this.coal
        }
      }
      partsFor(PP) {
        const JP = [];
        for (const AP of cR.g) {
          var RP;
          const fP = (0, cR.n)(AP, PP),
            sP = null !== (RP = this.owned[fP]) && void 0 !== RP ? RP : 0;
          sP > 0 && JP.push({
            material: AP,
            itemName: fP,
            owned: sP,
            selected: this.selected[PP] === AP,
            placeholder: !1
          })
        }
        if (0 === JP.length) {
          const RP = cR.g[0];
          JP.push({
            material: RP,
            itemName: (0, cR.n)(RP, PP),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return JP
      }
      stats(PP) {
        const JP = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${PP.powerMultiplier.toFixed(2)}`,
          better: PP.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${PP.damageMultiplier.toFixed(2)}`,
          better: PP.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/PP.cooldownMultiplier).toFixed(2)}`,
          better: PP.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${PP.knockbackMultiplier.toFixed(2)}`,
          better: PP.knockbackMultiplier > 1
        }];
        return PP.reachBonus > 0 && JP.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${PP.reachBonus.toFixed(1)}`,
          better: !0
        }), PP.damageReduction > 0 && JP.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*PP.damageReduction)}%`,
          better: !0
        }), JP
      }
      selectedParts() {
        const {
          Blade: PP,
          Guard: JP,
          Handle: RP
        } = this.selected;
        return null === PP || null === JP || null === RP ? null : {
          blade: PP,
          guard: JP,
          handle: RP
        }
      }
      keepSelectionOwned(PP) {
        for (const RP of cR.i) {
          var JP;
          const AP = this.selected[RP];
          if (null !== AP && (null !== (JP = this.owned[(0, cR.n)(AP, RP)]) && void 0 !== JP ? JP : 0) > 0) continue;
          if (!PP) {
            this.selected[RP] = null;
            continue
          }
          const fP = [...cR.g].reverse().find((PP => {
            var JP;
            return (null !== (JP = this.owned[(0, cR.n)(PP, RP)]) && void 0 !== JP ? JP : 0) > 0
          }));
          this.selected[RP] = null !== fP && void 0 !== fP ? fP : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const JA = "skyblockSmugglerView",
      RA = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class AA extends wP {
      constructor(PP, JP, RP, fP, sP) {
        super(PP, RP, fP), this.translate = JP, this.requestBuy = sP, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = PP => PP, this.onBought = null, this.buy = PP => {
          const JP = this.deals[PP];
          void 0 !== JP && !this.awaitingReply && this.open && !this.soldOut.has(PP) && this.canAfford(JP) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), AP.b), this.emit(), this.requestBuy(this.day, PP))
        }, this.snapshot = this.buildSnapshot()
      }
      Xg(PP) {
        if (this.received = !0, this.day = PP.smugglerDay, this.deals = PP.smugglerDeals, this.rivets = PP.smugglerRivetsOwned, this.crests = PP.smugglerCrestsOwned, this.soldOut = new Set(PP.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + PP.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === PP.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = PP.smugglerBoughtSlot, null !== PP.smugglerBoughtSlot) {
          var JP, RP;
          const AP = this.deals[PP.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === AP ? "" : this.dealName(AP),
              amount: String(null !== (JP = null === AP || void 0 === AP ? void 0 : AP.smugglerDealAmount) && void 0 !== JP ? JP : 0)
            }
          }, this.boughtCount++, null === (RP = this.onBought) || void 0 === RP || RP.call(this)
        } else null !== PP.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: PP.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(PP, JP, RP) {
        this.translate = PP, void 0 !== RP && (this.itemName = RP), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(PP) {
        if (null !== PP.smugglerDealUniqueName) return PP.smugglerDealUniqueName;
        const JP = RA[PP.smugglerDealItem];
        return void 0 === JP ? this.itemName(PP.smugglerDealItem) : this.translate(JP)
      }
      canAfford(PP) {
        return PP.smugglerDealRivets <= this.rivets && PP.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((PP, JP) => ({
            slot: JP,
            itemName: PP.smugglerDealItem,
            displayName: this.dealName(PP),
            enchantmentTier: PP.smugglerDealEnchantmentTier,
            amount: PP.smugglerDealAmount,
            rivets: PP.smugglerDealRivets,
            crests: PP.smugglerDealCrests,
            soldOut: this.soldOut.has(JP),
            justBought: this.boughtSlot === JP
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
    const fA = "skyblockPassageView",
      sA = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function SA(PP, JP) {
      return PP(sA[JP])
    }

    function GA(PP, JP, RP, AP) {
      const fP = Math.ceil((RP - AP) / 864e5),
        sP = SA(PP, JP);
      return fP > 1 ? PP("skyblockGame:passageNextDays", {
        phase: sP,
        days: String(fP)
      }) : PP("skyblockGame:passageNextSoon", {
        phase: sP
      })
    }
    class lA extends wP {
      constructor(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(PP, RP, AP), this.translate = JP, this.now = fP, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = PP => PP, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Xg(PP) {
        this.message = PP, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(PP, JP, RP) {
        this.translate = PP, void 0 !== RP && (this.itemName = RP), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(PP) {
        return {
          itemName: PP.passageFish,
          displayName: this.itemName(PP.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(PP.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const PP = this.message;
        return null === PP ? {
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
          phase: PP.passagePhase,
          phaseName: SA(this.translate, PP.passagePhase),
          visitors: PP.passageVisitors.map((PP => this.describe(PP))),
          resting: this.describe(PP.passageResting),
          nextPhase: PP.passageNextPhase,
          next: GA(this.translate, PP.passageNextPhase, PP.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const wA = "skyblockKeepersChairView";
    class IA extends wP {
      constructor(PP, JP, RP, fP, sP) {
        let SP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(PP, RP, fP), this.translate = JP, this.requestAim = sP, this.now = SP, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = PP => PP, this.aim = PP => {
          !this.awaitingReply && this.open && this.atChair && PP !== this.favoured && (null === PP || this.islands.some((JP => JP.keepersChairIslandId === PP && JP.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), AP.b), this.emit(), this.requestAim(PP))
        }, this.snapshot = this.buildSnapshot()
      }
      Xg(PP) {
        var JP, RP;
        this.received = !0;
        const AP = this.favoured,
          fP = this.atChair;
        var sP;
        return this.islands = PP.keepersChairIslands, this.favoured = PP.keepersChairFavoured, this.passage = null !== (JP = PP.keepersChairPassage) && void 0 !== JP ? JP : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (RP = PP.keepersChairAtChair) || void 0 === RP || RP, "place" === PP.keepersChairMessageKind ? (!fP && this.atChair && "refused" === (null === (sP = this.status) || void 0 === sP ? void 0 : sP.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === PP.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== PP.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: PP.keepersChairRefusalKey,
          island: null
        } : this.favoured !== AP && (this.status = null === this.favoured ? {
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
      receivePassage(PP) {
        this.received && (this.passage = PP, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(PP, JP, RP) {
        this.translate = PP, void 0 !== RP && (this.itemName = RP), this.emit()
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
      islandName(PP) {
        const JP = this.islands.find((JP => JP.keepersChairIslandId === PP));
        return void 0 === JP ? PP : this.translate(JP.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const PP = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          JP = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((PP => {
            const JP = PP.keepersChairFeaturedFish;
            return {
              id: PP.keepersChairIslandId,
              name: this.translate(PP.keepersChairIslandNameKey),
              relit: PP.keepersChairIslandRelit,
              featuredFish: null === JP ? null : {
                itemName: JP,
                displayName: this.itemName(JP)
              },
              favoured: PP.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === PP ? null : {
            tone: PP.tone,
            text: this.translate(PP.key, null === PP.island ? void 0 : {
              island: this.islandName(PP.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === JP ? null : {
            phase: JP.keepersChairPassagePhase,
            phaseName: SA(this.translate, JP.keepersChairPassagePhase),
            nextPhase: JP.keepersChairPassageNextPhase,
            next: GA(this.translate, JP.keepersChairPassageNextPhase, JP.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const gA = "skyblockReachLogView",
      jA = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      vA = "Caught Fish",
      yA = [1, 2, 4];

    function zA(PP, JP) {
      return PP.map((PP => ({
        ...PP,
        reachLogPageFish: PP.reachLogPageFish.map((PP => ({
          ...PP,
          reachLogFishFresh: JP(PP)
        })))
      })))
    }
    class pA extends wP {
      constructor(PP, JP, RP, fP, sP) {
        super(PP, RP, fP), this.translate = JP, this.requestOpen = sP, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = PP => PP, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), AP.b), this.emit(), this.requestOpen()))
        }, this.selectPage = PP => {
          this.pages.some((JP => JP.reachLogIslandId === PP)) && (this.selected = PP, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Xg(PP) {
        if (this.received = !0, "status" === PP.reachLogMessageKind) return !0 === PP.reachLogNews && this.markNews(), this.serverFresh = PP.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const JP = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== PP.reachLogMessageKind)
          if (this.pageViews = null, this.pages = zA(PP.reachLogPages, (PP => PP.reachLogFishFresh || this.heldFresh.has(PP.reachLogFishItem))), this.letGoShown = PP.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, JP) this.showPages();
          else {
            for (const PP of this.pages)
              for (const JP of PP.reachLogPageFish) JP.reachLogFishFresh && this.heldFresh.add(JP.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(PP, JP, RP) {
        this.translate = PP, this.pageViews = null, void 0 !== RP && (this.itemName = RP), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = zA(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var PP, JP, RP, AP;
        const fP = this.pages.find((PP => PP.reachLogPageFish.some((PP => PP.reachLogFishFresh))));
        if (void 0 !== fP) return fP.reachLogIslandId;
        if (null !== this.selected && this.pages.some((PP => PP.reachLogIslandId === this.selected))) return this.selected;
        return null !== (PP = null !== (JP = null === (RP = this.pages.filter((PP => PP.reachLogIslandAwake)).at(-1)) || void 0 === RP ? void 0 : RP.reachLogIslandId) && void 0 !== JP ? JP : null === (AP = this.pages[0]) || void 0 === AP ? void 0 : AP.reachLogIslandId) && void 0 !== PP ? PP : null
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
        return this.pages.map((PP => {
          var JP;
          return {
            id: PP.reachLogIslandId,
            name: this.translate(PP.reachLogIslandNameKey),
            awake: PP.reachLogIslandAwake,
            gold: PP.reachLogPageGold,
            caught: PP.reachLogPageFish.filter((PP => PP.reachLogFishCaught && !PP.reachLogFishVisitor)).length,
            total: PP.reachLogPageFish.filter((PP => !PP.reachLogFishVisitor)).length,
            fish: PP.reachLogPageFish.map((PP => {
              const JP = PP.reachLogFishBestKg;
              return {
                itemName: PP.reachLogFishItem,
                name: PP.reachLogFishCaught ? this.itemName(PP.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: PP.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / PP.reachLogFishChance))
                }),
                best: PP.reachLogFishCaught ? null === JP ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: JP.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: PP.reachLogFishMarks,
                ribbons: yA.map((JP => 0 !== (PP.reachLogFishRibbons & JP))),
                glimmer: 0 !== (8 & PP.reachLogFishRibbons),
                halo: 0 !== (32 & PP.reachLogFishRibbons),
                fresh: PP.reachLogFishFresh,
                visitor: PP.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (JP = PP.reachLogPageReturner) && void 0 !== JP ? JP : null)
          }
        }))
      }
      buildReturner(PP) {
        return null === PP ? null : {
          itemName: PP.reachLogReturnerFishItem,
          line: this.translate(PP.reachLogReturnerLineKey, {
            name: this.translate(PP.reachLogReturnerNameKey),
            trinket: this.translate(PP.reachLogReturnerTrinketKey)
          }),
          back: PP.reachLogReturnerBack
        }
      }
      receivePassagePhase(PP) {
        null !== this.passagePhase && this.passagePhase !== PP && (this.pagesCurrent = !1), this.passagePhase = PP
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const xA = "skyblockLampLightView";
    class LA {
      constructor(PP, JP, RP) {
        this.lg = PP, this.translate = JP, this.requestCommand = RP, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Yy = !1, this.getSnapshot = () => this.snapshot, this.setRelease = PP => {
          PP ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = PP => {
          this.send("buy", PP)
        }, this.socket = PP => {
          this.send("socket", null !== PP && void 0 !== PP ? PP : oP)
        }, this.wearTint = PP => {
          this.send("tint", null !== PP && void 0 !== PP ? PP : oP)
        }, this.setSituation = PP => {
          this.situation = PP, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Xg(PP) {
        if (this.message = PP, null !== PP.lampLightShop && (this.shop = PP.lampLightShop), "open" === PP.lampLightKind && (this.refusalKey = null), "reply" === PP.lampLightKind) {
          var JP, RP;
          const sP = PP.lampLightReplyTag,
            SP = null !== sP && sP === (null === (JP = this.pendingOff) || void 0 === JP ? void 0 : JP.tag);
          var AP, fP;
          if (SP ? this.settleOff() : null !== sP && sP === (null === (RP = this.pending) || void 0 === RP ? void 0 : RP.tag) && this.settleReply(), this.refusalKey = PP.lampLightRefusalKey, null !== PP.lampLightBought && !SP) this.sparkle = {
            id: PP.lampLightBought,
            count: (null !== (AP = null === (fP = this.sparkle) || void 0 === fP ? void 0 : fP.count) && void 0 !== AP ? AP : 0) + 1
          }
        }
        PP.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === PP.lampLightKind && (this.lastGained = PP.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(PP) {
        PP !== this.atChair && (this.atChair = PP, PP && (this.refusalKey = null), this.emit())
      }
      setTranslator(PP, JP) {
        this.translate = PP, this.locale = null !== JP && void 0 !== JP ? JP : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Yy = !0
      }
      send(PP, JP) {
        var RP;
        null === this.pending && "ready" === (null === (RP = this.message) || void 0 === RP ? void 0 : RP.lampLightStatus) && this.atChair && (this.pending = this.request(PP, JP, (() => {
          this.pending = null
        })), this.emit())
      }
      request(PP, JP, RP) {
        const fP = ++this.lastTag,
          sP = setTimeout((() => {
            RP(), this.emit()
          }), AP.b);
        return this.requestCommand({
          lampLightVerb: PP,
          lampLightChoice: JP,
          lampLightCommandTag: fP
        }), {
          tag: fP,
          timeout: sP
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Yy || (this.snapshot = this.buildSnapshot(), this.lg(this.snapshot))
      }
      formatLight(PP) {
        return Math.floor(PP).toLocaleString(this.locale)
      }
      formatPercent(PP) {
        const JP = 100 * PP;
        return JP >= 10 ? Math.round(JP).toLocaleString(this.locale) : JP.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(PP, JP) {
        if ("bite" === PP) return this.translate("skyblockGame:lampLightBite", {
          seconds: (JP.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === PP) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(JP.lampLightRareChance)
        });
        if ("notice" === PP) return null === JP.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(JP.lampLightNoticeChance)
        });
        const RP = "meter" === PP ? JP.lampLightMeterCatches : JP.lampLightBloomCatches;
        return null === RP ? null : this.translate("meter" === PP ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(RP))
        })
      }
      oddsLines(PP, JP) {
        const RP = (PP, JP) => {
            var RP;
            return null !== (RP = {
              bite: JP.lampLightBiteMs,
              rare: JP.lampLightRareChance,
              meter: JP.lampLightMeterCatches,
              bloom: JP.lampLightBloomCatches,
              notice: JP.lampLightNoticeChance
            } [PP]) && void 0 !== RP ? RP : 0
          },
          AP = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          fP = [];
        for (const sP of ["bite", "rare", "meter", "bloom", "notice"]) {
          const SP = this.formatOdds(sP, PP),
            GP = this.formatOdds(sP, JP);
          if (null === SP || null === GP || "bite" !== sP && "rare" !== sP && SP === GP) continue;
          const lP = RP(sP, JP) - RP(sP, PP),
            wP = AP[sP] ? lP < 0 : lP > 0;
          fP.push({
            label: sP,
            before: SP,
            after: GP,
            tone: SP === GP ? "same" : wP ? "better" : "worse"
          })
        }
        return fP
      }
      charmView(PP, JP, RP) {
        const AP = PP.lampLightCharmId.charAt(0).toUpperCase() + PP.lampLightCharmId.slice(1),
          fP = "bloom" === this.situation;
        return {
          id: PP.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${AP}`),
          effect: this.translate(`skyblockGame:lampLightCharm${AP}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(PP.lampLightCharmCost)
          }),
          owned: PP.lampLightCharmOwned,
          affordable: RP >= PP.lampLightCharmCost,
          socketed: JP.lampLightSocketed === PP.lampLightCharmId,
          lines: this.oddsLines(fP ? JP.lampLightBareBloom : JP.lampLightBareOpen, fP ? PP.lampLightCharmBloom : PP.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var PP, JP, RP, AP;
        const fP = this.message,
          sP = "ready" === (null === fP || void 0 === fP ? void 0 : fP.lampLightStatus) ? this.shop : null,
          SP = null !== (PP = null === fP || void 0 === fP ? void 0 : fP.lampLightBalance) && void 0 !== PP ? PP : 0,
          GP = this.atChair,
          lP = "loading" === (null === fP || void 0 === fP ? void 0 : fP.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === fP || void 0 === fP ? void 0 : fP.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          wP = "ready" !== (null === fP || void 0 === fP ? void 0 : fP.lampLightStatus) || GP ? null !== (JP = this.refusalKey) && void 0 !== JP ? JP : lP : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== fP && "locked" !== fP.lampLightStatus,
          status: null !== (RP = null === fP || void 0 === fP ? void 0 : fP.lampLightStatus) && void 0 !== RP ? RP : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(SP)
          }),
          releasing: null !== (AP = null === fP || void 0 === fP ? void 0 : fP.lampLightReleasing) && void 0 !== AP && AP,
          gained: null === fP || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === fP || void 0 === fP ? void 0 : fP.lampLightStatus) && GP && null === this.pending,
          situation: this.situation,
          shop: null === sP ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: sP.lampLightOddsRod,
              island: this.translate(sP.lampLightIslandNameKey)
            }),
            heldRod: null !== sP.lampLightHeldRod,
            charms: sP.lampLightCharms.map((PP => this.charmView(PP, sP, SP))),
            tints: sP.lampLightTints.map((PP => {
              const JP = PP.lampLightTintId,
                [RP, AP, fP] = PP.lampLightTintColour;
              return {
                id: JP,
                name: this.translate(`skyblockGame:lampLightTint${JP.charAt(0).toUpperCase()}${JP.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(PP.lampLightTintCost)
                }),
                owned: PP.lampLightTintOwned,
                affordable: SP >= PP.lampLightTintCost,
                wearing: sP.lampLightTint === JP,
                colour: `rgb(${RP}, ${AP}, ${fP})`
              }
            })),
            wearingIslandColours: null === sP.lampLightTint
          },
          notice: null === wP ? null : this.translate(wP),
          sparkle: this.sparkle
        }
      }
    }
    const HA = "skyblockMagmawardView";
    class ZA {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.lg = PP, this.now = JP, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = dP.map((() => 0)), this.wornAt = dP.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Xg(PP) {
        var JP, RP;
        const AP = dP.map(((JP, RP) => !0 === PP.magmawardPiecesWorn[RP]));
        if (!AP.includes(!0)) return this.snapshot = null, void this.lg(null);
        const fP = this.now(),
          sP = this.snapshot;
        null === sP && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const SP = PP.magmawardFuelCarried,
          GP = !AP.includes(!1);
        let lP = null !== (JP = null === sP || void 0 === sP ? void 0 : sP.pulse) && void 0 !== JP ? JP : null,
          wP = null !== (RP = null === sP || void 0 === sP ? void 0 : sP.flare) && void 0 !== RP ? RP : null;
        PP.magmawardFuelBurned ? (lP = "burn", wP = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = fP, this.flareAt = fP) : null !== sP && SP > sP.fuel && (lP = "gain", this.pulseToken++, this.pulseAt = fP), GP && null !== sP && !sP.fullSet && (wP = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = fP, this.setLitAt = fP);
        const IP = dP.map(((PP, JP) => (AP[JP] && null !== sP && !sP.pieces[JP].worn && (this.wornTokens[JP]++, this.wornAt[JP] = fP), {
          itemName: PP,
          worn: AP[JP],
          wornToken: this.wornTokens[JP],
          justWorn: AP[JP] && this.isPlaying(this.wornAt[JP], fP)
        })));
        this.snapshot = {
          pieces: IP,
          wornCount: AP.filter(Boolean).length,
          fullSet: GP,
          fuel: SP,
          fuelState: SP <= 0 ? "empty" : SP <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, fP) ? lP : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, fP) ? wP : null,
          flareToken: this.flareToken,
          setLit: GP && this.isPlaying(this.setLitAt, fP),
          setLitToken: this.setLitToken
        }, this.lg(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.lg(null)
      }
      isPlaying(PP, JP) {
        return JP - PP < 1200
      }
    }
    const nA = "skyblockGlowtideView";
    class DA {
      constructor(PP) {
        this.lg = PP, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = PP => {
          this.arrow = PP, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Xg(PP) {
        this.bloom = PP.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.lg(null))
      }
      afterRender(PP, JP) {
        const RP = this.bloom;
        if (null === RP || null === PP) return;
        const AP = RP.glowtideBloomX - PP[0],
          fP = RP.glowtideBloomZ - PP[2],
          sP = Math.hypot(AP, fP),
          SP = this.snapshot,
          GP = null !== SP && void 0 !== SP && SP.inRange ? 1 : 0,
          lP = sP <= 12.5 + GP && PP[1] - RP.glowtideBloomY <= 10 + GP;
        !lP || null !== SP && void 0 !== SP && SP.inRange || this.inRangeToken++;
        const wP = {
          colour: RP.glowtideBloomColour,
          inRange: lP,
          distance: Math.round(sP),
          inRangeToken: this.inRangeToken
        };
        (null === SP || wP.colour !== SP.colour || wP.inRange !== SP.inRange || !lP && wP.distance !== SP.distance) && (this.snapshot = wP, this.lg(wP));
        const IP = jP.b.computeShortestRotation(JP, (0, jP.Ob)([AP, 0, fP]));
        null === this.arrow || Math.abs(IP - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${IP}rad)`, this.arrowTurn = IP)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.lg(null)
      }
    }
    const TA = "skyblockGlowMeterView";
    class hA {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.lg = PP, this.now = JP, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Xg(PP) {
        const JP = this.now(),
          {
            glowMeterFill: RP,
            glowMeterCapacity: AP
          } = PP,
          fP = RP >= AP,
          sP = this.snapshot;
        null !== sP && (fP && !sP.full && (this.fullToken++, this.fullAt = JP), sP.full && !fP ? (this.burstToken++, this.burstAt = JP) : RP > sP.fill && (this.gainToken++, this.gainAt = JP)), this.snapshot = {
          fill: RP,
          capacity: AP,
          ratio: Math.min(1, Math.max(0, RP / AP)),
          full: fP,
          rares: PP.glowMeterRares,
          ready: fP && this.isPlaying(this.fullAt, JP),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, JP),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, JP),
          gainToken: this.gainToken
        }, this.lg(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.lg(null)
      }
      isPlaying(PP, JP) {
        return JP - PP < 2e3
      }
    }
    const aA = "skyblockHushWaitView";
    class YA {
      constructor(PP) {
        this.lg = PP, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Xg(PP) {
        let {
          hushWaitMs: JP,
          hushWaitTotalMs: RP,
          hushWaitLines: AP
        } = PP;
        if (this.clearTimers(), this.token++, 0 === AP.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (JP <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: AP[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const fP = Math.max(null !== RP && void 0 !== RP ? RP : JP, JP),
          sP = fP - JP,
          SP = PP => fP * PP / AP.length,
          GP = PP => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: fP,
              elapsedMs: sP,
              line: AP[PP],
              lineIndex: PP
            })
          };
        let lP = 0;
        for (; lP + 1 < AP.length && SP(lP + 1) <= sP;) lP++;
        GP(lP);
        for (let wP = lP + 1; wP < AP.length; wP++) this.later(SP(wP) - sP, (() => {
          GP(wP)
        }));
        this.later(JP, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(PP) {
        this.snapshot = PP, this.lg(PP)
      }
      later(PP, JP) {
        this.timers.push(setTimeout(JP, PP))
      }
      clearTimers() {
        for (const PP of this.timers) clearTimeout(PP);
        this.timers = []
      }
    }
    const iA = "skyblockTideChartsView",
      WA = 36e5,
      mA = 864e5;

    function OA(PP, JP, RP) {
      const [AP, fP, sP, SP] = PP.tideChartArea, GP = Math.floor(JP), lP = Math.floor(RP);
      return GP >= AP && GP <= sP && lP >= fP && lP <= SP
    }

    function rA(PP, JP, RP) {
      const [AP, fP, sP, SP] = PP.tideChartWater;
      return function(PP, JP, RP, AP, fP, sP) {
        const SP = 4 - KP(Math.floor(fP) - (PP - RP), RP);
        return 5 * KP(Math.floor(sP) - (JP - AP), AP) + SP
      }(AP, fP, sP, SP, JP, RP)
    }

    function XA(PP, JP, RP) {
      const AP = PP.tideCharts;
      for (let fP = 0; fP < AP.length; fP++)
        if (OA(AP[fP], JP, RP)) return AP[fP];
      return null
    }

    function oA(PP, JP, RP) {
      const AP = Math.max(0, JP - RP);
      return AP > mA ? PP("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(AP / mA))
      }) : AP > WA ? PP("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(AP / WA))
      }) : PP("skyblockGame:tideChartsTurnSoon")
    }
    class NA extends wP {
      constructor(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(PP, RP, AP), this.translate = JP, this.now = fP, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.pv = PP => {
          this.picked = PP, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Xg(PP) {
        const JP = this.message;
        if (null !== JP)
          for (const AP of PP.tideCharts) {
            var RP;
            const PP = JP.tideCharts.find((PP => PP.tideChartIsland === AP.tideChartIsland)),
              fP = AP.tideChartLit & ~(null !== (RP = null === PP || void 0 === PP ? void 0 : PP.tideChartLit) && void 0 !== RP ? RP : 0);
            void 0 !== PP && 0 !== fP && (this.pulse = {
              island: AP.tideChartIsland,
              cells: fP,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = PP, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(PP, JP) {
        var RP;
        const AP = null === this.message || Number.isNaN(PP) ? null : XA(this.message, PP, JP),
          fP = null !== (RP = null === AP || void 0 === AP ? void 0 : AP.tideChartIsland) && void 0 !== RP ? RP : null,
          sP = null === AP ? -1 : function(PP, JP, RP) {
            const [AP, fP, sP, SP] = PP.tideChartWater;
            return function(PP, JP, RP, AP, fP, sP, SP) {
              return ((fP - PP) / (RP + SP)) ** 2 + ((sP - JP) / (AP + SP)) ** 2 <= 1
            }(AP, fP, sP, SP, JP, RP, 2) ? rA(PP, JP, RP) : -1
          }(AP, PP, JP);
        return (fP !== this.hereIsland || sP !== this.hereCell) && (this.hereIsland = fP, this.hereCell = sP, null !== fP && (this.lastIsland = fP), !0)
      }
      afterRender(PP) {
        if (null === this.message) return;
        this.lastX = null === PP ? Number.NaN : PP[0], this.lastZ = null === PP ? Number.NaN : PP[2];
        const JP = this.locate(this.lastX, this.lastZ),
          RP = this.expirePulses();
        (JP || RP || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const PP = this.now();
        return !(!this.open || PP - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = PP, oA(this.translate, this.message.tideChartTurnsInMs, PP - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(PP, JP) {
        const RP = null === this.message ? null : XA(this.message, PP, JP);
        if (null === RP) return;
        const AP = rA(RP, PP, JP);
        0 === (RP.tideChartPreBlank & 1 << AP) && (this.cast = {
          island: RP.tideChartIsland,
          cell: AP,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const PP = this.now();
        let JP = !1;
        return 0 !== this.pulse.cells && PP - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, JP = !0), null !== this.cast && PP - this.cast.atMs >= 1500 && (this.cast = null, JP = !0), JP
      }
      setTranslator(PP) {
        this.translate = PP, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(PP, JP) {
        var RP;
        return null !== (RP = PP.tideCharts.find((PP => PP.tideChartIsland === JP))) && void 0 !== RP ? RP : null
      }
      describe(PP) {
        var JP, RP, AP;
        const fP = PP.tideChartIsland,
          sP = [];
        for (let vP = 0; vP < 25; vP++) {
          const JP = 1 << vP;
          0 !== (PP.tideChartLit & JP) ? sP.push("lit") : 0 !== (PP.tideChartClear & JP) ? sP.push("clear") : 0 !== (PP.tideChartPreBlank & JP) ? sP.push("shore") : sP.push("water")
        }
        const SP = function(PP) {
            let JP = 0;
            for (let RP = PP >>> 0; 0 !== RP; RP &= RP - 1) JP++;
            return JP
          }(PP.tideChartLit),
          GP = PP.tideChartInkCount,
          lP = this.translate(PP.tideChartIslandNameKey),
          wP = this.translate("skyblockGame:tideChartsLit", {
            lit: String(SP),
            ink: String(GP)
          }),
          IP = null === PP.tideChartPictureNameKey ? null : this.translate(PP.tideChartPictureNameKey),
          gP = this.hereIsland === fP && -1 !== this.hereCell ? this.hereCell : null,
          jP = [`${lP}: ${wP}.`];
        if (null !== IP && jP.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: IP
          })), null !== gP) {
          const PP = Math.floor(gP / 5) + 1,
            JP = gP % 5 + 1;
          jP.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(PP),
            column: String(JP)
          }))
        }
        return {
          island: fP,
          islandName: lP,
          cells: sP,
          hereCell: gP,
          lit: SP,
          ink: GP,
          litText: wP,
          pictureName: IP,
          gridLabel: jP.join(" "),
          pulseCells: this.pulse.island === fP ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (JP = this.cast) || void 0 === JP ? void 0 : JP.island) === fP ? this.cast.cell : null,
          castToken: null !== (RP = null === (AP = this.cast) || void 0 === AP ? void 0 : AP.token) && void 0 !== RP ? RP : 0
        }
      }
      buildSnapshot() {
        var PP, JP, RP;
        const AP = this.message;
        if (null === AP || 0 === AP.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const fP = this.findChart(AP, this.hereIsland),
          sP = null !== (PP = null !== (JP = null !== (RP = this.findChart(AP, this.open ? this.picked : null)) && void 0 !== RP ? RP : fP) && void 0 !== JP ? JP : this.findChart(AP, this.lastIsland)) && void 0 !== PP ? PP : AP.tideCharts[0],
          SP = null === fP ? null : this.describe(fP);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: SP,
          card: sP === fP ? SP : this.describe(sP),
          turnsText: oA(this.translate, AP.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(AP.tideChartBookCount)
          }),
          tabs: AP.tideCharts.map((PP => ({
            island: PP.tideChartIsland,
            name: this.translate(PP.tideChartIslandNameKey),
            selected: PP.tideChartIsland === sP.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const cA = "skyblockRegularsView",
      FA = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      kA = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function qA(PP, JP) {
      return "given" === PP ? JP.given : "owed" === PP ? JP.owed : JP.goal
    }
    class eA extends wP {
      constructor(PP, JP, RP, AP) {
        super(PP, RP, AP), this.translate = JP, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = PP => PP, this.openIsland = PP => {
          this.selected = PP, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = PP => {
          this.selected = PP, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Xg(PP) {
        this.message = PP, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const PP = this.openedFromReachLog;
        return this.openedFromReachLog = !1, PP
      }
      setTranslator(PP, JP, RP) {
        this.translate = PP, void 0 !== RP && (this.itemName = RP), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(PP, JP, RP) {
        return {
          text: this.translate(qA(PP, JP), RP),
          given: "given" === PP
        }
      }
      describeRegular(PP, JP) {
        const RP = this.translate,
          AP = null !== PP.regularKg,
          fP = PP.regularMeetings,
          sP = AP ? 0 === fP ? RP("skyblockGame:regularsNotMet") : 1 === fP ? RP("skyblockGame:regularsMeetingsOne") : RP("skyblockGame:regularsMeetings", {
            count: fP
          }) : "";
        return {
          id: PP.regularId,
          name: RP(PP.regularNameKey),
          line: RP(PP.regularLineKey),
          itemName: PP.regularFishItem,
          fishName: this.itemName(PP.regularFishItem),
          tagged: AP,
          size: null === PP.regularKg ? RP("skyblockGame:regularsNotTagged") : RP("skyblockGame:regularsSize", {
            kg: PP.regularKg.toFixed(1)
          }),
          meetings: sP,
          chance: RP("skyblockGame:regularsChance", {
            count: PP.regularOneInCasts
          }),
          resting: PP.regularRestingToday,
          gifts: [{
            text: RP("skyblockGame:regularsGiftFlare"),
            given: fP >= 3
          }, this.describeGift(PP.regularTintGift, FA, {
            tint: RP(PP.regularTintNameKey)
          })],
          history: [...PP.regularHistory].reverse().map((PP => {
            const AP = PP.regularMeetingKg.toFixed(1),
              fP = JP - PP.regularMeetingDay;
            return fP <= 0 ? RP("skyblockGame:regularsToday", {
              kg: AP
            }) : RP("skyblockGame:regularsDaysAgo", {
              days: fP,
              kg: AP
            })
          }))
        }
      }
      describeIsland(PP, JP) {
        return {
          id: PP.regularsIslandId,
          name: this.translate(PP.regularsIslandNameKey),
          charm: this.describeGift(PP.regularsCharmGift, kA, {
            charm: this.translate(PP.regularsCharmNameKey)
          }),
          regulars: PP.regularsList.map((PP => this.describeRegular(PP, JP)))
        }
      }
      buildSnapshot() {
        var PP, JP, RP, AP;
        const fP = this.message;
        if (null === fP) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const sP = fP.regularsIslands.map((PP => this.describeIsland(PP, fP.regularsToday))),
          SP = null !== (PP = null !== (JP = null === (RP = sP.find((PP => PP.id === this.selected))) || void 0 === RP ? void 0 : RP.id) && void 0 !== JP ? JP : null === (AP = sP[0]) || void 0 === AP ? void 0 : AP.id) && void 0 !== PP ? PP : "";
        return {
          enabled: !0,
          open: this.open,
          selected: SP,
          islands: sP
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const dA = "skyblockHiddenWatersView";
    class KA {
      constructor(PP) {
        this.lg = PP, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Xg(PP) {
        this.snapshot = function(PP) {
          const [JP, RP] = PP.hiddenWatersMapSize, AP = (PP, AP) => ({
            left: 1 - PP / JP,
            top: AP / RP
          }), fP = new Map;
          for (const [SP, GP] of PP.hiddenWatersGlimpses) {
            var sP;
            const PP = null !== (sP = fP.get(SP)) && void 0 !== sP ? sP : [];
            PP.push(GP), fP.set(SP, PP)
          }
          return {
            found: PP.hiddenWatersFound,
            total: PP.hiddenWatersTotal,
            aspect: RP / JP,
            pins: PP.hiddenWatersPins.map((PP => {
              let [JP, RP] = PP;
              return AP(JP, RP)
            })),
            islands: PP.hiddenWatersIslands.map((PP => {
              let [fP, sP, SP, GP] = PP;
              const {
                left: lP,
                top: wP
              } = AP(SP + 1, sP);
              return {
                left: lP,
                top: wP,
                width: (SP + 1 - fP) / JP,
                height: (GP + 1 - sP) / RP
              }
            })),
            glimpses: fP
          }
        }(PP), this.lg(this.snapshot)
      }
    }
    const BA = "skyblockDialogueView";
    class QA extends wP {
      constructor(PP, JP, RP, AP, fP) {
        super(PP, RP, AP), this.translate = JP, this.requestDialogue = fP, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = PP => {
          this.selection = {
            kind: "quest",
            questId: PP
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = PP => {
          this.selection = {
            kind: "character",
            npcId: PP
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Xg(PP) {
        this.received = !0, this.scripts = PP.questDialogueScripts, this.speakers = new Map(PP.questDialogueSpeakers.map((PP => [PP.dialogueSpeakerId, PP]))), this.emit()
      }
      setTranslator(PP) {
        this.translate = PP, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var PP;
        const JP = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...JP,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const RP = this.selection;
        if ("quest" === RP.kind) {
          const PP = this.scripts.find((PP => PP.dialogueQuestId === RP.questId));
          return {
            ...JP,
            characters: [],
            questFocus: RP.questId,
            conversations: PP ? [this.conversation(PP)] : []
          }
        }
        const AP = [];
        for (let sP = this.scripts.length - 1; sP >= 0; sP--) {
          const PP = this.scripts[sP].dialogueLines;
          for (let JP = PP.length - 1; JP >= 0; JP--) AP.includes(PP[JP].dialogueSpeakerId) || AP.push(PP[JP].dialogueSpeakerId)
        }
        const fP = null !== RP.npcId && AP.includes(RP.npcId) ? RP.npcId : null !== (PP = AP[0]) && void 0 !== PP ? PP : null;
        return {
          ...JP,
          characters: AP.map((PP => {
            var JP, RP;
            return {
              id: PP,
              styling: null !== (JP = null === (RP = this.speakers.get(PP)) || void 0 === RP ? void 0 : RP.dialogueSpeakerStyling) && void 0 !== JP ? JP : PP,
              selected: PP === fP
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((PP => PP.dialogueLines.some((PP => PP.dialogueSpeakerId === fP)))).map((PP => this.conversation(PP))).reverse()
        }
      }
      conversation(PP) {
        let JP = null;
        return {
          questId: PP.dialogueQuestId,
          questName: this.translate(PP.dialogueQuestNameKey),
          completed: PP.dialogueQuestCompleted,
          lines: PP.dialogueLines.map(((PP, RP) => {
            var AP;
            const fP = PP.dialogueSpeakerId === JP || null === (AP = this.speakers.get(PP.dialogueSpeakerId)) || void 0 === AP ? void 0 : AP.dialogueSpeakerStyling;
            return JP = PP.dialogueSpeakerId, {
              key: RP,
              display: {
                line: {
                  translationKey: PP.dialogueLineKey,
                  params: this.params(PP.dialogueLineParams)
                },
                speakerName: fP,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(PP) {
        if (void 0 !== PP) return Object.fromEntries(Object.entries(PP).map((PP => {
          let [JP, RP] = PP;
          return [JP, "string" === typeof RP ? RP : this.translate(RP.translationKey)]
        })))
      }
    }
    var CA = RP(752),
      MA = RP(1509),
      UA = RP(115);
    const tA = "skyblockAutographsView";

    function bA(PP) {
      const JP = CA.f[PP];
      return {
        label: JP.chatTag.map((PP => PP.str)).join(""),
        icon: JP.icon,
        colour: JP.mainRGB
      }
    }
    class VA extends wP {
      constructor(PP) {
        let JP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = JP, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Xg(PP) {
        this.signatures = PP.autographSignatures, PP.autographOpen ? this.show() : this.emit()
      }
      setTranslator(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = JP, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var PP;
        const JP = null !== (PP = this.signatures) && void 0 !== PP ? PP : [],
          RP = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          AP = [...JP].sort(((PP, JP) => Number(null !== JP.autographRank) - Number(null !== PP.autographRank) || JP.autographSignedAtMs - PP.autographSignedAtMs)).map((PP => ({
            key: `${PP.autographSignedAtMs}|${PP.autographSignerName}`,
            name: (0, MA.c)(PP.autographSignerName, !UA.featureFlags.canSeeRealPlayerNames),
            rank: null === PP.autographRank ? null : bA(PP.autographRank),
            signedOn: RP.format(PP.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: AP,
          total: AP.length,
          rankTotal: AP.filter((PP => null !== PP.rank)).length
        }
      }
    }
    const EA = "skyblockHudView",
      uA = () => {},
      Pf = {
        getItem: () => null,
        setItem: uA,
        removeItem: uA
      };
    class Jf {
      constructor(PP) {
        let {
          translate: JP,
          translateWithIcons: RP,
          setMenuOpen: AP = uA,
          dismissMenu: fP = () => {
            AP(!1)
          },
          publishSkills: sP = uA,
          publishQuests: SP = uA,
          publishQuestNotification: GP = uA,
          publishDungeons: lP = uA,
          publishCollections: wP = uA,
          publishMap: IP = uA,
          publishHud: jP = uA,
          publishPortalTransit: vP = uA,
          publishDailyReward: yP = uA,
          publishMailbox: zP = uA,
          publishQuestGraph: pP = uA,
          publishForge: xP = uA,
          publishSmuggler: LP = uA,
          publishKeepersChair: HP = uA,
          publishReachLog: ZP = uA,
          publishLampLight: nP = uA,
          publishMagmaward: TP = uA,
          publishGlowtide: hP = uA,
          publishGlowMeter: aP = uA,
          publishHushWait: YP = uA,
          publishPassage: iP = uA,
          publishTideCharts: WP = uA,
          publishRegulars: mP = uA,
          publishHiddenWaters: OP = uA,
          publishDialogue: rP = uA,
          publishAutographs: XP = uA,
          isLoadingScreenUp: oP = () => !1,
          onDailyRewardCoinLanded: NP = uA,
          onDailyRewardStarted: cP = uA,
          onDailyRewardFinished: FP = uA,
          onDailyRewardItemLanded: kP = uA,
          onMailboxStarted: qP = uA,
          journeyStorage: eP = Pf,
          requestTracking: dP = uA,
          requestTravel: KP = uA,
          requestDungeonEnter: BP = uA,
          requestQuestJump: QP = uA,
          requestQuestArrive: CP = uA,
          requestForge: MP = uA,
          requestSmuggle: UP = uA,
          requestKeepersChairAim: tP = uA,
          requestReachLogOpen: bP = uA,
          requestLampLight: VP = uA,
          requestDialogue: EP = uA
        } = PP;
        this.navigation = void 0, this.map = void 0, this.compass = new DP, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = PP => PP, this.close = () => {
          for (const PP of this.panels) PP.close()
        }, this.setMenuOpen = AP, this.publishHud = jP, this.portalTransit = new DR(vP, eP), this.magmaward = new ZA(TP), this.glowtide = new DA(hP), this.glowMeter = new hA(aP), this.hushWait = new YA(YP), this.dailyReward = new aR(yP, (() => oP() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (PP => {
          this.quests.setNotificationsHeld(PP)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), NP, cP, FP, kP);
        const uP = PP => {
          this.panels.some((PP => PP.isOpen())) || (PP ? fP() : this.setMenuOpen(!1))
        };
        this.skills = new BJ(sP, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), JP, void 0, void 0, uP), this.quests = new tJ(SP, dP, JP, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, uP, GP), this.dungeons = new EJ(lP, JP, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, uP, BP), this.collections = new HR(wP, JP, (() => {
          this.beforePanelOpen(this.collections)
        }), uP), this.map = new gP(IP, KP, JP, (() => {
          this.beforePanelOpen(this.map)
        }), uP), this.questGraph = new NR(pP, JP, (() => {
          this.beforePanelOpen(this.questGraph)
        }), uP, QP, CP, eP), this.forge = new PA(xP, JP, (() => {
          this.beforePanelOpen(this.forge)
        }), uP, MP), this.smuggler = new AA(LP, JP, (() => {
          this.beforePanelOpen(this.smuggler)
        }), uP, UP), this.lampLight = new LA(nP, JP, VP), this.keepersChair = new IA(HP, JP, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (PP => {
          this.lampLight.onChairClosed(), uP(PP)
        }), tP), this.reachLog = new pA(ZP, JP, (() => {
          this.beforePanelOpen(this.reachLog)
        }), uP, bP), this.passage = new lA(iP, JP, (() => {
          this.beforePanelOpen(this.passage)
        }), uP), this.tideCharts = new NA(WP, JP, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), uP), this.regulars = new eA(mP, JP, (() => {
          this.beforePanelOpen(this.regulars)
        }), (PP => {
          this.regulars.takeReturnToReachLog() && !PP && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), uP(PP)
        })), this.hiddenWaters = new KA(OP), this.dialogue = new QA(rP, JP, (() => {
          this.beforePanelOpen(this.dialogue)
        }), uP, EP), this.autographs = new VA(XP, (() => {
          this.beforePanelOpen(this.autographs)
        }), uP), this.mailbox = new mR(zP, (() => oP() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), qP), this.quests.translateWithIcons = null !== RP && void 0 !== RP ? RP : null, this.skills.onLevelUp = PP => {
          this.quests.notify(PP)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new dJ(this.map, this.quests, this.compass, JP)
      }
      getHudSnapshot() {
        const PP = this.hudSnapshot,
          JP = this.dailyReward.getHeldCoins();
        return null === PP || JP <= 0 || !("hudPurseCoins" in PP) ? PP : {
          ...PP,
          hudPurseCoins: Math.max(0, PP.hudPurseCoins - JP)
        }
      }
      receiveHud(PP) {
        this.hudSnapshot = PP, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(PP) {
        this.setMenuOpen(!0);
        const JP = PP === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = PP;
        for (const RP of this.panels) RP === PP || JP && RP === this.reachLog || RP.close();
        this.openingPanel = null
      }
      setTranslator(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JP => this.resolveItemName(JP, PP);
        this.quests.translateWithIcons = null !== RP && void 0 !== RP ? RP : null, this.navigation.setTranslator(PP, JP), this.lampLight.setTranslator(PP, JP), this.mailbox.setItemName(AP);
        for (const fP of this.panels) fP.setTranslator(PP, JP, AP)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const PP of this.panels) PP.dispose()
      }
    }
    var Rf = RP(1337),
      Af = RP.n(Rf),
      ff = RP(16),
      sf = RP(40473),
      Sf = RP(5573),
      Gf = RP(2537),
      lf = RP(2359),
      wf = RP(37178),
      If = RP(1442),
      gf = RP(1781),
      jf = RP(1536);

    function vf(PP) {
      let {
        controller: JP,
        minimap: RP,
        children: AP
      } = PP;
      const fP = (0, gf.l)(EA, JP.getHudSnapshot()),
        [sP, SP] = (0, hP.useState)(JP.skills.getSnapshot().overallLevel);
      (0, gf.h)(KJ, (PP => {
        SP(PP.overallLevel)
      }));
      const GP = (0, hP.useRef)(null);
      (0, gf.h)(hR, (PP => {
        ! function(PP, JP) {
          if (null === PP || "function" !== typeof PP.animate) return;
          const RP = JP ? 1.35 : 1.15;
          PP.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${RP})`
          }, {
            transform: "scale(1)"
          }], {
            duration: JP ? 320 : 160,
            easing: "ease-out"
          }), PP.classList.toggle("Receiving", !JP), JP && (PP.classList.remove("Shine"), PP.offsetWidth, PP.classList.add("Shine"))
        }(GP.current, PP)
      }));
      const {
        t: lP
      } = (0, If.A)(), {
        isTouchScreen: wP
      } = (0, ff.q)(["isTouchScreen"]), [IP, gP] = (0, hP.useState)(null);
      return (0, Sf.l)(IP, ".SkyblockRightHud"), null !== fP || RP ? (0, jf.jsx)(sf.f, {
        placement: "topRight",
        children: (0, jf.jsxs)("div", {
          className: Af()("SkyblockRightHud", {
            TouchScreen: wP
          }),
          children: [RP, null !== fP && (0, jf.jsxs)("div", {
            ref: gP,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in fP ? (0, jf.jsx)("div", {
              className: "SkyblockHudHelp",
              children: fP.hudHelpText
            }) : (0, jf.jsxs)(jf.Fragment, {
              children: [(0, jf.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, jf.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, jf.jsx)("strong", {
                    style: {
                      color: jP.M.cyanUiText
                    },
                    children: lP(fP.hudZoneNameKey)
                  }), null !== sP && (0, jf.jsx)("span", {
                    style: {
                      color: jP.M.goldUiText
                    },
                    children: lP("skyblockGame:level", {
                      level: (0, wf.c)(sP)
                    })
                  })]
                }), (0, jf.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: GP,
                  children: [(0, jf.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, jf.jsx)(Gf.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, wf.c)(fP.hudPurseCoins)]
                })]
              }), fP.hudClockText.length > 0 && (0, jf.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, jf.jsx)(lf.d, {
                  text: fP.hudClockText
                })
              })]
            }), AP, "hudZoneNameKey" in fP && (0, jf.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var yf = RP(42532);

    function zf(PP) {
      let {
        controller: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)();
      return (0, jf.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: JP.display.mountPlayer,
        title: RP("skyblockGame:mapYouAreHere"),
        children: (0, jf.jsx)(yf.e, {
          icon: "player"
        })
      })
    }
    const pf = RP(42539),
      xf = Object.fromEntries(pf.keys().map((PP => [PP.replace(/^\.\/(.*)\.png$/, "$1"), pf(PP)])));

    function Lf(PP, JP) {
      var RP;
      return null !== (RP = xf[PP]) && void 0 !== RP ? RP : xf[JP]
    }

    function Hf(PP) {
      let {
        imageKey: JP,
        fallbackImageKey: RP,
        geometryKey: AP,
        alt: fP,
        className: sP
      } = PP;
      const [SP, GP] = (0, hP.useState)((() => function(PP, JP) {
        return [{
          id: 0,
          imageKey: PP,
          geometryKey: JP,
          phase: "shown"
        }]
      }(JP, AP))), lP = function(PP, JP, RP) {
        const AP = PP[PP.length - 1];
        if (AP.imageKey === JP && AP.geometryKey === RP) return PP;
        const fP = {
          id: AP.id + 1,
          imageKey: JP,
          geometryKey: RP,
          phase: "entering"
        };
        return AP.geometryKey === RP ? [{
          ...AP,
          phase: "leaving"
        }, fP] : [fP]
      }(SP, JP, AP);
      return lP !== SP && GP(lP), (0, jf.jsx)(jf.Fragment, {
        children: lP.map((PP => (0, jf.jsx)("img", {
          className: Af()("SkyblockMapTerrainImage", sP, {
            Entering: "entering" === PP.phase,
            Leaving: "leaving" === PP.phase
          }),
          src: Lf(PP.imageKey, RP),
          alt: "leaving" === PP.phase ? "" : fP,
          onAnimationEnd: () => {
            GP((JP => function(PP, JP) {
              return PP.flatMap((PP => PP.id !== JP ? [PP] : "leaving" === PP.phase ? [] : [{
                ...PP,
                phase: "shown"
              }]))
            }(JP, PP.id)))
          }
        }, PP.id)))
      })
    }
    var Zf = RP(6166),
      nf = RP(1784);

    function Df(PP) {
      if ("Tab" !== PP.key) return;
      const JP = Array.from(PP.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        RP = JP.indexOf(document.activeElement);
      var AP;
      if (PP.shiftKey && RP <= 0) PP.preventDefault(), null === (AP = JP.at(-1)) || void 0 === AP || AP.focus();
      else if (!PP.shiftKey && (-1 === RP || RP === JP.length - 1)) {
        var fP;
        PP.preventDefault(), null === (fP = JP[0]) || void 0 === fP || fP.focus()
      }
    }

    function Tf() {
      const PP = (0, hP.useRef)(null);
      return (0, hP.useCallback)((JP => {
        var RP;
        JP ? (PP.current = document.activeElement, JP.focus()) : null === (RP = PP.current) || void 0 === RP || RP.focus()
      }), [])
    }

    function hf(PP) {
      let {
        percent: JP,
        label: RP,
        levelUpToken: AP,
        colour: fP
      } = PP;
      return (0, jf.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": RP,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": JP,
        "aria-valuetext": RP,
        children: [(0, jf.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${JP/100})`
          }
        }), null !== AP && void 0 !== AP && (0, jf.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": fP
          }
        }, AP)]
      })
    }

    function af(PP) {
      let {
        mount: JP
      } = PP;
      return (0, jf.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: JP,
        hidden: !0,
        children: (0, jf.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, jf.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, jf.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Yf(PP, JP, RP, AP) {
      (0, hP.useLayoutEffect)((() => {
        const fP = PP.current;
        if (!RP || null === JP || void 0 === JP || !JP.local || !fP) return;
        const sP = Array.from(fP.querySelectorAll(".SkyblockMapNode")),
          SP = [...JP.points, ...JP.portals],
          GP = () => {
            const PP = fP.clientWidth,
              RP = fP.clientHeight,
              GP = sP.map(((fP, sP) => {
                const GP = SP[sP];
                return {
                  id: GP.id,
                  portal: sP >= JP.points.length,
                  x: GP.position[0] * PP / 100,
                  y: GP.position[1] * RP / 100,
                  width: fP.offsetWidth / AP,
                  height: fP.offsetHeight / AP
                }
              })),
              lP = new Map(SP.map(((PP, JP) => [PP.id, sP[JP]])));
            for (const JP of function(PP, JP, RP) {
                const AP = [],
                  fP = [...PP].sort(((PP, JP) => Number(JP.portal) - Number(PP.portal) || PP.id.localeCompare(JP.id)));
                for (const sP of fP) {
                  const PP = PP => Math.max(sP.width / 2, Math.min(JP - sP.width / 2, PP)),
                    fP = PP => Math.max(sP.height / 2, Math.min(RP - sP.height / 2, PP)),
                    SP = [PP(sP.x)],
                    GP = [fP(sP.y)];
                  for (const JP of AP) SP.push(PP(JP.x - (JP.width + sP.width) / 2 - 4), PP(JP.x + (JP.width + sP.width) / 2 + 4)), GP.push(fP(JP.y - (JP.height + sP.height) / 2 - 4), fP(JP.y + (JP.height + sP.height) / 2 + 4));
                  let lP = {
                      ...sP,
                      x: SP[0],
                      y: GP[0]
                    },
                    wP = 1 / 0,
                    IP = 1 / 0;
                  for (const JP of new Set(SP))
                    for (const PP of new Set(GP)) {
                      let RP = 0;
                      for (const SP of AP) RP += Math.max(0, (sP.width + SP.width) / 2 + 4 - Math.abs(JP - SP.x)) * Math.max(0, (sP.height + SP.height) / 2 + 4 - Math.abs(PP - SP.y));
                      const fP = (JP - sP.x) ** 2 + (PP - sP.y) ** 2;
                      (RP < wP || RP === wP && fP < IP) && (lP = {
                        ...sP,
                        x: JP,
                        y: PP
                      }, wP = RP, IP = fP)
                    }
                  AP.push(lP)
                }
                return AP
              }(GP, PP, RP)) {
              const PP = lP.get(JP.id);
              PP.style.left = `${JP.x}px`, PP.style.top = `${JP.y}px`
            }
          };
        GP();
        const lP = new ResizeObserver(GP);
        lP.observe(fP);
        for (const PP of sP) lP.observe(PP);
        return () => {
          lP.disconnect()
        }
      }), [PP, JP, RP, AP])
    }
    var Wf = RP(42632),
      mf = RP(42641);

    function Of(PP) {
      var JP, RP, AP, fP;
      let {
        controller: sP,
        navigation: SP
      } = PP;
      const GP = (0, gf.l)(IP, sP.getSnapshot()),
        {
          t: lP
        } = (0, If.A)(),
        wP = Tf(),
        gP = GP.presentation,
        jP = (0, hP.useRef)(null),
        vP = (0, hP.useRef)(null),
        yP = Boolean(GP.open && (null === gP || void 0 === gP ? void 0 : gP.local) && gP.background),
        zP = (0, Wf.c)(jP, yP, `${GP.open}|${GP.tab}|${null===gP||void 0===gP||null===(JP=gP.background)||void 0===JP?void 0:JP.geometryKey}`, null !== (RP = null === gP || void 0 === gP || null === (AP = gP.background) || void 0 === AP ? void 0 : AP.ratio) && void 0 !== RP ? RP : 2);
      if (Yf(vP, gP, GP.open, zP.view.zoom), !gP || !GP.open) return null;
      const pP = gP.local ? gP.background : null,
        xP = {
          "--map-ratio": String(null !== (fP = null === pP || void 0 === pP ? void 0 : pP.ratio) && void 0 !== fP ? fP : 2),
          backgroundColor: null === pP || void 0 === pP ? void 0 : pP.colour
        },
        LP = {
          "--map-zoom": String(zP.view.zoom),
          transform: `translate(${100*zP.view.x}%, ${100*zP.view.y}%) scale(${zP.view.zoom})`
        };
      return (0, jf.jsx)(Zf.e, {
        show: GP.open,
        close: sP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: wP,
          onKeyDown: Df,
          children: [(0, jf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, jf.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, jf.jsx)("h2", {
                id: "skyblockMapTitle",
                children: lP("skyblockGame:map")
              }), gP.minimap && (0, jf.jsx)("p", {
                children: gP.minimap.caption
              })]
            }), (0, jf.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((PP => (0, jf.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": PP === GP.tab ? "true" : void 0,
                className: Af()({
                  Selected: PP === GP.tab
                }),
                "aria-pressed": PP === GP.tab,
                onClick: () => {
                  sP.selectTab(PP)
                },
                children: lP("local" === PP ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, PP)))
            }), (0, jf.jsx)(nf.g, {
              padIgnore: !0,
              onClick: sP.dismiss
            })]
          }), (0, jf.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, jf.jsxs)("div", {
              ref: jP,
              className: Af()("SkyblockMapCanvas", {
                Local: gP.local,
                Overview: !gP.local,
                Zoomed: zP.view.zoom > 1
              }),
              style: xP,
              children: [(0, jf.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: yP ? LP : void 0,
                children: (0, jf.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: vP,
                  children: [pP && (0, jf.jsx)(Hf, {
                    className: "SkyblockMapTerrain",
                    imageKey: pP.imageKey,
                    fallbackImageKey: pP.fallbackImageKey,
                    geometryKey: pP.geometryKey,
                    alt: pP.label
                  }), gP.local && (0, jf.jsx)(af, {
                    mount: SP.display.mountMapSearchArea
                  }), !gP.local && (0, jf.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: gP.connections.map((PP => (0, jf.jsx)("line", {
                      className: Af()({
                        Explored: PP.explored
                      }),
                      x1: PP.start[0],
                      y1: PP.start[1],
                      x2: PP.end[0],
                      y2: PP.end[1]
                    }, PP.id)))
                  }), gP.points.map((PP => {
                    const JP = !gP.local && PP.thumbnail ? xf[PP.thumbnail] : void 0;
                    return (0, jf.jsxs)("div", {
                      className: Af()("SkyblockMapNode", {
                        Current: PP.current
                      }),
                      style: {
                        left: `${PP.position[0]}%`,
                        top: `${PP.position[1]}%`
                      },
                      children: [(0, jf.jsxs)(nf.c, {
                        className: Af()("SkyblockMapPin", {
                          Unknown: !PP.visited,
                          Current: PP.current
                        }),
                        disabled: GP.pending,
                        onClick: () => {
                          sP.travel(PP.travelKind, PP.travelId)
                        },
                        children: [JP && (0, jf.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: JP,
                          alt: ""
                        }), !JP && (0, jf.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, jf.jsx)(yf.e, {
                            icon: PP.icon
                          })
                        }), (0, jf.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: PP.name
                        })]
                      }), PP.current && (0, jf.jsx)("span", {
                        className: Af()("SkyblockMapHereBadge", {
                          Above: PP.position[1] > 50
                        }),
                        children: lP("skyblockGame:mapYouAreHere")
                      })]
                    }, PP.id)
                  })), gP.portals.map((PP => (0, jf.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${PP.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${PP.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, jf.jsxs)(nf.c, {
                      className: "SkyblockMapPin",
                      disabled: GP.pending,
                      onClick: () => {
                        sP.travel(PP.travelKind, PP.travelId)
                      },
                      children: [(0, jf.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: PP.colour
                        },
                        "aria-hidden": "true",
                        children: (0, jf.jsx)(yf.e, {
                          icon: PP.icon
                        })
                      }), (0, jf.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: PP.name
                      })]
                    })
                  }, PP.id))), gP.local && (0, jf.jsx)(zf, {
                    controller: SP
                  })]
                })
              }), yP && (0, jf.jsx)(mf.d, {
                zoom: zP,
                zoomInLabel: lP("skyblockGame:mapZoomIn"),
                zoomOutLabel: lP("skyblockGame:mapZoomOut")
              }), (0, jf.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: GP.feedback
              })]
            })
          }), (0, jf.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [gP.progress && (0, jf.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, jf.jsx)("span", {
                children: gP.progress
              }), (0, jf.jsx)(hf, {
                percent: gP.percent,
                label: gP.progress
              })]
            }), gP.noLandmarks && (0, jf.jsx)("span", {
              children: lP("skyblockGame:mapNoLandmarks")
            }), gP.canTravel && (0, jf.jsx)("span", {
              className: "SkyblockMapHint",
              children: lP("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function rf(PP) {
      let {
        view: JP,
        controller: RP,
        navigation: AP
      } = PP;
      const {
        t: fP
      } = (0, If.A)(), {
        isTouchScreen: sP
      } = (0, ff.q)(["isTouchScreen"]);
      return (0, jf.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": fP("skyblockGame:mapLocal"),
        children: [sP && (0, jf.jsx)(nf.c, {
          className: "SkyblockMinimapOpen",
          onClick: RP.showLocal,
          children: fP("skyblockGame:map")
        }), (0, jf.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: JP.colour
          },
          children: [(0, jf.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: AP.display.mountTerrain,
            style: {
              width: JP.width,
              height: JP.height
            },
            children: [(0, jf.jsx)(Hf, {
              imageKey: JP.imageKey,
              fallbackImageKey: JP.fallbackImageKey,
              geometryKey: JP.geometryKey,
              alt: JP.label
            }), (0, jf.jsx)(af, {
              mount: AP.display.mountMinimapSearchArea
            }), JP.markers.map((PP => (0, jf.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${PP.position[0]}%`,
                top: `${PP.position[1]}%`,
                color: PP.colour
              },
              title: PP.name,
              children: (0, jf.jsx)(yf.e, {
                icon: PP.icon
              })
            }, PP.id)))]
          }), (0, jf.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: fP("skyblockGame:mapYouAreHere"),
            children: (0, jf.jsx)(yf.e, {
              icon: "player"
            })
          })]
        }), (0, jf.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: JP.caption
        })]
      })
    }

    function Xf(PP) {
      let {
        controller: JP
      } = PP;
      return (0, jf.jsxs)("div", {
        className: "SkyblockCompass",
        ref: JP.display.mountCompass,
        children: [(0, jf.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, jf.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, jf.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function of(PP) {
      let {
        controller: JP,
        surface: RP
      } = PP;
      const {
        t: AP
      } = (0, If.A)(), fP = (0, gf.l)(KJ, JP.getSnapshot()), sP = Tf();
      return fP.enabled ? (0, jf.jsxs)(jf.Fragment, {
        children: ["hud" === RP && (0, jf.jsx)(sf.f, {
          placement: "statBars",
          children: fP.hud && (0, jf.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": fP.hud.colour
            },
            children: [(0, jf.jsx)(hf, {
              percent: fP.hud.skill.percent,
              label: fP.hud.skill.xp,
              levelUpToken: fP.hud.levelUpToken,
              colour: fP.hud.colour
            }), (0, jf.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, jf.jsxs)("span", {
                children: [fP.hud.skill.label, " \xb7 ", fP.hud.skill.level]
              }), (0, jf.jsx)("span", {
                children: fP.hud.gain
              })]
            })]
          })
        }), "hud" === RP && (0, jf.jsx)(sf.f, {
          children: fP.hud && (0, jf.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, jf.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, jf.jsx)("strong", {
                children: fP.hud.skill.label
              }), (0, jf.jsx)("span", {
                children: fP.hud.gain
              })]
            }), (0, jf.jsx)(hf, {
              percent: fP.hud.skill.percent,
              label: fP.hud.skill.xp,
              levelUpToken: fP.hud.levelUpToken,
              colour: fP.hud.colour
            }), (0, jf.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, jf.jsx)("span", {
                children: fP.hud.skill.level
              }), (0, jf.jsx)("span", {
                children: fP.hud.skill.xp
              })]
            })]
          })
        }), "menu" === RP && (0, jf.jsx)(Zf.e, {
          show: fP.open,
          close: JP.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, jf.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: sP,
            onKeyDown: Df,
            children: [(0, jf.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, jf.jsxs)("div", {
                children: [(0, jf.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: AP("skyblockGame:skills")
                }), (0, jf.jsx)("p", {
                  children: AP("skyblockGame:skillsIntro")
                })]
              }), (0, jf.jsx)(nf.g, {
                padIgnore: !0,
                onClick: JP.dismiss
              })]
            }), (0, jf.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, jf.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: fP.skills.map((PP => (0, jf.jsxs)(nf.c, {
                  className: Af()("SkyblockSkillCard", {
                    Selected: PP.selected
                  }),
                  ariaPressed: PP.selected,
                  onClick: () => {
                    JP.select(PP.id)
                  },
                  children: [(0, jf.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, jf.jsx)(Gf.d, {
                      itemName: PP.icon,
                      amount: 0
                    })
                  }), (0, jf.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, jf.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, jf.jsx)("strong", {
                        children: PP.label
                      }), (0, jf.jsx)("span", {
                        children: PP.level
                      })]
                    }), (0, jf.jsx)(hf, {
                      percent: PP.percent,
                      label: `${PP.label}: ${PP.xp}`
                    }), (0, jf.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: PP.xp
                    })]
                  })]
                }, PP.id)))
              }), fP.detail && (0, jf.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, jf.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, jf.jsx)(Gf.d, {
                    itemName: fP.detail.icon,
                    amount: 0
                  })
                }), (0, jf.jsx)("h3", {
                  children: fP.detail.label
                }), (0, jf.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: fP.detail.level
                }), (0, jf.jsx)("p", {
                  children: fP.detail.description
                }), (0, jf.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, jf.jsx)("strong", {
                    children: AP("skyblockGame:currentBenefit")
                  }), (0, jf.jsx)("span", {
                    children: fP.detail.benefit
                  })]
                }), (0, jf.jsx)(hf, {
                  percent: fP.detail.percent,
                  label: fP.detail.xp
                }), (0, jf.jsx)("p", {
                  children: fP.detail.xp
                }), (0, jf.jsx)("h4", {
                  children: AP("skyblockGame:earnXp")
                }), (0, jf.jsx)("ul", {
                  children: fP.detail.sources.map((PP => (0, jf.jsx)("li", {
                    children: PP
                  }, PP)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Nf = RP(1673),
      Ff = RP(6900),
      kf = RP(445);

    function qf(PP) {
      let {
        item: JP
      } = PP;
      return (0, jf.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, jf.jsx)(Gf.d, {
          itemName: JP,
          amount: 0
        })
      })
    }

    function ef(PP) {
      let {
        name: JP,
        percent: RP,
        progress: AP
      } = PP;
      return (0, jf.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, jf.jsx)(hf, {
          percent: RP,
          label: `${(0,kf.Fb)(JP)}: ${AP}`
        }), (0, jf.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: AP
        })]
      })
    }

    function df(PP) {
      let {
        subquests: JP,
        showDescriptions: RP = !1
      } = PP;
      return (0, jf.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: JP.map((PP => {
          const JP = RP && "completed" === PP.status,
            AP = (0, jf.jsxs)("li", {
              className: Af()("SkyblockQuestStep", PP.status, {
                JustFinished: PP.justFinished,
                JustUnlocked: PP.justUnlocked
              }),
              tabIndex: JP ? 0 : void 0,
              children: [null !== PP.iconItem && (0, jf.jsx)(qf, {
                item: PP.iconItem
              }), null === PP.iconItem && (0, jf.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === PP.status ? "\u2713" : "skipped" === PP.status ? "\u2212" : "\u25cb"
              }), (0, jf.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, jf.jsx)("strong", {
                  children: (0, jf.jsx)(Ff.c, {
                    text: PP.name
                  })
                }), RP && !JP && (0, jf.jsx)("span", {
                  children: (0, jf.jsx)(Ff.c, {
                    text: PP.description
                  })
                }), null !== PP.barPercent && (0, jf.jsx)(ef, {
                  name: PP.name,
                  percent: PP.barPercent,
                  progress: PP.progress
                }), null === PP.barPercent && !JP && (0, jf.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: PP.statusLabel
                })]
              })]
            }, PP.id);
          return JP ? (0, jf.jsx)(Nf.g, {
            delayShow: 200,
            tooltipInner: (0, jf.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, jf.jsx)("span", {
                children: (0, jf.jsx)(Ff.c, {
                  text: PP.description
                })
              }), (0, jf.jsx)("strong", {
                children: PP.statusLabel
              })]
            }),
            children: AP
          }, PP.id) : AP
        }))
      })
    }

    function Kf(PP) {
      let {
        quest: JP,
        select: RP
      } = PP;
      const {
        t: AP
      } = (0, If.A)(), fP = JP.focusStep;
      return (0, jf.jsxs)(nf.c, {
        className: Af()("SkyblockQuestCard", {
          Selected: JP.selected,
          Tracked: JP.tracked
        }),
        onClick: () => {
          RP(JP.id)
        },
        children: [(0, jf.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, jf.jsx)("strong", {
            children: (0, jf.jsx)(Ff.c, {
              text: JP.name
            })
          }), JP.tracked && (0, jf.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: AP("skyblockGame:currentQuest")
          })]
        }), fP && (0, jf.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== fP.iconItem && (0, jf.jsx)(qf, {
            item: fP.iconItem
          }), (0, jf.jsx)(ef, {
            name: fP.name,
            percent: fP.barPercent,
            progress: fP.progress
          })]
        }), (0, jf.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: JP.progress
        })]
      })
    }

    function Bf(PP) {
      let {
        controller: JP,
        surface: RP
      } = PP;
      const AP = (0, gf.l)(MJ, JP.getSnapshot()),
        {
          t: fP
        } = (0, If.A)(),
        sP = Tf();
      return AP.enabled ? (0, jf.jsxs)(jf.Fragment, {
        children: ["hud" === RP && (0, jf.jsx)(jf.Fragment, {
          children: AP.tracked && (0, jf.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: CJ,
            children: (0, jf.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [AP.trackedStepPulse > 0 && (0, jf.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, AP.trackedStepPulse), (0, jf.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: fP("skyblockGame:currentQuest")
              }), (0, jf.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, jf.jsx)("strong", {
                  children: (0, jf.jsx)(Ff.c, {
                    text: AP.tracked.name
                  })
                }), null !== AP.tracked.clock && (0, jf.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: AP.tracked.clock
                })]
              }), (0, jf.jsx)(df, {
                subquests: AP.tracked.subquests
              })]
            })
          })
        }), "menu" === RP && (0, jf.jsx)(Zf.e, {
          show: AP.open,
          close: JP.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, jf.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: sP,
            onKeyDown: Df,
            children: [(0, jf.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, jf.jsx)("div", {
                children: (0, jf.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: fP("skyblockGame:quests")
                })
              }), (0, jf.jsx)(nf.g, {
                padIgnore: !0,
                onClick: JP.dismiss
              })]
            }), (0, jf.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, jf.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, jf.jsx)("h3", {
                  children: fP("skyblockGame:current")
                }), 0 === AP.active.length && (0, jf.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: fP("skyblockGame:noActiveQuests")
                }), AP.active.map((PP => (0, jf.jsx)(Kf, {
                  quest: PP,
                  select: JP.select
                }, PP.id))), (0, jf.jsx)("h3", {
                  children: (0, jf.jsxs)("button", {
                    type: "button",
                    className: Af()("SkyblockQuestSectionToggle", {
                      Expanded: AP.completedExpanded
                    }),
                    "aria-expanded": AP.completedExpanded,
                    onClick: JP.toggleCompleted,
                    children: [(0, jf.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), fP("skyblockGame:completed"), (0, jf.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: AP.completed.length
                    })]
                  })
                }), AP.completedExpanded && 0 === AP.completed.length && (0, jf.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: fP("skyblockGame:noCompletedQuests")
                }), AP.completedExpanded && AP.completed.map((PP => (0, jf.jsx)(Kf, {
                  quest: PP,
                  select: JP.select
                }, PP.id)))]
              }), AP.detail && (0, jf.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [AP.detail.completed && (0, jf.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: fP("skyblockGame:completedQuest")
                }), (0, jf.jsx)("h3", {
                  children: (0, jf.jsx)(Ff.c, {
                    text: AP.detail.name
                  })
                }), (0, jf.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, jf.jsx)(Ff.c, {
                    text: AP.detail.description
                  })
                }), (0, jf.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [AP.detail.progress, null !== AP.detail.clock && (0, jf.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: AP.detail.clock
                  })]
                }), (0, jf.jsx)(df, {
                  subquests: AP.detail.subquests,
                  showDescriptions: !0
                }), AP.detail.tracked && (0, jf.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: AP.detail.trackLabel
                }), !AP.detail.completed && !AP.detail.tracked && (0, jf.jsx)(nf.j, {
                  onClick: JP.trackSelected,
                  disabled: !AP.detail.canTrack,
                  children: AP.detail.trackLabel
                }), AP.detail.canViewDialogue && (0, jf.jsx)(nf.c, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: JP.viewDialogue,
                  children: fP("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Qf = RP(1706),
      Cf = RP(4409);

    function Mf(PP, JP, RP, AP, fP) {
      const sP = PP => "linear" === fP ? PP : {
          aP: fP,
          point: PP
        },
        SP = {};
      for (const [GP, lP] of AP)
        for (const [JP, RP] of Object.entries(PP(GP, lP, sP))) SP[JP] ??= {
          timeline: []
        }, SP[JP].timeline.push(RP);
      return {
        ZP: JP,
        loop: RP,
        DP: SP
      }
    }
    const Uf = .547,
      tf = .022,
      bf = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      Vf = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function Ef(PP, JP, RP) {
      const {
        drop: AP = 0,
        shift: fP = 0,
        torso: sP = 0,
        nod: SP = 0,
        tilt: GP = 0,
        legs: lP = [0, 0],
        arms: wP = 0,
        spread: IP = 0
      } = JP, gP = Uf * Math.cos(sP) - tf * Math.sin(sP), jP = Uf * Math.sin(sP) + tf * Math.cos(sP), vP = RP([0, -AP, fP]);
      return {
        LowerBody: {
          timeFraction: PP,
          position: vP,
          rotation: RP([0, 0, 0])
        },
        UpperBody: {
          timeFraction: PP,
          position: vP,
          rotation: RP([sP, 0, GP])
        },
        HeadMesh: {
          timeFraction: PP,
          position: RP([0, gP - Uf - AP, jP - tf + fP]),
          rotation: RP([sP + SP, 0, GP])
        },
        LegLeftMesh: {
          timeFraction: PP,
          rotation: RP([lP[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: PP,
          rotation: RP([lP[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: PP,
          rotation: RP([wP, 0, IP])
        },
        ArmRightMesh: {
          timeFraction: PP,
          rotation: RP([wP, 0, -IP])
        }
      }
    }

    function uf(PP, JP, RP) {
      return Mf(Ef, PP, JP, RP, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Ps(PP) {
      return "number" === typeof PP ? [PP, PP] : PP
    }

    function Rs(PP, JP, RP) {
      const {
        rise: AP = 0,
        shift: fP = 0,
        torso: sP = 0,
        twist: SP = 0,
        tilt: GP = 0,
        nod: lP = 0,
        cock: wP = 0,
        arms: IP = 0,
        spread: gP = 0
      } = JP, [jP, vP] = Ps(IP), [yP, zP] = Ps(gP);
      return {
        TorsoNode: {
          timeFraction: PP,
          position: RP([0, AP, fP]),
          rotation: RP([sP, SP, GP])
        },
        HeadMesh: {
          timeFraction: PP,
          rotation: RP([lP, 0, wP])
        },
        ArmLeftMesh: {
          timeFraction: PP,
          rotation: RP([jP, 0, yP])
        },
        ArmRightMesh: {
          timeFraction: PP,
          rotation: RP([vP, 0, -zP])
        }
      }
    }
    const As = [1.0625, -1, 0];

    function fs(PP) {
      return "number" === typeof PP ? [PP, PP] : PP
    }

    function ss(PP, JP, RP) {
      const {
        drop: AP = 0,
        shift: fP = 0,
        torso: sP = 0,
        tilt: SP = 0,
        nod: GP = 0,
        cock: lP = 0,
        legs: wP = [0, 0],
        arms: IP = 0,
        spread: gP = 0
      } = JP, [jP, vP] = fs(IP), [yP, zP] = fs(gP), pP = -sP, xP = -SP, [LP, HP, ZP] = function(PP, JP) {
        const [RP, AP, fP] = [-As[0], As[1], -As[2]], sP = RP * Math.cos(JP) - AP * Math.sin(JP), SP = RP * Math.sin(JP) + AP * Math.cos(JP);
        return [sP - RP, -(SP * Math.cos(PP) - fP * Math.sin(PP) - AP), SP * Math.sin(PP) + fP * Math.cos(PP) - fP]
      }(pP, xP), nP = RP([0, -AP, fP]);
      return {
        TorsoNode: {
          timeFraction: PP,
          position: RP([LP, HP - AP, ZP + fP]),
          rotation: RP([pP, 0, xP])
        },
        HeadMesh: {
          timeFraction: PP,
          rotation: RP([-GP, 0, -lP])
        },
        ArmLeftMesh: {
          timeFraction: PP,
          rotation: RP([-jP, 0, -yP])
        },
        ArmRightMesh: {
          timeFraction: PP,
          rotation: RP([-vP, 0, zP])
        },
        LegLeftMesh: {
          timeFraction: PP,
          position: nP,
          rotation: RP([-wP[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: PP,
          position: nP,
          rotation: RP([-wP[1], 0, 0])
        }
      }
    }
    var Ss = RP(41034),
      Gs = RP(42399),
      ls = RP(42643);

    function ws(PP, JP, RP) {
      var AP, fP;
      const sP = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return PP + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - PP) * RP
        },
        [SP, GP] = null !== (AP = PP.legs) && void 0 !== AP ? AP : [0, 0],
        [lP, wP] = null !== (fP = JP.legs) && void 0 !== fP ? fP : [0, 0];
      return {
        drop: sP(PP.drop, JP.drop),
        shift: sP(PP.shift, JP.shift),
        torso: sP(PP.torso, JP.torso),
        nod: sP(PP.nod, JP.nod),
        tilt: sP(PP.tilt, JP.tilt),
        legs: [sP(SP, lP), sP(GP, wP)],
        arms: sP(PP.arms, JP.arms),
        spread: sP(PP.spread, JP.spread)
      }
    }
    const Is = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      gs = uf(4400, !0, [
        [0, Is],
        [.16, {
          ...Is,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, Is],
        [.44, {
          ...Is,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, ws(Is, bf, .7)],
        [.66, ws(Is, bf, .78)],
        [.74, ws(Is, Vf, .65)],
        [.86, {
          ...Is,
          drop: .14
        }],
        [1, Is]
      ], "catmull-rom-spline"),
      vs = {
        ...Is,
        drop: .14,
        torso: .3,
        spread: .4
      },
      ys = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      zs = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      ps = {
        caveGolem: gs,
        magmaGolem: uf(3600, !0, [
          [0, vs],
          [.12, {
            ...vs,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...vs,
            tilt: -.08
          }],
          [.4, {
            ...vs,
            tilt: .06,
            drop: .11
          }],
          [.52, ws(vs, bf, .9)],
          [.62, ws(vs, Vf, .8)],
          [.7, ws(vs, Vf, .45)],
          [.78, ws(vs, Vf, .85)],
          [.9, {
            ...vs,
            drop: .17
          }],
          [1, vs]
        ], "catmull-rom-spline"),
        frostWraith: function(PP, JP, RP) {
          return Mf(Rs, PP, JP, RP, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, ys],
          [.14, {
            ...ys,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...ys,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...ys,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...ys,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...ys,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...ys,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...ys,
            rise: .16,
            tilt: -.04
          }],
          [1, ys]
        ], "catmull-rom-spline"),
        tikiTerror: function(PP, JP, RP) {
          return Mf(ss, PP, JP, RP, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, zs],
          [.16, {
            ...zs,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, zs],
          [.44, {
            ...zs,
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
            ...zs,
            drop: .1
          }],
          [1, zs]
        ], "catmull-rom-spline")
      },
      xs = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Ls = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Hs = Object.fromEntries(Object.entries(ps).map((PP => {
        let [JP, RP] = PP;
        return [JP, (0, ls.d)((0, Ss.g)(RP), JP)]
      })));

    function Zs(PP) {
      const JP = function(PP) {
        var JP;
        const RP = (0, Gs.g)(PP).poseRig;
        return null !== (JP = Ls[PP]) && void 0 !== JP ? JP : void 0 === RP ? null : xs[RP]
      }(PP);
      return null === JP ? null : Hs[JP]
    }

    function ns(PP) {
      return {
        "--difficulty-colour": PP
      }
    }
    const Ds = (0, hP.lazy)((() => (0, Cf.d)(RP.e(251).then((() => RP(57586))), (PP => PP.MobPreview))));

    function Ts(PP) {
      var JP, RP, AP;
      let {
        picker: fP,
        controller: sP
      } = PP;
      const {
        t: SP
      } = (0, If.A)(), GP = Tf(), {
        page: lP
      } = fP;
      return (0, jf.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: GP,
        onKeyDown: PP => {
          "ArrowLeft" === PP.key ? (PP.preventDefault(), PP.stopPropagation(), sP.previous()) : "ArrowRight" === PP.key ? (PP.preventDefault(), PP.stopPropagation(), sP.next()) : Df(PP)
        },
        style: ns(lP.colour),
        children: [(0, jf.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, jf.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: fP.dungeonName
          }), (0, jf.jsx)(nf.g, {
            padIgnore: !0,
            onClick: sP.dismiss
          })]
        }), (0, jf.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, jf.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, jf.jsx)(nf.c, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !fP.canPrevious,
              onClick: sP.previous,
              children: (0, jf.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, jf.jsx)(Qf.b, {
                  name: "angle-up"
                })
              })
            }), (0, jf.jsxs)("div", {
              className: Af()("SkyblockBossPickerBoss", {
                Locked: !lP.unlocked
              }),
              children: [null !== lP.bossMobType && (0, jf.jsx)(hP.Suspense, {
                fallback: (0, jf.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, jf.jsx)(Ds, {
                  className: "SkyblockBossPickerModel",
                  mobType: lP.bossMobType,
                  variation: lP.bossMobVariation,
                  animation: null !== (JP = Zs(lP.bossMobType)) && void 0 !== JP ? JP : void 0
                })
              }), null === lP.bossMobType && (0, jf.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, jf.jsx)(nf.c, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !fP.canNext,
              onClick: sP.next,
              children: (0, jf.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, jf.jsx)(Qf.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, jf.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, jf.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [lP.beaten && (0, jf.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), lP.label]
            }), (0, jf.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (RP = lP.bossName) && void 0 !== RP ? RP : "???"
            }), (0, jf.jsxs)("span", {
              className: Af()("SkyblockBossPickerRecord", {
                Locked: null !== lP.lockedHint
              }),
              children: [null !== lP.lockedHintHighlight && (0, jf.jsxs)(jf.Fragment, {
                children: [lP.lockedHintHighlight.before, (0, jf.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: ns(lP.lockedHintHighlight.colour),
                  children: [null !== lP.lockedHintHighlight.icon && (0, jf.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, jf.jsx)(Gf.d, {
                      itemName: lP.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), lP.lockedHintHighlight.name]
                }), lP.lockedHintHighlight.after]
              }), null === lP.lockedHintHighlight && (null !== (AP = lP.lockedHint) && void 0 !== AP ? AP : lP.summary)]
            })]
          }), (0, jf.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: fP.pages.map((PP => (0, jf.jsx)("span", {
              className: Af()("SkyblockBossPickerDot", {
                Current: PP.current,
                Locked: !PP.unlocked
              }),
              style: ns(PP.colour)
            }, PP.difficulty)))
          }), (0, jf.jsx)(nf.m, {
            className: "SkyblockBossPickerFight",
            disabled: !lP.unlocked,
            onClick: sP.enter,
            children: SP("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function hs(PP) {
      let {
        dungeon: JP,
        select: RP
      } = PP;
      return (0, jf.jsxs)(nf.c, {
        className: Af()("SkyblockDungeonCard", {
          Selected: JP.selected
        }),
        onClick: () => {
          RP(JP.id)
        },
        children: [(0, jf.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, jf.jsx)("strong", {
            children: JP.name
          }), (0, jf.jsx)("span", {
            children: JP.beatenSummary
          })]
        }), (0, jf.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: JP.difficulties.map((PP => (0, jf.jsxs)("span", {
            className: Af()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: PP.beaten
            }),
            style: ns(PP.colour),
            title: PP.summary,
            children: [PP.beaten && (0, jf.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), PP.label]
          }, PP.difficulty)))
        })]
      })
    }

    function as(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(VJ, JP.getSnapshot()),
        {
          t: AP
        } = (0, If.A)(),
        fP = Tf();
      return RP.enabled ? (0, jf.jsxs)(Zf.e, {
        show: RP.open,
        close: JP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [RP.picker && (0, jf.jsx)(Ts, {
          picker: RP.picker,
          controller: JP
        }), !RP.picker && (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: fP,
          onKeyDown: Df,
          children: [(0, jf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: AP("skyblockGame:dungeons")
              }), (0, jf.jsx)("p", {
                children: AP("skyblockGame:dungeonsIntro")
              })]
            }), (0, jf.jsx)(nf.g, {
              padIgnore: !0,
              onClick: JP.dismiss
            })]
          }), (0, jf.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, jf.jsx)("div", {
              className: "SkyblockDungeonList",
              children: RP.dungeons.map((PP => (0, jf.jsx)(hs, {
                dungeon: PP,
                select: JP.select
              }, PP.id)))
            }), RP.detail && (0, jf.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, jf.jsx)("h3", {
                children: RP.detail.name
              }), (0, jf.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: RP.detail.difficulties.map((PP => (0, jf.jsxs)("li", {
                  className: Af()("SkyblockDungeonRecord", {
                    Beaten: PP.beaten
                  }),
                  children: [(0, jf.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: ns(PP.colour),
                    children: [PP.beaten && (0, jf.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), PP.label]
                  }), (0, jf.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: PP.summary
                  })]
                }, PP.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Ys(PP) {
      let {
        collection: JP,
        select: RP
      } = PP;
      return (0, jf.jsxs)(nf.c, {
        className: Af()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: JP.selected,
          Locked: JP.locked
        }),
        ariaPressed: JP.selected,
        onClick: () => {
          RP(JP.id)
        },
        children: [(0, jf.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, jf.jsx)(Gf.d, {
            itemName: JP.icon,
            amount: 0
          })
        }), (0, jf.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, jf.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, jf.jsx)("strong", {
              children: JP.name
            }), (0, jf.jsx)("span", {
              children: JP.tier
            })]
          }), (0, jf.jsx)(hf, {
            percent: JP.percent,
            label: `${JP.name}: ${JP.progress}`
          }), (0, jf.jsx)("span", {
            className: "SkyblockSkillXp",
            children: JP.progress
          })]
        })]
      })
    }

    function is(PP) {
      let {
        collection: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)();
      return (0, jf.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, jf.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, jf.jsx)(Gf.d, {
            itemName: JP.icon,
            amount: 0
          })
        }), (0, jf.jsx)("h3", {
          children: JP.name
        }), (0, jf.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: JP.tier
        }), (0, jf.jsx)("p", {
          children: JP.locked ? RP("skyblockGame:collectionLocked") : JP.count
        }), null !== JP.nextReward && (0, jf.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, jf.jsx)("strong", {
            children: RP("skyblockGame:collectionNextReward")
          }), (0, jf.jsx)("span", {
            children: JP.nextReward
          })]
        }), (0, jf.jsx)(hf, {
          percent: JP.percent,
          label: JP.progress
        }), (0, jf.jsx)("p", {
          children: JP.progress
        })]
      })
    }

    function Ws(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(LR, JP.getSnapshot()),
        {
          t: AP
        } = (0, If.A)(),
        fP = Tf();
      return RP.enabled ? (0, jf.jsx)(Zf.e, {
        show: RP.open,
        close: JP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: fP,
          onKeyDown: Df,
          children: [(0, jf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: AP("skyblockGame:collections")
              }), (0, jf.jsxs)("p", {
                children: [AP("skyblockGame:collectionsIntro"), " ", RP.tiersUnlocked]
              })]
            }), (0, jf.jsx)(nf.g, {
              padIgnore: !0,
              onClick: JP.dismiss
            })]
          }), (0, jf.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: RP.categories.map((PP => (0, jf.jsxs)(nf.c, {
              className: Af()("SkyblockCollectionCategory", {
                Selected: PP.selected
              }),
              ariaPressed: PP.selected,
              padTabSelected: PP.selected,
              onClick: () => {
                JP.selectCategory(PP.id)
              },
              children: [(0, jf.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, jf.jsx)(Gf.d, {
                  itemName: PP.icon,
                  amount: 0
                })
              }), (0, jf.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, jf.jsx)("strong", {
                  children: PP.label
                }), (0, jf.jsx)("span", {
                  children: PP.tiers
                })]
              })]
            }, PP.id)))
          }), (0, jf.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, jf.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: RP.collections.map((PP => (0, jf.jsx)(Ys, {
                collection: PP,
                select: JP.select
              }, PP.id)))
            }), RP.detail && (0, jf.jsx)(is, {
              collection: RP.detail
            })]
          })]
        })
      }) : null
    }
    const ms = ["completed", "active", "available", "locked"],
      Os = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function rs(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(OR, JP.getSnapshot()),
        {
          t: AP
        } = (0, If.A)(),
        fP = Tf();
      return RP.enabled ? (0, jf.jsx)(Zf.e, {
        show: RP.open,
        close: JP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: fP,
          onKeyDown: Df,
          children: [(0, jf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: AP("skyblockDevQuests:title")
              }), (0, jf.jsx)("p", {
                children: AP("skyblockDevQuests:intro")
              })]
            }), (0, jf.jsx)(nf.g, {
              onClick: JP.dismiss
            })]
          }), (0, jf.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [ms.map((PP => (0, jf.jsx)("span", {
              className: Af()("SkyblockQuestGraphLegendState", PP),
              children: AP(`skyblockDevQuests:state_${PP}`)
            }, PP))), Os.map((PP => (0, jf.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, jf.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, jf.jsx)("line", {
                  className: Af()("SkyblockQuestGraphEdge", PP),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), AP(`skyblockDevQuests:edge_${PP}`)]
            }, PP)))]
          }), (0, jf.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, jf.jsxs)("div", {
              className: Af()("SkyblockQuestGraphCanvas", {
                Planning: RP.planning
              }),
              style: {
                width: RP.width,
                height: RP.height
              },
              children: [(0, jf.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: RP.width,
                height: RP.height,
                "aria-hidden": "true",
                children: [(0, jf.jsx)("defs", {
                  children: (0, jf.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, jf.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), RP.edges.map((PP => (0, jf.jsx)("path", {
                  className: Af()("SkyblockQuestGraphEdge", PP.kind, {
                    InPlan: PP.inPlan
                  }),
                  d: PP.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, PP.key)))]
              }), RP.nodes.map((PP => (0, jf.jsxs)("button", {
                type: "button",
                className: Af()("SkyblockQuestGraphNode", PP.state, {
                  InPlan: PP.inPlan,
                  Hovered: PP.hovered
                }),
                style: {
                  left: PP.left,
                  top: PP.top,
                  width: 190,
                  height: 52
                },
                title: PP.id,
                onMouseEnter: () => {
                  JP.hover(PP.id)
                },
                onMouseLeave: () => {
                  JP.hover(null)
                },
                onFocus: () => {
                  JP.hover(PP.id)
                },
                onBlur: () => {
                  JP.hover(null)
                },
                onClick: () => {
                  JP.jump(PP.id)
                },
                children: [(0, jf.jsx)("strong", {
                  children: PP.name
                }), (0, jf.jsx)("span", {
                  children: PP.detail
                })]
              }, PP.id)))]
            })
          })]
        })
      }) : null
    }
    const Xs = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      os = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${QR}ms`,
        "--forge-duration": "2150ms"
      },
      Ns = Array.from({
        length: 18
      }, ((PP, JP) => ({
        "--ember-left": `${(4+92*(.618034*JP%1)).toFixed(1)}%`,
        "--ember-size": 3 + JP % 3 * 2 + "px",
        "--ember-drift": 14 * (JP % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*JP%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*JP%8).toFixed(2)}s`
      })));

    function cs(PP) {
      if (PP.style.removeProperty("--part-size"), null === PP.parentElement || "wrap" === getComputedStyle(PP.parentElement).flexWrap) return;
      const JP = [...PP.children],
        RP = getComputedStyle(PP),
        AP = parseFloat(RP.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        fP = (PP.clientHeight - parseFloat(RP.rowGap) * (JP.length - 1)) / JP.length,
        sP = JP.map((PP => {
          const JP = getComputedStyle(PP),
            RP = PP.querySelector("h3"),
            sP = PP.querySelector(".SkyblockForgeParts");
          if (null === RP || null === sP) return AP;
          const SP = fP - parseFloat(JP.paddingTop) - parseFloat(JP.paddingBottom) - RP.offsetHeight - parseFloat(getComputedStyle(RP).marginBottom),
            GP = parseFloat(getComputedStyle(sP).columnGap),
            lP = sP.children.length;
          let wP = 0;
          for (let AP = 1; AP <= lP; AP++) {
            const PP = Math.ceil(lP / AP);
            wP = Math.max(wP, Math.min((sP.clientWidth - GP * (AP - 1)) / AP, (SP - GP * (PP - 1)) / PP))
          }
          return wP
        }));
      PP.style.setProperty("--part-size", `${Math.floor(Math.max(AP,Math.min(...sP)))}px`)
    }

    function Fs(PP) {
      var JP, RP, AP, fP, sP;
      let {
        controller: SP
      } = PP;
      const GP = (0, gf.l)(ER, SP.getSnapshot()),
        {
          t: lP
        } = (0, If.A)(),
        wP = Tf(),
        IP = function() {
          const PP = (0, hP.useRef)(null),
            JP = (0, hP.useRef)(null);
          return (0, hP.useLayoutEffect)((() => {
            null !== PP.current && cs(PP.current)
          })), (0, hP.useCallback)((RP => {
            var AP;
            null === (AP = JP.current) || void 0 === AP || AP.disconnect(), JP.current = null, PP.current = RP, null !== RP && (JP.current = new ResizeObserver((() => {
              cs(RP)
            })), JP.current.observe(RP))
          }), [])
        }(),
        gP = function(PP) {
          const JP = (0, hP.useRef)(null);
          return (0, hP.useLayoutEffect)((() => {
            const PP = JP.current;
            if (null !== PP) {
              PP.style.removeProperty("font-size");
              for (let JP = 1.7; JP > 1.1 && PP.scrollWidth > PP.clientWidth; JP -= .1) PP.style.fontSize = JP - .1 + "rem"
            }
          }), [PP]), (0, hP.useCallback)((PP => {
            JP.current = PP
          }), [])
        }(null === (JP = GP.preview) || void 0 === JP ? void 0 : JP.name),
        vP = (0, hP.useRef)(null),
        yP = (0, hP.useRef)({}),
        zP = GP.forging,
        pP = null !== (RP = null === zP || void 0 === zP ? void 0 : zP.preview.tier) && void 0 !== RP ? RP : 0,
        xP = null !== (AP = null === zP || void 0 === zP ? void 0 : zP.preview.named) && void 0 !== AP && AP,
        LP = (0, hP.useMemo)((() => {
          return null === zP ? null : {
            flames: (PP = pP, JP = xP, Array.from({
              length: 26 + 6 * PP + (JP ? 20 : 0)
            }, ((PP, JP) => {
              const RP = JP < 6,
                AP = Math.random() * Math.PI * 2,
                fP = RP ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                sP = Math.cos(AP) * fP,
                SP = Math.sin(AP) * fP - 2 - 3 * Math.random(),
                GP = Math.random(),
                [lP, wP, IP] = RP ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : GP < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : GP < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [GP < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": lP,
                "--x0": `${(.15*sP).toFixed(2)}rem`,
                "--y0": `${(.15*SP).toFixed(2)}rem`,
                "--x": `${sP.toFixed(2)}rem`,
                "--y": `${SP.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${wP.toFixed(2)}rem`,
                "--duration": `${Math.round(IP)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: UR(pP, xP)
          };
          var PP, JP
        }), [null === zP || void 0 === zP ? void 0 : zP.id]);
      if (!GP.enabled) return null;
      const HP = GP.preview,
        ZP = GP.arriving,
        nP = null !== ZP && !ZP.sameSword,
        DP = null !== HP && (0, jf.jsx)(Gf.d, {
          itemName: HP.baseSword,
          amount: 0,
          enchantmentTier: HP.enchantmentTier
        });
      return (0, jf.jsx)(Zf.e, {
        show: GP.open,
        close: SP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: wP,
          onKeyDown: Df,
          children: [(0, jf.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Ns.map(((PP, JP) => (0, jf.jsx)("span", {
              style: PP
            }, JP)))
          }), (0, jf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: lP("skyblockGame:forgeTitle")
              }), (0, jf.jsx)("p", {
                children: lP("skyblockGame:forgeIntro")
              })]
            }), (0, jf.jsx)(nf.g, {
              onClick: SP.dismiss
            })]
          }), (0, jf.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, jf.jsx)("div", {
              ref: IP,
              className: Af()("SkyblockForgeSlots", {
                Locked: null !== zP
              }),
              children: GP.slots.map((PP => (0, jf.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, jf.jsx)("h3", {
                  children: PP.label
                }), (0, jf.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: PP.parts.map((JP => (0, jf.jsx)("button", {
                    type: "button",
                    className: Af()("SkyblockForgePart", {
                      Selected: JP.selected,
                      Missing: JP.placeholder
                    }),
                    disabled: JP.placeholder,
                    title: JP.placeholder ? lP("skyblockGame:forgePickParts") : JP.itemName,
                    "aria-pressed": JP.selected,
                    onClick: () => {
                      SP.select(PP.kind, JP.material)
                    },
                    children: (0, jf.jsx)(Gf.d, {
                      itemName: JP.itemName,
                      amount: JP.owned
                    })
                  }, JP.material)))
                })]
              }, PP.kind)))
            }), (0, jf.jsxs)("div", {
              className: Af()("SkyblockForgeAnvil", {
                Named: null === HP || void 0 === HP ? void 0 : HP.named
              }),
              style: {
                "--tier": null === HP ? "transparent" : jP.wb[HP.enchantmentTier]
              },
              children: [(0, jf.jsxs)("div", {
                className: Af()("SkyblockForgeAltar", {
                  Forging: null !== zP
                }),
                style: null === zP ? void 0 : os,
                children: [(0, jf.jsxs)("div", {
                  className: Af()("SkyblockForgeMount", {
                    Arrive: null !== ZP
                  }),
                  children: [null === HP && (0, jf.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, jf.jsx)(Gf.d, {
                      itemName: GP.unformedSword,
                      amount: 0
                    })
                  }), null !== HP && (0, jf.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== HP && null === zP && (0, jf.jsx)("div", {
                    ref: vP,
                    className: "SkyblockForgeFloat",
                    children: (0, jf.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: DP
                    })
                  }), null !== HP && (0, jf.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: MR.map(((PP, JP) => (0, jf.jsx)("span", {
                      className: Af()({
                        Rune: "" !== PP.rune
                      }),
                      style: PP.style,
                      children: PP.rune
                    }, JP)))
                  }), null !== zP && null !== LP && (0, jf.jsxs)(jf.Fragment, {
                    children: [(0, jf.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, jf.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: LP.flames.map(((PP, JP) => (0, jf.jsx)("span", {
                        style: PP
                      }, JP)))
                    }), (0, jf.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: yP.current,
                      children: (0, jf.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: DP
                      })
                    }), (0, jf.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, jf.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (pP >= 4 || xP) && (0, jf.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, jf.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: LP.sparks.map(((PP, JP) => (0, jf.jsx)("span", {
                        style: PP
                      }, JP)))
                    }), (0, jf.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, jf.jsx)("p", {
                  className: Af()("SkyblockForgeStatus", null === (fP = GP.status) || void 0 === fP ? void 0 : fP.tone),
                  children: null === (sP = GP.status) || void 0 === sP ? void 0 : sP.text
                })]
              }), null === HP && (0, jf.jsx)("p", {
                className: Af()("SkyblockForgeName Waiting", {
                  ArriveText: nP
                }),
                children: lP(GP.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== HP && (0, jf.jsx)("h3", {
                ref: gP,
                className: Af()("SkyblockForgeName", {
                  ArriveText: nP
                }),
                title: HP.name,
                children: HP.name
              }), (null === HP || void 0 === HP ? void 0 : HP.named) && (0, jf.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: lP("skyblockGame:forgeSecret")
              }), (0, jf.jsxs)(nf.m, {
                className: "SkyblockForgeButton",
                disabled: !GP.canForge,
                title: null === HP ? void 0 : lP("skyblockGame:forgeCoalOwned", {
                  owned: String(GP.coalOwned)
                }),
                onClick: () => {
                  yP.current = function(PP) {
                    const JP = null === PP ? "none" : getComputedStyle(PP).transform,
                      RP = new DOMMatrixReadOnly("none" === JP ? void 0 : JP);
                    return {
                      "--settle-y": `${RP.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(RP.b,RP.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(vP.current), VR(), SP.forge(!(0, XJ.b)())
                },
                children: [lP("skyblockGame:forgeButton"), null !== HP && (0, jf.jsxs)("span", {
                  className: Af()("SkyblockForgeCost", {
                    Short: HP.coalShort
                  }),
                  children: [(0, jf.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, jf.jsx)(Gf.d, {
                      itemName: cR.c,
                      amount: 0
                    })
                  }), HP.coalCost]
                })]
              })]
            }), (0, jf.jsxs)("div", {
              className: Af()("SkyblockForgeDetails", {
                Named: null === HP || void 0 === HP ? void 0 : HP.named
              }),
              children: [(0, jf.jsx)("p", {
                className: Af()("SkyblockForgeLore", {
                  ArriveText: nP
                }),
                title: null === HP || void 0 === HP ? void 0 : HP.lore,
                children: null === HP || void 0 === HP ? void 0 : HP.lore
              }), (0, jf.jsxs)("dl", {
                className: Af()("SkyblockForgeStats", {
                  ArriveText: nP
                }),
                children: [null === HP && Xs.map((PP => (0, jf.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, jf.jsx)("dt", {
                    children: lP(PP)
                  }), (0, jf.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, PP))), null === HP || void 0 === HP ? void 0 : HP.stats.map((PP => (0, jf.jsxs)("div", {
                  className: Af()("SkyblockForgeStat", {
                    Better: PP.better
                  }),
                  children: [(0, jf.jsx)("dt", {
                    children: PP.label
                  }), (0, jf.jsx)("dd", {
                    children: PP.value
                  })]
                }, PP.label)))]
              }), (0, jf.jsx)("ul", {
                className: Af()("SkyblockForgeEffects", {
                  ArriveText: nP
                }),
                children: null === HP || void 0 === HP ? void 0 : HP.effects.map((PP => (0, jf.jsx)("li", {
                  children: PP
                }, PP)))
              })]
            })]
          })]
        })
      })
    }
    var ks = RP(42648);

    function qs(PP) {
      let {
        itemName: JP,
        amount: RP,
        owned: AP
      } = PP;
      return (0, jf.jsxs)("span", {
        className: Af()("SmugglerPackPrice", {
          Short: RP > AP
        }),
        children: [(0, jf.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, jf.jsx)(Gf.d, {
            itemName: JP,
            amount: 0
          })
        }), (0, jf.jsx)("span", {
          children: (0, wf.c)(RP)
        })]
      })
    }

    function es(PP, JP) {
      return JP.justBought ? PP.justBought : JP.soldOut ? PP.soldOut : PP.buy
    }

    function ds(PP) {
      let {
        keys: JP,
        deal: RP,
        pending: AP,
        boughtCount: fP,
        onBuy: sP
      } = PP;
      const {
        t: SP
      } = (0, If.A)(), GP = function(PP) {
        return PP.prices.every((PP => {
          let {
            amount: JP,
            owned: RP
          } = PP;
          return JP <= RP
        }))
      }(RP);
      return (0, jf.jsxs)("div", {
        className: Af()("SmugglerPackPocket", {
          Bought: RP.justBought,
          Unaffordable: !GP,
          SoldOut: RP.soldOut && !RP.justBought
        }),
        children: [(0, jf.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, jf.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, jf.jsx)(Gf.d, {
            itemName: RP.itemName,
            amount: 0,
            enchantmentTier: RP.enchantmentTier
          }), RP.amount > 1 && (0, jf.jsx)("span", {
            className: "SmugglerPackAmount",
            children: SP(JP.amount, {
              amount: RP.amount
            })
          })]
        }), (0, jf.jsx)("h3", {
          children: RP.displayName
        }), (0, jf.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, jf.jsx)("div", {
            className: "SmugglerPackPrices",
            children: RP.prices.map((PP => (0, jf.jsx)(qs, {
              ...PP
            }, PP.itemName)))
          }), (0, jf.jsx)(nf.c, {
            className: "SmugglerPackBuy",
            disabled: RP.soldOut || !GP || AP,
            onClick: () => {
              sP(RP.slot)
            },
            children: SP(es(JP, RP))
          })]
        })]
      }, RP.justBought ? fP : 0)
    }

    function Ks(PP) {
      let {
        keys: JP,
        open: RP,
        onDismiss: AP,
        wallet: fP,
        deals: sP,
        rotatesAtMs: SP,
        status: GP,
        pending: lP,
        boughtCount: wP,
        onBuy: IP,
        panelRef: gP,
        onKeyDown: jP
      } = PP;
      const {
        t: vP
      } = (0, If.A)(), yP = (0, ks.b)(JP, SP, RP);
      return (0, jf.jsx)(Zf.e, {
        show: RP,
        close: AP,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, jf.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: gP,
          onKeyDown: jP,
          children: [(0, jf.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, jf.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, jf.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "smugglerPackTitle",
                children: vP(JP.title)
              }), (0, jf.jsx)("p", {
                children: vP(JP.intro)
              })]
            }), (0, jf.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, jf.jsx)("div", {
                className: "SmugglerPackWallet",
                children: fP.map((PP => {
                  let {
                    itemName: JP,
                    amount: RP
                  } = PP;
                  return (0, jf.jsx)(qs, {
                    itemName: JP,
                    amount: RP,
                    owned: RP
                  }, JP)
                }))
              }), (0, jf.jsx)(nf.g, {
                onClick: AP
              })]
            })]
          }), (0, jf.jsx)("div", {
            className: "SmugglerPackPockets",
            children: sP.map((PP => (0, jf.jsx)(ds, {
              keys: JP,
              deal: PP,
              pending: lP,
              boughtCount: wP,
              onBuy: IP
            }, PP.slot)))
          }), (0, jf.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, jf.jsx)("span", {
              className: "SmugglerPackRotates",
              children: yP
            }), null !== GP && (0, jf.jsx)("span", {
              className: Af()("SmugglerPackStatus", GP.tone),
              children: GP.text
            })]
          })]
        })
      })
    }
    const Bs = "Doom Rivet",
      Qs = "Doom Crest",
      Cs = {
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

    function Ms(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(JA, JP.getSnapshot()),
        AP = Tf();
      return RP.enabled ? (0, jf.jsx)(Ks, {
        keys: Cs,
        open: RP.open,
        onDismiss: JP.dismiss,
        wallet: [{
          itemName: Bs,
          amount: RP.rivetsOwned
        }, {
          itemName: Qs,
          amount: RP.crestsOwned
        }],
        deals: RP.deals.map((PP => ({
          ...PP,
          prices: [{
            itemName: Bs,
            amount: PP.rivets,
            owned: RP.rivetsOwned
          }, {
            itemName: Qs,
            amount: PP.crests,
            owned: RP.crestsOwned
          }].filter((PP => {
            let {
              amount: JP
            } = PP;
            return JP > 0
          }))
        }))),
        rotatesAtMs: RP.rotatesAtMs,
        status: RP.status,
        pending: RP.pending,
        boughtCount: RP.boughtCount,
        onBuy: JP.buy,
        panelRef: AP,
        onKeyDown: Df
      }) : null
    }

    function Us(PP) {
      let {
        phase: JP,
        className: RP
      } = PP;
      return (0, jf.jsx)("span", {
        className: Af()("SkyblockMoon", `Moon-${JP}`, RP),
        "aria-hidden": "true"
      })
    }

    function ts(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(fA, JP.getSnapshot()),
        {
          t: AP
        } = (0, If.A)();
      return RP.enabled ? (0, jf.jsx)(sf.f, {
        placement: "statBars",
        children: (0, jf.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Af()("SkyblockPassageChip", RP.open && "Open"),
          "aria-label": AP("skyblockGame:passageChipLabel", {
            phase: RP.phaseName
          }),
          title: AP("skyblockGame:passageChipLabel", {
            phase: RP.phaseName
          }),
          onMouseDown: PP => {
            PP.preventDefault()
          },
          onClick: JP.toggle,
          children: (0, jf.jsx)(Us, {
            phase: RP.phase
          }, RP.phase)
        })
      }) : null
    }

    function bs(PP) {
      let {
        fish: JP
      } = PP;
      return (0, jf.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, jf.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, jf.jsx)(Gf.d, {
            itemName: JP.itemName,
            amount: 0
          })
        }), (0, jf.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, jf.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: JP.displayName
          }), (0, jf.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: JP.where
          })]
        })]
      })
    }

    function Vs(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(fA, JP.getSnapshot()),
        {
          t: AP
        } = (0, If.A)(),
        fP = Tf();
      return RP.enabled ? (0, jf.jsx)(Zf.e, {
        show: RP.open,
        close: JP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: fP,
          onKeyDown: Df,
          children: [(0, jf.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, jf.jsx)(Us, {
              phase: RP.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: AP("skyblockGame:passageTitle")
              }), (0, jf.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: RP.phaseName
              })]
            }), (0, jf.jsx)(nf.g, {
              padIgnore: !0,
              onClick: JP.dismiss
            })]
          }), (0, jf.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: AP("skyblockGame:passageIntro")
          }), (0, jf.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, jf.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, jf.jsx)("h3", {
                children: AP("skyblockGame:passageVisiting")
              }), (0, jf.jsx)("ul", {
                className: "SkyblockPassageList",
                children: RP.visitors.map((PP => (0, jf.jsx)(bs, {
                  fish: PP
                }, PP.itemName)))
              })]
            }), (0, jf.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== RP.resting && (0, jf.jsxs)(jf.Fragment, {
                children: [(0, jf.jsx)("h3", {
                  children: AP("skyblockGame:passageResting")
                }), (0, jf.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, jf.jsx)(bs, {
                    fish: RP.resting
                  })
                })]
              }), (0, jf.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, jf.jsx)(Us, {
                  phase: RP.nextPhase
                }), (0, jf.jsx)("span", {
                  children: RP.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Es() {
      return (0, jf.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((PP => (0, jf.jsx)("i", {
          style: {
            "--sparkle-index": PP
          }
        }, PP)))
      })
    }

    function us(PP) {
      var JP;
      let {
        charm: RP,
        view: AP,
        controller: fP
      } = PP;
      const {
        t: sP
      } = (0, If.A)(), SP = AP.shop, GP = (null === (JP = AP.sparkle) || void 0 === JP ? void 0 : JP.id) === RP.id;
      return (0, jf.jsxs)("li", {
        className: Af()("SkyblockLampLightCharm", RP.owned && "Owned", RP.socketed && "Socketed"),
        children: [GP && (0, jf.jsx)(Es, {}, AP.sparkle.count), (0, jf.jsx)("h4", {
          children: RP.name
        }), (0, jf.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: RP.effect
        }), (0, jf.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: RP.lines.map((PP => (0, jf.jsxs)("li", {
            className: Af()("SkyblockLampLightOddsLine", "better" === PP.tone ? "Better" : "worse" === PP.tone ? "Worse" : "Same"),
            children: [(0, jf.jsx)("span", {
              className: "Before",
              children: PP.before
            }), (0, jf.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, jf.jsx)("span", {
              className: "After",
              children: PP.after
            })]
          }, PP.label)))
        }), (0, jf.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: RP.owned ? RP.socketed ? (0, jf.jsxs)(jf.Fragment, {
            children: [(0, jf.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: sP("skyblockGame:lampLightSocketed")
            }), (0, jf.jsx)(nf.O, {
              disabled: !AP.canCommand,
              ariaLabel: sP("skyblockGame:lampLightRemoveLabel", {
                charm: RP.name
              }),
              onClick: () => {
                fP.socket(null)
              },
              children: sP("skyblockGame:lampLightRemove")
            })]
          }) : (0, jf.jsx)(nf.c, {
            disabled: !AP.canCommand || !SP.heldRod,
            ariaLabel: sP("skyblockGame:lampLightSocketLabel", {
              charm: RP.name
            }),
            onClick: () => {
              fP.socket(RP.id)
            },
            children: sP("skyblockGame:lampLightSocket")
          }) : (0, jf.jsx)(nf.c, {
            disabled: !AP.canCommand || !RP.affordable,
            ariaLabel: sP("skyblockGame:lampLightBuyLabel", {
              item: RP.name,
              cost: RP.cost
            }),
            onClick: () => {
              fP.buy(RP.id)
            },
            children: RP.cost
          })
        })]
      })
    }

    function PS(PP) {
      var JP;
      let {
        tint: RP,
        view: AP,
        controller: fP
      } = PP;
      const {
        t: sP
      } = (0, If.A)();
      return (0, jf.jsxs)("li", {
        className: Af()("SkyblockLampLightTint", RP.wearing && "Wearing"),
        style: {
          "--tint-colour": RP.colour
        },
        children: [(null === (JP = AP.sparkle) || void 0 === JP ? void 0 : JP.id) === RP.id && (0, jf.jsx)(Es, {}, AP.sparkle.count), (0, jf.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, jf.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: RP.name
        }), RP.wearing ? (0, jf.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: sP("skyblockGame:lampLightWearing")
        }) : (0, jf.jsx)(nf.c, {
          disabled: !AP.canCommand || !RP.owned && !RP.affordable,
          ariaLabel: RP.owned ? sP("skyblockGame:lampLightWearLabel", {
            tint: RP.name
          }) : sP("skyblockGame:lampLightBuyLabel", {
            item: RP.name,
            cost: RP.cost
          }),
          onClick: () => {
            RP.owned ? fP.wearTint(RP.id) : fP.buy(RP.id)
          },
          children: RP.owned ? sP("skyblockGame:lampLightWear") : RP.cost
        })]
      })
    }

    function JS(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(xA, JP.getSnapshot()),
        {
          t: AP
        } = (0, If.A)(),
        fP = RP.shop;
      return (0, jf.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, jf.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, jf.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: RP.balance
          }), (0, jf.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": RP.releasing,
            className: Af()("SkyblockLampLightSwitch", RP.releasing && "On"),
            disabled: RP.releasing ? "ready" !== RP.status : !RP.canCommand,
            onClick: () => {
              JP.setRelease(!RP.releasing)
            },
            children: [(0, jf.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, jf.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), AP("skyblockGame:lampLightRelease")]
          }), (0, jf.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: AP("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== RP.notice && (0, jf.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: RP.notice
        }), null !== fP && (0, jf.jsxs)(jf.Fragment, {
          children: [(0, jf.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, jf.jsx)("h3", {
              children: AP("skyblockGame:lampLightCharms")
            }), (0, jf.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: fP.oddsFor
            }), (0, jf.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((PP => (0, jf.jsx)("button", {
                type: "button",
                "aria-pressed": RP.situation === PP,
                className: Af()("SkyblockLampLightSituation", RP.situation === PP && "Selected"),
                onClick: () => {
                  JP.setSituation(PP)
                },
                children: AP("open" === PP ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, PP)))
            })]
          }), !fP.heldRod && (0, jf.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: AP("skyblockGame:lampLightHoldRod")
          }), (0, jf.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: fP.charms.map((PP => (0, jf.jsx)(us, {
              charm: PP,
              view: RP,
              controller: JP
            }, PP.id)))
          }), (0, jf.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, jf.jsx)("h3", {
              children: AP("skyblockGame:lampLightTints")
            })
          }), (0, jf.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, jf.jsxs)("li", {
              className: Af()("SkyblockLampLightTint", "Islands", fP.wearingIslandColours && "Wearing"),
              children: [(0, jf.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, jf.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: AP("skyblockGame:lampLightIslandColours")
              }), fP.wearingIslandColours ? (0, jf.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: AP("skyblockGame:lampLightWearing")
              }) : (0, jf.jsx)(nf.c, {
                disabled: !RP.canCommand,
                ariaLabel: AP("skyblockGame:lampLightWearLabel", {
                  tint: AP("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  JP.wearTint(null)
                },
                children: AP("skyblockGame:lampLightWear")
              })]
            }), fP.tints.map((PP => (0, jf.jsx)(PS, {
              tint: PP,
              view: RP,
              controller: JP
            }, PP.id)))]
          })]
        })]
      })
    }

    function RS(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(xA, JP.getSnapshot()),
        {
          t: AP
        } = (0, If.A)();
      return RP.releasing ? (0, jf.jsx)(sf.f, {
        children: (0, jf.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            JP.setRelease(!1)
          },
          children: [(0, jf.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, jf.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [AP("skyblockGame:lampLightReleasing"), " \xb7 ", RP.balance]
          }), (0, jf.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: AP("skyblockGame:lampLightKeepCatches")
          }), null !== RP.gained && (0, jf.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: RP.gained.text
          }, RP.gained.count)]
        })
      }) : null
    }

    function AS(PP) {
      let {
        island: JP,
        view: RP,
        aim: AP
      } = PP;
      const {
        t: fP
      } = (0, If.A)(), sP = JP.featuredFish;
      return (0, jf.jsxs)("li", {
        className: Af()("SkyblockKeepersChairIsland", `Island-${JP.id}`, JP.favoured && "Aimed", !JP.relit && "Dark"),
        children: [(0, jf.jsx)("h3", {
          children: JP.name
        }), JP.relit && null !== sP ? (0, jf.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, jf.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: fP("skyblockGame:keepersChairTideNotice")
          }), (0, jf.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, jf.jsx)(Gf.d, {
              itemName: sP.itemName,
              amount: 0
            })
          }), (0, jf.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: sP.displayName
          })]
        }) : (0, jf.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, jf.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: fP("skyblockGame:keepersChairDark")
          })
        }), JP.relit && (JP.favoured ? (0, jf.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: fP("skyblockGame:keepersChairAimed")
        }) : (0, jf.jsx)(nf.c, {
          className: "SkyblockKeepersChairAim",
          disabled: !RP.canAim,
          ariaLabel: fP("skyblockGame:keepersChairAimLabel", {
            island: JP.name
          }),
          onClick: () => {
            AP(JP.id)
          },
          children: fP("skyblockGame:keepersChairAim")
        }))]
      }, JP.favoured ? RP.aimedCount : 0)
    }

    function fS(PP) {
      let {
        controller: JP,
        lampLight: RP
      } = PP;
      const AP = (0, gf.l)(wA, JP.getSnapshot()),
        fP = (0, gf.l)(xA, RP.getSnapshot()),
        [sP, SP] = (0, hP.useState)("lamp"),
        {
          t: GP
        } = (0, If.A)(),
        lP = Tf();
      if (!AP.enabled) return null;
      const wP = "light" === sP && fP.enabled;
      return (0, jf.jsx)(Zf.e, {
        show: AP.open,
        close: JP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, jf.jsxs)("section", {
          className: Af()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", wP && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: lP,
          onKeyDown: Df,
          children: [(0, jf.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: GP("skyblockGame:keepersChairTitle")
              }), (0, jf.jsx)("p", {
                children: GP(wP ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, jf.jsx)(nf.g, {
              padIgnore: !0,
              ariaLabel: GP("skyblockGame:keepersChairClose"),
              onClick: JP.dismiss
            })]
          }), fP.enabled && (0, jf.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((PP => (0, jf.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === PP === wP,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === PP === wP ? "true" : void 0,
              className: Af()("SkyblockKeepersChairTab", "light" === PP === wP && "Selected"),
              onClick: () => {
                SP(PP)
              },
              children: [GP("lamp" === PP ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === PP && (0, jf.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: fP.balance
              })]
            }, PP)))
          }), wP ? (0, jf.jsx)(JS, {
            controller: RP
          }) : (0, jf.jsx)(sS, {
            view: AP,
            controller: JP
          })]
        })
      })
    }

    function sS(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, If.A)();
      return (0, jf.jsxs)(jf.Fragment, {
        children: [(0, jf.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: JP.islands.map((PP => (0, jf.jsx)(AS, {
            island: PP,
            view: JP,
            aim: RP.aim
          }, PP.id)))
        }), null !== JP.almanac && (0, jf.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, jf.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: AP("skyblockGame:passageTitle")
          }), (0, jf.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, jf.jsx)(Us, {
              phase: JP.almanac.phase
            }), JP.almanac.phaseName]
          }), (0, jf.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, jf.jsx)(Us, {
              phase: JP.almanac.nextPhase
            }), JP.almanac.next]
          })]
        }), (0, jf.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, jf.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: AP("skyblockGame:keepersChairFavour")
          }), JP.aimed && (0, jf.jsx)(nf.O, {
            className: "SkyblockKeepersChairRest",
            disabled: !JP.canAim,
            onClick: () => {
              RP.aim(null)
            },
            children: AP("skyblockGame:keepersChairRest")
          })]
        }), null !== JP.status && (0, jf.jsx)("p", {
          className: Af()("SkyblockKeepersChairStatus", "refused" === JP.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: JP.status.text
        })]
      })
    }

    function SS(PP) {
      let {
        controller: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)(), AP = (0, gf.l)(gA, JP.getSnapshot());
      if (!AP.enabled) return null;
      const fP = AP.freshCount > 0 ? RP("skyblockGame:reachLogOpenNews", {
        count: AP.freshCount
      }) : RP("skyblockGame:reachLogOpen");
      return (0, jf.jsx)(sf.f, {
        placement: "statBars",
        children: (0, jf.jsxs)("button", {
          type: "button",
          className: Af()("SkyblockReachLogButton", AP.freshCount > 0 && "HasNews", AP.pending && "Pending"),
          "aria-label": fP,
          title: fP,
          onClick: JP.ask,
          children: [AP.news && (0, jf.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${AP.newsToken}`), (0, jf.jsx)("span", {
            className: Af()("SkyblockReachLogIcon", AP.news && "Jump"),
            "aria-hidden": "true",
            children: (0, jf.jsx)(Gf.d, {
              itemName: vA,
              amount: 0
            })
          }, `icon:${AP.newsToken}`), AP.freshCount > 0 && (0, jf.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: AP.freshCount
          })]
        })
      })
    }

    function GS(PP) {
      let {
        gift: JP
      } = PP;
      return (0, jf.jsx)("li", {
        className: Af()("SkyblockRegularsGift", JP.given && "Given"),
        children: JP.text
      })
    }

    function lS(PP) {
      let {
        regular: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)();
      return (0, jf.jsxs)("li", {
        className: Af()("SkyblockRegularsCard", JP.tagged ? "Tagged" : "Untagged", JP.resting && "Resting"),
        children: [(0, jf.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, jf.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: JP.fishName,
            children: (0, jf.jsx)(Gf.d, {
              itemName: JP.itemName,
              amount: 0
            })
          }), (0, jf.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, jf.jsx)("h3", {
              children: JP.name
            }), (0, jf.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: JP.fishName
            })]
          })]
        }), (0, jf.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: JP.line
        }), (0, jf.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, jf.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: JP.size
          }), JP.tagged && (0, jf.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: JP.resting ? RP("skyblockGame:regularsResting") : JP.meetings
          })]
        }), (0, jf.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: JP.chance
        }), (0, jf.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: JP.gifts.map((PP => (0, jf.jsx)(GS, {
            gift: PP
          }, PP.text)))
        }), JP.history.length > 0 && (0, jf.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: JP.history.map(((PP, JP) => (0, jf.jsx)("li", {
            children: PP
          }, JP)))
        })]
      })
    }

    function wS(PP) {
      let {
        controller: JP,
        island: RP
      } = PP;
      const {
        t: AP
      } = (0, If.A)(), fP = (0, gf.l)(cA, JP.getSnapshot()), sP = fP.islands.find((PP => PP.id === RP));
      if (!fP.enabled || void 0 === sP) return null;
      const SP = AP("skyblockGame:regularsOpen");
      return (0, jf.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": SP,
        title: SP,
        onClick: () => {
          JP.openIsland(RP)
        },
        children: [(0, jf.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: AP("skyblockGame:regularsTitle")
        }), sP.regulars.map((PP => (0, jf.jsx)("span", {
          className: Af()("SkyblockRegularsStripIcon", PP.tagged && "Tagged"),
          title: PP.name,
          children: (0, jf.jsx)(Gf.d, {
            itemName: PP.itemName,
            amount: 0
          })
        }, PP.id)))]
      })
    }

    function IS(PP) {
      var JP;
      let {
        controller: RP
      } = PP;
      const AP = (0, gf.l)(cA, RP.getSnapshot()),
        {
          t: fP
        } = (0, If.A)(),
        sP = Tf();
      if (!AP.enabled) return null;
      const SP = null !== (JP = AP.islands.find((PP => PP.id === AP.selected))) && void 0 !== JP ? JP : null;
      return (0, jf.jsx)(Zf.e, {
        show: AP.open,
        close: RP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: sP,
          onKeyDown: Df,
          children: [(0, jf.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: fP("skyblockGame:regularsTitle")
              }), (0, jf.jsx)("p", {
                children: fP("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, jf.jsx)(nf.g, {
              padIgnore: !0,
              onClick: RP.dismiss
            })]
          }), (0, jf.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: AP.islands.map((PP => {
              const JP = PP.id === AP.selected;
              return (0, jf.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": JP,
                "data-pad-tab": !0,
                "data-pad-selected": JP ? "true" : void 0,
                className: Af()("SkyblockReachLogTab", `Island-${PP.id}`, JP && "Selected", PP.charm.given && "GoldPage"),
                onClick: () => {
                  RP.selectIsland(PP.id)
                },
                children: (0, jf.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: PP.name
                })
              }, PP.id)
            }))
          }), (0, jf.jsxs)("div", {
            className: Af()("SkyblockRegularsPage", null !== SP && `Island-${SP.id}`),
            role: "tabpanel",
            children: [(0, jf.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: fP("skyblockGame:regularsHow")
            }), null !== SP && (0, jf.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: SP.regulars.map((PP => (0, jf.jsx)(lS, {
                regular: PP
              }, PP.id)))
            })]
          }), null !== SP && (0, jf.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, jf.jsx)("span", {
              className: Af()("SkyblockRegularsCharm", SP.charm.given && "Given"),
              children: SP.charm.text
            })
          })]
        })
      })
    }
    const gS = [{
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
      jS = Array.from({
        length: 6
      }, ((PP, JP) => ({
        "--x": `${(88*(.618034*JP%1)).toFixed(1)}%`,
        "--y": `${(10+37*JP%70).toFixed(1)}%`,
        "--size": 7 + JP % 3 * 3 + "rem",
        "--drift-x": 3 * (JP % 3 - 1) + "rem",
        "--drift-y": 2 * (JP % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + JP % 4 * 3 + "s",
        "--delay": 2.5 * -JP + "s"
      }))),
      vS = Array.from({
        length: 14
      }, ((PP, JP) => ({
        "--left": `${(3+94*((.618034*JP+.3)%1)).toFixed(1)}%`,
        "--size": 4 + JP % 4 * 2 + "px",
        "--sway": JP % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*JP%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*JP%12).toFixed(2)}s`
      }))),
      yS = (0, hP.memo)((function(PP) {
        let {
          island: JP
        } = PP;
        return (0, jf.jsxs)("div", {
          className: Af()("SkyblockReachLogDepths", null !== JP && `Island-${JP}`),
          "aria-hidden": "true",
          children: [gS.map(((PP, JP) => (0, jf.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: PP
          }, `shaft${JP}`))), jS.map(((PP, JP) => (0, jf.jsx)("span", {
            className: Af()("SkyblockReachLogMote", JP % 2 === 1 && "Violet"),
            style: PP
          }, `mote${JP}`))), vS.map(((PP, JP) => (0, jf.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: PP
          }, `bubble${JP}`)))]
        })
      })),
      zS = 100;

    function pS(PP) {
      let {
        view: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)();
      if (null === JP || 0 === JP.total) return null;
      const AP = zS * JP.aspect,
        fP = RP("skyblockGame:hiddenWatersCount", {
          found: JP.found,
          total: JP.total
        });
      return (0, jf.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${RP("skyblockGame:hiddenWatersTitle")}: ${fP}`,
        children: [(0, jf.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${AP}`,
          "aria-hidden": "true",
          children: [JP.islands.map(((PP, JP) => (0, jf.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (PP.left + PP.width / 2) * zS,
            cy: (PP.top + PP.height / 2) * AP,
            rx: PP.width / 2 * zS,
            ry: PP.height / 2 * AP
          }, JP))), JP.pins.map(((PP, JP) => (0, jf.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: PP.left * zS,
            cy: PP.top * AP,
            r: 13
          }, JP)))]
        }), (0, jf.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, jf.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: RP("skyblockGame:hiddenWatersTitle")
          }), (0, jf.jsx)("span", {
            className: JP.found === JP.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: fP
          })]
        })]
      })
    }

    function xS(PP) {
      let {
        view: JP,
        island: RP
      } = PP;
      const {
        t: AP
      } = (0, If.A)(), fP = null === JP || void 0 === JP ? void 0 : JP.glimpses.get(RP);
      return void 0 === fP || 0 === fP.length ? null : (0, jf.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, jf.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: AP("skyblockGame:hiddenWatersGlimpsed")
        }), (0, jf.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: fP.map((PP => (0, jf.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, jf.jsx)(Gf.d, {
              itemName: PP,
              amount: 0
            })
          }, PP)))
        })]
      })
    }
    const LS = ["Bronze", "Silver", "Gold"],
      HS = [{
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
      ZS = HS.slice(0, 2);

    function nS(PP) {
      return PP ? HS : ZS
    }

    function DS(PP) {
      let {
        fish: JP,
        letGoShown: RP
      } = PP;
      const {
        t: AP
      } = (0, If.A)();
      return (0, jf.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [LS.map(((PP, RP) => {
          const fP = RP < JP.marks;
          return (0, jf.jsx)("span", {
            className: Af()("SkyblockReachLogPip", PP, fP && "Earned", fP && JP.fresh && RP === JP.marks - 1 && "Newest"),
            title: AP(jA[RP])
          }, PP)
        })), (0, jf.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), nS(RP).map(((PP, RP) => (0, jf.jsx)("span", {
          className: Af()("SkyblockReachLogRibbon", PP.className, !0 === JP.ribbons[RP] && "Earned"),
          title: AP(PP.titleKey)
        }, PP.className)))]
      })
    }

    function TS(PP) {
      let {
        letGoShown: JP,
        haloShown: RP
      } = PP;
      const {
        t: AP
      } = (0, If.A)();
      return (0, jf.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, jf.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: AP("skyblockGame:reachLogMarks"),
          children: [(0, jf.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), AP("skyblockGame:reachLogLegendMarks")]
        }), nS(JP).map((PP => (0, jf.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: AP(PP.titleKey),
          children: [(0, jf.jsx)("span", {
            className: Af()("SkyblockReachLogRibbon", PP.className, "Earned")
          }), AP(PP.legendKey)]
        }, PP.className))), (0, jf.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: AP("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, jf.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), AP("skyblockGame:reachLogLegendGlimmer")]
        }), RP && (0, jf.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: AP("skyblockGame:reachLogHaloTitle"),
          children: [(0, jf.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), AP("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function hS(PP) {
      let {
        returner: JP
      } = PP;
      return (0, jf.jsxs)("div", {
        className: Af()("SkyblockReachLogReturner", JP.back && "Back"),
        children: [(0, jf.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, jf.jsx)(Gf.d, {
            itemName: JP.itemName,
            amount: 0
          })
        }), (0, jf.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: JP.line
        })]
      })
    }

    function aS(PP) {
      let {
        fish: JP,
        letGoShown: RP
      } = PP;
      const {
        t: AP
      } = (0, If.A)();
      return (0, jf.jsxs)("li", {
        className: Af()("SkyblockReachLogCard", JP.caught ? "Caught" : "Unknown", JP.marks >= 3 && "GoldCard", JP.fresh && "Fresh", JP.visitor && "Visitor"),
        children: [JP.visitor && (0, jf.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: AP("skyblockGame:reachLogVisitor")
        }), JP.fresh && Array.from({
          length: 4
        }, ((PP, JP) => (0, jf.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, JP))), (0, jf.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [JP.halo && (0, jf.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: AP("skyblockGame:reachLogHaloTitle")
          }), (0, jf.jsx)(Gf.d, {
            itemName: JP.itemName,
            amount: 0
          }), JP.glimmer && (0, jf.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: AP("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, jf.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: JP.name
        }), (0, jf.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: JP.chance
        }), (0, jf.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: JP.best
        }), (0, jf.jsx)(DS, {
          fish: JP,
          letGoShown: RP
        })]
      })
    }

    function YS(PP) {
      let {
        page: JP,
        letGoShown: RP,
        hiddenWaters: AP
      } = PP;
      const {
        t: fP
      } = (0, If.A)();
      return JP.awake ? (0, jf.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: JP.fish.map((PP => (0, jf.jsx)(aS, {
          fish: PP,
          letGoShown: RP
        }, PP.itemName)))
      }) : (0, jf.jsxs)(jf.Fragment, {
        children: [(0, jf.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: fP("skyblockGame:reachLogAsleep")
        }), (0, jf.jsx)(xS, {
          view: AP,
          island: JP.id
        })]
      })
    }

    function iS(PP) {
      var JP, RP;
      let {
        controller: AP,
        regulars: fP,
        hiddenWaters: sP
      } = PP;
      const SP = (0, gf.l)(gA, AP.getSnapshot()),
        GP = function(PP) {
          return (0, gf.l)(dA, PP.getSnapshot())
        }(sP),
        lP = (0, gf.l)(cA, fP.getSnapshot()),
        {
          t: wP
        } = (0, If.A)(),
        IP = Tf();
      if (!SP.enabled) return null;
      const gP = null !== (JP = SP.pages.find((PP => PP.id === SP.selected))) && void 0 !== JP ? JP : null;
      return (0, jf.jsx)(Zf.e, {
        show: SP.open,
        close: AP.dismiss,
        togglePointerLock: !1,
        className: Af()("SkyblockSkillsOverlay", lP.open && "SkyblockReachLogUnderLedger"),
        children: (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: IP,
          onKeyDown: Df,
          children: [(0, jf.jsx)(yS, {
            island: null !== (RP = null === gP || void 0 === gP ? void 0 : gP.id) && void 0 !== RP ? RP : null
          }), (0, jf.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: wP("skyblockGame:reachLogTitle")
              }), (0, jf.jsx)("p", {
                children: wP("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, jf.jsx)(pS, {
              view: GP
            }), (0, jf.jsx)(nf.g, {
              padIgnore: !0,
              onClick: AP.dismiss
            })]
          }), (0, jf.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: SP.pages.map((PP => {
              const JP = PP.id === SP.selected,
                RP = PP.fish.some((PP => PP.fresh));
              return (0, jf.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": JP,
                "data-pad-tab": !0,
                "data-pad-selected": JP ? "true" : void 0,
                className: Af()("SkyblockReachLogTab", `Island-${PP.id}`, JP && "Selected", !PP.awake && "Asleep", PP.gold && "GoldPage", RP && "HasNews"),
                onClick: () => {
                  AP.selectPage(PP.id)
                },
                children: [(0, jf.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: PP.name
                }), PP.awake && (0, jf.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: wP("skyblockGame:reachLogCaughtCount", {
                    caught: PP.caught,
                    total: PP.total
                  })
                })]
              }, PP.id)
            }))
          }), (0, jf.jsxs)("div", {
            className: Af()("SkyblockReachLogPage", null !== gP && `Island-${gP.id}`),
            role: "tabpanel",
            children: [null !== gP && (0, jf.jsx)(YS, {
              page: gP,
              letGoShown: SP.letGoShown,
              hiddenWaters: GP
            }), !0 === (null === gP || void 0 === gP ? void 0 : gP.awake) && null !== gP.returner && (0, jf.jsx)(hS, {
              returner: gP.returner
            }), !0 === (null === gP || void 0 === gP ? void 0 : gP.awake) && (0, jf.jsx)(wS, {
              controller: fP,
              island: gP.id
            })]
          }), (0, jf.jsx)("footer", {
            className: Af()("SkyblockReachLogFooter", null !== gP && `Island-${gP.id}`, !0 === (null === gP || void 0 === gP ? void 0 : gP.gold) && "GoldPage"),
            children: !0 === (null === gP || void 0 === gP ? void 0 : gP.gold) ? (0, jf.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: wP("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, jf.jsxs)(jf.Fragment, {
              children: [(0, jf.jsx)(TS, {
                letGoShown: SP.letGoShown,
                haloShown: !0 === (null === gP || void 0 === gP ? void 0 : gP.fish.some((PP => PP.halo)))
              }), (0, jf.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: wP("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var WS = RP(6897);

    function mS(PP) {
      let {
        conversation: JP,
        completedLabel: RP
      } = PP;
      return (0, jf.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, jf.jsxs)("header", {
          children: [(0, jf.jsx)("h3", {
            children: JP.questName
          }), JP.completed && (0, jf.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: RP
          })]
        }), JP.lines.map((PP => (0, jf.jsx)(WS.e, {
          display: PP.display
        }, PP.key)))]
      })
    }

    function OS(PP) {
      let {
        controller: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)(), AP = (0, gf.l)(BA, JP.getSnapshot()), fP = Tf();
      if (!AP.enabled) return null;
      const sP = !AP.loading && 0 === AP.conversations.length;
      return (0, jf.jsx)(Zf.e, {
        show: AP.open,
        close: JP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: fP,
          onKeyDown: Df,
          children: [(0, jf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: RP("skyblockDialogue:title")
              }), (0, jf.jsx)("p", {
                children: RP("skyblockDialogue:intro")
              })]
            }), (0, jf.jsx)(nf.g, {
              padIgnore: !0,
              onClick: JP.dismiss
            })]
          }), (0, jf.jsxs)("div", {
            className: Af()("SkyblockDialogueBody", {
              SingleColumn: null !== AP.questFocus || 0 === AP.characters.length
            }),
            children: [null === AP.questFocus && AP.characters.length > 0 && (0, jf.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: AP.characters.map((PP => (0, jf.jsx)(nf.c, {
                className: Af()("SkyblockDialogueCharacter", {
                  Selected: PP.selected
                }),
                onClick: () => {
                  JP.selectCharacter(PP.id)
                },
                children: (0, jf.jsx)(lf.d, {
                  text: PP.styling
                })
              }, PP.id)))
            }), (0, jf.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== AP.questFocus && (0, jf.jsx)(nf.c, {
                className: "SkyblockDialogueBack",
                onClick: JP.showCharacters,
                children: RP("skyblockDialogue:allCharacters")
              }), AP.loading && (0, jf.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: RP("skyblockDialogue:loading")
              }), sP && (0, jf.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: RP(null === AP.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), AP.conversations.map((PP => (0, jf.jsx)(mS, {
                conversation: PP,
                completedLabel: AP.completedLabel
              }, PP.questId)))]
            })]
          })]
        })
      })
    }

    function rS(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(tA, JP.getSnapshot()),
        {
          t: AP
        } = (0, If.A)(),
        fP = Tf();
      return RP.enabled ? (0, jf.jsx)(Zf.e, {
        show: RP.open,
        close: JP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: fP,
          onKeyDown: Df,
          children: [(0, jf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: AP("skyblockGame:autographBook")
              }), (0, jf.jsx)("p", {
                children: AP("skyblockGame:autographBookIntro")
              })]
            }), (0, jf.jsx)(nf.g, {
              padIgnore: !0,
              onClick: JP.dismiss
            })]
          }), (0, jf.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, jf.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, jf.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, jf.jsx)("strong", {
                  children: RP.total
                }), (0, jf.jsx)("span", {
                  children: AP("skyblockGame:autographTotal")
                })]
              }), (0, jf.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, jf.jsx)("strong", {
                  children: RP.rankTotal
                }), (0, jf.jsx)("span", {
                  children: AP("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === RP.entries.length ? (0, jf.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: AP("skyblockGame:autographBookEmpty")
            }) : (0, jf.jsx)("ul", {
              className: "SkyblockAutographList",
              children: RP.entries.map((PP => (0, jf.jsxs)("li", {
                className: Af()("SkyblockAutograph", {
                  Ranked: null !== PP.rank
                }),
                style: null === PP.rank ? void 0 : {
                  color: PP.rank.colour
                },
                children: [null !== PP.rank && (0, jf.jsx)(Qf.b, {
                  className: "SkyblockAutographRankIcon",
                  name: PP.rank.icon,
                  kit: (0, Qf.f)(PP.rank.icon)
                }), (0, jf.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, jf.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: PP.name
                  }), (0, jf.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== PP.rank && (0, jf.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: PP.rank.label
                    }), (0, jf.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: PP.signedOn
                    })]
                  })]
                })]
              }, PP.key)))
            })]
          })]
        })
      }) : null
    }
    const XS = (0, hP.memo)((function(PP) {
        let {
          controller: JP
        } = PP;
        return (0, jf.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: JP.display.mountWaypoint,
          children: [(0, jf.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, jf.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, jf.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, jf.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, jf.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, jf.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      oS = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function NS(PP) {
      return "next" === PP.phase ? "\u2192" : oS[PP.kind]
    }
    const cS = (0, hP.memo)((function(PP) {
      let {
        controller: JP,
        display: RP
      } = PP;
      const AP = (0, gf.l)(UJ, JP.getNotificationSnapshot()),
        [fP, sP] = (0, hP.useState)(!1);
      return (0, gf.h)("qteStateUpdated", (PP => {
        sP(PP.isActive)
      })), (0, jf.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (fP ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [AP && (0, jf.jsxs)("div", {
          className: `SkyblockQuestNotification ${AP.kind} ${AP.phase}`,
          style: {
            "--quest-notification-duration": `${AP.durationMs}ms`,
            ...AP.accent && {
              "--quest-notification-accent": AP.accent
            }
          },
          children: [(0, jf.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (AP.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, jf.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: NS(AP)
            }), AP.iconItem && (0, jf.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, jf.jsx)(Gf.d, {
                itemName: AP.iconItem,
                amount: 0
              })
            })]
          }), (0, jf.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, jf.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: AP.title
            }), (0, jf.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, jf.jsx)(Ff.c, {
                text: AP.name
              })
            }), AP.description && (0, jf.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, jf.jsx)(Ff.c, {
                text: AP.description
              })
            }), AP.reward && (0, jf.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, jf.jsx)(Ff.c, {
                text: AP.reward
              })
            })]
          })]
        }, AP.token), (null === AP || void 0 === AP ? void 0 : AP.waypointNameKey) && (0, jf.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": AP.waypointNameKey,
          "data-notification-token": AP.token,
          ref: RP.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${AP.token}`)]
      })
    }));

    function FS(PP) {
      const JP = parseInt(PP.replace("#", ""), 16);
      return `${JP>>16&255}, ${JP>>8&255}, ${255&JP}`
    }
    const kS = (0, hP.memo)((function(PP) {
      let {
        controller: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)(), AP = (0, gf.l)(ZR, JP.getSnapshot());
      if (!AP) return null;
      const fP = "arrival" === AP.phase;
      return (0, jf.jsxs)("div", {
        className: Af()("SkyblockPortalTransit", {
          Departure: !fP,
          Arrival: fP
        }),
        style: {
          "--portal-rgb": FS(AP.colour),
          "--portal-duration": `${AP.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, jf.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, jf.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            JP.finishArrival(AP.token)
          }
        }), (0, jf.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, jf.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !fP && (0, jf.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: RP("skyblockGame:portalTransitHeading")
          }), (0, jf.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: RP(AP.zoneNameKey)
          })]
        })]
      }, AP.token)
    }));

    function qS() {
      const PP = document.querySelector(".SkyblockHudCoins"),
        JP = null === PP || void 0 === PP ? void 0 : PP.getBoundingClientRect();
      return JP && JP.width > 0 ? {
        x: JP.left + Math.min(JP.width, 24) / 2,
        y: JP.top + JP.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function eS(PP) {
      return {
        x: PP.left + PP.width / 2,
        y: PP.top + PP.height / 2
      }
    }

    function dS() {
      var PP;
      const JP = null === (PP = document.querySelector(".HotBar")) || void 0 === PP ? void 0 : PP.getBoundingClientRect();
      return JP && JP.width > 0 ? eS(JP) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function KS(PP) {
      let {
        items: JP,
        origins: RP,
        target: AP
      } = PP;
      return (0, jf.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: JP.map(((PP, JP) => {
          const fP = RP[JP];
          return (0, jf.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${fP.x}px`,
              top: `${fP.y}px`,
              "--item-dx": AP.x - fP.x + "px",
              "--item-dy": AP.y - fP.y + "px",
              "--item-delay": 2e3 + 160 * JP + "ms",
              "--item-flight": "700ms"
            },
            children: (0, jf.jsx)(Gf.d, {
              itemName: PP.dailyRewardItemName,
              amount: 0
            })
          }, PP.dailyRewardItemName)
        }))
      })
    }

    function BS(PP, JP) {
      const RP = -Math.PI / 2 + 1.25 * (PP / (JP - 1) * 2 - 1),
        AP = 70 + PP % 3 * 22;
      return {
        x: Math.cos(RP) * AP,
        y: Math.sin(RP) * AP * .7
      }
    }

    function QS(PP) {
      let {
        origin: JP,
        target: RP,
        count: AP
      } = PP;
      const fP = [];
      for (let sP = 0; sP < AP; sP++) {
        const PP = BS(sP, AP);
        fP.push((0, jf.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${JP.x}px`,
            top: `${JP.y}px`,
            "--coin-bx": `${PP.x}px`,
            "--coin-by": `${PP.y}px`,
            "--coin-dx": RP.x - JP.x + "px",
            "--coin-dy": RP.y - JP.y + "px",
            "--coin-delay": `${YR(sP,AP)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, jf.jsx)(Gf.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, sP))
      }
      return (0, jf.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: fP
      })
    }

    function CS(PP) {
      let {
        day: JP
      } = PP;
      const RP = aP[JP - 1];
      return (0, jf.jsxs)(jf.Fragment, {
        children: [(0, jf.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, jf.jsx)(Gf.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, wf.c)(RP.dailyRewardCoins)]
        }), RP.dailyRewardItems.map((PP => (0, jf.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, jf.jsx)(Gf.d, {
            itemName: PP.dailyRewardItemName,
            amount: 0
          }), "\xd7", PP.dailyRewardItemAmount]
        }, PP.dailyRewardItemName)))]
      })
    }

    function MS(PP) {
      let {
        day: JP
      } = PP;
      const RP = iP(JP);
      return (0, jf.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: aP.map(((PP, AP) => {
          const fP = AP + 1;
          return (0, jf.jsxs)("li", {
            className: Af()("SkyblockDailyRewardTile", {
              Claimed: fP < JP && fP !== RP,
              Today: fP === JP,
              Tomorrow: fP === RP,
              Jackpot: fP === YP
            }),
            children: [(0, jf.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: fP
            }), (0, jf.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, jf.jsx)(Gf.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, wf.c)(PP.dailyRewardCoins)]
            }), PP.dailyRewardItems.map((PP => (0, jf.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, jf.jsx)(Gf.d, {
                itemName: PP.dailyRewardItemName,
                amount: 0
              }), "\xd7", PP.dailyRewardItemAmount]
            }, PP.dailyRewardItemName)))]
          }, fP)
        }))
      })
    }

    function US(PP) {
      let {
        view: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)(), AP = (0, hP.useRef)(null), fP = (0, hP.useRef)(null), [sP, SP] = (0, hP.useState)(null);
      (0, hP.useLayoutEffect)((() => {
        var PP;
        const JP = null === (PP = AP.current) || void 0 === PP ? void 0 : PP.getBoundingClientRect();
        if (JP) {
          var RP, sP;
          const PP = Array.from(null !== (RP = null === (sP = fP.current) || void 0 === sP ? void 0 : sP.children) && void 0 !== RP ? RP : [], (PP => eS(PP.getBoundingClientRect())));
          SP({
            origin: eS(JP),
            target: qS(),
            itemOrigins: PP,
            itemTarget: dS()
          })
        }
      }), []);
      const GP = iP(JP.day),
        lP = function(PP, JP) {
          const [RP, AP] = (0, hP.useState)((() => (0, XJ.b)() ? PP : 0));
          return (0, hP.useEffect)((() => {
            if ((0, XJ.b)()) return;
            const RP = performance.now();
            let fP = 0;
            const sP = SP => {
              const GP = Math.min(Math.max((SP - RP) / JP, 0), 1);
              AP(Math.round(PP * (1 - (1 - GP) ** 3))), GP < 1 && (fP = requestAnimationFrame(sP))
            };
            return fP = requestAnimationFrame(sP), () => {
              cancelAnimationFrame(fP)
            }
          }), [PP, JP]), RP
        }(JP.coins, 450);
      return (0, jf.jsxs)("div", {
        className: Af()("SkyblockDailyReward", {
          Jackpot: JP.day === YP
        }),
        style: {
          "--daily-duration": `${JP.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, jf.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, jf.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, jf.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, jf.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: RP("skyblockGame:dailyRewardTitle")
            }), (0, jf.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: RP("skyblockGame:dailyRewardDay", {
                day: String(JP.day)
              })
            })]
          }), (0, jf.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: AP,
            children: [(0, jf.jsx)(Gf.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, jf.jsxs)("span", {
              children: ["+", (0, wf.c)(lP)]
            })]
          }), JP.items.length > 0 && (0, jf.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: fP,
            children: JP.items.map((PP => (0, jf.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, jf.jsx)(Gf.d, {
                itemName: PP.dailyRewardItemName,
                amount: 0
              }), "\xd7", PP.dailyRewardItemAmount]
            }, PP.dailyRewardItemName)))
          }), (0, jf.jsx)(MS, {
            day: JP.day
          }), (0, jf.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [RP("skyblockGame:dailyRewardComeBack"), (0, jf.jsx)(CS, {
              day: GP
            })]
          })]
        }), null !== sP && (0, jf.jsx)(QS, {
          origin: sP.origin,
          target: sP.target,
          count: JP.flyingCoins
        }), null !== sP && sP.itemOrigins.length === JP.items.length && (0, jf.jsx)(KS, {
          items: JP.items,
          origins: sP.itemOrigins,
          target: sP.itemTarget
        })]
      })
    }
    const tS = (0, hP.memo)((function(PP) {
        let {
          controller: JP
        } = PP;
        const RP = (0, gf.l)(TR, JP.getSnapshot());
        return RP ? (0, jf.jsx)(US, {
          view: RP
        }, RP.token) : null
      })),
      bS = "Gold Coin";

    function VS(PP) {
      return 650 + 220 * PP
    }

    function ES(PP) {
      return {
        "--letter-delay": `${VS(PP)}ms`,
        "--letter-land": `${VS(PP)+300}ms`
      }
    }

    function uS(PP) {
      let {
        letterCount: JP
      } = PP;
      return (0, jf.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, jf.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, jf.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, jf.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: JP
        }, ((PP, JP) => (0, jf.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: ES(JP),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, JP)))]
      })
    }

    function PG(PP) {
      var JP, RP, AP;
      let {
        letter: fP,
        index: sP
      } = PP;
      const {
        t: SP
      } = (0, If.A)(), GP = null !== (JP = null === (RP = fP.items[0]) || void 0 === RP ? void 0 : RP.itemName) && void 0 !== JP ? JP : bS;
      return (0, jf.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: ES(sP),
        children: [(0, jf.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, jf.jsx)(Gf.d, {
            itemName: GP,
            amount: 0
          })
        }), (0, jf.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: SP(fP.reasonKey, null !== (AP = fP.reasonParams) && void 0 !== AP ? AP : void 0)
        }), (0, jf.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [fP.coins > 0 && (0, jf.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, jf.jsx)(Gf.d, {
              itemName: bS,
              amount: 0
            }), "+", (0, wf.c)(fP.coins)]
          }), fP.items.map(((PP, JP) => (0, jf.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, jf.jsx)(Gf.d, {
              itemName: PP.itemName,
              amount: 0
            }), PP.label, " \xd7", PP.amount]
          }, JP)))]
        })]
      })
    }

    function JG(PP) {
      let {
        view: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)();
      return (0, jf.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${JP.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${VS(JP.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, jf.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, jf.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, jf.jsx)(uS, {
              letterCount: JP.letters.length
            }), (0, jf.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: RP("skyblockGame:mailboxTitle")
            })]
          }), (0, jf.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: JP.letters.map(((PP, JP) => (0, jf.jsx)(PG, {
              letter: PP,
              index: JP
            }, JP)))
          }), JP.more > 0 && (0, jf.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: RP("skyblockGame:mailboxMore", {
              count: String(JP.more)
            })
          })]
        })
      })
    }
    const RG = (0, hP.memo)((function(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(WR, JP.getSnapshot());
      return RP ? (0, jf.jsx)(JG, {
        view: RP
      }, RP.token) : null
    }));

    function AG(PP) {
      let {
        controller: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)(), AP = (0, gf.l)(HA, JP.getSnapshot());
      if (null === AP) return null;
      const fP = AP.fullSet ? "empty" === AP.fuelState ? {
        text: RP("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: RP("skyblockGame:magmawardHudFullSet", {
          worn: String(AP.wornCount)
        }),
        tone: "partial"
      };
      return (0, jf.jsx)(sf.f, {
        placement: "statBars",
        children: (0, jf.jsxs)("div", {
          className: Af()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${AP.fuelState}`, {
            "SkyblockMagmawardHud-partial": !AP.fullSet,
            "SkyblockMagmawardHud-armed": AP.fullSet && "empty" !== AP.fuelState
          }),
          children: [null !== AP.flare && (0, jf.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${AP.flare}`
          }, `flare:${AP.flareToken}`), (0, jf.jsx)("div", {
            className: Af()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: AP.setLit
            }),
            children: AP.pieces.map(((PP, JP) => (0, jf.jsx)("div", {
              className: Af()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: PP.worn,
                SkyblockMagmawardPieceJustWorn: PP.justWorn
              }),
              children: (0, jf.jsx)(Gf.d, {
                itemName: PP.itemName,
                amount: 0
              })
            }, `${JP}:${PP.wornToken}`)))
          }, `pieces:${AP.setLitToken}`), (0, jf.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, jf.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, jf.jsxs)("div", {
              className: Af()("SkyblockMagmawardFuelCounter", AP.pulse && `SkyblockMagmawardFuelCounter-${AP.pulse}`),
              children: [(0, jf.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, jf.jsx)(Gf.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, jf.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: AP.fuel
              })]
            }, `counter:${AP.pulseToken}`), "burn" === AP.pulse && (0, jf.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${AP.pulseToken}`)]
          }), fP && (0, jf.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${fP.tone} SmallTextBold`,
            children: fP.text
          })]
        })
      })
    }

    function fG(PP) {
      let {
        controller: JP
      } = PP;
      const {
        t: RP,
        selectedLanguage: AP
      } = (0, If.A)(), fP = (0, gf.l)(nA, JP.getSnapshot());
      return null === fP ? null : (0, jf.jsx)(sf.f, {
        placement: "statBars",
        children: (0, jf.jsxs)("div", {
          className: Af()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: fP.inRange
          }),
          style: {
            "--glowtide-colour": fP.colour
          },
          "aria-label": RP("skyblockGame:glowtideChipLabel"),
          children: [(0, jf.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), fP.inRange ? (0, jf.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: RP("skyblockGame:glowtideChipInRange")
          }, `call:${fP.inRangeToken}`) : (0, jf.jsxs)(jf.Fragment, {
            children: [(0, jf.jsx)("div", {
              ref: JP.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, jf.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: RP("skyblockGame:waypointDistance", {
                distance: nP(fP.distance, AP.code)
              })
            })]
          })]
        })
      })
    }

    function sG(PP) {
      let {
        controller: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)(), AP = (0, gf.l)(TA, JP.getSnapshot());
      return null === AP ? null : (0, jf.jsx)(sf.f, {
        placement: "statBars",
        children: (0, jf.jsxs)("div", {
          className: Af()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: AP.full
          }),
          "aria-label": RP("skyblockGame:glowMeterLabel", {
            fill: String(AP.fill),
            capacity: String(AP.capacity)
          }),
          children: [AP.burst && (0, jf.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${AP.burstToken}`), (0, jf.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, jf.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${AP.ratio})`
              }
            }), AP.gained && (0, jf.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${AP.gainToken}`), AP.full && Array.from({
              length: 5
            }, ((PP, JP) => (0, jf.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, JP)))]
          }), AP.full && AP.rares.map((PP => (0, jf.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, jf.jsx)(Gf.d, {
              itemName: PP,
              amount: 0
            })
          }, PP))), AP.ready && (0, jf.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, jf.jsx)("span", {
              children: RP("skyblockGame:glowMeterReady")
            })
          }, `ready:${AP.fullToken}`)]
        })
      })
    }

    function SG(PP) {
      let {
        controller: JP
      } = PP;
      const {
        t: RP
      } = (0, If.A)(), AP = (0, gf.l)(aA, JP.getSnapshot());
      if (null === AP) return null;
      const fP = "waiting" === AP.phase,
        sP = {
          animationDuration: `${AP.waitMs}ms`,
          animationDelay: -AP.elapsedMs + "ms"
        },
        SP = fP ? void 0 : {
          animationDuration: `${AP.waitMs}ms`
        };
      return (0, jf.jsxs)("div", {
        className: fP ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [fP && (0, jf.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((PP, JP) => (0, jf.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, JP))), (0, jf.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: sP
          }), (0, jf.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, jf.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, jf.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: sP
            })]
          }), (0, jf.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, jf.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: SP,
          children: RP(AP.line)
        }, AP.lineIndex)]
      }, AP.token)
    }

    function GG(PP) {
      let {
        chart: JP,
        showHere: RP,
        className: AP
      } = PP;
      return (0, jf.jsx)("div", {
        className: Af()("SkyblockTideChartGrid", AP, null !== JP.pictureName && "Complete"),
        "aria-hidden": "true",
        children: JP.cells.map(((PP, AP) => {
          const fP = 0 !== (JP.pulseCells & 1 << AP),
            sP = JP.castCell === AP;
          return (0, jf.jsx)("span", {
            className: Af()("SkyblockTideChartCell", `Cell-${PP}`, fP && "Pulse", sP && "Cast", RP && JP.hereCell === AP && "Here")
          }, `${AP}:${fP?`p${JP.pulseToken}`:""}:${sP?`c${JP.castToken}`:""}`)
        }))
      })
    }

    function lG(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(iA, JP.getSnapshot()),
        {
          t: AP
        } = (0, If.A)(),
        fP = RP.chip;
      if (!RP.enabled || null === fP) return null;
      const sP = AP("skyblockGame:tideChartsChipLabel", {
        island: fP.islandName,
        lit: String(fP.lit),
        ink: String(fP.ink)
      });
      return (0, jf.jsx)(sf.f, {
        placement: "statBars",
        children: (0, jf.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Af()("SkyblockTideChartsChip", RP.open && "Open", null !== fP.pictureName && "Complete"),
          "aria-label": sP,
          title: sP,
          onMouseDown: PP => {
            PP.preventDefault()
          },
          onClick: JP.toggle,
          children: [(0, jf.jsx)(GG, {
            chart: fP,
            showHere: !1,
            className: "Mini"
          }), (0, jf.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [fP.lit, "/", fP.ink]
          })]
        })
      })
    }

    function wG(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, gf.l)(iA, JP.getSnapshot()),
        {
          t: AP
        } = (0, If.A)(),
        fP = Tf(),
        sP = RP.card;
      return RP.enabled && null !== sP ? (0, jf.jsx)(Zf.e, {
        show: RP.open,
        close: JP.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, jf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: fP,
          onKeyDown: Df,
          children: [(0, jf.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, jf.jsxs)("div", {
              children: [(0, jf.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: AP("skyblockGame:tideChartsTitle")
              }), (0, jf.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: AP("skyblockGame:tideChartsIntro")
              })]
            }), (0, jf.jsx)(nf.g, {
              padIgnore: !0,
              ariaLabel: AP("skyblockGame:tideChartsClose"),
              onClick: JP.dismiss
            })]
          }), RP.tabs.length > 1 && (0, jf.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": AP("skyblockGame:tideChartsIslands"),
            children: RP.tabs.map((PP => (0, jf.jsx)("button", {
              type: "button",
              className: Af()("SkyblockTideChartsTab", PP.selected && "Selected"),
              "aria-pressed": PP.selected,
              onClick: () => {
                JP.pv(PP.island)
              },
              children: PP.name
            }, PP.island)))
          }), (0, jf.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, jf.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": sP.gridLabel,
              children: (0, jf.jsx)(GG, {
                chart: sP,
                showHere: !0,
                className: "Large"
              })
            }), (0, jf.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, jf.jsx)("h3", {
                children: sP.islandName
              }), (0, jf.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: sP.litText
              }), null === sP.pictureName ? (0, jf.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: AP("skyblockGame:tideChartsPictureHidden")
              }) : (0, jf.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: AP("skyblockGame:tideChartsPictureRevealed", {
                  picture: sP.pictureName
                })
              }, sP.pictureName), (0, jf.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, jf.jsxs)("li", {
                  children: [(0, jf.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), AP("skyblockGame:tideChartsLegendLit")]
                }), (0, jf.jsxs)("li", {
                  children: [(0, jf.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), AP("skyblockGame:tideChartsLegendClear")]
                }), null !== sP.hereCell && (0, jf.jsxs)("li", {
                  children: [(0, jf.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), AP("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, jf.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, jf.jsx)("span", {
                  children: RP.turnsText
                }), (0, jf.jsx)("span", {
                  children: RP.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function IG(PP) {
      var JP;
      let {
        controller: RP
      } = PP;
      const {
        selectedLanguage: AP
      } = (0, If.A)(), fP = AP.code;
      (0, hP.useEffect)((() => {
        RP.setTranslator(((PP, JP) => (0, If.x)(fP, PP, JP)), fP, ((PP, JP) => (0, If.t)(fP, PP, JP)))
      }), [RP, fP]);
      const sP = (0, gf.l)(IP, RP.map.getSnapshot()),
        {
          openInGameMenuName: SP
        } = (0, ff.q)(["openInGameMenuName"]);
      return (0, jf.jsxs)(jf.Fragment, {
        children: [(0, jf.jsx)(cS, {
          controller: RP.quests,
          display: RP.navigation.display
        }), sP.enabled && !SP && (0, jf.jsx)(Xf, {
          controller: RP.navigation
        }), (0, jf.jsx)(vf, {
          controller: RP,
          minimap: sP.enabled && (null === (JP = sP.presentation) || void 0 === JP ? void 0 : JP.minimap) && (0, jf.jsx)(rf, {
            view: sP.presentation.minimap,
            navigation: RP.navigation,
            controller: RP.map
          }),
          children: (0, jf.jsx)(Bf, {
            controller: RP.quests,
            surface: "hud"
          })
        }), (0, jf.jsx)(XS, {
          controller: RP.navigation
        }), (0, jf.jsx)(kS, {
          controller: RP.portalTransit
        }), (0, jf.jsx)(tS, {
          controller: RP.dailyReward
        }), (0, jf.jsx)(RG, {
          controller: RP.mailbox
        }), (0, jf.jsx)(AG, {
          controller: RP.magmaward
        }), (0, jf.jsx)(fG, {
          controller: RP.glowtide
        }), (0, jf.jsx)(ts, {
          controller: RP.passage
        }), (0, jf.jsx)(lG, {
          controller: RP.tideCharts
        }), (0, jf.jsx)(sG, {
          controller: RP.glowMeter
        }), (0, jf.jsx)(SS, {
          controller: RP.reachLog
        }), (0, jf.jsx)(SG, {
          controller: RP.hushWait
        }), (0, jf.jsx)(RS, {
          controller: RP.lampLight
        }), (0, jf.jsx)(of, {
          controller: RP.skills,
          surface: "hud"
        })]
      })
    }

    function gG(PP) {
      let {
        controller: JP
      } = PP;
      return (0, jf.jsxs)(jf.Fragment, {
        children: [(0, jf.jsx)(Of, {
          controller: JP.map,
          navigation: JP.navigation
        }), (0, jf.jsx)(of, {
          controller: JP.skills,
          surface: "menu"
        }), (0, jf.jsx)(Bf, {
          controller: JP.quests,
          surface: "menu"
        }), (0, jf.jsx)(as, {
          controller: JP.dungeons
        }), (0, jf.jsx)(Ws, {
          controller: JP.collections
        }), (0, jf.jsx)(rs, {
          controller: JP.questGraph
        }), (0, jf.jsx)(Fs, {
          controller: JP.forge
        }), (0, jf.jsx)(Ms, {
          controller: JP.smuggler
        }), (0, jf.jsx)(fS, {
          controller: JP.keepersChair,
          lampLight: JP.lampLight
        }), (0, jf.jsx)(iS, {
          controller: JP.reachLog,
          regulars: JP.regulars,
          hiddenWaters: JP.hiddenWaters
        }), (0, jf.jsx)(IS, {
          controller: JP.regulars
        }), (0, jf.jsx)(Vs, {
          controller: JP.passage
        }), (0, jf.jsx)(wG, {
          controller: JP.tideCharts
        }), (0, jf.jsx)(OS, {
          controller: JP.dialogue
        }), (0, jf.jsx)(rS, {
          controller: JP.autographs
        })]
      })
    }
    var jG = RP(40004);
    const vG = FR + QR;

    function yG(PP, JP) {
      const RP = [{
        sound: "rpgKnifeSlice1",
        beat: FR,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: FR,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: FR,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: FR,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: FR,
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
        pv: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: vG + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        pv: !0,
        beat: vG + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: vG + 60,
        lead: 180,
        volume: .5 + .06 * PP,
        rate: .82 + .07 * PP
      }];
      return PP >= 4 && RP.push({
        sound: "exp_levelup",
        beat: vG + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), JP && RP.push({
        sound: "trumpetFlare",
        beat: vG + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), RP.push({
        sound: "harp_pling",
        beat: kR,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), RP
    }
    class zG {
      constructor(PP) {
        this.deps = PP, this.pending = new Map, this.localHook = null
      }
      hookWaiting(PP, JP) {
        this.pending.delete(PP);
        const RP = this.deps.now();
        if (null === JP) {
          var AP;
          if ((null === (AP = this.localHook) || void 0 === AP ? void 0 : AP.hookId) === PP) {
            const PP = RP >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(PP)
          }
          return
        }
        const fP = RP + JP;
        this.settle(PP, fP) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(PP, {
          untilMs: RP + 1e3,
          biteAtMs: fP
        }))
      }
      getLocalHook() {
        var PP, JP;
        return null !== (PP = null === (JP = this.localHook) || void 0 === JP ? void 0 : JP.hookId) && void 0 !== PP ? PP : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const PP = this.deps.now();
        for (const [JP, {
            untilMs: RP,
            biteAtMs: AP
          }] of this.pending)(this.settle(JP, AP) || PP > RP) && this.pending.delete(JP)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(PP, JP) {
        const RP = this.deps.getLineOwner(PP);
        if (null === RP) return !1;
        if (!this.deps.isLocalPlayer(RP)) return !0;
        if (this.localHook = {
            hookId: PP,
            biteAtMs: JP
          }, !this.deps.isHushWaiting()) {
          const [JP, RP] = this.deps.getHookPosition(PP);
          this.deps.onCastLanded(JP, RP)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var pG = RP(3587);
    const xG = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      LG = {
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
    class HG {
      constructor(PP) {
        this.deps = PP, this.tell = null
      }
      receiveTell(PP) {
        let {
          biteTellTier: JP
        } = PP;
        this.tell = {
          tier: JP,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(PP) {
        const JP = this.tell;
        if (this.tell = null, !PP) return;
        const RP = null !== JP && this.deps.now() - JP.atMs <= 3e3 ? JP.tier : 0;
        this.deps.vibrate(xG[RP])
      }
      burstAtHook() {
        const PP = this.tell,
          JP = this.deps.getLocalHookPosition();
        null === PP || PP.burst || null === JP || (PP.burst = !0, this.deps.playParticles(function(PP, JP) {
          let [RP, AP, fP] = JP;
          const {
            count: sP,
            rise: SP,
            colour: GP
          } = LG[PP], [lP, wP, IP] = GP;
          return {
            texture: "glint",
            pos1: [RP - .3, AP, fP - .3],
            pos2: [RP + .3, AP + .2, fP + .3],
            dir1: [-.6, SP, -.6],
            dir2: [.6, 1.4 * SP, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: sP,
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
              minColor: [lP, wP, IP, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [lP, wP, IP, 0],
              maxColor: [lP, wP, IP, 0]
            }],
            blendMode: pG.g.Add,
            hideDist: 48
          }
        }(PP.tier, JP)))
      }
    }
    var ZG = RP(1486),
      nG = RP(2412),
      DG = RP(36),
      TG = RP(42657),
      hG = RP(898);
    const aG = hG.d.nx * hG.d.playerEyeToHeightRatio;
    class YG {
      constructor(PP) {
        this.host = PP, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Xg(PP) {
        this.lava = PP, this.nextUpdateAt = 0
      }
      cg() {
        var PP;
        const JP = this.host.now();
        if (JP < this.nextUpdateAt) return;
        this.nextUpdateAt = JP + 250;
        const RP = this.host.playerPosition(),
          AP = RP && this.findNearest([RP[0], RP[1] + aG, RP[2]]);
        if (!AP || AP.distance >= 40) return void this.stop();
        const fP = .5 * Math.min(1, (40 - AP.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(fP) : this.loop = this.host.play("lavaFlow", fP, AP.position, 40 + aG, 9, !0), null === (PP = this.loop) || void 0 === PP || PP.setPosition(AP.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var PP;
        null === (PP = this.loop) || void 0 === PP || PP.stop(), this.loop = null
      }
      findNearest(PP) {
        let JP = -1,
          RP = 1 / 0;
        for (let AP = 0; AP < this.lava.length; AP += 3) {
          const fP = this.lava[AP] - PP[0],
            sP = this.lava[AP + 1] - PP[1],
            SP = this.lava[AP + 2] - PP[2],
            GP = fP * fP + sP * sP + SP * SP;
          GP < RP && (RP = GP, JP = AP)
        }
        return JP < 0 ? null : {
          position: [this.lava[JP], this.lava[JP + 1], this.lava[JP + 2]],
          distance: Math.sqrt(RP)
        }
      }
    }
    var iG = RP(2532),
      WG = RP(42664);
    const mG = {
      "Grey Portal": "Gray"
    };
    for (const FG of jP.id) mG[`${FG} Portal`] = FG;
    const OG = Object.keys(mG),
      rG = Object.fromEntries(OG.map((PP => [PP, (0, jP._)(jP.M[`${(0,jP.Xe)(mG[PP])}Team`])])));
    Object.fromEntries(OG.map((PP => [PP, jP.M[`${(0,jP.Xe)(mG[PP])}UiText`]])));
    class XG {
      constructor(PP, JP) {
        this.presentation = PP, this.portal = JP, this.unlocked = void 0
      }
      Xg(PP) {
        const JP = !1 === this.unlocked && PP;
        this.unlocked = PP, this.cg();
        const {
          min: RP,
          max: AP,
          unlockedBlock: fP
        } = this.portal;
        if (JP && this.presentation.hasChunk(...RP)) {
          const [PP, JP, sP] = rG[fP];
          this.presentation.playParticles({
            pos1: [...RP],
            pos2: AP.map((PP => PP + 1)),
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
              minColor: [PP, JP, sP, 1],
              maxColor: [Math.min(255, PP + 55), Math.min(255, JP + 55), Math.min(255, sP + 90), 1]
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
      cg() {
        var PP;
        const JP = this.unlocked ? this.portal.unlockedBlock : null !== (PP = this.portal.lockedBlock) && void 0 !== PP ? PP : "Light Gray Portal",
          {
            min: RP,
            max: AP
          } = this.portal;
        for (let fP = RP[0]; fP <= AP[0]; fP++)
          for (let PP = RP[1]; PP <= AP[1]; PP++)
            for (let sP = RP[2]; sP <= AP[2]; sP++) this.presentation.hasChunk(fP, PP, sP) && this.presentation.JH(fP, PP, sP) !== JP && this.presentation.Vp(fP, PP, sP, JP)
      }
    }
    var oG = RP(42530);
    RP(42512);
    const NG = {
        farming_1: {
          raises: PP => "NPC" === PP.type && "chef" === PP.variation,
          rise: .4
        },
        fishing_1: {
          raises: PP => "Draugr Warper" === PP.type,
          rise: .4
        }
      },
      cG = (PP, JP, RP, AP) => {
        let {
          localPlayerId: sP
        } = AP;
        const SP = new Jf({
          translate: (PP, JP) => (0, If.x)(ZG.g.get().getCurrentLanguageCode(), PP, JP),
          translateWithIcons: (PP, JP) => (0, If.t)(ZG.g.get().getCurrentLanguageCode(), PP, JP),
          setMenuOpen: PP => {
            PP ? (0, MP.E)() : (0, MP.q)()
          },
          dismissMenu: MP.s,
          publishSkills: PP => {
            UP.m.lg(KJ, PP, !0)
          },
          publishQuests: PP => {
            UP.m.lg(MJ, PP, !0)
          },
          publishQuestNotification: PP => {
            UP.m.lg(UJ, PP, !0)
          },
          publishDungeons: PP => {
            UP.m.lg(VJ, PP, !0)
          },
          publishCollections: PP => {
            UP.m.lg(LR, PP, !0)
          },
          publishMap: PP => {
            UP.m.lg(IP, PP, !0)
          },
          publishHud: PP => {
            UP.m.lg(EA, PP, !0)
          },
          publishPortalTransit: PP => {
            UP.m.lg(ZR, PP, !0)
          },
          isLoadingScreenUp: () => ff.e.get("loadingOverlayVisible"),
          publishDailyReward: PP => {
            UP.m.lg(TR, PP, !0)
          },
          publishMailbox: PP => {
            UP.m.lg(WR, PP, !0)
          },
          publishQuestGraph: PP => {
            UP.m.lg(OR, PP, !0)
          },
          publishForge: PP => {
            UP.m.lg(ER, PP, !0)
          },
          publishSmuggler: PP => {
            UP.m.lg(JA, PP, !0)
          },
          publishKeepersChair: PP => {
            UP.m.lg(wA, PP, !0)
          },
          publishReachLog: PP => {
            UP.m.lg(gA, PP, !0)
          },
          publishLampLight: PP => {
            UP.m.lg(xA, PP, !0)
          },
          publishMagmaward: PP => {
            UP.m.lg(HA, PP, !0)
          },
          publishGlowtide: PP => {
            UP.m.lg(nA, PP, !0)
          },
          publishGlowMeter: PP => {
            UP.m.lg(TA, PP, !0)
          },
          publishHushWait: PP => {
            UP.m.lg(aA, PP, !0)
          },
          publishPassage: PP => {
            UP.m.lg(fA, PP, !0)
          },
          publishTideCharts: PP => {
            UP.m.lg(iA, PP, !0)
          },
          publishRegulars: PP => {
            UP.m.lg(cA, PP, !0)
          },
          publishHiddenWaters: PP => {
            UP.m.lg(dA, PP, !0)
          },
          publishDialogue: PP => {
            UP.m.lg(BA, PP, !0)
          },
          publishAutographs: PP => {
            UP.m.lg(tA, PP, !0)
          },
          onDailyRewardStarted: PP => {
            OP.playSound(sP, PP.day === YP ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (PP, JP) => {
            OP.playSound(sP, "exp_collect", .35, 1 + .6 * PP / (JP - 1)), UP.m.lg(hR, PP === JP - 1)
          },
          onDailyRewardItemLanded: PP => {
            OP.playSound(sP, "pickUp", .6, 1 + .15 * PP)
          },
          onMailboxStarted: () => {
            OP.playSound(sP, "rpgMetalClick", .6, 1), OP.playSound(sP, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            OP.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: DG.j,
          requestTracking: PP => {
            OP.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: PP
            })
          },
          requestDungeonEnter: (PP, JP) => {
            OP.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: PP,
              dungeonEnterDifficulty: JP
            })
          },
          requestQuestJump: PP => {
            OP.sendMessageToServer(XP, {
              devQuestsAction: "jump",
              devQuestsQuestId: PP
            })
          },
          requestQuestArrive: (PP, JP) => {
            OP.sendMessageToServer(XP, {
              devQuestsAction: "arrive",
              devQuestsQuestId: PP,
              devQuestsCompletes: JP
            })
          },
          requestForge: PP => {
            let {
              blade: JP,
              guard: RP,
              handle: AP
            } = PP;
            OP.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: JP,
              forgeGuard: RP,
              forgeHandle: AP
            })
          },
          requestDialogue: () => {
            OP.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (PP, JP) => {
            OP.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: PP,
              smugglerSlot: JP
            })
          },
          requestKeepersChairAim: PP => {
            OP.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: PP
            })
          },
          requestReachLogOpen: () => {
            OP.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: PP => {
            OP.sendMessageToServer("skyblockLampLightCommand", PP)
          },
          requestTravel: PP => {
            OP.sendMessageToServer("skyblockMapTravel", PP)
          }
        });
        let GP, lP, wP, gP, vP, yP, HP, ZP, nP, DP, aP, iP, mP, OP, rP = null;
        const oP = NG[null !== RP && void 0 !== RP ? RP : ""],
          kP = (PP, JP) => {
            null !== oP && void 0 !== oP && oP.raises(JP) && OP.setNametagOffset(PP, oP.rise)
          },
          dP = new HG({
            getLocalHookPosition: () => {
              const PP = KP.getLocalHook();
              return null !== PP && OP.checkValid(PP) ? OP.YH(PP) : null
            },
            playParticles: PP => {
              OP.playParticleEffect(PP)
            },
            vibrate: PP => {
              tP.h.play("fishBite", PP)
            },
            now: () => performance.now()
          }),
          KP = new zG({
            getLineOwner: PP => OP.checkValid(PP) ? OP.getLineOwner(PP) : null,
            isLocalPlayer: PP => OP.isLocalPlayer(PP),
            getHookPosition: PP => {
              const [JP, , RP] = OP.YH(PP);
              return [JP, RP]
            },
            isHushWaiting: () => {
              var PP;
              return "waiting" === (null === (PP = SP.hushWait.getSnapshot()) || void 0 === PP ? void 0 : PP.phase)
            },
            onCastLanded: (PP, JP) => {
              SP.tideCharts.castLanded(PP, JP)
            },
            onLocalHookSettled: () => {
              dP.onLocalHookSettled()
            },
            onLocalWaitEnded: PP => {
              dP.onLocalWaitEnded(PP)
            },
            now: () => performance.now()
          }),
          bP = new YG({
            now: () => performance.now(),
            playerPosition: () => OP.checkValid(sP) ? OP.YH(sP) : null,
            play: (PP, JP, RP, AP, fP, SP) => OP.playSound(sP, PP, JP, 1, {
              aJ: RP,
              maxHearDist: AP,
              refDistance: fP
            }, SP)
          }),
          VP = new Map;
        let EP;
        return {
          plugins: {
            lavaParticles: (0, CP.e)(sP, (() => !bP.listsLava))
          },
          onCreate: PP => {
            OP = PP, rP = new WG.SkyblockEntityFacing(PP, oP ? kP : null), SP.portalTransit.resumeArrival(null !== RP && void 0 !== RP ? RP : null), (null !== RP && void 0 !== RP ? RP : fP) === fP && (EP = UP.m.subscribe("toggleMenu", (PP => {
              "inventory|Workbench" === PP && "cross_to_hub" === SP.quests.getTrackedQuestId() && OP.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [AP, fP] of Object.entries(null !== (JP = NP[null !== RP && void 0 !== RP ? RP : ""]) && void 0 !== JP ? JP : {})) {
              var JP;
              VP.set(AP, new XG({
                hasChunk: (JP, RP, AP) => PP.isBlockInLoadedChunk(JP, RP, AP),
                JH: (JP, RP, AP) => PP.blockIdToBlockName(PP.getBlockId(JP, RP, AP)),
                Vp: (JP, RP, AP, fP) => {
                  PP.Vp(JP, RP, AP, fP)
                },
                playParticles: JP => {
                  PP.playParticleEffect(JP)
                }
              }, fP))
            }
            mP = (0, iG.g)((PP => (0, YJ.g)(PP) ? (0, YJ.e)(PP) : null)), SP.resolveItemName = (JP, RP) => {
              const AP = PP.getItemStat(sP, JP, "displayName");
              return AP && "object" === typeof AP && "translationKey" in AP ? RP(AP.translationKey, (0, If.q)(AP.params, nG.b.shown)) : "string" === typeof AP ? RP(AP) : JP
            }, SP.quests.notifications.onShown = PP => {
              "quest" === PP ? OP.playSound(sP, "magicAccent1", 1, 1) : "skillLevel" === PP ? OP.playSound(sP, "magicAccent1", 1, .6) : "landmark" === PP ? OP.playSound(sP, "trumpetFlare", 1, .6) : "npcNote" === PP ? OP.playSound(sP, "magicAccent2", .8, 1.1) : "started" === PP ? OP.playSound(sP, (0, jG.h)("bigDrumSwish"), 1, 1) : OP.playSound(sP, (0, jG.h)("rpgHandleSmallLeather"), 1, 1)
            }, SP.forge.onPartSelected = () => {
              OP.playSound(sP, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, SP.forge.onOpened = () => {
              ! function(PP) {
                PP.preloadSounds(yG(4, !0).map((PP => PP.sound)))
              }(PP)
            }, SP.forge.onForgeStarted = (JP, RP, AP) => function(PP, JP, RP, AP, fP) {
              const sP = [],
                SP = [],
                GP = RP => {
                  const AP = PP.playSound(JP, RP.pv ? (0, jG.h)(RP.sound) : RP.sound, RP.volume, RP.rate);
                  AP && (SP.push(AP), void 0 !== RP.cutAfter && sP.push(setTimeout((() => {
                    AP.fade(AP.getVolume(), 0, 300)
                  }), RP.cutAfter)))
                };
              for (const lP of yG(RP, AP)) fP ? sP.push(setTimeout((() => {
                GP(lP)
              }), Math.max(0, lP.beat - lP.lead / lP.rate))) : lP.beat !== FR && "magicAccent2" !== lP.sound && "trumpetFlare" !== lP.sound || GP(lP);
              return () => {
                for (const PP of sP) clearTimeout(PP);
                for (const PP of SP) PP.fade(PP.getVolume(), 0, 120)
              }
            }(PP, sP, JP, RP, AP), SP.smuggler.onBought = () => {
              (0, TG.b)(OP, sP)
            }, SP.compass.register(new zP(SP.map, !0)), SP.compass.register(new zP(SP.map, !1)), SP.compass.register(new xP(SP.map)), SP.compass.register(new LP((() => SP.quests.getSnapshot().compassTarget)));
            for (const RP of ["enemy", "npc"]) SP.compass.register(new pP(SP.map, RP, (JP => PP.checkValid(JP) ? PP.YH(JP) : void 0), (JP => PP.isAlive(JP))))
          },
          onAfterRender: (PP, JP) => {
            const RP = OP.checkValid(sP) ? OP.YH(sP) : null;
            SP.navigation.afterRender(RP, performance.now(), JP), SP.glowtide.afterRender(RP, JP.cameraHeading), SP.tideCharts.afterRender(RP), KP.afterRender()
          },
          onClose: () => {
            var PP, JP, RP, AP, fP, sP, IP, jP, yP, zP, pP, xP, LP, TP, hP;
            EP && UP.m.unsubscribe(EP), null === (PP = mP) || void 0 === PP || PP(), bP.dispose(), null === (JP = rP) || void 0 === JP || JP.dispose(), KP.dispose(), SP.dispose(), null === (RP = GP) || void 0 === RP || RP(), null === (AP = lP) || void 0 === AP || AP(), null === (fP = wP) || void 0 === fP || fP(), null === (sP = gP) || void 0 === sP || sP(), null === (IP = vP) || void 0 === IP || IP(), null === (jP = HP) || void 0 === jP || jP(), null === (yP = undefined) || void 0 === yP || yP(), null === (zP = ZP) || void 0 === zP || zP(), null === (pP = nP) || void 0 === pP || pP(), null === (xP = DP) || void 0 === xP || xP(), null === (LP = aP) || void 0 === LP || LP(), null === (TP = undefined) || void 0 === TP || TP(), null === (hP = iP) || void 0 === hP || hP()
          },
          onPlayerChangeBlock: (PP, JP, AP, fP, GP, lP) => {
            if (PP === sP && "Air" === lP) {
              const PP = OP.getClientOption(sP, "creative");
              SP.skills.predictBlock([JP, AP, fP], GP, PP);
              const lP = function(PP, JP) {
                  if ("hub" === JP || "farming_1" === JP || "mining_1" === JP) return !qP.has(PP) || "hub" !== JP && "mining_1" !== JP ? Object.hasOwn(FP, PP) ? FP[PP] : void 0 : cP
                }(GP, RP),
                wP = ("hub" === RP || "mining_1" === RP) && (jP.Wd.some((PP => PP === GP)) || Object.hasOwn(eP, GP) || "mining_1" === RP && "Block of Coal" === GP);
              PP || void 0 === lP && !wP || OP.Vp(JP, AP, fP, null !== lP && void 0 !== lP ? lP : cP)
            }
          },
          onPlayerAttackEntity: (PP, JP) => {
            if (PP !== sP || "Player" !== OP.getEntityType(JP)) return;
            const [RP, AP, fP] = OP.YH(JP);
            OP.burstParticlePreset("critical", [RP, AP + 1, fP], 10)
          },
          onChangeBlockFail: PP => {
            for (const {
                Ds: JP
              }
              of PP) SP.skills.rejectBlock(JP)
          },
          onReceivedMessageFromServer: (PP, JP) => {
            if ("skyblockGatedPortal" === PP) {
              var RP;
              const [PP, AP] = JP;
              return void(null === (RP = VP.get(PP)) || void 0 === RP || RP.Xg(AP))
            }
            if ("skyblockDailyReward" === PP) return void SP.dailyReward.Xg(JP);
            if ("skyblockMailbox" === PP) return void SP.mailbox.Xg(JP);
            if ("skyblockPortalTransit" === PP) return void SP.portalTransit.Xg(JP);
            if ("skyblockLava" === PP) return void bP.Xg(JP);
            if ("skyblockForge" === PP) return void SP.forge.Xg(JP);
            if ("skyblockMagmaward" === PP) return void SP.magmaward.Xg(JP);
            if ("skyblockGlowtide" === PP) return void SP.glowtide.Xg(JP);
            if ("skyblockGlowMeter" === PP) return void SP.glowMeter.Xg(JP);
            if ("skyblockHushWait" === PP) return void SP.hushWait.Xg(JP);
            if ("skyblockPassage" === PP) {
              const PP = JP;
              return SP.passage.Xg(PP), SP.reachLog.receivePassagePhase(PP.passagePhase), DP ??= (0, TP.B)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: SP.passage.show
              }), void SP.keepersChair.receivePassage({
                keepersChairPassagePhase: PP.passagePhase,
                keepersChairPassageNextPhase: PP.passageNextPhase,
                keepersChairPassageTurnsInMs: PP.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === PP) {
              const PP = JP;
              return SP.tideCharts.Xg(PP), void(PP.tideCharts.length > 0 && (aP ??= (0, TP.B)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: SP.tideCharts.show
              })))
            }
            if (PP === BP.x) {
              var AP;
              const {
                hookId: PP,
                waiting: RP
              } = JP;
              return void KP.hookWaiting(PP, null !== (AP = null === RP || void 0 === RP ? void 0 : RP.remainingMs) && void 0 !== AP ? AP : null)
            }
            if ("skyblockBiteTell" === PP) return void dP.receiveTell(JP);
            if ("skyblockSmuggler" === PP) return void SP.smuggler.Xg(JP);
            if ("skyblockKeepersChair" === PP) return SP.keepersChair.Xg(JP), void SP.lampLight.setAtChair(SP.keepersChair.isAtChair());
            if ("skyblockLampLight" === PP) {
              const PP = JP;
              var fP;
              if (SP.lampLight.Xg(PP), PP.lampLightReleasing) nP ??= (0, TP.B)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  SP.lampLight.setRelease(!1)
                }
              });
              else null === (fP = nP) || void 0 === fP || fP(), nP = void 0;
              return
            }
            if ("skyblockRegulars" === PP) return void SP.regulars.Xg(JP);
            if ("skyblockHiddenWaters" === PP) return void SP.hiddenWaters.Xg(JP);
            if ("skyblockReachLog" === PP) return SP.reachLog.Xg(JP), void(ZP ??= (0, TP.B)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: vA
              },
              onClick: SP.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === PP) {
              for (const [PP, RP, AP, fP] of JP) OP.Vp(PP, RP, AP, fP);
              return
            }
            if ("skyblockHud" === PP) SP.receiveHud(JP);
            else if ("skyblockMap" === PP) SP.map.Xg(JP);
            else if (PP === QP.d) SP.skills.Xg(JP);
            else if (PP === WP && "dialogue" === JP.kind) SP.dialogue.Xg(JP);
            else if (PP === WP) SP.quests.Xg(JP);
            else if ("skyblockDungeons" === PP) SP.dungeons.Xg(JP);
            else if ("sbCollections" === PP) SP.collections.Xg(JP);
            else if ("skyblockQuestGraph" === PP) SP.questGraph.Xg(JP);
            else {
              if ("skyblockAutographs" !== PP) return;
              SP.autographs.Xg(JP)
            }
            if (!lP && SP.map.getSnapshot().enabled) {
              const PP = (0, TP.B)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: SP.map.show
                }),
                JP = (0, MP.O)(SP.map.show);
              lP = () => {
                PP(), JP()
              }
            }!wP && SP.skills.getSnapshot().enabled && (wP = (0, TP.B)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: SP.skills.show
            })), !HP && SP.collections.getSnapshot().enabled && (HP = (0, TP.B)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: SP.collections.show
            })), !gP && SP.quests.getSnapshot().enabled && (gP = (0, TP.B)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: SP.quests.show
            })), !iP && SP.autographs.getSnapshot().enabled && (iP = (0, TP.B)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: SP.autographs.show
            }));
            const sP = SP.dungeons.getSnapshot().enabled;
            var IP;
            (wP || gP || sP) && yP !== sP && (yP = sP, null === (IP = vP) || void 0 === IP || IP(), vP = (0, TP.B)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: oG
              },
              disabled: !sP,
              panel: !0,
              onClick: SP.dungeons.show
            }));
            GP || (GP = (0, MP.R)((0, hP.createElement)(IG, {
              controller: SP
            }), {
              content: (0, hP.createElement)(gG, {
                controller: SP
              }),
              onClose: SP.close
            }))
          },
          cg: () => {
            var PP;
            for (const JP of VP.values()) JP.cg();
            bP.cg(), null === (PP = rP) || void 0 === PP || PP.cg(), SP.skills.cg(), SP.quests.cg(), SP.dailyReward.cg(), SP.mailbox.cg(), SP.map.cg()
          }
        }
      }
  },
  42472: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      d: () => fP
    });
    var AP = RP(457);
    const fP = (0, AP.Ob)([0, 0, -1]),
      sP = [{
        name: "S",
        bearing: (0, AP.Ob)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, AP.Ob)([-1, 0, 0])
      }, {
        name: "N",
        bearing: fP
      }, {
        name: "W",
        bearing: (0, AP.Ob)([1, 0, 0])
      }]
  },
  42465: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      f: () => sP
    });
    var AP = RP(42472);

    function fP(PP, JP, RP) {
      return [100 * (RP.mapMaxX - PP) / (RP.mapMaxX - RP.mapMinX), 100 * (JP - RP.mapMinZ) / (RP.mapMaxZ - RP.mapMinZ)]
    }

    function sP(PP, JP, RP, sP) {
      const [SP, GP] = fP(PP, JP, sP), lP = AP.d - RP;
      return {
        rotation: lP,
        transform: `rotate(${lP}rad) translate(-${SP}%, -${GP}%)`
      }
    }
  },
  42481: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => BP
    });
    var AP = RP(940),
      fP = RP(115),
      sP = RP(3587),
      SP = RP(41715),
      GP = RP(42490),
      lP = RP(898),
      wP = RP(40004),
      IP = RP(23);
    const gP = [.5, .75],
      jP = [.9, 1.1],
      vP = lP.d.nx * lP.d.playerEyeToHeightRatio;
    class yP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pP;
        this.localPlayerId = PP, this.ambientLoops = JP, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          aJ: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var PP, JP;
          null === (PP = this.loops[0]) || void 0 === PP || PP.setRelativeVolume(this.levels[0]), null === (JP = this.loops[1]) || void 0 === JP || JP.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(PP, JP, RP) {
        HP(this.ear, PP[0], PP[1] + vP, PP[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - JP, .001)), this.upStretch = Math.max(1, 9 / Math.max(RP + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(PP, JP, RP, AP) {
        if (!this.loopsOn) return;
        const fP = this.earSq(PP + .5, JP + 1, RP + .5);
        fP < this.nearestSq && (this.nearestSq = fP, HP(this.nearest, PP + .5, JP + 1, RP + .5), HP(this.nearestCell, PP, JP, RP), this.nearestId = AP)
      }
      endSweep(PP, JP, RP) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && xP(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < xP(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), LP(this.secondCell, this.firstCell), this.secondId = this.firstId, LP(this.second, this.placed[1])), this.place(PP, 0, this.nearest), LP(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(PP, JP, RP) ? this.place(PP, 1, this.second) : this.stopLoop(1))
      }
      pop(PP, JP) {
        var RP;
        if (xP(JP[0], JP[1], JP[2], this.ear) > 36) return;
        const AP = (0, wP.h)("lavaPop");
        AP && (LP(this.popAt, JP), null === (RP = PP.playSound(this.localPlayerId, AP, ZP(gP), ZP(jP), this.popSettings)) || void 0 === RP || RP.setPannerAttr(zP))
      }
      loopAt(PP) {
        return this.loops[PP] ? this.placed[PP] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (IP.m.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (IP.m.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(PP, JP, RP) {
        let {
          xs: AP,
          ys: fP,
          zs: sP,
          blockIds: SP
        } = JP, GP = -1, lP = 81;
        for (let zP = 0; zP < RP; zP++) {
          const PP = AP[zP] + .5,
            JP = fP[zP] + 1,
            RP = sP[zP] + .5;
          if (xP(PP, JP, RP, this.nearest) < 25) continue;
          const SP = this.earSq(PP, JP, RP);
          SP < lP && (lP = SP, GP = zP)
        }
        const [wP, IP, gP] = this.secondCell, [jP, vP, yP] = this.second;
        return !!(this.loops[1] && PP.getBlockId(wP, IP, gP) === this.secondId && 0 === PP.getBlockId(wP, IP + 1, gP) && xP(jP, vP, yP, this.nearest) >= 25 && Math.sqrt(this.earSq(jP, vP, yP)) < Math.min(9, Math.sqrt(lP) + 2)) || !(GP < 0) && (HP(this.secondCell, AP[GP], fP[GP], sP[GP]), this.secondId = SP[GP], HP(this.second, AP[GP] + .5, fP[GP] + 1, sP[GP] + .5), !0)
      }
      place(PP, JP, RP) {
        const AP = Math.sqrt(this.earSq(RP[0], RP[1], RP[2])),
          fP = Math.max(0, Math.min(1, (9 - AP) / 5)),
          sP = Math.sqrt(xP(RP[0], RP[1] + vP, RP[2], this.ear)),
          SP = .6 * fP * Math.min(1, 4 / sP);
        LP(this.placed[JP], RP);
        const GP = this.loops[JP];
        GP ? Math.abs(SP - this.levels[JP]) > .002 && (this.levels[JP] = SP, GP.setRelativeVolume(SP)) : (this.levels[JP] = SP, this.loops[JP] = PP.playSound(this.localPlayerId, "lavaNear", SP, 1, void 0, !0), this.volumeWatch ??= IP.m.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= IP.m.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(PP, JP, RP) {
        const AP = JP - this.ear[1];
        return (PP - this.ear[0]) ** 2 + (AP * (AP > 0 ? this.upStretch : this.downStretch)) ** 2 + (RP - this.ear[2]) ** 2
      }
      stopLoop(PP) {
        var JP;
        null === (JP = this.loops[PP]) || void 0 === JP || JP.stop(), this.loops[PP] = null
      }
    }
    const zP = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function pP() {
      return !0
    }

    function xP(PP, JP, RP, AP) {
      return (PP - AP[0]) ** 2 + (JP - AP[1]) ** 2 + (RP - AP[2]) ** 2
    }

    function LP(PP, JP) {
      PP[0] = JP[0], PP[1] = JP[1], PP[2] = JP[2]
    }

    function HP(PP, JP, RP, AP) {
      PP[0] = JP, PP[1] = RP, PP[2] = AP
    }

    function ZP(PP) {
      let [JP, RP] = PP;
      return JP + Math.random() * (RP - JP)
    }
    const nP = 17,
      DP = Math.ceil(4.25),
      TP = 64,
      hP = 6 - .3 * Math.SQRT2,
      aP = {
        colours: [
          [255, 205, 95],
          [255, 120, 35]
        ],
        alpha: 1,
        size: [.05, .09],
        life: [1.2, 2.2],
        power: [.5, 1],
        lift: -.1,
        spread: .3,
        count: 1,
        blendMode: sP.g.Add,
        soft: !1
      },
      YP = {
        colours: [
          [255, 185, 60],
          [255, 85, 20]
        ],
        alpha: 1,
        size: [.06, .11],
        life: [.45, .8],
        power: [1.6, 2.6],
        lift: -9,
        spread: .55,
        count: 6,
        blendMode: sP.g.Add,
        soft: !1
      },
      iP = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: [.35, .5],
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: sP.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      WP = {
        ...iP,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      mP = [.45, 0, .45],
      OP = [.04, 0, .04],
      rP = [.08, 0, .08],
      XP = [.35, 0, .35];

    function oP(PP, JP) {
      return Math.ceil((JP * PP.life[1] + 1) * PP.count)
    }
    const NP = oP(aP, 4),
      cP = oP(YP, .5),
      FP = oP(iP, .5),
      kP = oP(WP, .6);

    function qP(PP, JP, RP, AP, fP, sP, SP) {
      PP.xs[JP] = RP, PP.ys[JP] = AP, PP.zs[JP] = fP, PP.blockIds[JP] = sP, PP.surfaceYs[JP] = SP
    }

    function eP() {
      return {
        xs: new Int32Array(TP),
        ys: new Int32Array(TP),
        zs: new Int32Array(TP),
        blockIds: new Uint16Array(TP),
        surfaceYs: new Float32Array(TP)
      }
    }
    class dP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = PP, this.sounds = JP, this.lava = new Uint8Array(65536), this.fluidColumn = (0, SP.v)(), this.embers = new GP.i(aP, NP, mP), this.pops = new GP.i(YP, cP, OP), this.popSmoke = new GP.i(iP, FP, rP), this.smoke = new GP.i(WP, kP, XP), this.live = eP(), this.count = 0, this.next = eP(), this.seen = 0, this.nearLive = eP(), this.nearCount = 0, this.nearNext = eP(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(DP * nP), this.heights = new Int32Array(DP * nP), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const RP of (0, SP.p)("lava")) this.lava[RP] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(PP, JP) {
        this.frame++;
        const RP = PP.particlesEnabled();
        if (RP || this.sounds) {
          if (this.band < 4) this.sweepBand(PP);
          else {
            const JP = performance.now();
            if (JP - this.lastSweepMs >= 500) {
              const RP = PP.getPositionView(this.localPlayerId);
              if (!RP) return void this.reset();
              this.lastSweepMs = JP, this.startSweep(RP), this.sweepBand(PP)
            }
          }
          this.emit(PP, Math.min(JP, 250) / 1e3, RP)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var PP;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (PP = this.sounds) || void 0 === PP || PP.stop()
      }
      startSweep(PP) {
        var JP;
        this.x0 = Math.floor(PP[0]) - 8, this.y0 = Math.floor(PP[1]) - 5, this.z0 = Math.floor(PP[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = PP[0], this.ear[1] = PP[1] + vP, this.ear[2] = PP[2], this.feetY = PP[1], this.band = 0, null === (JP = this.sounds) || void 0 === JP || JP.beginSweep(PP, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(PP) {
        const {
          ids: JP,
          heights: RP,
          next: AP,
          nearNext: fP,
          ear: sP,
          x0: GP,
          y0: lP
        } = this, wP = this.z0 + this.band * DP, IP = Math.min(wP + DP, this.z0 + nP), gP = (IP - wP) * nP;
        PP.readColumnTops(GP, wP, GP + nP, IP, lP, lP + 5 + 3 + 1, this.lava, JP, RP);
        const jP = PP.drawsLoweredFluidTops();
        for (let zP = 0; zP < gP; zP++) {
          var vP;
          const lP = JP[zP];
          if (0 === lP) continue;
          const IP = GP + zP % nP,
            gP = RP[zP],
            yP = wP + Math.floor(zP / nP);
          if (!PP.isBlockInLoadedChunk(IP, gP + 1, yP) || 0 !== PP.getBlockId(IP, gP + 1, yP)) continue;
          null === (vP = this.sounds) || void 0 === vP || vP.offer(IP, gP, yP, lP), this.seen++;
          const pP = this.seen <= TP ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            xP = gP + 1 - (jP ? (this.fluidColumn[lP] & SP.d) / 16 : 0);
          pP < TP && qP(AP, pP, IP, gP, yP, lP, xP);
          const LP = IP + .5 - sP[0],
            HP = yP + .5 - sP[2],
            ZP = Math.max(Math.abs(xP - sP[1]), Math.abs(xP - this.feetY));
          if (LP * LP + ZP * ZP + HP * HP <= hP * hP) {
            this.nearSeen++;
            const PP = this.nearSeen <= TP ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            PP < TP && qP(fP, PP, IP, gP, yP, lP, xP)
          }
        }
        var yP;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, TP), this.next = this.live, this.live = AP, this.nearCount = Math.min(this.nearSeen, TP), this.nearNext = this.nearLive, this.nearLive = fP, null === (yP = this.sounds) || void 0 === yP || yP.endSweep(PP, AP, this.count))
      }
      emit(PP, JP, RP) {
        const AP = this.count;
        if (0 === AP) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var fP;
        (this.emberBudget = KP(this.emberBudget, AP, 3, 4, JP), this.popBudget = KP(this.popBudget, this.nearCount, 14, .5, JP), this.smokeBudget = KP(this.smokeBudget, AP, 6, .6, JP), RP && this.emberBudget >= 1 && this.pickCell(PP, this.live, AP, 0) && this.embers.emit(PP, this.centre, this.frame) && this.emberBudget--, RP && this.smokeBudget >= 1 && this.pickCell(PP, this.live, AP, 0) && this.smoke.emit(PP, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(PP, this.nearLive, this.nearCount, .3) && (!RP || this.pops.emit(PP, this.centre, this.frame))) && (RP && this.popSmoke.emit(PP, this.centre, this.frame), null === (fP = this.sounds) || void 0 === fP || fP.pop(PP, this.centre), this.popBudget--)
      }
      pickCell(PP, JP, RP, AP) {
        const fP = Math.floor(Math.random() * RP),
          sP = JP.xs[fP],
          SP = JP.ys[fP],
          GP = JP.zs[fP];
        if (PP.getBlockId(sP, SP, GP) !== JP.blockIds[fP] || 0 !== PP.getBlockId(sP, SP + 1, GP)) return !1;
        const lP = this.centre;
        return lP[0] = sP + .5 + AP * (2 * Math.random() - 1), lP[1] = JP.surfaceYs[fP], lP[2] = GP + .5 + AP * (2 * Math.random() - 1), !0
      }
    }

    function KP(PP, JP, RP, AP, fP) {
      return Math.min(PP + Math.min(JP / RP, AP) * fP, 2)
    }

    function BP(PP, JP) {
      let RP;
      const sP = new dP(PP, new yP(PP, JP));
      return {
        onCreate(PP) {
          RP = PP,
            function() {
              return "undefined" !== typeof window && (PP = (0, fP.isMobile)(), JP = (0, AP.b)(), PP && null !== JP && QP.has(JP));
              var PP, JP
            }() && sP.drawNoParticles()
        },
        onAfterRender(PP) {
          sP.onAfterRender(RP, PP)
        },
        onClose() {
          sP.dispose()
        }
      }
    }
    const QP = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  39891: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      d: () => AP
    });
    const AP = "skyblockSkills",
      fP = "skills_test_gym"
  },
  42548: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  42554: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  42560: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  42568: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  42571: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  42579: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  42586: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  42591: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  42593: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  42599: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  42605: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  42613: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  42621: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  42623: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);