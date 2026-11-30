export const id = 257;
export const ids = [61, 257];
export const modules = {
  40668: (CC, DC, lC) => {
    var oC = {
      "./combat_1.png": 40672,
      "./dungeon_crumbling_crypt.png": 40674,
      "./dungeon_frozen_hollow.png": 40679,
      "./dungeon_wildwood_grove.png": 40683,
      "./dungeons.png": 40689,
      "./farming_1.png": 40693,
      "./fishing_1.png": 40698,
      "./hub.png": 40706,
      "./island.png": 40712,
      "./mining_1.png": 40714,
      "./mining_1_bridge.png": 40718,
      "./mining_1_gallery.png": 40723,
      "./mining_1_hollow.png": 40730,
      "./mining_1_village.png": 40735
    };

    function aC(CC) {
      var DC = PC(CC);
      return lC(DC)
    }

    function PC(CC) {
      if (!lC.o(oC, CC)) {
        var DC = new Error("Cannot find module '" + CC + "'");
        throw DC.code = "MODULE_NOT_FOUND", DC
      }
      return oC[CC]
    }
    aC.keys = function() {
      return Object.keys(oC)
    }, aC.resolve = PC, CC.exports = aC, aC.id = 40668
  },
  40763: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      e: () => PC
    });
    const oC = new WeakMap;

    function aC(CC, DC) {
      return oC.set(CC, DC), CC
    }

    function PC(CC) {
      var DC;
      return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : null
    }
  },
  40617: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      constructor(CC, DC, lC) {
        this.zb = CC, this.beforeOpen = DC, this.afterClose = lC, this.open = !1, this.uQ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.uQ && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(CC) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(CC)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.uQ = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.uQ || (this.snapshot = this.buildSnapshot(), this.zb(this.snapshot))
      }
    }
  },
  40783: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      SkyblockEntityFacing: () => KC,
      needsSkyblockEntityFacing: () => AC
    });
    var oC = lC(693),
      aC = lC(3176),
      PC = lC(40787);

    function AC(CC, DC) {
      if (CC.metaInfo === oC.e || "Iron Guardian" === CC.type || "Gold Guardian" === CC.type) return !0;
      if ("Pig" === CC.type) return "sitting" === CC.pose;
      if ("Person" !== CC.meshKind || void 0 === CC.meshOpts) return !1;
      let lC = null === DC || void 0 === DC ? void 0 : DC.get(CC.meshOpts);
      if (void 0 === lC) {
        var PC, AC;
        const oC = (0, aC.i)(CC);
        lC = !1, "pig_napoleon" === (null === oC || void 0 === oC || null === (PC = oC.opts.textures) || void 0 === PC ? void 0 : PC.head) ? lC = !0 : "npc_pig_head" === (null === oC || void 0 === oC || null === (AC = oC.opts.textures) || void 0 === AC ? void 0 : AC.head) && (lC = "sitting" === oC.opts.pose || "sitting"), DC && (DC.size >= 256 && DC.clear(), DC.set(CC.meshOpts, lC))
      }
      return "sitting" === lC ? "sitting" === CC.pose : lC
    }(0, PC.d)("skyblock", ((CC, DC) => {
      DC.setFacingTolerance(AC(CC) ? 0 : null)
    }));
    class KC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = CC, this.alsoVisit = DC, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = CC => {
          var DC;
          const lC = this.api.getEntityInfo(CC);
          lC && (AC(lC, this.meshFacingCache) && (this.api.setFacingTolerance(CC, 0), this.nextFacing.add(CC)), null === (DC = this.alsoVisit) || void 0 === DC || DC.call(this, CC, lC))
        }
      }
      jc() {
        const {
          api: CC
        } = this, DC = this.nextFacing;
        CC.forEachEntity(this.visit);
        for (const lC of this.facing) DC.has(lC) || CC.setFacingTolerance(lC, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = DC
      }
      dispose() {
        for (const CC of this.facing) this.api.setFacingTolerance(CC, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  40606: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => sK
    });
    const oC = "island";
    var aC = lC(40610);

    function PC(CC, DC, lC) {
      const PC = "local" === DC,
        KC = CC.background,
        LC = DC => KC ? (0, aC.d)(DC[0] - CC.mapOrigin[0], DC[2] - CC.mapOrigin[2], KC.bounds) : [50, 50],
        vC = (CC.insideDungeon ? [] : CC.landmarks).map((CC => {
          var DC, oC;
          return {
            id: CC.id,
            name: lC(CC.visited && CC.nameKey ? null !== (DC = CC.mapLabelKey) && void 0 !== DC ? DC : CC.nameKey : "skyblockGame:mapUnknown"),
            icon: CC.visited && null !== (oC = CC.icon) && void 0 !== oC ? oC : "unknown",
            visited: CC.visited,
            current: !1,
            position: LC(CC.position),
            travelKind: "landmark",
            travelId: CC.id
          }
        })),
        bC = CC.zones.map((DC => {
          var oC;
          return {
            id: DC.id,
            name: lC(DC.visited && DC.nameKey ? DC.nameKey : "skyblockGame:mapUnknown"),
            icon: DC.visited && null !== (oC = DC.icon) && void 0 !== oC ? oC : "unknown",
            visited: DC.visited,
            current: DC.id === CC.zoneId,
            position: DC.position,
            thumbnail: DC.visited ? DC.id : void 0,
            travelKind: "zone",
            travelId: DC.id
          }
        })),
        cC = CC.insideDungeon || !KC ? [] : CC.portals.map((CC => {
          var DC;
          return {
            id: CC.id,
            name: lC(null !== (DC = CC.nameKey) && void 0 !== DC ? DC : "skyblockGame:mapUnknown"),
            icon: CC.visited ? "dungeons" === CC.destination ? "portal_orange" : "portal" : "unknown",
            visited: CC.visited,
            current: !1,
            position: LC(CC.position),
            colour: CC.colour,
            travelKind: "zone",
            travelId: CC.destination
          }
        })),
        hC = PC ? vC : bC,
        kC = hC.filter((CC => CC.visited)).length,
        QC = KC ? (KC.bounds.mapMaxX - KC.bounds.mapMinX) / (KC.bounds.mapMaxZ - KC.bounds.mapMinZ) : 2,
        rC = KC ? JSON.stringify([KC.bounds, CC.mapOrigin]) : "";
      return {
        local: PC,
        points: hC,
        portals: PC ? cC : [],
        progress: hC.length ? lC("skyblockGame:mapDiscovered", {
          current: String(kC),
          total: String(hC.length)
        }) : null,
        percent: hC.length ? 100 * kC / hC.length : 0,
        canTravel: [...hC, ...PC ? cC : []].some((CC => CC.visited && !CC.current)),
        noLandmarks: PC && !CC.insideDungeon && 0 === vC.length,
        background: KC ? {
          imageKey: KC.imageKey,
          fallbackImageKey: CC.zoneId,
          geometryKey: rC,
          label: lC(KC.labelKey),
          colour: KC.backgroundColour,
          ratio: QC
        } : null,
        connections: AC(CC.zones),
        minimap: KC ? {
          imageKey: KC.imageKey,
          fallbackImageKey: CC.zoneId,
          geometryKey: rC,
          label: lC(KC.labelKey),
          colour: KC.backgroundColour,
          caption: lC(CC.zoneId === oC ? "skyblockGame:zoneIsland" : KC.labelKey),
          width: (KC.bounds.mapMaxX - KC.bounds.mapMinX) / KC.minimapSpan * 100 + "%",
          height: (KC.bounds.mapMaxZ - KC.bounds.mapMinZ) / KC.minimapSpan * 100 + "%",
          markers: [...vC, ...cC]
        } : null
      }
    }

    function AC(CC) {
      const DC = new Set;
      return CC.flatMap((lC => lC.connections.flatMap((oC => {
        const aC = CC.find((CC => CC.id === oC)),
          PC = [lC.id, oC].sort().join("|");
        return !aC || DC.has(PC) ? [] : (DC.add(PC), [{
          id: `${lC.id}-${oC}`,
          start: lC.position,
          end: aC.position,
          explored: lC.visited && aC.visited
        }])
      }))))
    }
    var KC = lC(40617);
    class LC extends KC.c {}
    const vC = "skyblockMapView";
    class bC extends LC {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(CC, oC, aC), this.requestTravel = DC, this.translate = lC, this.now = PC, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = CC => {
          this.tab = CC, this.feedbackKey = "", this.emit()
        }, this.travel = (CC, DC) => {
          if (!this.map || this.pending || this.uQ) return;
          const lC = ("zone" === CC ? this.map.zones : this.map.landmarks).find((CC => CC.id === DC));
          if (lC) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in lC && !lC.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (lC.visited)
              if ("zone" === CC && DC === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const lC = ++this.nextRequestId;
                this.pending = {
                  requestId: lC,
                  expiresAt: this.now() + 1e4
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  kind: CC,
                  id: DC,
                  requestId: lC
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
      setTranslator(CC) {
        this.translate = CC, this.emit()
      }
      nc(CC) {
        var DC;
        if (!this.uQ)
          if ("entities" !== CC.kind)
            if ("open" !== CC.kind) {
              var lC, oC;
              if ("snapshot" === CC.kind)(null === (lC = CC.snapshot) || void 0 === lC ? void 0 : lC.zoneId) !== (null === (oC = this.map) || void 0 === oC ? void 0 : oC.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = CC.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === CC.kind) {
                var aC;
                CC.requestId === (null === (aC = this.pending) || void 0 === aC ? void 0 : aC.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (CC.requestId === (null === (DC = this.pending) || void 0 === DC ? void 0 : DC.requestId)) {
                var PC;
                this.pending = null, this.feedbackKey = null !== (PC = CC.errorKey) && void 0 !== PC ? PC : "", null === CC.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = CC.entities
      }
      jc() {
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
          presentation: this.map ? PC(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var cC = lC(382);
    const hC = 67.5 * Math.PI / 180;

    function kC(CC, DC) {
      const lC = Math.abs(CC);
      if (lC > hC || DC.trackHalfWidth <= 0) return null;
      const oC = DC.trackHalfWidth,
        aC = DC.screenHalfWidth / (DC.tanHalfFovX * Math.max(.5, Math.cos(DC.pitch))),
        PC = Math.min(Math.atan(.6 * oC / aC), .75 * hC),
        AC = aC * Math.tan(PC);
      let KC;
      if (lC <= PC) KC = aC * Math.tan(lC);
      else {
        const CC = hC - PC,
          DC = Math.max(0, aC * CC / (Math.cos(PC) ** 2 * (oC - AC)) - 1),
          LC = (lC - PC) / CC;
        KC = AC + (oC - AC) * (1 + DC) * LC / (1 + DC * LC)
      }
      return 50 + Math.sign(CC) * KC * 50 / oC
    }
    class QC {
      constructor(CC, DC) {
        this.map = CC, this.visited = DC, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = DC ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const CC = this.map.getSnapshot().map;
        return !CC || CC.insideDungeon ? [] : CC.landmarks.filter((CC => CC.visited === this.visited)).map((CC => {
          var DC, lC;
          return {
            id: `landmark:${CC.id}`,
            position: CC.position,
            icon: null !== (DC = CC.icon) && void 0 !== DC ? DC : "unknown",
            nameKey: null !== (lC = CC.nameKey) && void 0 !== lC ? lC : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class rC {
      constructor(CC, DC, lC, oC) {
        this.map = CC, this.kind = DC, this.position = lC, this.alive = oC, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = DC, this.range = "enemy" === DC ? 48 : 64, this.limit = 12
      }
      ZE(CC) {
        if ("enemy" !== this.kind || this.alive(CC.hP)) return this.position(CC.hP)
      }
      getPoints() {
        const CC = [];
        for (const oC of this.map.getEntities()) {
          if (oC.kind !== this.kind || "enemy" === this.kind && !this.alive(oC.compassEntityId)) continue;
          const aC = this.position(oC.compassEntityId);
          var DC, lC;
          if (aC) CC.push({
            id: `${this.kind}:${oC.compassEntityId}`,
            hP: oC.compassEntityId,
            kind: this.kind,
            icon: null !== (DC = oC.icon) && void 0 !== DC ? DC : oC.npcSkin ? `npc_${oC.npcSkin}` : this.kind,
            displayName: oC.displayName,
            position: aC,
            nameKey: null !== (lC = oC.nameKey) && void 0 !== lC ? lC : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return CC
      }
    }
    class yC {
      constructor(CC) {
        this.map = CC, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const CC = this.map.getSnapshot().map;
        return !CC || CC.insideDungeon ? [] : CC.portals.map((CC => {
          var DC;
          return {
            id: "portal:" + CC.id,
            kind: "portal",
            position: CC.position,
            nameKey: null !== (DC = CC.nameKey) && void 0 !== DC ? DC : "skyblockGame:compassUnvisitedZone",
            icon: CC.visited ? "dungeons" === CC.destination ? "portal_orange" : "portal" : "unknown",
            colour: CC.colour
          }
        }))
      }
    }
    class iC {
      constructor(CC) {
        this.target = CC, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const CC = this.target();
        return CC ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: CC.position,
          nameKey: CC.nameKey
        }] : []
      }
    }

    function XC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC.position;
      const aC = oC[0] - DC[0],
        PC = oC[2] - DC[2];
      return {
        ...CC,
        position: oC,
        offset: cC.d.computeShortestRotation(lC, (0, cC.Fb)([aC, 0, PC])),
        distance: Math.hypot(aC, oC[1] - DC[1], PC)
      }
    }
    let RC;

    function EC(CC, DC) {
      var lC;
      return (null === (lC = RC) || void 0 === lC ? void 0 : lC.locale) !== DC && (RC = {
        locale: DC,
        near: new Intl.NumberFormat(DC, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(DC, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (CC < 10 ? RC.near : RC.far).format(CC)
    }
    class xC {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(CC) {
        return this.providers.set(CC.id, CC), this.refreshAt = 0, () => {
          this.providers.get(CC.id) === CC && (this.providers.delete(CC.id), this.refreshAt = 0)
        }
      }
      frame(CC, DC, lC) {
        if (lC >= this.refreshAt) {
          this.refreshAt = lC + 200, this.candidates = [];
          for (const DC of this.providers.values()) {
            if (!DC.enabled) continue;
            const lC = DC.getPoints().map((DC => {
              const lC = DC.position;
              return {
                point: DC,
                distance: Math.hypot(lC[0] - CC[0], lC[1] - CC[1], lC[2] - CC[2])
              }
            })).filter((CC => CC.distance <= DC.range)).sort(((CC, DC) => CC.distance - DC.distance)).slice(0, DC.limit);
            for (const {
                point: CC
              }
              of lC) this.candidates.push({
              provider: DC,
              point: CC
            })
          }
        }
        const oC = [];
        for (const {
            point: aC,
            provider: PC
          }
          of this.candidates) {
          if (!PC.enabled) continue;
          const lC = PC.ZE ? PC.ZE(aC) : aC.position;
          if (lC) {
            const PC = XC(aC, CC, DC, lC);
            Math.abs(PC.offset) <= hC && oC.push(PC)
          }
        }
        return oC
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var nC = lC(3603),
      wC = lC(81);
    const uC = [{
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
      jC = uC.length;

    function SC(CC) {
      return CC >= jC ? 1 : CC + 1
    }
    const BC = "skyblockQuests",
      sC = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      ZC = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function UC(CC) {
      let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const lC = Math.max(0, Math.floor(CC)),
        oC = Math.floor(lC % 1e3 / 100),
        aC = Math.floor(lC / 1e3),
        PC = aC % 60,
        AC = Math.floor(aC / 60),
        KC = AC % 60,
        LC = Math.floor(AC / 60),
        vC = CC => CC < 10 ? `0${CC}` : String(CC),
        bC = DC ? `.${oC}` : "";
      return LC > 0 ? `${LC}:${vC(KC)}:${vC(PC)}${bC}` : `${KC}:${vC(PC)}${bC}`
    }
    const TC = "devquests",
      dC = "none",
      MC = {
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
      IC = "Compressed Messy Stone",
      eC = {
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
      qC = ["Stone", "Diorite", "Andesite", "Granite"],
      tC = new Set(qC),
      FC = (Object.keys(eC), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const JC = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function OC(CC, DC) {
      const lC = Math.floor(5 * CC / (2 * DC + 1));
      return Math.min(4, Math.max(0, lC))
    }
    var VC = lC(1370);
    var HC = lC(38422);
    var WC = lC(3597),
      mC = lC(29),
      fC = lC(10265);
    const GC = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      gC = 1e3;

    function zC(CC) {
      return Math.max(0, CC)
    }

    function YC(CC) {
      return 1 + .01 * zC(CC)
    }

    function NC(CC) {
      return 1 + .005 * zC(CC)
    }

    function pC(CC) {
      return 1 + .005 * zC(CC)
    }

    function CD(CC) {
      return .01 * zC(CC)
    }

    function DD(CC) {
      return 150 / (150 + zC(CC))
    }

    function lD(CC) {
      return 1 + .002 * zC(CC)
    }

    function oD(CC) {
      return Math.round(10 * CC) / 10
    }

    function aD(CC, DC) {
      switch (CC) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: oD(100 * (NC(DC) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: oD(100 * (YC(DC) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: oD(100 * (pC(DC) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: oD(100 * CD(DC))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: oD(100 * (1 - DD(DC)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: oD(100 * (lD(DC) - 1))
          }
      }
    }

    function PD(CC) {
      return "farming" === CC ? 200 : 100
    }

    function AD(CC, DC) {
      if (!Number.isSafeInteger(CC) || CC < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const lC = PD(DC),
        oC = CC => function(CC, DC) {
          return PD(CC) * DC * (DC + 1) / 2
        }(DC, CC);
      let aC = Math.min(gC, Math.floor((Math.sqrt(8 * CC / lC + 1) - 1) / 2));
      return aC < gC && oC(aC + 1) <= CC ? aC++ : oC(aC) > CC && aC--, {
        totalXp: CC,
        level: aC,
        xpIntoLevel: CC - oC(aC),
        xpForNextLevel: aC === gC ? null : lC * (aC + 1)
      }
    }
    const KD = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function LD(CC) {
      return KD.has(CC)
    }
    const vD = new Set(cC.vb);

    function bD(CC) {
      return vD.has(CC)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const cD = {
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
      hD = {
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
      kD = {
        ...hD,
        ...Object.fromEntries(Object.entries(FC).map((CC => {
          let [DC, lC] = CC;
          return [DC, 9 * hD[lC]]
        })))
      },
      QD = {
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
      rD = {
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
    const yD = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      iD = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function XD(CC) {
      return `rgb(${iD[CC].join(", ")})`
    }

    function RD(CC, DC, lC) {
      if (!lC) return CC(DC);
      const oC = {};
      for (const [aC, PC] of Object.entries(lC)) oC[aC] = "string" === typeof PC ? PC : CC(PC.translationKey);
      return CC(DC, oC)
    }
    class ED {
      constructor(CC, DC) {
        this.now = CC, this.getJournal = DC, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.eK = !1, this.onShown = () => {}
      }
      enqueue(CC) {
        const DC = xD(CC);
        if (DC) this.pending.push(CC);
        else {
          const DC = this.pending.findIndex(xD);
          this.pending.splice(-1 === DC ? this.pending.length : DC, 0, CC)
        }
        return (null === this.current || null !== this.followUp && !DC) && (this.advance(), !0)
      }
      setHeld(CC) {
        return this.eK = CC, !CC && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      jc() {
        const CC = this.getJournal(),
          DC = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === DC ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === DC || void 0 === DC ? void 0 : DC.kind) && CC && CC.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === DC || void 0 === DC ? void 0 : DC.kind)) {
          const CC = this.findFollowUp(this.current);
          if ("step" !== (null === CC || void 0 === CC ? void 0 : CC.kind) || CC.questId !== DC.questId || CC.step.id !== DC.step.id) return this.showFollowUp(CC, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(CC, DC, lC) {
        var oC, aC, PC, AC;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, CC, lC);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, CC);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, CC, DC);
        const {
          questCompletionKind: KC,
          questCompletionNameKey: LC
        } = this.current, vC = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, bC = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, cC = "step" === (null === (oC = this.followUp) || void 0 === oC ? void 0 : oC.kind) ? this.followUp : null, hC = "explore" === (null === (aC = this.followUp) || void 0 === aC ? void 0 : aC.kind);
        let kC;
        return kC = hC ? CC("skyblockGame:questExploreTitle") : null !== cC ? "quest" === KC ? CC("skyblockGame:questNextQuestTitle", {
          quest: CC(cC.questNameKey)
        }) : CC("skyblockGame:questNextStepTitle") : CC("started" === KC ? "skyblockGame:questStartedTitle" : "quest" === KC ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? KC : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: kC,
          name: hC ? DC("skyblockGame:questExploreName") : null !== cC ? RD(DC, cC.step.nameKey, cC.step.nameParams) : RD(DC, LC, vC),
          description: hC ? DC("skyblockGame:questExploreDescription") : null === cC ? null : RD(DC, cC.step.descriptionKey, cC.step.descriptionParams),
          reward: null === this.followUp && bC > 0 ? DC("skyblockGame:questCoinRewardSuffix", {
            amount: bC.toLocaleString(lC)
          }) : null,
          iconItem: null !== (PC = null === cC || void 0 === cC ? void 0 : cC.step.questIconItem) && void 0 !== PC ? PC : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== cC && (null === (AC = this.getJournal()) || void 0 === AC ? void 0 : AC.trackedQuestId) === cC.questId ? cC.step.nameKey : null
        }
      }
      getSkillLevelView(CC, DC, lC) {
        let {
          skill: oC,
          beforeLevel: aC,
          level: PC
        } = CC;
        const AC = aD(oC, aC),
          KC = aD(oC, PC);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: DC(`skyblockGame:${oC}`),
          name: DC("skyblockGame:skillLevelUp", {
            to: PC.toLocaleString(lC)
          }),
          description: AC.percent === KC.percent ? null : DC(`${KC.translationKey}Change`, {
            before: AC.percent.toLocaleString(lC),
            after: KC.percent.toLocaleString(lC)
          }),
          reward: null,
          iconItem: yD[oC],
          accent: XD(oC),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(CC, DC) {
        let {
          landmarkNameKey: lC
        } = CC;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: DC("skyblockGame:landmarkDiscovered"),
          name: DC(lC),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(CC, DC, lC) {
        let {
          titleKey: oC,
          textKey: aC,
          params: PC = {},
          nameKeys: AC = {},
          iconItem: KC = null
        } = CC;
        const LC = {
          ...PC
        };
        for (const [vC, bC] of Object.entries(AC)) LC[vC] = DC(bC);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: DC(oC),
          name: lC(aC, LC),
          description: null,
          reward: null,
          iconItem: KC,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var CC;
        if (null !== this.followUp) return 5600;
        switch (null === (CC = this.current) || void 0 === CC ? void 0 : CC.questCompletionKind) {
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
      showFollowUp(CC, DC) {
        null === CC || this.eK ? this.advance() : (this.followUp = CC, this.token++, this.shownAt = this.now(), this.expiresAt = null !== DC && void 0 !== DC ? DC : this.shownAt + this.durationMs())
      }
      findFollowUp(CC) {
        var DC;
        const lC = this.getJournal();
        if (!lC || this.hasPendingQuestPopup() || xD(CC)) return null;
        const oC = "started" === CC.questCompletionKind ? lC.active.some((DC => DC.id === CC.questCompletionQuestId)) : "quest" === CC.questCompletionKind ? lC.completed.some((DC => DC.id === CC.questCompletionQuestId)) : [...lC.active, ...lC.completed].some((DC => DC.id === CC.questCompletionQuestId && DC.subquests.some((DC => DC.id === CC.questCompletionStepId && "completed" === DC.status))));
        if (!oC) return null;
        if ("quest" === CC.questCompletionKind && 0 === lC.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const aC = lC.active.find((CC => CC.id === lC.trackedQuestId)),
          PC = null !== (DC = null === aC || void 0 === aC ? void 0 : aC.subquests.find((CC => "ready" === CC.status))) && void 0 !== DC ? DC : null === aC || void 0 === aC ? void 0 : aC.subquests.find((CC => "active" === CC.status));
        return PC ? {
          kind: "step",
          questId: aC.id,
          questNameKey: aC.nameKey,
          step: PC
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((CC => !xD(CC)))
      }
      advance() {
        var CC;
        this.current = this.eK ? null : null !== (CC = this.pending.shift()) && void 0 !== CC ? CC : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function xD(CC) {
      return nD(CC.questCompletionKind)
    }

    function nD(CC) {
      return "skillLevel" === CC || "landmark" === CC || "npcNote" === CC
    }
    var wD = lC(40619),
      uD = lC(40621),
      jD = lC(40594),
      SD = lC(3189);
    const BD = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function sD(CC) {
      const DC = new SD.h(CC);
      return {
        radius: 45,
        squareness: 3,
        wobbles: BD.map((CC => {
          let {
            lobes: lC,
            amount: oC
          } = CC;
          return {
            lobes: lC[Math.floor(DC.next() * lC.length)],
            amount: oC[0] + DC.next() * (oC[1] - oC[0]),
            phase: 2 * DC.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function ZD(CC) {
      let {
        radius: DC,
        squareness: lC,
        wobbles: oC,
        samples: aC
      } = CC;
      const PC = [];
      for (let AC = 0; AC < aC; AC++) {
        const CC = 2 * Math.PI * AC / aC,
          KC = Math.cos(CC),
          LC = Math.sin(CC),
          vC = DC * (Math.abs(KC) ** lC + Math.abs(LC) ** lC) ** (-1 / lC) * oC.reduce(((DC, lC) => {
            let {
              lobes: oC,
              amount: aC,
              phase: PC
            } = lC;
            return DC + aC * Math.sin(oC * CC + PC)
          }), 1);
        PC.push(`${(50+vC*KC).toFixed(2)} ${(50+vC*LC).toFixed(2)}`)
      }
      return `M${PC.join("L")}Z`
    }
    const UD = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class TD {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.uQ = !1, this.mountCompass = CC => {
          var DC;
          if (null === (DC = this.stopLayout) || void 0 === DC || DC.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !CC || this.uQ) return;
          const lC = CC.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: CC,
            track: lC,
            label: CC.querySelector(".SkyblockCompassLabel")
          }, lC.replaceChildren();
          for (let aC = 0; aC < 4; aC++) {
            const CC = document.createElement("span");
            CC.className = "SkyblockCompassCardinal", lC.appendChild(CC), this.cardinals.push(CC)
          }
          const oC = (0, jD.b)(UD, [CC], this.layout);
          this.stopLayout = () => {
            oC(), lC.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = CC => {
          this.terrain = this.uQ ? null : CC, this.render(this.frame)
        }, this.mountMinimapSearchArea = CC => {
          this.mountSearchArea("minimap", CC)
        }, this.mountMapSearchArea = CC => {
          this.mountSearchArea("map", CC)
        }, this.mountPlayer = CC => {
          this.player = this.uQ ? null : CC, this.render(this.frame)
        }, this.mountWaypoint = CC => {
          var DC, lC;
          if (null === (DC = this.stopWaypoint) || void 0 === DC || DC.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !CC || this.uQ) return;
          const oC = CC.querySelector(".SkyblockQuestWaypointMarker");
          oC.replaceChildren((0, uD.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: CC,
            marker: oC,
            clip: CC.querySelector(".SkyblockQuestWaypointTextClip"),
            text: CC.querySelector(".SkyblockQuestWaypointText"),
            label: CC.querySelector(".SkyblockQuestWaypointLabel"),
            distance: CC.querySelector(".SkyblockQuestWaypointDistance"),
            hint: CC.querySelector(".SkyblockQuestWaypointHint")
          };
          const aC = () => {
              this.waypointMarkerSize = {
                width: oC.offsetWidth,
                height: oC.offsetHeight
              }, this.waypointInset = {
                x: oC.offsetWidth / 2 + 8,
                top: oC.offsetHeight + 8,
                bottom: 8
              }
            },
            PC = new ResizeObserver((() => {
              aC(), this.render(this.frame)
            }));
          PC.observe(oC, {
            box: "border-box"
          });
          const AC = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", AC), null === (lC = window.visualViewport) || void 0 === lC || lC.addEventListener("resize", AC), this.stopWaypoint = () => {
            var CC;
            PC.disconnect(), window.removeEventListener("resize", AC), null === (CC = window.visualViewport) || void 0 === CC || CC.removeEventListener("resize", AC)
          }, AC(), aC(), this.render(this.frame)
        }, this.mountWaypointOrigin = CC => {
          var DC;
          if (null === (DC = this.stopWaypointOrigin) || void 0 === DC || DC.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = CC && !this.uQ ? Number(CC.dataset.notificationToken) : null, CC && !this.uQ && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const DC = {
              nameKey: CC.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = DC;
            const lC = () => {
                const lC = CC.getBoundingClientRect();
                DC.x = (lC.left + lC.width / 2) / window.innerWidth * 100, DC.y = (lC.top + lC.height / 2) / window.innerHeight * 100
              },
              oC = new ResizeObserver(lC);
            oC.observe(CC.parentElement), oC.observe(CC), window.addEventListener("resize", lC), this.stopWaypointOrigin = () => {
              oC.disconnect(), window.removeEventListener("resize", lC)
            }, lC()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const CC = this.compass.root,
            DC = getComputedStyle(CC),
            lC = getComputedStyle(document.documentElement),
            oC = parseFloat(lC.fontSize),
            aC = parseFloat(DC.getPropertyValue("--compass-icon-size")) * oC,
            PC = "1" === DC.getPropertyValue("--compass-fit-top").trim(),
            AC = PC ? 1 : 8,
            KC = Array.from(document.querySelectorAll(UD), (CC => {
              var DC;
              return (null !== (DC = CC.querySelector(".MiddleTextTop")) && void 0 !== DC ? DC : CC).getBoundingClientRect()
            })).filter((CC => CC.width > 0 && CC.height > 0));
          let LC = (parseFloat(lC.getPropertyValue("--notchTop")) || 0) + AC,
            vC = "";
          if (PC) {
            const DC = window.innerWidth / 2,
              lC = CC.getBoundingClientRect().height,
              PC = [LC, ...KC.map((CC => Math.max(LC, CC.bottom + AC)))].sort(((CC, DC) => CC - DC));
            for (const CC of PC) {
              let PC = DC - 8;
              for (const oC of KC) oC.bottom + AC <= CC || oC.top >= CC + lC + AC || (PC = Math.min(PC, oC.right <= DC ? DC - oC.right - 8 : oC.left - DC - 8));
              const bC = 2 * PC - aC;
              if (bC >= 16 * oC) {
                vC = `${bC}px`, LC = CC;
                break
              }
            }
          }
          CC.style.maxWidth !== vC && (CC.style.maxWidth = vC);
          const bC = CC.getBoundingClientRect(),
            cC = this.compassSize.trackHalfWidth;
          if (bC.width > 0) {
            const CC = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: CC.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * aC / CC.width
          }
          if (!vC)
            for (const hC of KC) hC.right > bC.left - 8 && hC.left < bC.right + 8 && (LC = Math.max(LC, hC.bottom + AC));
          CC.style.top = `${LC}px`, this.compassSize.trackHalfWidth !== cC && this.render(this.frame)
        }
      }
      mountSearchArea(CC, DC) {
        this.searchAreas[CC] = this.uQ ? null : DC, this.render(this.frame)
      }
      render(CC) {
        if (this.uQ) return;
        if (this.frame = CC, this.compass && (dD(this.compass.root, !CC), CC)) {
          const DC = this.compassSize.trackHalfWidth / 50;
          CC.compass.cardinals.forEach(((CC, lC) => {
            const oC = this.cardinals[lC];
            oC.textContent !== CC.name && (oC.textContent = CC.name), dD(oC, CC.hidden), oC.style.translate = CC.left * DC + "px"
          }));
          const lC = new Set;
          CC.compass.markers.forEach(((oC, aC) => {
            var PC;
            lC.add(oC.id);
            let AC = this.markers.get(oC.id);
            AC || (AC = document.createElement("span"), AC.className = "SkyblockCompassMarker", this.markers.set(oC.id, AC), this.compass.track.appendChild(AC)), AC.dataset.icon !== oC.icon && (AC.dataset.icon = oC.icon, AC.replaceChildren((0, uD.e)(oC.icon))), AC.style.color = null !== (PC = oC.colour) && void 0 !== PC ? PC : "", AC.style.translate = oC.left * DC + "px", AC.style.zIndex = String(CC.compass.markers.length - aC), AC.title !== oC.name && (AC.title = oC.name)
          }));
          for (const [CC, oC] of this.markers) lC.has(CC) || (oC.remove(), this.markers.delete(CC));
          this.compass.label.textContent !== CC.compass.label && (this.compass.label.textContent = CC.compass.label)
        }
        this.terrain && (dD(this.terrain, !(null !== CC && void 0 !== CC && CC.minimap)), null !== CC && void 0 !== CC && CC.minimap && (this.terrain.style.transform = CC.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", CC.minimap.iconRotation)));
        const DC = null === CC || void 0 === CC ? void 0 : CC.searchArea;
        for (const lC of [this.searchAreas.minimap, this.searchAreas.map])
          if (lC && (dD(lC, !DC), DC)) {
            if (this.searchAreaPath.seed !== DC.shapeSeed && (this.searchAreaPath = {
                seed: DC.shapeSeed,
                d: ZD(sD(DC.shapeSeed))
              }), lC.dataset.shapeSeed !== DC.shapeSeed) {
              lC.dataset.shapeSeed = DC.shapeSeed;
              for (const CC of lC.querySelectorAll("path")) CC.setAttribute("d", this.searchAreaPath.d)
            }
            lC.style.left = `${DC.left}%`, lC.style.top = `${DC.top}%`, lC.style.width = `${DC.width}%`, lC.style.height = `${DC.height}%`
          } if (this.player && (dD(this.player, !(null !== CC && void 0 !== CC && CC.player) || CC.player.hidden), null !== CC && void 0 !== CC && CC.player && (this.player.style.left = `${CC.player.left}%`, this.player.style.top = `${CC.player.top}%`, this.player.style.setProperty("--map-player-rotation", CC.player.rotation))), this.waypoint) {
          const {
            root: DC,
            marker: lC,
            clip: oC,
            text: aC,
            label: PC,
            distance: AC,
            hint: KC
          } = this.waypoint, LC = !(null !== CC && void 0 !== CC && CC.waypoint) || null !== CC.waypoint.popupToken && CC.waypoint.popupToken !== this.waypointOriginToken;
          dD(DC, LC);
          let vC = 1;
          const bC = this.waypointLaunch;
          if (!LC && bC && CC.waypoint.nameKey === bC.nameKey) {
            const CC = performance.now();
            bC.startedAt ??= CC, vC = Math.min(1, Math.max(0, (CC - bC.startedAt - 450) / 1e3)), lC.style.opacity = String(Math.min(1, (CC - bC.startedAt) / 150)), 1 === vC && (this.waypointLaunch = null)
          } else lC.style.opacity = "", bC && null !== bC.startedAt && (this.waypointLaunch = null);
          if (DC.classList.toggle("Launching", vC < 1), null !== CC && void 0 !== CC && CC.waypoint) {
            const DC = this.waypointInset,
              LC = "quest_talk" === CC.waypoint.markerIcon ? function(CC, DC, lC) {
                if (!CC.text || null === CC.blockHeight || 0 === CC.nearness) return CC;
                const oC = CC.blockHeight / 100 * lC.height,
                  aC = -CC.nearness * (MD * oC + DC.width / 2),
                  PC = CC.nearness * (ID * oC + DC.height / 2);
                return {
                  ...CC,
                  text: {
                    x: CC.text.x + aC / lC.width * 100,
                    y: CC.text.y + PC / lC.height * 100
                  }
                }
              }(CC.waypoint, this.waypointMarkerSize, this.viewport) : CC.waypoint,
              cC = (0, wD.e)(LC, DC, this.viewport),
              hC = vC * vC * (3 - 2 * vC),
              kC = vC < 1 ? bC.x + (cC.x - bC.x) * hC : cC.x,
              QC = vC < 1 ? bC.y + (cC.y - bC.y) * hC : cC.y;
            lC.style.translate = `${kC}vw ${QC}vh`, oC.style.clipPath = `inset(${DC.top}px ${DC.x}px ${DC.bottom}px)`, dD(aC, vC < 1 || !CC.waypoint.text), aC.style.opacity = String(1 - CC.waypoint.nearness), CC.waypoint.text && (aC.style.translate = `${CC.waypoint.text.x}vw ${CC.waypoint.text.y}vh`), PC.textContent !== CC.waypoint.name && (PC.textContent = CC.waypoint.name), this.markerIcon !== CC.waypoint.markerIcon && (this.markerIcon = CC.waypoint.markerIcon, lC.replaceChildren((0, uD.e)(this.markerIcon))), AC.textContent !== CC.waypoint.distance && (AC.textContent = CC.waypoint.distance), dD(KC, null === CC.waypoint.hint), null !== CC.waypoint.hint && KC.textContent !== CC.waypoint.hint && (KC.textContent = CC.waypoint.hint)
          }
        }
      }
      dispose() {
        var CC, DC;
        this.mountWaypointOrigin(null), this.render(null), null === (CC = this.stopLayout) || void 0 === CC || CC.call(this), this.stopLayout = null, null === (DC = this.stopWaypoint) || void 0 === DC || DC.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.uQ = !0
      }
    }

    function dD(CC, DC) {
      CC.hidden !== DC && (CC.hidden = DC)
    }
    const MD = .55,
      ID = .6;
    var eD = lC(40615);
    const qD = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class tD {
      constructor(CC, DC, lC, oC) {
        this.map = CC, this.quests = DC, this.compass = lC, this.display = new TD, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.uQ = !1, this.snapshot = null, this.texts = new Map, this.translate = oC
      }
      setTranslator(CC, DC) {
        this.translate = CC, this.locale = DC, this.metresFormat = new Intl.NumberFormat(DC), this.texts.clear()
      }
      translateCached(CC, DC) {
        const lC = void 0 === DC ? CC : `${CC} ${DC}`;
        let oC = this.texts.get(lC);
        return void 0 === oC && (this.texts.size >= 500 && this.texts.clear(), oC = this.translate(CC, void 0 === DC ? void 0 : {
          distance: DC
        }), this.texts.set(lC, oC)), oC
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(CC, DC, lC) {
        if (this.uQ) return;
        if (!CC) return this.snapshot = null, void this.display.render(null);
        const oC = this.map.getSnapshot().map,
          PC = lC.cameraHeading,
          AC = {
            ...this.display.compassSize,
            tanHalfFovX: lC.tanHalfFovX,
            pitch: lC.cameraPitch
          },
          KC = [];
        if (oC)
          for (const aC of this.compass.frame(CC, PC, DC)) {
            const CC = kC(aC.offset, AC);
            null !== CC && KC.push({
              ...aC,
              left: CC
            })
          }
        const LC = function(CC, DC) {
            const lC = [],
              oC = CC => "quest" === CC.kind ? CC.distance - 1 : CC.distance,
              aC = [...CC].sort(((CC, DC) => oC(CC) - oC(DC) || CC.id.localeCompare(DC.id)));
            for (const PC of aC) {
              let CC = !1;
              if ("quest" !== PC.kind)
                for (const oC of lC)
                  if (Math.abs(oC.left - PC.left) < DC) {
                    CC = !0;
                    break
                  } CC || lC.push(PC)
            }
            return lC
          }(KC, this.display.compassSpacing),
          vC = function(CC) {
            let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              lC = null;
            for (const oC of CC) Math.abs(oC.offset) <= DC && (!lC || oC.distance < lC.distance || oC.distance === lC.distance && Math.abs(oC.offset) < Math.abs(lC.offset)) && (lC = oC);
            return lC
          }(LC),
          bC = CC => {
            var DC;
            return null !== (DC = CC.displayName) && void 0 !== DC ? DC : this.translateCached(CC.nameKey)
          },
          hC = {
            compass: {
              markers: LC.map((CC => ({
                id: CC.id,
                icon: CC.icon,
                colour: CC.colour,
                name: bC(CC),
                left: CC.left
              }))),
              cardinals: eD.e.map((CC => {
                let {
                  name: DC,
                  bearing: lC
                } = CC;
                const oC = kC(cC.d.computeShortestRotation(PC, lC), AC);
                return {
                  name: DC,
                  left: null !== oC && void 0 !== oC ? oC : 0,
                  hidden: null === oC
                }
              })),
              label: vC ? `${bC(vC)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",EC(vC.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== oC && void 0 !== oC && oC.background) {
          const DC = CC[0] - oC.mapOrigin[0],
            lC = CC[2] - oC.mapOrigin[2],
            {
              rotation: AC,
              transform: KC
            } = (0, aC.g)(DC, lC, PC, oC.background.bounds);
          hC.minimap = {
            transform: KC,
            iconRotation: -AC + "rad"
          };
          const [LC, vC] = (0, aC.d)(DC, lC, oC.background.bounds);
          hC.player = {
            left: LC,
            top: vC,
            hidden: LC < 0 || vC < 0 || LC > 100 || vC > 100,
            rotation: -AC + "rad"
          }
        }
        const {
          waypoint: QC
        } = this.quests.getSnapshot();
        if ("search" === (null === QC || void 0 === QC ? void 0 : QC.questMarkerIcon) && null !== oC && void 0 !== oC && oC.background) {
          const {
            bounds: CC
          } = oC.background, [DC, lC] = (0, aC.d)(QC.position[0] - oC.mapOrigin[0], QC.position[2] - oC.mapOrigin[2], CC);
          hC.searchArea = {
            left: DC,
            top: lC,
            width: 6400 / (CC.mapMaxX - CC.mapMinX),
            height: 6400 / (CC.mapMaxZ - CC.mapMinZ),
            shapeSeed: QC.nameKey
          }
        }
        const rC = this.quests.getNotificationSnapshot(),
          yC = "completion" === (null === rC || void 0 === rC ? void 0 : rC.phase) && !nD(rC.kind);
        if (QC && !yC) {
          const DC = Math.hypot(...QC.position.map(((DC, lC) => DC - CC[lC]))),
            oC = Math.round(DC),
            aC = "talk" === QC.questMarkerIcon ? Math.min(1, Math.max(0, (10 - DC) / 5)) : 0,
            PC = lC.projectWorldPosToViewport(QC.position),
            AC = PC && lC.projectWorldPosToViewport([QC.position[0], QC.position[1] - 1, QC.position[2]]);
          hC.waypoint = {
            ...lC.projectWorldPosToScreenPos(QC.position),
            text: PC,
            nearness: aC * aC * (3 - 2 * aC),
            blockHeight: PC && AC ? AC.y - PC.y : null,
            name: this.translateCached(QC.nameKey),
            nameKey: QC.nameKey,
            markerIcon: QC.questMarkerIcon ? qD[QC.questMarkerIcon] : "quest",
            popupToken: (null === rC || void 0 === rC ? void 0 : rC.waypointNameKey) === QC.nameKey ? rC.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(oC)),
            hint: "search" === QC.questMarkerIcon && Math.hypot(QC.position[0] - CC[0], QC.position[2] - CC[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = hC, this.display.render(hC)
      }
      dispose() {
        this.uQ = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const FD = "skyblockSkillsView";
    class JD extends LC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          lC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC => CC,
          oC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          aC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC => CC;
        super(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = DC, this.translate = lC, this.locale = oC, this.itemName = aC, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = CC => {
          this.selected = CC, this.emit()
        }
      }
      setTranslator(CC, DC, lC) {
        this.translate = CC, this.locale = DC, this.itemName = lC, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(CC) {
        let DC = this.skillText.get(CC);
        return DC || (DC = {
          label: this.translate(`skyblockGame:${CC}`),
          description: this.translate(`skyblockGame:${CC}Description`)
        }, this.skillText.set(CC, DC)), DC
      }
      sources(CC) {
        if ("mining" === CC || "fishing" === CC) return this.buildSources(CC);
        let DC = this.sourceText.get(CC);
        return DC || (DC = this.buildSources(CC), this.sourceText.set(CC, DC)), DC
      }
      buildSources(CC) {
        const DC = this.translate;
        return "exploration" === CC ? [DC("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), DC("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === CC ? [DC("skyblockGame:logSource", {
          xp: this.number(cD["Maple Log"])
        })] : "combat" === CC ? [DC("skyblockGame:creatureKillSource"), DC("skyblockGame:noEnvironmentalXp")] : "farming" === CC ? [DC("skyblockGame:cropSource", {
          xp: this.number(QD["Wheat|FreshlyGrown"])
        }), DC("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), DC("skyblockGame:noYoungCropXp")] : Object.entries("mining" === CC ? kD : rD).map((CC => {
          let [lC, oC] = CC;
          return DC("skyblockGame:itemXpSource", {
            item: this.itemName(lC),
            xp: this.number(oC)
          })
        }))
      }
      number(CC) {
        return CC.toLocaleString(this.locale)
      }
      benefit(CC, DC) {
        const lC = aD(CC, DC);
        return this.translate(lC.translationKey, {
          bonus: this.number(lC.percent)
        })
      }
      nc(CC) {
        if (!this.uQ) {
          if ("snapshot" === CC.kind) this.progress = CC.progress, this.pending.clear(), this.recent = null;
          else if ("award" === CC.kind && this.progress) {
            const {
              award: DC
            } = CC;
            this.progress = {
              ...this.progress,
              [DC.skill]: DC.after
            };
            for (const [CC, oC] of this.pending) oC.skill === DC.skill && this.pending.delete(CC);
            const lC = DC.after.level > DC.before.level;
            this.recordGain(DC.skill, DC.amount, lC ? ++this.nextLevelUpToken : null), lC && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: DC.skill,
              beforeLevel: DC.before.level,
              level: DC.after.level
            })
          } else {
            if ("rejectBlock" === CC.kind) return void this.rejectBlock(CC.position);
            if ("open" === CC.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(CC, DC, lC) {
        if (!this.progress || this.uQ || lC) return;
        const oC = function(CC, DC) {
          const lC = CC.split("|")[0];
          return "Air" === DC || DC === `Barkless ${CC}` ? Object.hasOwn(cD, lC) ? {
            skill: "foraging",
            amount: cD[lC]
          } : "Air" !== DC ? null : Object.hasOwn(kD, CC) ? {
            skill: "mining",
            amount: kD[CC]
          } : LD(CC) ? {
            skill: "farming",
            amount: 10
          } : bD(CC) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(QD, CC) ? {
            skill: "farming",
            amount: QD[CC]
          } : Object.hasOwn(eC, CC) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(DC, "Air");
        if (!oC) return;
        const aC = CC.join(",");
        if (this.pending.has(aC)) return;
        const PC = this.predictedProgress(oC.skill).totalXp + oC.amount;
        Number.isSafeInteger(PC) && (this.pending.set(aC, {
          ...oC,
          expires: this.now() + 2e3
        }), this.recordGain(oC.skill, 0), this.emit())
      }
      rejectBlock(CC) {
        this.pending.delete(CC.join(",")) && this.emit()
      }
      jc() {
        if (this.uQ) return;
        let CC = !1;
        for (const [DC, lC] of this.pending) lC.expires <= this.now() && (this.pending.delete(DC), CC = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, CC = !0), CC && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(CC, DC) {
        var lC, oC;
        let aC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const PC = (null === (lC = this.recent) || void 0 === lC ? void 0 : lC.skill) === CC && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          AC = (null === (oC = this.recent) || void 0 === oC ? void 0 : oC.skill) === CC && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: CC,
          confirmed: PC + DC,
          expires: this.now() + 3e3,
          levelUpToken: null !== aC && void 0 !== aC ? aC : AC
        }
      }
      pendingXp(CC) {
        let DC = 0;
        for (const lC of this.pending.values()) lC.skill === CC && (DC += lC.amount);
        return DC
      }
      predictedProgress(CC) {
        const DC = this.progress[CC],
          lC = this.pendingXp(CC);
        return lC ? AD(DC.totalXp + lC, CC) : DC
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var CC, DC, lC;
        const oC = this.progress ? GC.map((CC => {
            const DC = this.predictedProgress(CC);
            return {
              ...this.text(CC),
              icon: yD[CC],
              benefit: this.benefit(CC, DC.level),
              sources: this.sources(CC),
              id: CC,
              selected: CC === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(DC.level)
              }),
              xp: null === DC.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(DC.xpIntoLevel),
                target: this.number(DC.xpForNextLevel)
              }),
              percent: null === DC.xpForNextLevel ? 100 : Math.min(100, DC.xpIntoLevel / DC.xpForNextLevel * 100)
            }
          })) : [],
          aC = oC.find((CC => {
            var DC;
            return CC.id === (null === (DC = this.recent) || void 0 === DC ? void 0 : DC.skill)
          })),
          PC = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: oC,
          detail: null !== (CC = oC.find((CC => CC.selected))) && void 0 !== CC ? CC : null,
          overallLevel: this.progress ? GC.reduce(((CC, DC) => CC + this.predictedProgress(DC).level), 0) : null,
          hud: aC && PC > 0 ? {
            skill: aC,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(PC)
            }),
            levelUpToken: null !== (DC = null === (lC = this.recent) || void 0 === lC ? void 0 : lC.levelUpToken) && void 0 !== DC ? DC : null,
            colour: XD(aC.id)
          } : null
        }
      }
    }
    const OD = Math.max(1600, 600, 950) + 400,
      VD = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      HD = "skyblockQuestsView",
      WD = "skyblockQuestNotificationView";
    class mD extends LC {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          AC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(CC, oC, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = DC, this.translate = lC, this.now = aC, this.locale = PC, this.publishNotification = AC, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var CC, DC;
          this.selected = null !== (CC = null === (DC = this.authoritative) || void 0 === DC ? void 0 : DC.trackedQuestId) && void 0 !== CC ? CC : null, this.show()
        }, this.select = CC => {
          this.selected = CC, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const CC = this.snapshot.detail;
          !this.uQ && null !== CC && void 0 !== CC && CC.canTrack && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = this.now() + 2500, this.waitingForTrack = !0, this.requestTracking(CC.id), this.emit())
        }, this.viewDialogue = () => {
          const CC = this.snapshot.detail;
          var DC;
          CC && (null === (DC = this.onViewDialogue) || void 0 === DC || DC.call(this, CC.id))
        }, this.notifications = new ED(aC, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var CC, DC;
        return null !== (CC = null === (DC = this.authoritative) || void 0 === DC ? void 0 : DC.trackedQuestId) && void 0 !== CC ? CC : null
      }
      notify(CC) {
        !this.uQ && this.notifications.enqueue(CC) && this.emitNotification()
      }
      setNotificationsHeld(CC) {
        (this.notifications.setHeld(CC) || CC) && this.emitNotification()
      }
      jc() {
        var CC, DC;
        if (this.uQ) return;
        this.notifications.jc() && this.emitNotification();
        let lC = !1;
        this.trackAvailableAt && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = 0, this.waitingForTrack = !1, lC = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, lC = !0);
        const oC = fD(this.authoritative);
        null !== oC && void 0 !== oC && null !== (CC = oC.questClock) && void 0 !== CC && CC.running && this.clockText(oC) !== (null === (DC = this.snapshot.tracked) || void 0 === DC ? void 0 : DC.clock) && (lC = !0), lC && this.emit()
      }
      setTranslator(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = CC, this.locale = DC, this.emitNotification(), this.emit()
      }
      nc(CC) {
        if (!this.uQ)
          if ("completion" === CC.kind) this.notify(CC.questCompletion);
          else if ("landmark" === CC.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: CC.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === CC.kind) {
          var DC, lC, oC;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: CC.npcNoteTitleKey,
            textKey: CC.npcNoteTextKey,
            params: null !== (DC = CC.npcNoteParams) && void 0 !== DC ? DC : {},
            nameKeys: null !== (lC = CC.npcNoteNameKeys) && void 0 !== lC ? lC : {},
            iconItem: null !== (oC = CC.npcNoteIconItem) && void 0 !== oC ? oC : null
          })
        } else if ("open" === CC.kind) this.show();
        else if ("guidance" === CC.kind) this.waypoint = CC.waypoint, this.compassTarget = CC.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === CC.kind) {
          this.authoritative = CC.snapshot, this.notifications.jc() && this.emitNotification(), this.receivedAt = this.now(), this.waitingForTrack = !1;
          const DC = this.trackedStepPulse;
          this.updateTrackedStepPulse(CC.snapshot), this.emit(), this.trackedStepPulse > DC && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.uQ || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var CC;
        return null !== (CC = this.translateWithIcons) && void 0 !== CC ? CC : this.translate
      }
      clockText(CC) {
        const DC = CC.questClock;
        if (!DC) return null;
        const lC = DC.elapsedMs + (DC.running ? this.now() - this.receivedAt : 0);
        return void 0 === DC.countdownFromMs ? UC(lC, !1) : UC(1e3 * Math.ceil(Math.max(0, DC.countdownFromMs - lC) / 1e3), !1)
      }
      updateTrackedStepPulse(CC) {
        var DC, lC, oC;
        const aC = fD(CC);
        if (!aC) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const PC = CC => aC.subquests.filter((DC => CC(DC.status))).map((CC => CC.id)),
          AC = PC((CC => "completed" === CC || "skipped" === CC)),
          KC = PC((CC => "locked" !== CC)),
          LC = (null === (DC = this.trackedSteps) || void 0 === DC ? void 0 : DC.questId) === aC.id && aC.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (LC) {
          const CC = AC.filter((CC => !LC.finished.has(CC))),
            DC = PC((CC => "active" === CC || "ready" === CC)).filter((CC => !LC.unlocked.has(CC)));
          CC.length > 0 && this.trackedStepPulse++, (CC.length > 0 || DC.length > 0) && (this.trackedChange = {
            finished: new Set(CC),
            unlocked: new Set(DC),
            expiresAt: this.now() + OD
          })
        } else {
          var vC;
          this.trackedStepPulse = (null === (vC = this.trackedSteps) || void 0 === vC ? void 0 : vC.questId) === aC.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: aC.id,
          progress: aC.progress,
          finished: new Set([...null !== (lC = null === LC || void 0 === LC ? void 0 : LC.finished) && void 0 !== lC ? lC : [], ...AC]),
          unlocked: new Set([...null !== (oC = null === LC || void 0 === LC ? void 0 : LC.unlocked) && void 0 !== oC ? oC : [], ...KC])
        }
      }
      entry(CC, DC) {
        var lC, oC;
        const aC = CC.id === (null === (lC = this.authoritative) || void 0 === lC ? void 0 : lC.trackedQuestId),
          PC = this.now() < this.trackAvailableAt,
          AC = this.questTextTranslator(),
          KC = CC.subquests.map((DC => {
            var lC, oC, PC, KC, LC, vC;
            const bC = null !== (lC = DC.handInNpcName) && void 0 !== lC ? lC : CC.giverName,
              cC = this.translate("skyblockGame:progress", {
                current: DC.progress.toLocaleString(this.locale),
                target: DC.target.toLocaleString(this.locale)
              }),
              hC = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: bC ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [DC.status],
              kC = "active" === DC.status || "ready" === DC.status;
            return {
              id: DC.id,
              name: RD(AC, DC.nameKey, DC.nameParams),
              description: RD(AC, DC.descriptionKey, DC.descriptionParams),
              progress: cC,
              status: DC.status,
              statusLabel: hC ? this.translate(hC, {
                npc: bC
              }) : cC,
              iconItem: kC && null !== (oC = DC.questIconItem) && void 0 !== oC ? oC : null,
              barPercent: "active" === DC.status && DC.showsProgressBar ? Math.min(100, 100 * DC.progress / DC.target) : null,
              justFinished: aC && null !== (PC = null === (KC = this.trackedChange) || void 0 === KC ? void 0 : KC.finished.has(DC.id)) && void 0 !== PC && PC,
              justUnlocked: aC && null !== (LC = null === (vC = this.trackedChange) || void 0 === vC ? void 0 : vC.unlocked.has(DC.id)) && void 0 !== LC && LC
            }
          }));
        return {
          id: CC.id,
          name: RD(AC, CC.nameKey, CC.nameParams),
          description: RD(AC, CC.descriptionKey, CC.descriptionParams),
          progress: DC ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: CC.progress.toLocaleString(this.locale),
            target: CC.target.toLocaleString(this.locale)
          }),
          completed: DC,
          tracked: aC,
          selected: CC.id === this.selected,
          canTrack: !DC && !aC && !PC,
          trackLabel: this.translate(aC ? "skyblockGame:trackingQuest" : this.waitingForTrack ? "skyblockGame:updating" : PC ? "skyblockGame:pleaseWait" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== CC.id,
          subquests: KC,
          focusStep: null !== (oC = KC.find((CC => null !== CC.barPercent))) && void 0 !== oC ? oC : null,
          clock: this.clockText(CC)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var CC, DC, lC, oC, aC, PC, AC, KC, LC, vC;
        const bC = [...null !== (CC = null === (DC = this.authoritative) || void 0 === DC ? void 0 : DC.active) && void 0 !== CC ? CC : [], ...null !== (lC = null === (oC = this.authoritative) || void 0 === oC ? void 0 : oC.completed) && void 0 !== lC ? lC : []];
        var cC, hC, kC, QC;
        bC.some((CC => CC.id === this.selected)) || (this.selected = null !== (cC = null !== (hC = null === (kC = this.authoritative) || void 0 === kC ? void 0 : kC.trackedQuestId) && void 0 !== hC ? hC : null === (QC = bC[0]) || void 0 === QC ? void 0 : QC.id) && void 0 !== cC ? cC : null);
        const rC = null !== (aC = null === (PC = this.authoritative) || void 0 === PC ? void 0 : PC.active.map((CC => this.entry(CC, !1)))) && void 0 !== aC ? aC : [];
        rC.sort(((CC, DC) => Number(DC.tracked) - Number(CC.tracked)));
        const yC = null !== (AC = null === (KC = this.authoritative) || void 0 === KC ? void 0 : KC.completed.map((CC => this.entry(CC, !0)))) && void 0 !== AC ? AC : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: rC,
          completed: yC,
          completedExpanded: this.completedExpanded,
          detail: null !== (LC = [...rC, ...yC].find((CC => CC.selected))) && void 0 !== LC ? LC : null,
          tracked: null !== (vC = rC.find((CC => CC.tracked))) && void 0 !== vC ? vC : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function fD(CC) {
      var DC;
      return null !== (DC = null === CC || void 0 === CC ? void 0 : CC.active.find((DC => DC.id === CC.trackedQuestId))) && void 0 !== DC ? DC : null
    }
    const GD = "skyblockDungeonsView";
    class gD extends LC {
      constructor(CC, DC) {
        let lC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          oC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = DC, this.locale = lC, this.requestEnter = oC, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = CC => {
          this.selected = CC, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const CC = this.pickerEntry(),
            DC = null === CC || void 0 === CC ? void 0 : CC.difficulties[this.pageIndex];
          void 0 !== DC && null !== DC.unlockedBoss && (this.close(), this.requestEnter(CC.id, DC.difficulty))
        }
      }
      setTranslator(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = CC, this.locale = DC, this.emit()
      }
      nc(CC) {
        var DC, lC;
        if (!this.uQ) return "open" === CC.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== CC.kind ? "snapshot" === CC.kind && (this.authoritative = CC.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (DC = null === (lC = this.pickerEntry()) || void 0 === lC ? void 0 : lC.difficulties.length) && void 0 !== DC ? DC : 1) - 1)), null === CC.snapshot && this.open ? this.close() : this.emit()) : this.choose(CC.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(CC) {
        var DC;
        const lC = null === (DC = this.authoritative) || void 0 === DC ? void 0 : DC.dungeons.find((DC => DC.id === CC));
        void 0 !== lC ? this.open && this.pickerDungeonId === CC || (this.pickerDungeonId = CC, this.pageIndex = Math.max(0, lC.difficulties.findLastIndex((CC => null !== CC.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${CC}`)
      }
      turnTo(CC) {
        var DC, lC;
        const oC = null !== (DC = null === (lC = this.pickerEntry()) || void 0 === lC ? void 0 : lC.difficulties.length) && void 0 !== DC ? DC : 0;
        CC < 0 || CC >= oC || CC === this.pageIndex || (this.pageIndex = CC, this.emit())
      }
      pickerEntry() {
        var CC, DC;
        return null !== (CC = null === (DC = this.authoritative) || void 0 === DC ? void 0 : DC.dungeons.find((CC => CC.id === this.pickerDungeonId))) && void 0 !== CC ? CC : null
      }
      difficulty(CC) {
        const DC = CC.completions > 0,
          lC = null === CC.bestMs ? null : UC(CC.bestMs);
        return {
          difficulty: CC.difficulty,
          label: this.translate(sC[CC.difficulty]),
          colour: ZC[CC.difficulty],
          beaten: DC,
          bestTime: lC,
          completions: CC.completions,
          summary: DC ? [null === lC ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: lC
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: CC.completions.toLocaleString(this.locale)
          })].filter((CC => null !== CC)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(CC) {
        const DC = CC.difficulties.map((CC => this.difficulty(CC))),
          lC = DC.filter((CC => CC.beaten)).length;
        return {
          id: CC.id,
          name: this.translate(CC.nameKey),
          selected: CC.id === this.selected,
          beatenSummary: `${lC} / ${DC.length}`,
          difficulties: DC
        }
      }
      picker() {
        const CC = this.pickerEntry();
        if (null === CC || 0 === CC.difficulties.length) return null;
        const DC = CC.difficulties.map(((DC, lC) => {
          var oC, aC, PC, AC;
          const KC = DC.unlockedBoss,
            LC = null === KC ? this.lockedHint(CC, lC) : null;
          return {
            ...this.difficulty(DC),
            unlocked: null !== KC,
            bossName: null === KC ? null : this.translate(KC.bossNameKey),
            bossMobType: null !== (oC = null === KC || void 0 === KC ? void 0 : KC.bossMobType) && void 0 !== oC ? oC : null,
            bossMobVariation: null !== (aC = null === KC || void 0 === KC ? void 0 : KC.bossMobVariation) && void 0 !== aC ? aC : null,
            lockedHint: null !== (PC = null === LC || void 0 === LC ? void 0 : LC.text) && void 0 !== PC ? PC : null,
            lockedHintHighlight: null !== (AC = null === LC || void 0 === LC ? void 0 : LC.highlight) && void 0 !== AC ? AC : null,
            current: lC === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(CC.nameKey),
          pages: DC,
          page: DC[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < DC.length - 1
        }
      }
      lockedHint(CC, DC) {
        var lC, oC, aC;
        if (0 === DC && "number" === typeof CC.combatLevelLock) {
          const DC = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: CC.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: DC,
            colour: XD("combat"),
            icon: yD.combat
          })
        }
        const PC = null !== (lC = null === (oC = this.authoritative) || void 0 === oC ? void 0 : oC.dungeons) && void 0 !== lC ? lC : [],
          AC = DC > 0 ? CC : null !== (aC = PC[PC.indexOf(CC) - 1]) && void 0 !== aC ? aC : null,
          KC = DC > 0 ? CC.difficulties[DC - 1] : null === AC || void 0 === AC ? void 0 : AC.difficulties[0];
        if (null === AC || void 0 === KC) return null;
        const LC = this.translate(AC.nameKey);
        if (null === KC.unlockedBoss) return AC === CC ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, KC.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: LC
        }, KC.difficulty);
        const vC = this.translate(KC.unlockedBoss.bossNameKey);
        return AC === CC ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: vC
        }, KC.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: vC,
            dungeon: LC
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(CC, DC, lC) {
        return this.hintHighlighting(CC, DC, "difficulty", {
          name: this.translate(sC[lC]),
          colour: ZC[lC],
          icon: null
        })
      }
      hintHighlighting(CC, DC, lC, oC) {
        let {
          name: aC,
          colour: PC,
          icon: AC
        } = oC;
        const KC = this.translate(CC, {
          ...DC,
          [lC]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(CC, {
            ...DC,
            [lC]: aC
          }),
          highlight: 2 === KC.length ? {
            before: KC[0],
            name: aC,
            after: KC[1],
            colour: PC,
            icon: AC
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var CC, DC, lC;
        const oC = null !== (CC = null === (DC = this.authoritative) || void 0 === DC ? void 0 : DC.dungeons) && void 0 !== CC ? CC : [];
        var aC, PC;
        oC.some((CC => CC.id === this.selected)) || (this.selected = null !== (aC = null === (PC = oC[0]) || void 0 === PC ? void 0 : PC.id) && void 0 !== aC ? aC : null);
        const AC = oC.map((CC => this.entry(CC)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: AC,
          detail: null !== (lC = AC.find((CC => CC.selected))) && void 0 !== lC ? lC : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const zD = ["mining", "farming", "foraging", "fishing", "combat"],
      YD = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      ND = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function pD() {
      for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
      return DC.map(((CC, DC) => ({
        amount: CC,
        coins: YD[DC],
        xp: ND[DC]
      })))
    }
    const Cl = pD(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Dl = pD(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      ll = pD(50, 100, 250, 500, 1e3, 2500, 5e3),
      ol = pD(25, 50, 100, 250, 500, 1e3),
      al = pD(10, 25, 50, 100, 250, 500, 1e3),
      Pl = pD(1, 5, 10, 25, 50);

    function Al(CC, DC) {
      return {
        id: CC,
        category: "fishing",
        item: DC,
        drops: [DC],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : al
      }
    }
    const Kl = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Dl
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: ll
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: ll
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: ol
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: ol
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Dl
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Cl
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Cl
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Cl
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: ll
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Dl
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Dl
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Dl
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: ll
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: ll
      }, Al("wheatfish", "Wheatfish"), Al("darter", "Darter"), Al("sunset_minnow", "Sunset Minnow"), Al("root_flounder", "Root Flounder"), Al("greenfin_loach", "Greenfin Loach"), Al("red_strongfish", "Red Strongfish"), Al("green_strongfish", "Green Strongfish"), Al("boomerang_fish", "Boomerang Fish"), Al("seahorse", "Seahorse"), Al("spined_stickleback", "Spined Stickleback"), Al("moon_strongfish", "Moon Strongfish"), Al("boulder_bass", "Boulder Bass"), Al("grass_snapper", "Grass Snapper"), Al("crystal_wheatfish", "Crystalized Wheatfish", Pl), Al("moonstone_pupfish", "Moonstone Pupfish", Pl), Al("reedglass_minnow", "Reedglass Minnow"), Al("mangrove_herring", "Mangrove Herring"), Al("mudline_perch", "Mudline Perch"), Al("coastal_mullet", "Coastal Mullet"), Al("reef_sardine", "Reef Sardine"), Al("root_perch", "Root Perch"), Al("driftwood_catfish", "Driftwood Catfish"), Al("aether_minnow", "Aether Minnow"), Al("needlefish", "Tri-Pointed Needlefish"), Al("threadfin_bream", "Threadfin Bream"), Al("mudbelly_tilapia", "Mudbelly Tilapia"), Al("rotslab_eel", "Rotslab Eel"), Al("polarflash_electron", "Polarflash Electron"), Al("mireback_carp", "Mireback Carp"), Al("blackwater_bream", "Blackwater Bream"), Al("stone_grouper", "Stone Grouper"), Al("shadeback_ray", "Shadeback Ray"), Al("glacial_silverfish", "Glacial Silverfish"), Al("hatchetfish", "Hatchetfish"), Al("moonlit_boomerang", "Moonlit Boomerang Fish"), Al("murkborne_ray", "Murkborne Ray"), Al("bamboo_catfish", "Bamboo Catfish"), Al("mossback_arapaima", "Mossback Arapaima"), Al("murk_stingray", "Murk Stingray"), Al("channel_sawfish", "Channel Sawfish"), Al("boned_sturgeon", "Boned Sturgeon"), Al("oarfish", "Oarfish"), Al("snakehead", "Snakehead", Pl), Al("eldertide_leviathan", "Eldertide Leviathan", Pl), Al("pithead", "Pithead"), Al("electric_eel", "Electric Eel"), Al("shadow_darter", "Shadow Darter"), Al("abyss_carp", "Abyss Carp"), Al("nomai_moray", "Nomai Moray"), Al("silver_dragonfish", "Silver Dragonfish"), Al("giant_moray", "Giant Moray"), Al("coelacanth", "Coelacanth", Pl), Al("frost_herring", "Frost Herring"), Al("permafrost_halibut", "Permafrost Halibut"), Al("glacial_lanternfish", "Glacial Lanternfish"), Al("frozen_grenadier", "Frozen Grenadier"), Al("blackfin_icefish", "Blackfin Icefish"), Al("moonfish", "Moonfish"), Al("alpha_strongfish", "Alpha Moon Strongfish"), Al("deep_lanternfish", "Deepwater Lanternfish", Pl), Al("pearlescent_moonfish", "Pearlescent Moonfish", Pl), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Dl
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: ol
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: ol
      }],
      Ll = (new Map(Kl.map((CC => [CC.id, CC]))), new Map),
      vl = new Map;
    for (const ZK of Kl) {
      for (const [CC, DC] of Object.entries(null !== (bl = ZK.blocks) && void 0 !== bl ? bl : {})) {
        var bl;
        Ll.set(CC, {
          collection: ZK,
          amount: DC
        })
      }
      for (const CC of null !== (cl = ZK.drops) && void 0 !== cl ? cl : []) {
        var cl;
        vl.set(CC, ZK)
      }
    }

    function hl(CC, DC) {
      let lC = 0;
      for (; lC < CC.tiers.length && DC >= CC.tiers[lC].amount;) lC++;
      return lC
    }
    const kl = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Ql(CC) {
      return kl[CC - 1]
    }
    const rl = "skyblockCollectionsView";
    class yl extends LC {
      constructor(CC, DC) {
        let lC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          oC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC => CC;
        super(CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = DC, this.locale = lC, this.itemName = oC, this.counts = null, this.category = "mining", this.selected = Kl[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = CC => {
          this.category = CC, this.selected = this.inCategory(CC)[0].id, this.emit()
        }, this.select = CC => {
          this.selected = CC, this.emit()
        }
      }
      setTranslator(CC, DC, lC) {
        this.translate = CC, this.locale = DC, this.itemName = lC, this.emit()
      }
      nc(CC) {
        if (!this.uQ)
          if ("collOpen" !== CC.kind) {
            (CC.collFull || null === this.counts) && (this.counts = new Map);
            for (const [DC, lC] of CC.collCounts) this.counts.set(DC, lC);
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
        var CC;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const DC = this.inCategory(this.category).map((CC => this.collectionView(CC))),
          lC = Kl.reduce(((CC, DC) => CC + this.tierOf(DC)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: zD.map((CC => this.categoryView(CC))),
          collections: DC,
          detail: null !== (CC = DC.find((CC => CC.selected))) && void 0 !== CC ? CC : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(lC)
          })
        }
      }
      categoryView(CC) {
        const DC = this.inCategory(CC),
          lC = DC.reduce(((CC, DC) => CC + this.tierOf(DC)), 0),
          oC = DC.reduce(((CC, DC) => CC + DC.tiers.length), 0);
        return {
          id: CC,
          label: this.translate(`skyblockGame:${CC}`),
          icon: yD[CC],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(lC),
            target: this.number(oC)
          }),
          selected: CC === this.category
        }
      }
      collectionView(CC) {
        var DC, lC;
        const oC = null !== (DC = this.counts.get(CC.id)) && void 0 !== DC ? DC : 0,
          aC = hl(CC, oC),
          PC = null !== (lC = CC.tiers[aC]) && void 0 !== lC ? lC : null,
          AC = 0 === aC ? 0 : CC.tiers[aC - 1].amount;
        return {
          id: CC.id,
          name: this.itemName(CC.item),
          icon: CC.item,
          selected: CC.id === this.selected,
          locked: 0 === oC,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(oC)
          }),
          tier: 0 === aC ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(aC),
          percent: null === PC ? 100 : Math.min(100, (oC - AC) / (PC.amount - AC) * 100),
          progress: null === PC ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(oC),
            target: this.number(PC.amount)
          }),
          nextReward: null === PC ? null : this.reward(CC, PC.coins, PC.xp)
        }
      }
      reward(CC, DC, lC) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(DC),
          xp: this.number(lC),
          skill: this.translate(`skyblockGame:${CC.category}`)
        })
      }
      tierLabel(CC) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Ql(CC)
        })
      }
      tierOf(CC) {
        var DC;
        return hl(CC, null !== (DC = this.counts.get(CC.id)) && void 0 !== DC ? DC : 0)
      }
      inCategory(CC) {
        return Kl.filter((DC => DC.category === CC))
      }
      number(CC) {
        return CC.toLocaleString(this.locale)
      }
    }
    const il = "skyblockPortalTransitView",
      Xl = "skyblockPortalArrival";
    class Rl {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.zb = CC, this.storage = DC, this.now = lC, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      nc(CC) {
        const DC = {
          zoneNameKey: CC.transitZoneNameKey,
          variation: CC.transitZoneVariation,
          colour: CC.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Xl, DC), this.show("departure", DC.zoneNameKey, DC.colour, CC.transitDurationMs, CC.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Xl)
        }))
      }
      resumeArrival(CC) {
        const DC = this.storage.getItem(Xl);
        this.storage.removeItem(Xl), null === DC || DC.variation !== CC || this.now() - DC.departedAt > 3e4 || this.show("arrival", DC.zoneNameKey, DC.colour, 3200, 2e4)
      }
      finishArrival(CC) {
        var DC;
        "arrival" === (null === (DC = this.view) || void 0 === DC ? void 0 : DC.phase) && this.view.token === CC && (this.clearTimer(), this.view = null, this.zb(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(CC, DC, lC, oC, aC, PC) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: CC,
          zoneNameKey: DC,
          colour: lC,
          durationMs: oC
        }, this.zb(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.zb(null), null === PC || void 0 === PC || PC()
        }), aC)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const El = "skyblockDailyRewardView",
      xl = "skyblockDailyRewardCoin";
    class nl {
      constructor(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          LC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.zb = CC, this.isBusy = DC, this.holdQuestPopups = lC, this.onHeldCoinsChanged = oC, this.onCoinLanded = aC, this.onStarted = PC, this.onFinished = AC, this.onItemLanded = KC, this.now = LC, this.eK = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var CC, DC;
        return null !== (CC = null === (DC = this.playing) || void 0 === DC ? void 0 : DC.view) && void 0 !== CC ? CC : null
      }
      getHeldCoins() {
        var CC, DC;
        let lC = 0;
        for (const oC of this.eK) lC += oC.coins;
        return lC - (null !== (CC = null === (DC = this.playing) || void 0 === DC ? void 0 : DC.released) && void 0 !== CC ? CC : 0)
      }
      nc(CC) {
        "dailyRewardClaimed" !== CC.kind ? (this.queue.push(CC), this.jc()) : this.eK.push({
          coins: CC.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      jc() {
        const CC = this.now();
        if (null === this.playing) return this.releaseUnshown(CC), void this.startNext(CC);
        const DC = this.playing,
          lC = CC - DC.startedAt,
          oC = DC.view.flyingCoins,
          aC = function(CC, DC) {
            let lC = 0;
            for (; lC < DC && ul(lC, DC) <= CC;) lC++;
            return lC
          }(lC, oC);
        if (aC !== DC.landed) {
          for (let CC = aC - DC.landed > 2 ? aC - 1 : DC.landed; CC < aC; CC++) this.onCoinLanded(CC, oC);
          DC.landed = aC, DC.released = Math.round(DC.view.coins * aC / oC), this.onHeldCoinsChanged()
        }
        for (; DC.itemsLanded < DC.view.items.length && 2e3 + 160 * DC.itemsLanded + 630 <= lC;) this.onItemLanded(DC.itemsLanded), DC.itemsLanded++;
        lC >= DC.view.durationMs && (this.finish(), this.startNext(CC))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.eK = [], this.zb(null)
      }
      startNext(CC) {
        if (0 === this.queue.length || this.isBusy()) return;
        const DC = this.queue.shift();
        this.token++;
        const lC = {
          token: this.token,
          day: DC.dailyRewardDay,
          coins: DC.dailyRewardCoins,
          items: DC.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: DC.dailyRewardDay === jC ? 24 : 14
        };
        this.playing = {
          view: lC,
          startedAt: CC,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.zb(lC), this.onStarted(lC)
      }
      finish() {
        this.eK.shift(), this.playing = null, this.holdQuestPopups(!1), this.zb(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(CC) {
        if (this.queue.length > 0 || 0 === this.eK.length) return;
        const DC = this.eK.length;
        this.eK = this.eK.filter((DC => CC - DC.receivedAt < 6e4)), this.eK.length !== DC && this.onHeldCoinsChanged()
      }
    }

    function wl(CC, DC) {
      return 450 + 715 * CC / (DC - 1)
    }

    function ul(CC, DC) {
      return wl(CC, DC) + 650
    }
    const jl = "skyblockMailboxView";
    class Sl {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.zb = CC, this.isBusy = DC, this.onStarted = lC, this.now = oC, this.waiting = [], this.playing = null, this.token = 0, this.itemName = CC => CC
      }
      getSnapshot() {
        var CC, DC;
        return null !== (CC = null === (DC = this.playing) || void 0 === DC ? void 0 : DC.view) && void 0 !== CC ? CC : null
      }
      setItemName(CC) {
        this.itemName = CC
      }
      nc(CC) {
        this.waiting.push(...CC.mailLetters), this.jc()
      }
      jc() {
        const CC = this.now();
        null !== this.playing && CC - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.zb(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(CC)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.zb(null)
      }
      start(CC) {
        const DC = this.waiting.slice(0, 3);
        this.token++;
        const lC = {
          token: this.token,
          letters: DC.map((CC => this.toView(CC))),
          more: this.waiting.length - DC.length,
          durationMs: 4500 + 700 * DC.length
        };
        this.waiting = [], this.playing = {
          view: lC,
          startedAt: CC
        }, this.zb(lC), this.onStarted(lC)
      }
      toView(CC) {
        return {
          coins: CC.mailCoins,
          items: CC.mailItems.map((CC => {
            var DC;
            return {
              itemName: CC.mailItemName,
              amount: CC.mailItemAmount,
              label: null !== (DC = CC.mailItemLabel) && void 0 !== DC ? DC : this.itemName(CC.mailItemName)
            }
          })),
          reasonKey: CC.mailReasonKey,
          reasonParams: CC.mailReasonParams
        }
      }
    }
    const Bl = "skyblockQuestGraphView",
      sl = "skyblockDevQuestJump";

    function Zl(CC) {
      if (0 === CC.length) return "";
      const DC = [`M ${CC[0].x} ${CC[0].y}`];
      for (let oC = 1; oC < CC.length - 1; oC++) {
        const lC = CC[oC + 1];
        DC.push(`Q ${CC[oC].x} ${CC[oC].y} ${(CC[oC].x+lC.x)/2} ${(CC[oC].y+lC.y)/2}`)
      }
      const lC = CC[CC.length - 1];
      return DC.push(`L ${lC.x} ${lC.y}`), DC.join(" ")
    }

    function Ul(CC, DC) {
      return CC < DC ? `${CC}|${DC}` : `${DC}|${CC}`
    }
    class Tl extends LC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(CC, lC, oC), this.translate = DC, this.requestJump = aC, this.requestArrive = PC, this.storage = AC, this.now = KC, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = CC => {
          CC !== this.hoveredId && (this.hoveredId = CC, this.emit())
        }, this.jump = CC => {
          this.close(), this.requestJump(CC)
        }
      }
      nc(CC) {
        if (!this.uQ)
          if ("graph" !== CC.kind) {
            if ("jumping" === CC.kind) {
              const DC = {
                questId: CC.graphQuestId,
                variation: CC.graphVariation,
                completes: CC.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(sl, DC)
            }
          } else {
            const DC = ++this.graphCount;
            lC.e(136).then((() => lC(7642))).then((lC => {
              let {
                default: oC
              } = lC;
              this.uQ || DC !== this.graphCount || (this.layout = function(CC, DC, lC) {
                var oC, aC;
                const PC = new CC.graphlib.Graph;
                PC.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), PC.setDefaultEdgeLabel((() => ({})));
                const AC = new Set;
                for (const bC of DC) AC.add(bC.graphQuestId), PC.setNode(bC.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const KC = lC.filter((CC => AC.has(CC.graphFromId) && AC.has(CC.graphToId) && CC.graphFromId !== CC.graphToId)),
                  LC = new Map;
                for (const bC of [...KC].sort(((CC, DC) => Number("awaits" === CC.graphEdgeKind) - Number("awaits" === DC.graphEdgeKind)))) {
                  const CC = Ul(bC.graphFromId, bC.graphToId);
                  LC.has(CC) || (LC.set(CC, bC), PC.setEdge(bC.graphFromId, bC.graphToId))
                }
                CC.layout(PC);
                const vC = PC.graph();
                return {
                  width: Math.ceil(null !== (oC = vC.width) && void 0 !== oC ? oC : 0),
                  height: Math.ceil(null !== (aC = vC.height) && void 0 !== aC ? aC : 0),
                  nodes: DC.map((CC => {
                    var DC, lC;
                    const oC = PC.node(CC.graphQuestId);
                    return {
                      node: CC,
                      left: (null !== (DC = oC.x) && void 0 !== DC ? DC : 0) - 95,
                      top: (null !== (lC = oC.y) && void 0 !== lC ? lC : 0) - 26
                    }
                  })),
                  edges: KC.map((CC => {
                    var DC;
                    const lC = LC.get(Ul(CC.graphFromId, CC.graphToId)),
                      oC = null !== (DC = PC.edge(lC.graphFromId, lC.graphToId).points) && void 0 !== DC ? DC : [];
                    return {
                      edge: CC,
                      key: `${CC.graphFromId}|${CC.graphToId}|${CC.graphEdgeKind}`,
                      path: Zl(lC.graphFromId === CC.graphFromId ? oC : [...oC].reverse())
                    }
                  })),
                  plans: new Map(DC.map((CC => [CC.graphQuestId, new Set([CC.graphQuestId, ...CC.graphPlanIds])])))
                }
              }(oC, CC.graphNodes, CC.graphEdges), this.show())
            })).catch((CC => {
              console.error("The quest graph could not be laid out", CC)
            }))
          }
      }
      resumeJump(CC) {
        const DC = this.storage.getItem(sl);
        this.storage.removeItem(sl), null === DC || DC.variation !== CC || this.now() - DC.departedAt > 6e4 || this.requestArrive(DC.questId, DC.completes)
      }
      setTranslator(CC) {
        this.translate = CC, this.emit()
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
        var CC, DC;
        return null !== (CC = null === this.hoveredId || null === (DC = this.layout) || void 0 === DC ? void 0 : DC.plans.get(this.hoveredId)) && void 0 !== CC ? CC : new Set
      }
      buildSnapshot() {
        const CC = this.layout;
        if (null === CC) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const DC = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: CC.width,
          height: CC.height,
          nodes: CC.nodes.map((CC => {
            let {
              node: lC,
              left: oC,
              top: aC
            } = CC;
            return {
              id: lC.graphQuestId,
              name: this.translate(lC.graphNameKey),
              detail: null === lC.graphGiverName ? lC.graphZoneId : `${lC.graphGiverName} \xb7 ${lC.graphZoneId}`,
              state: lC.graphState,
              left: oC,
              top: aC,
              inPlan: DC.has(lC.graphQuestId),
              hovered: lC.graphQuestId === this.hoveredId
            }
          })),
          edges: CC.edges.map((CC => {
            let {
              edge: lC,
              key: oC,
              path: aC
            } = CC;
            return {
              key: oC,
              kind: lC.graphEdgeKind,
              path: aC,
              inPlan: DC.has(lC.graphFromId) && DC.has(lC.graphToId)
            }
          })),
          planning: DC.size > 0
        }
      }
    }
    var dl = lC(39117);
    const Ml = 250,
      Il = 2150,
      el = -2.8,
      ql = 2.2,
      tl = -27,
      Fl = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Jl = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      Ol = Math.round(50 + 1e3 * (Jl.delay + Jl.period / 2)),
      Vl = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Hl = Array.from({
        length: 26
      }, ((CC, DC) => {
        const lC = 2.39996 * DC,
          oC = .5 + .618034 * DC % 1 * .23,
          aC = DC % 3 !== 2;
        return {
          rune: aC ? Vl[7 * DC % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(lC)*oC).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(lC)*oC).toFixed(3)})`,
            "--spin": 40 * (DC % 5 - 2) + "deg",
            "--size": (aC ? 1 + DC % 4 * .2 : .3 + DC % 2 * .15) + "rem",
            "--duration": `${(1.8+7*DC%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*DC%3).toFixed(2)}s`
          }
        }
      }));

    function Wl(CC, DC) {
      return Array.from({
        length: 30 + 3 * CC + (DC ? 10 : 0)
      }, ((CC, DC) => {
        const lC = DC < 4,
          oC = lC ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          aC = lC ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          PC = lC ? 2.2 : .6 + Math.random(),
          AC = lC ? .3 : Math.random() < .5 ? .16 : .24,
          KC = lC ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": oC,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${aC.toFixed(2)}rem`,
          "--length": `${PC.toFixed(2)}rem`,
          "--width": `${AC}rem`,
          "--duration": `${Math.round(KC)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function ml(CC) {
      let {
        zeta: DC,
        period: lC
      } = CC;
      const oC = 2 * Math.PI / lC;
      return {
        w: oC,
        decay: DC * oC / Math.sqrt(1 - DC * DC)
      }
    }
    let fl = !1;

    function Gl() {
      if (fl) return;
      fl = !0;
      const CC = document.createElement("style");
      CC.textContent = function() {
        const CC = ml(Fl),
          DC = ml(Jl),
          lC = DC => Math.exp(-CC.decay * DC) * Math.sin(CC.w * DC),
          oC = lC(Math.atan(CC.w / CC.decay) / CC.w),
          aC = .25,
          PC = 2.15,
          AC = Math.round(215),
          KC = [];
        for (let LC = 0; LC <= AC; LC++) {
          const CC = LC / AC * PC;
          let vC = Math.sin(Math.min(CC, aC) / aC * Math.PI / 2) ** 2,
            bC = 0,
            cC = 1,
            hC = 1 - .2 * vC,
            kC = 1;
          if (CC >= aC) {
            const AC = CC - aC,
              KC = Math.max(0, AC - .05);
            vC = Math.exp(-KC / .05), bC = lC(KC + Fl.lead * (1 - Math.exp(-KC / Fl.rush))) / oC;
            const LC = KC - Jl.delay,
              QC = LC <= 0 ? 0 : 1 - Math.exp(-DC.decay * LC) * (Math.cos(DC.w * LC) + DC.decay / DC.w * Math.sin(DC.w * LC)),
              rC = Math.max(0, (CC - 1.77) / (PC - 1.77));
            cC = (1 + (Jl.to - 1) * QC) * (1 + .08 * rC), hC = 1.1 + 1.5 * Math.exp(-AC / .07) + .3 * Math.exp(-(((1e3 * AC - Ol) / 100) ** 2)) + .8 * rC, kC = 1 - rC ** 1.5
          }
          const QC = .15 * vC + el * bC,
            rC = -.1 * vC + ql * bC,
            yC = 3 * vC + tl * bC;
          KC.push(`${(LC/AC*100).toFixed(3)}% { opacity: ${kC.toFixed(3)}; transform: translate(${QC.toFixed(3)}rem, ${rC.toFixed(3)}rem) rotate(${yC.toFixed(2)}deg) scale(${cC.toFixed(3)}); filter: brightness(${hC.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${KC.join(" ")} }`
      }(), document.head.append(CC)
    }
    const gl = "skyblockForgeView",
      zl = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Yl extends LC {
      constructor(CC, DC, lC, oC, aC) {
        super(CC, lC, oC), this.translate = DC, this.requestForge = aC, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (CC, DC) => {
          var lC, oC;
          null !== this.forging || (null !== (lC = this.owned[(0, dl.q)(DC, CC)]) && void 0 !== lC ? lC : 0) <= 0 || (this.selected[CC] = this.selected[CC] === DC ? null : DC, this.status = null, null === (oC = this.onPartSelected) || void 0 === oC || oC.call(this), this.emit())
        }, this.forge = CC => {
          var DC, lC;
          const oC = this.selectedParts();
          if (null === oC || this.isPending() || !this.open) return;
          const aC = (0, dl.n)(oC);
          if (null === aC || aC.coalCost > this.coal) return;
          const PC = this.preview(aC),
            AC = null !== (DC = null === (lC = this.onForgeStarted) || void 0 === lC ? void 0 : lC.call(this, PC.tier, PC.named, CC)) && void 0 !== DC ? DC : () => {};
          if (this.dropArrival(), CC) {
            const CC = {
              id: ++this.forgeId,
              preview: PC,
              timers: [],
              stopSounds: AC,
              landed: !1,
              reply: null
            };
            CC.timers.push(setTimeout((() => {
              CC.landed = !0, null !== CC.reply && (this.apply(CC.reply), CC.reply = null, this.emit())
            }), Ml), setTimeout((() => {
              this.finishForge(CC)
            }), Il)), this.forging = CC
          }
          this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestForge(oC)
        }, this.snapshot = this.buildSnapshot()
      }
      nc(CC) {
        var DC;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === CC.forgeMessageKind) return this.dropForge(), this.apply(CC), this.status = null, this.show(), void(null === (DC = this.onOpened) || void 0 === DC || DC.call(this));
        const lC = this.forging;
        if (null !== lC && null !== CC.forgeRefusalKey) this.dropForge();
        else if (null !== lC && !lC.landed) return void(lC.reply = CC);
        this.apply(CC), this.emit()
      }
      apply(CC) {
        if (this.owned = CC.forgeOwnedParts, this.coal = CC.forgeCoalOwned, this.keepSelectionOwned("open" === CC.forgeMessageKind), null !== CC.forgeForgedSwordId) {
          var DC;
          const lC = (0, dl.n)(CC.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (DC = null === lC || void 0 === lC ? void 0 : lC.displayName) && void 0 !== DC ? DC : ""
            }
          }
        } else null !== CC.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: CC.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(CC) {
        this.translate = CC, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(CC) {
        var DC;
        this.forging = null;
        const lC = this.selectedParts(),
          oC = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: CC.id,
          sameSword: null !== lC && (null === (DC = (0, dl.n)(lC)) || void 0 === DC ? void 0 : DC.displayName) === CC.preview.name,
          timer: oC
        }, this.emit()
      }
      dropForge() {
        const CC = this.forging;
        if (null !== CC) {
          this.forging = null;
          for (const DC of CC.timers) clearTimeout(DC);
          CC.stopSounds(), null !== CC.reply && this.apply(CC.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      isPending() {
        return this.awaitingReply || null !== this.pacing
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var CC, DC, lC;
        const oC = this.selectedParts(),
          aC = null === oC ? null : (0, dl.n)(oC),
          PC = null !== (CC = null === (DC = this.forging) || void 0 === DC ? void 0 : DC.preview) && void 0 !== CC ? CC : null === aC ? null : this.preview(aC);
        return {
          enabled: this.received,
          open: this.open,
          slots: dl.j.map((CC => ({
            kind: CC,
            label: this.translate(zl[CC]),
            parts: this.partsFor(CC)
          }))),
          coalOwned: this.coal,
          preview: PC,
          unformedSword: dl.f[null !== (lC = this.selected.Blade) && void 0 !== lC ? lC : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((CC => CC > 0)),
          canForge: null !== PC && !PC.coalShort && !this.isPending(),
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
      preview(CC) {
        return {
          name: CC.displayName,
          lore: CC.lore,
          baseSword: CC.baseSword,
          enchantmentTier: CC.enchantmentTier,
          tier: Number(CC.enchantmentTier.slice(-1)),
          named: CC.named,
          stats: this.stats(CC),
          effects: CC.effects,
          coalCost: CC.coalCost,
          coalShort: null === this.forging && CC.coalCost > this.coal
        }
      }
      partsFor(CC) {
        const DC = [];
        for (const oC of dl.e) {
          var lC;
          const aC = (0, dl.q)(oC, CC),
            PC = null !== (lC = this.owned[aC]) && void 0 !== lC ? lC : 0;
          PC > 0 && DC.push({
            material: oC,
            itemName: aC,
            owned: PC,
            selected: this.selected[CC] === oC,
            placeholder: !1
          })
        }
        if (0 === DC.length) {
          const lC = dl.e[0];
          DC.push({
            material: lC,
            itemName: (0, dl.q)(lC, CC),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return DC
      }
      stats(CC) {
        const DC = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${CC.powerMultiplier.toFixed(2)}`,
          better: CC.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${CC.damageMultiplier.toFixed(2)}`,
          better: CC.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/CC.cooldownMultiplier).toFixed(2)}`,
          better: CC.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${CC.knockbackMultiplier.toFixed(2)}`,
          better: CC.knockbackMultiplier > 1
        }];
        return CC.reachBonus > 0 && DC.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${CC.reachBonus.toFixed(1)}`,
          better: !0
        }), CC.damageReduction > 0 && DC.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*CC.damageReduction)}%`,
          better: !0
        }), DC
      }
      selectedParts() {
        const {
          Blade: CC,
          Guard: DC,
          Handle: lC
        } = this.selected;
        return null === CC || null === DC || null === lC ? null : {
          blade: CC,
          guard: DC,
          handle: lC
        }
      }
      keepSelectionOwned(CC) {
        for (const lC of dl.j) {
          var DC;
          const oC = this.selected[lC];
          if (null !== oC && (null !== (DC = this.owned[(0, dl.q)(oC, lC)]) && void 0 !== DC ? DC : 0) > 0) continue;
          if (!CC) {
            this.selected[lC] = null;
            continue
          }
          const aC = [...dl.e].reverse().find((CC => {
            var DC;
            return (null !== (DC = this.owned[(0, dl.q)(CC, lC)]) && void 0 !== DC ? DC : 0) > 0
          }));
          this.selected[lC] = null !== aC && void 0 !== aC ? aC : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), null !== this.pacing && (clearTimeout(this.pacing), this.pacing = null), super.dispose()
      }
    }
    const Nl = "skyblockSmugglerView",
      pl = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Co extends LC {
      constructor(CC, DC, lC, oC, aC) {
        super(CC, lC, oC), this.translate = DC, this.requestBuy = aC, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = CC => CC, this.onBought = null, this.buy = CC => {
          const DC = this.deals[CC];
          void 0 !== DC && !this.isPending() && this.open && !this.soldOut.has(CC) && this.canAfford(DC) && (this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestBuy(this.day, CC))
        }, this.snapshot = this.buildSnapshot()
      }
      nc(CC) {
        if (this.received = !0, this.day = CC.smugglerDay, this.deals = CC.smugglerDeals, this.rivets = CC.smugglerRivetsOwned, this.crests = CC.smugglerCrestsOwned, this.soldOut = new Set(CC.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + CC.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === CC.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = CC.smugglerBoughtSlot, null !== CC.smugglerBoughtSlot) {
          var DC, lC;
          const oC = this.deals[CC.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === oC ? "" : this.dealName(oC),
              amount: String(null !== (DC = null === oC || void 0 === oC ? void 0 : oC.smugglerDealAmount) && void 0 !== DC ? DC : 0)
            }
          }, this.boughtCount++, null === (lC = this.onBought) || void 0 === lC || lC.call(this)
        } else null !== CC.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: CC.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(CC, DC, lC) {
        this.translate = CC, void 0 !== lC && (this.itemName = lC), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(CC) {
        if (null !== CC.smugglerDealUniqueName) return CC.smugglerDealUniqueName;
        const DC = pl[CC.smugglerDealItem];
        return void 0 === DC ? this.itemName(CC.smugglerDealItem) : this.translate(DC)
      }
      canAfford(CC) {
        return CC.smugglerDealRivets <= this.rivets && CC.smugglerDealCrests <= this.crests
      }
      isPending() {
        return this.awaitingReply || null !== this.pacing
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((CC, DC) => ({
            slot: DC,
            itemName: CC.smugglerDealItem,
            displayName: this.dealName(CC),
            enchantmentTier: CC.smugglerDealEnchantmentTier,
            amount: CC.smugglerDealAmount,
            rivets: CC.smugglerDealRivets,
            crests: CC.smugglerDealCrests,
            soldOut: this.soldOut.has(DC),
            justBought: this.boughtSlot === DC
          }))),
          rivetsOwned: this.rivets,
          crestsOwned: this.crests,
          rotatesAtMs: this.rotatesAtMs,
          pending: this.isPending(),
          status: null === this.status ? null : {
            tone: this.status.tone,
            text: this.translate(this.status.key, this.status.params)
          },
          boughtCount: this.boughtCount
        }
      }
      dispose() {
        this.received = !1, this.clearReplyTimeout(), null !== this.pacing && (clearTimeout(this.pacing), this.pacing = null), super.dispose()
      }
    }
    const Do = "skyblockPassageView",
      oo = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function ao(CC, DC) {
      return CC(oo[DC])
    }

    function Po(CC, DC, lC, oC) {
      const aC = Math.ceil((lC - oC) / 864e5),
        PC = ao(CC, DC);
      return aC > 1 ? CC("skyblockGame:passageNextDays", {
        phase: PC,
        days: String(aC)
      }) : CC("skyblockGame:passageNextSoon", {
        phase: PC
      })
    }
    class Ao extends LC {
      constructor(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(CC, lC, oC), this.translate = DC, this.now = aC, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = CC => CC, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      nc(CC) {
        this.message = CC, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(CC, DC, lC) {
        this.translate = CC, void 0 !== lC && (this.itemName = lC), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(CC) {
        return {
          itemName: CC.passageFish,
          displayName: this.itemName(CC.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(CC.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const CC = this.message;
        return null === CC ? {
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
          phase: CC.passagePhase,
          phaseName: ao(this.translate, CC.passagePhase),
          visitors: CC.passageVisitors.map((CC => this.describe(CC))),
          resting: this.describe(CC.passageResting),
          nextPhase: CC.passageNextPhase,
          next: Po(this.translate, CC.passageNextPhase, CC.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    var Ko = lC(40654);
    const Lo = "skyblockKeepersChairView";
    class vo extends LC {
      constructor(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : new Ko.b;
        super(CC, lC, oC), this.translate = DC, this.requestAim = aC, this.now = PC, this.pacer = AC, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.unsubscribePacer = void 0, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = CC => CC, this.aim = CC => {
          !this.awaitingReply && this.open && this.atChair && CC !== this.favoured && (null === CC || this.islands.some((DC => DC.keepersChairIslandId === CC && DC.keepersChairIslandRelit))) && this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestAim(null !== CC && void 0 !== CC ? CC : "none"))
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = AC.subscribe((() => {
          this.emit()
        }))
      }
      nc(CC) {
        var DC, lC;
        this.received = !0;
        const oC = this.favoured,
          aC = this.atChair;
        var PC;
        return this.islands = CC.keepersChairIslands, this.favoured = CC.keepersChairFavoured, this.passage = null !== (DC = CC.keepersChairPassage) && void 0 !== DC ? DC : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (lC = CC.keepersChairAtChair) || void 0 === lC || lC, "place" === CC.keepersChairMessageKind ? (!aC && this.atChair && "refused" === (null === (PC = this.status) || void 0 === PC ? void 0 : PC.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === CC.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== CC.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: CC.keepersChairRefusalKey,
          island: null
        } : this.favoured !== oC && (this.status = null === this.favoured ? {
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
      receivePassage(CC) {
        this.received && (this.passage = CC, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(CC, DC, lC) {
        this.translate = CC, void 0 !== lC && (this.itemName = lC), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.aimedCount = 0
      }
      isPending() {
        return this.awaitingReply || this.pacer.isPacing()
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      islandName(CC) {
        const DC = this.islands.find((DC => DC.keepersChairIslandId === CC));
        return void 0 === DC ? CC : this.translate(DC.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const CC = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          DC = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((CC => {
            const DC = CC.keepersChairFeaturedFish;
            return {
              id: CC.keepersChairIslandId,
              name: this.translate(CC.keepersChairIslandNameKey),
              relit: CC.keepersChairIslandRelit,
              featuredFish: null === DC ? null : {
                itemName: DC,
                displayName: this.itemName(DC)
              },
              favoured: CC.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.isPending(),
          status: null === CC ? null : {
            tone: CC.tone,
            text: this.translate(CC.key, null === CC.island ? void 0 : {
              island: this.islandName(CC.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === DC ? null : {
            phase: DC.keepersChairPassagePhase,
            phaseName: ao(this.translate, DC.keepersChairPassagePhase),
            nextPhase: DC.keepersChairPassageNextPhase,
            next: Po(this.translate, DC.keepersChairPassageNextPhase, DC.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const bo = "skyblockReachLogView",
      co = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      ho = "Caught Fish",
      ko = [1, 2, 4];

    function Qo(CC, DC) {
      return CC.map((CC => ({
        ...CC,
        reachLogPageFish: CC.reachLogPageFish.map((CC => ({
          ...CC,
          reachLogFishFresh: DC(CC)
        })))
      })))
    }
    class ro extends LC {
      constructor(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : new Ko.b;
        super(CC, lC, oC), this.translate = DC, this.requestOpen = aC, this.pacer = PC, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.unsubscribePacer = void 0, this.itemName = CC => CC, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestOpen()))
        }, this.selectPage = CC => {
          this.pages.some((DC => DC.reachLogIslandId === CC)) && (this.selected = CC, this.emit())
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = PC.subscribe((() => {
          this.emit()
        }))
      }
      nc(CC) {
        if (this.received = !0, "status" === CC.reachLogMessageKind) return !0 === CC.reachLogNews && this.markNews(), this.serverFresh = CC.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const DC = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== CC.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Qo(CC.reachLogPages, (CC => CC.reachLogFishFresh || this.heldFresh.has(CC.reachLogFishItem))), this.letGoShown = CC.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, DC) this.showPages();
          else {
            for (const CC of this.pages)
              for (const DC of CC.reachLogPageFish) DC.reachLogFishFresh && this.heldFresh.add(DC.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(CC, DC, lC) {
        this.translate = CC, this.pageViews = null, void 0 !== lC && (this.itemName = lC), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Qo(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var CC, DC, lC, oC;
        const aC = this.pages.find((CC => CC.reachLogPageFish.some((CC => CC.reachLogFishFresh))));
        if (void 0 !== aC) return aC.reachLogIslandId;
        if (null !== this.selected && this.pages.some((CC => CC.reachLogIslandId === this.selected))) return this.selected;
        return null !== (CC = null !== (DC = null === (lC = this.pages.filter((CC => CC.reachLogIslandAwake)).at(-1)) || void 0 === lC ? void 0 : lC.reachLogIslandId) && void 0 !== DC ? DC : null === (oC = this.pages[0]) || void 0 === oC ? void 0 : oC.reachLogIslandId) && void 0 !== CC ? CC : null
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
          pending: this.awaitingReply || this.pacer.isPacing(),
          freshCount: this.serverFresh + this.heldFresh.size,
          news: this.news,
          newsToken: this.newsToken,
          selected: this.selected,
          letGoShown: this.letGoShown,
          pages: this.pageViews ??= this.buildPages()
        }
      }
      buildPages() {
        return this.pages.map((CC => {
          var DC;
          return {
            id: CC.reachLogIslandId,
            name: this.translate(CC.reachLogIslandNameKey),
            awake: CC.reachLogIslandAwake,
            gold: CC.reachLogPageGold,
            caught: CC.reachLogPageFish.filter((CC => CC.reachLogFishCaught && !CC.reachLogFishVisitor)).length,
            total: CC.reachLogPageFish.filter((CC => !CC.reachLogFishVisitor)).length,
            fish: CC.reachLogPageFish.map((CC => {
              const DC = CC.reachLogFishBestKg;
              return {
                itemName: CC.reachLogFishItem,
                name: CC.reachLogFishCaught ? this.itemName(CC.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: CC.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / CC.reachLogFishChance))
                }),
                best: CC.reachLogFishCaught ? null === DC ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: DC.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: CC.reachLogFishMarks,
                ribbons: ko.map((DC => 0 !== (CC.reachLogFishRibbons & DC))),
                glimmer: 0 !== (8 & CC.reachLogFishRibbons),
                halo: 0 !== (32 & CC.reachLogFishRibbons),
                fresh: CC.reachLogFishFresh,
                visitor: CC.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (DC = CC.reachLogPageReturner) && void 0 !== DC ? DC : null)
          }
        }))
      }
      buildReturner(CC) {
        return null === CC ? null : {
          itemName: CC.reachLogReturnerFishItem,
          line: this.translate(CC.reachLogReturnerLineKey, {
            name: this.translate(CC.reachLogReturnerNameKey),
            trinket: this.translate(CC.reachLogReturnerTrinketKey)
          }),
          back: CC.reachLogReturnerBack
        }
      }
      receivePassagePhase(CC) {
        null !== this.passagePhase && this.passagePhase !== CC && (this.pagesCurrent = !1), this.passagePhase = CC
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const yo = "skyblockLampLightView";
    class io {
      constructor(CC, DC, lC, oC) {
        this.zb = CC, this.translate = DC, this.requestCommand = lC, this.pacer = oC, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.awaitingTag = null, this.awaitingOff = !1, this.offQueued = !1, this.offTag = null, this.lastTag = 0, this.replyTimeout = null, this.offTimeout = null, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.uQ = !1, this.unsubscribePacer = void 0, this.removePriority = void 0, this.getSnapshot = () => this.snapshot, this.setRelease = CC => {
          CC ? this.send("release on") : this.awaitingOff || (this.awaitingOff = !0, this.offQueued = !0, this.sendQueuedOff(), this.emit())
        }, this.buy = CC => {
          this.send(`buy ${CC}`)
        }, this.socket = CC => {
          this.send(`socket ${null!==CC&&void 0!==CC?CC:dC}`)
        }, this.wearTint = CC => {
          this.send(`tint ${null!==CC&&void 0!==CC?CC:dC}`)
        }, this.setSituation = CC => {
          this.situation = CC, this.emit()
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = oC.subscribe((() => {
          this.sendQueuedOff(), this.emit()
        })), this.removePriority = oC.addPriority({
          waiting: () => this.offQueued,
          flush: () => {
            this.sendQueuedOff()
          }
        })
      }
      nc(CC) {
        if (this.message = CC, null !== CC.lampLightShop && (this.shop = CC.lampLightShop), "open" === CC.lampLightKind && (this.refusalKey = null), "reply" === CC.lampLightKind) {
          var DC;
          const aC = null !== (DC = CC.lampLightReplyTag) && void 0 !== DC ? DC : null,
            PC = null !== aC && aC === this.offTag;
          var lC, oC;
          if (PC ? this.settleOff() : null !== aC && aC !== this.awaitingTag || this.settleReply(), this.refusalKey = CC.lampLightRefusalKey, null !== CC.lampLightBought && !PC) this.sparkle = {
            id: CC.lampLightBought,
            count: (null !== (lC = null === (oC = this.sparkle) || void 0 === oC ? void 0 : oC.count) && void 0 !== lC ? lC : 0) + 1
          }
        }
        CC.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === CC.lampLightKind && (this.lastGained = CC.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(CC) {
        CC !== this.atChair && (this.atChair = CC, CC && (this.refusalKey = null), this.emit())
      }
      setTranslator(CC, DC) {
        this.translate = CC, this.locale = null !== DC && void 0 !== DC ? DC : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.clearReplyTimeout(), this.settleOff(), this.unsubscribePacer(), this.removePriority(), this.message = null, this.shop = null, this.emit(), this.uQ = !0
      }
      send(CC) {
        var DC;
        if (null !== this.awaitingTag || "ready" !== (null === (DC = this.message) || void 0 === DC ? void 0 : DC.lampLightStatus) || !this.atChair) return;
        if (this.sendQueuedOff(), this.offQueued || !this.pacer.tryStart()) return;
        const lC = this.nextTag();
        this.awaitingTag = lC, this.replyTimeout = setTimeout((() => {
          this.replyTimeout = null, this.awaitingTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-${CC} ${lC}`), this.emit()
      }
      sendQueuedOff() {
        if (!this.offQueued || !this.pacer.canSendPriority()) return;
        this.offQueued = !1;
        const CC = this.nextTag();
        this.offTag = CC, this.pacer.start(), this.offTimeout = setTimeout((() => {
          this.offTimeout = null, this.awaitingOff = !1, this.offTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-release off ${CC}`)
      }
      nextTag() {
        return this.lastTag = this.lastTag % 999999 + 1, this.lastTag
      }
      settleOff() {
        this.awaitingOff = !1, this.offQueued = !1, this.offTag = null, null !== this.offTimeout && (clearTimeout(this.offTimeout), this.offTimeout = null)
      }
      settleReply() {
        this.awaitingTag = null, this.clearReplyTimeout()
      }
      isPending() {
        return null !== this.awaitingTag || this.offQueued || this.pacer.isPacing()
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      emit() {
        this.uQ || (this.snapshot = this.buildSnapshot(), this.zb(this.snapshot))
      }
      formatLight(CC) {
        return Math.floor(CC).toLocaleString(this.locale)
      }
      formatPercent(CC) {
        const DC = 100 * CC;
        return DC >= 10 ? Math.round(DC).toLocaleString(this.locale) : DC.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(CC, DC) {
        if ("bite" === CC) return this.translate("skyblockGame:lampLightBite", {
          seconds: (DC.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === CC) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(DC.lampLightRareChance)
        });
        if ("notice" === CC) return null === DC.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(DC.lampLightNoticeChance)
        });
        const lC = "meter" === CC ? DC.lampLightMeterCatches : DC.lampLightBloomCatches;
        return null === lC ? null : this.translate("meter" === CC ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(lC))
        })
      }
      oddsLines(CC, DC) {
        const lC = (CC, DC) => {
            var lC;
            return null !== (lC = {
              bite: DC.lampLightBiteMs,
              rare: DC.lampLightRareChance,
              meter: DC.lampLightMeterCatches,
              bloom: DC.lampLightBloomCatches,
              notice: DC.lampLightNoticeChance
            } [CC]) && void 0 !== lC ? lC : 0
          },
          oC = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          aC = [];
        for (const PC of ["bite", "rare", "meter", "bloom", "notice"]) {
          const AC = this.formatOdds(PC, CC),
            KC = this.formatOdds(PC, DC);
          if (null === AC || null === KC || "bite" !== PC && "rare" !== PC && AC === KC) continue;
          const LC = lC(PC, DC) - lC(PC, CC),
            vC = oC[PC] ? LC < 0 : LC > 0;
          aC.push({
            label: PC,
            before: AC,
            after: KC,
            tone: AC === KC ? "same" : vC ? "better" : "worse"
          })
        }
        return aC
      }
      charmView(CC, DC, lC) {
        const oC = CC.lampLightCharmId.charAt(0).toUpperCase() + CC.lampLightCharmId.slice(1),
          aC = "bloom" === this.situation;
        return {
          id: CC.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${oC}`),
          effect: this.translate(`skyblockGame:lampLightCharm${oC}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(CC.lampLightCharmCost)
          }),
          owned: CC.lampLightCharmOwned,
          affordable: lC >= CC.lampLightCharmCost,
          socketed: DC.lampLightSocketed === CC.lampLightCharmId,
          lines: this.oddsLines(aC ? DC.lampLightBareBloom : DC.lampLightBareOpen, aC ? CC.lampLightCharmBloom : CC.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var CC, DC, lC, oC;
        const aC = this.message,
          PC = "ready" === (null === aC || void 0 === aC ? void 0 : aC.lampLightStatus) ? this.shop : null,
          AC = null !== (CC = null === aC || void 0 === aC ? void 0 : aC.lampLightBalance) && void 0 !== CC ? CC : 0,
          KC = this.atChair,
          LC = "loading" === (null === aC || void 0 === aC ? void 0 : aC.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === aC || void 0 === aC ? void 0 : aC.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          vC = "ready" !== (null === aC || void 0 === aC ? void 0 : aC.lampLightStatus) || KC ? null !== (DC = this.refusalKey) && void 0 !== DC ? DC : LC : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== aC && "locked" !== aC.lampLightStatus,
          status: null !== (lC = null === aC || void 0 === aC ? void 0 : aC.lampLightStatus) && void 0 !== lC ? lC : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(AC)
          }),
          releasing: null !== (oC = null === aC || void 0 === aC ? void 0 : aC.lampLightReleasing) && void 0 !== oC && oC,
          gained: null === aC || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === aC || void 0 === aC ? void 0 : aC.lampLightStatus) && KC && !this.isPending(),
          situation: this.situation,
          shop: null === PC ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: PC.lampLightOddsRod,
              island: this.translate(PC.lampLightIslandNameKey)
            }),
            heldRod: null !== PC.lampLightHeldRod,
            charms: PC.lampLightCharms.map((CC => this.charmView(CC, PC, AC))),
            tints: PC.lampLightTints.map((CC => {
              const DC = CC.lampLightTintId,
                [lC, oC, aC] = CC.lampLightTintColour;
              return {
                id: DC,
                name: this.translate(`skyblockGame:lampLightTint${DC.charAt(0).toUpperCase()}${DC.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(CC.lampLightTintCost)
                }),
                owned: CC.lampLightTintOwned,
                affordable: AC >= CC.lampLightTintCost,
                wearing: PC.lampLightTint === DC,
                colour: `rgb(${lC}, ${oC}, ${aC})`
              }
            })),
            wearingIslandColours: null === PC.lampLightTint
          },
          notice: null === vC ? null : this.translate(vC),
          sparkle: this.sparkle
        }
      }
    }
    const Xo = "skyblockMagmawardView";
    class Ro {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.zb = CC, this.now = DC, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = JC.map((() => 0)), this.wornAt = JC.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      nc(CC) {
        var DC, lC;
        const oC = JC.map(((DC, lC) => !0 === CC.magmawardPiecesWorn[lC]));
        if (!oC.includes(!0)) return this.snapshot = null, void this.zb(null);
        const aC = this.now(),
          PC = this.snapshot;
        null === PC && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const AC = CC.magmawardFuelCarried,
          KC = !oC.includes(!1);
        let LC = null !== (DC = null === PC || void 0 === PC ? void 0 : PC.pulse) && void 0 !== DC ? DC : null,
          vC = null !== (lC = null === PC || void 0 === PC ? void 0 : PC.flare) && void 0 !== lC ? lC : null;
        CC.magmawardFuelBurned ? (LC = "burn", vC = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = aC, this.flareAt = aC) : null !== PC && AC > PC.fuel && (LC = "gain", this.pulseToken++, this.pulseAt = aC), KC && null !== PC && !PC.fullSet && (vC = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = aC, this.setLitAt = aC);
        const bC = JC.map(((CC, DC) => (oC[DC] && null !== PC && !PC.pieces[DC].worn && (this.wornTokens[DC]++, this.wornAt[DC] = aC), {
          itemName: CC,
          worn: oC[DC],
          wornToken: this.wornTokens[DC],
          justWorn: oC[DC] && this.isPlaying(this.wornAt[DC], aC)
        })));
        this.snapshot = {
          pieces: bC,
          wornCount: oC.filter(Boolean).length,
          fullSet: KC,
          fuel: AC,
          fuelState: AC <= 0 ? "empty" : AC <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, aC) ? LC : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, aC) ? vC : null,
          flareToken: this.flareToken,
          setLit: KC && this.isPlaying(this.setLitAt, aC),
          setLitToken: this.setLitToken
        }, this.zb(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.zb(null)
      }
      isPlaying(CC, DC) {
        return DC - CC < 1200
      }
    }
    const Eo = "skyblockGlowtideView";
    class xo {
      constructor(CC) {
        this.zb = CC, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = CC => {
          this.arrow = CC, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      nc(CC) {
        this.bloom = CC.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.zb(null))
      }
      afterRender(CC, DC) {
        const lC = this.bloom;
        if (null === lC || null === CC) return;
        const oC = lC.glowtideBloomX - CC[0],
          aC = lC.glowtideBloomZ - CC[2],
          PC = Math.hypot(oC, aC),
          AC = this.snapshot,
          KC = null !== AC && void 0 !== AC && AC.inRange ? 1 : 0,
          LC = PC <= 12.5 + KC && CC[1] - lC.glowtideBloomY <= 10 + KC;
        !LC || null !== AC && void 0 !== AC && AC.inRange || this.inRangeToken++;
        const vC = {
          colour: lC.glowtideBloomColour,
          inRange: LC,
          distance: Math.round(PC),
          inRangeToken: this.inRangeToken
        };
        (null === AC || vC.colour !== AC.colour || vC.inRange !== AC.inRange || !LC && vC.distance !== AC.distance) && (this.snapshot = vC, this.zb(vC));
        const bC = cC.d.computeShortestRotation(DC, (0, cC.Fb)([oC, 0, aC]));
        null === this.arrow || Math.abs(bC - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${bC}rad)`, this.arrowTurn = bC)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.zb(null)
      }
    }
    const no = "skyblockGlowMeterView";
    class wo {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.zb = CC, this.now = DC, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      nc(CC) {
        const DC = this.now(),
          {
            glowMeterFill: lC,
            glowMeterCapacity: oC
          } = CC,
          aC = lC >= oC,
          PC = this.snapshot;
        null !== PC && (aC && !PC.full && (this.fullToken++, this.fullAt = DC), PC.full && !aC ? (this.burstToken++, this.burstAt = DC) : lC > PC.fill && (this.gainToken++, this.gainAt = DC)), this.snapshot = {
          fill: lC,
          mc: oC,
          ratio: Math.min(1, Math.max(0, lC / oC)),
          full: aC,
          rares: CC.glowMeterRares,
          ready: aC && this.isPlaying(this.fullAt, DC),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, DC),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, DC),
          gainToken: this.gainToken
        }, this.zb(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.zb(null)
      }
      isPlaying(CC, DC) {
        return DC - CC < 2e3
      }
    }
    const uo = "skyblockHushWaitView";
    class jo {
      constructor(CC) {
        this.zb = CC, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      nc(CC) {
        let {
          hushWaitMs: DC,
          hushWaitTotalMs: lC,
          hushWaitLines: oC
        } = CC;
        if (this.clearTimers(), this.token++, 0 === oC.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (DC <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: oC[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const aC = Math.max(null !== lC && void 0 !== lC ? lC : DC, DC),
          PC = aC - DC,
          AC = CC => aC * CC / oC.length,
          KC = CC => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: aC,
              elapsedMs: PC,
              line: oC[CC],
              lineIndex: CC
            })
          };
        let LC = 0;
        for (; LC + 1 < oC.length && AC(LC + 1) <= PC;) LC++;
        KC(LC);
        for (let vC = LC + 1; vC < oC.length; vC++) this.later(AC(vC) - PC, (() => {
          KC(vC)
        }));
        this.later(DC, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(CC) {
        this.snapshot = CC, this.zb(CC)
      }
      later(CC, DC) {
        this.timers.push(setTimeout(DC, CC))
      }
      clearTimers() {
        for (const CC of this.timers) clearTimeout(CC);
        this.timers = []
      }
    }
    const So = "skyblockTideChartsView",
      Bo = 36e5,
      so = 864e5;

    function Zo(CC, DC, lC) {
      const [oC, aC, PC, AC] = CC.tideChartArea, KC = Math.floor(DC), LC = Math.floor(lC);
      return KC >= oC && KC <= PC && LC >= aC && LC <= AC
    }

    function Uo(CC, DC, lC) {
      const [oC, aC, PC, AC] = CC.tideChartWater;
      return function(CC, DC, lC, oC, aC, PC) {
        const AC = 4 - OC(Math.floor(aC) - (CC - lC), lC);
        return 5 * OC(Math.floor(PC) - (DC - oC), oC) + AC
      }(oC, aC, PC, AC, DC, lC)
    }

    function To(CC, DC, lC) {
      const oC = CC.tideCharts;
      for (let aC = 0; aC < oC.length; aC++)
        if (Zo(oC[aC], DC, lC)) return oC[aC];
      return null
    }

    function Mo(CC, DC, lC) {
      const oC = Math.max(0, DC - lC);
      return oC > so ? CC("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(oC / so))
      }) : oC > Bo ? CC("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(oC / Bo))
      }) : CC("skyblockGame:tideChartsTurnSoon")
    }
    class Io extends LC {
      constructor(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(CC, lC, oC), this.translate = DC, this.now = aC, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.yk = CC => {
          this.picked = CC, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      nc(CC) {
        const DC = this.message;
        if (null !== DC)
          for (const oC of CC.tideCharts) {
            var lC;
            const CC = DC.tideCharts.find((CC => CC.tideChartIsland === oC.tideChartIsland)),
              aC = oC.tideChartLit & ~(null !== (lC = null === CC || void 0 === CC ? void 0 : CC.tideChartLit) && void 0 !== lC ? lC : 0);
            void 0 !== CC && 0 !== aC && (this.pulse = {
              island: oC.tideChartIsland,
              cells: aC,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = CC, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(CC, DC) {
        var lC;
        const oC = null === this.message || Number.isNaN(CC) ? null : To(this.message, CC, DC),
          aC = null !== (lC = null === oC || void 0 === oC ? void 0 : oC.tideChartIsland) && void 0 !== lC ? lC : null,
          PC = null === oC ? -1 : function(CC, DC, lC) {
            const [oC, aC, PC, AC] = CC.tideChartWater;
            return function(CC, DC, lC, oC, aC, PC, AC) {
              return ((aC - CC) / (lC + AC)) ** 2 + ((PC - DC) / (oC + AC)) ** 2 <= 1
            }(oC, aC, PC, AC, DC, lC, 2) ? Uo(CC, DC, lC) : -1
          }(oC, CC, DC);
        return (aC !== this.hereIsland || PC !== this.hereCell) && (this.hereIsland = aC, this.hereCell = PC, null !== aC && (this.lastIsland = aC), !0)
      }
      afterRender(CC) {
        if (null === this.message) return;
        this.lastX = null === CC ? Number.NaN : CC[0], this.lastZ = null === CC ? Number.NaN : CC[2];
        const DC = this.locate(this.lastX, this.lastZ),
          lC = this.expirePulses();
        (DC || lC || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const CC = this.now();
        return !(!this.open || CC - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = CC, Mo(this.translate, this.message.tideChartTurnsInMs, CC - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(CC, DC) {
        const lC = null === this.message ? null : To(this.message, CC, DC);
        if (null === lC) return;
        const oC = Uo(lC, CC, DC);
        0 === (lC.tideChartPreBlank & 1 << oC) && (this.cast = {
          island: lC.tideChartIsland,
          cell: oC,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const CC = this.now();
        let DC = !1;
        return 0 !== this.pulse.cells && CC - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, DC = !0), null !== this.cast && CC - this.cast.atMs >= 1500 && (this.cast = null, DC = !0), DC
      }
      setTranslator(CC) {
        this.translate = CC, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(CC, DC) {
        var lC;
        return null !== (lC = CC.tideCharts.find((CC => CC.tideChartIsland === DC))) && void 0 !== lC ? lC : null
      }
      describe(CC) {
        var DC, lC, oC;
        const aC = CC.tideChartIsland,
          PC = [];
        for (let kC = 0; kC < 25; kC++) {
          const DC = 1 << kC;
          0 !== (CC.tideChartLit & DC) ? PC.push("lit") : 0 !== (CC.tideChartClear & DC) ? PC.push("clear") : 0 !== (CC.tideChartPreBlank & DC) ? PC.push("shore") : PC.push("water")
        }
        const AC = function(CC) {
            let DC = 0;
            for (let lC = CC >>> 0; 0 !== lC; lC &= lC - 1) DC++;
            return DC
          }(CC.tideChartLit),
          KC = CC.tideChartInkCount,
          LC = this.translate(CC.tideChartIslandNameKey),
          vC = this.translate("skyblockGame:tideChartsLit", {
            lit: String(AC),
            ink: String(KC)
          }),
          bC = null === CC.tideChartPictureNameKey ? null : this.translate(CC.tideChartPictureNameKey),
          cC = this.hereIsland === aC && -1 !== this.hereCell ? this.hereCell : null,
          hC = [`${LC}: ${vC}.`];
        if (null !== bC && hC.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: bC
          })), null !== cC) {
          const CC = Math.floor(cC / 5) + 1,
            DC = cC % 5 + 1;
          hC.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(CC),
            column: String(DC)
          }))
        }
        return {
          island: aC,
          islandName: LC,
          cells: PC,
          hereCell: cC,
          lit: AC,
          ink: KC,
          litText: vC,
          pictureName: bC,
          gridLabel: hC.join(" "),
          pulseCells: this.pulse.island === aC ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (DC = this.cast) || void 0 === DC ? void 0 : DC.island) === aC ? this.cast.cell : null,
          castToken: null !== (lC = null === (oC = this.cast) || void 0 === oC ? void 0 : oC.token) && void 0 !== lC ? lC : 0
        }
      }
      buildSnapshot() {
        var CC, DC, lC;
        const oC = this.message;
        if (null === oC || 0 === oC.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const aC = this.findChart(oC, this.hereIsland),
          PC = null !== (CC = null !== (DC = null !== (lC = this.findChart(oC, this.open ? this.picked : null)) && void 0 !== lC ? lC : aC) && void 0 !== DC ? DC : this.findChart(oC, this.lastIsland)) && void 0 !== CC ? CC : oC.tideCharts[0],
          AC = null === aC ? null : this.describe(aC);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: AC,
          card: PC === aC ? AC : this.describe(PC),
          turnsText: Mo(this.translate, oC.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(oC.tideChartBookCount)
          }),
          tabs: oC.tideCharts.map((CC => ({
            island: CC.tideChartIsland,
            name: this.translate(CC.tideChartIslandNameKey),
            selected: CC.tideChartIsland === PC.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const eo = "skyblockRegularsView",
      qo = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      to = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Fo(CC, DC) {
      return "given" === CC ? DC.given : "owed" === CC ? DC.owed : DC.goal
    }
    class Jo extends LC {
      constructor(CC, DC, lC, oC) {
        super(CC, lC, oC), this.translate = DC, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = CC => CC, this.openIsland = CC => {
          this.selected = CC, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = CC => {
          this.selected = CC, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      nc(CC) {
        this.message = CC, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const CC = this.openedFromReachLog;
        return this.openedFromReachLog = !1, CC
      }
      setTranslator(CC, DC, lC) {
        this.translate = CC, void 0 !== lC && (this.itemName = lC), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(CC, DC, lC) {
        return {
          text: this.translate(Fo(CC, DC), lC),
          given: "given" === CC
        }
      }
      describeRegular(CC, DC) {
        const lC = this.translate,
          oC = null !== CC.regularKg,
          aC = CC.regularMeetings,
          PC = oC ? 0 === aC ? lC("skyblockGame:regularsNotMet") : 1 === aC ? lC("skyblockGame:regularsMeetingsOne") : lC("skyblockGame:regularsMeetings", {
            count: aC
          }) : "";
        return {
          id: CC.regularId,
          name: lC(CC.regularNameKey),
          line: lC(CC.regularLineKey),
          itemName: CC.regularFishItem,
          fishName: this.itemName(CC.regularFishItem),
          tagged: oC,
          size: null === CC.regularKg ? lC("skyblockGame:regularsNotTagged") : lC("skyblockGame:regularsSize", {
            kg: CC.regularKg.toFixed(1)
          }),
          meetings: PC,
          chance: lC("skyblockGame:regularsChance", {
            count: CC.regularOneInCasts
          }),
          resting: CC.regularRestingToday,
          gifts: [{
            text: lC("skyblockGame:regularsGiftFlare"),
            given: aC >= 3
          }, this.describeGift(CC.regularTintGift, qo, {
            tint: lC(CC.regularTintNameKey)
          })],
          history: [...CC.regularHistory].reverse().map((CC => {
            const oC = CC.regularMeetingKg.toFixed(1),
              aC = DC - CC.regularMeetingDay;
            return aC <= 0 ? lC("skyblockGame:regularsToday", {
              kg: oC
            }) : lC("skyblockGame:regularsDaysAgo", {
              days: aC,
              kg: oC
            })
          }))
        }
      }
      describeIsland(CC, DC) {
        return {
          id: CC.regularsIslandId,
          name: this.translate(CC.regularsIslandNameKey),
          charm: this.describeGift(CC.regularsCharmGift, to, {
            charm: this.translate(CC.regularsCharmNameKey)
          }),
          regulars: CC.regularsList.map((CC => this.describeRegular(CC, DC)))
        }
      }
      buildSnapshot() {
        var CC, DC, lC, oC;
        const aC = this.message;
        if (null === aC) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const PC = aC.regularsIslands.map((CC => this.describeIsland(CC, aC.regularsToday))),
          AC = null !== (CC = null !== (DC = null === (lC = PC.find((CC => CC.id === this.selected))) || void 0 === lC ? void 0 : lC.id) && void 0 !== DC ? DC : null === (oC = PC[0]) || void 0 === oC ? void 0 : oC.id) && void 0 !== CC ? CC : "";
        return {
          enabled: !0,
          open: this.open,
          selected: AC,
          islands: PC
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Oo = "skyblockHiddenWatersView";
    class Vo {
      constructor(CC) {
        this.zb = CC, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      nc(CC) {
        this.snapshot = function(CC) {
          const [DC, lC] = CC.hiddenWatersMapSize, oC = (CC, oC) => ({
            left: 1 - CC / DC,
            top: oC / lC
          }), aC = new Map;
          for (const [AC, KC] of CC.hiddenWatersGlimpses) {
            var PC;
            const CC = null !== (PC = aC.get(AC)) && void 0 !== PC ? PC : [];
            CC.push(KC), aC.set(AC, CC)
          }
          return {
            found: CC.hiddenWatersFound,
            total: CC.hiddenWatersTotal,
            aspect: lC / DC,
            pins: CC.hiddenWatersPins.map((CC => {
              let [DC, lC] = CC;
              return oC(DC, lC)
            })),
            islands: CC.hiddenWatersIslands.map((CC => {
              let [aC, PC, AC, KC] = CC;
              const {
                left: LC,
                top: vC
              } = oC(AC + 1, PC);
              return {
                left: LC,
                top: vC,
                width: (AC + 1 - aC) / DC,
                height: (KC + 1 - PC) / lC
              }
            })),
            glimpses: aC
          }
        }(CC), this.zb(this.snapshot)
      }
    }
    const Ho = "skyblockDialogueView";
    class Wo extends LC {
      constructor(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(CC, lC, oC), this.translate = DC, this.requestDialogue = aC, this.now = PC, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.requestAvailableAt = 0, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.request(), this.show()
        }, this.showQuest = CC => {
          this.selection = {
            kind: "quest",
            questId: CC
          }, this.request(), this.show()
        }, this.selectCharacter = CC => {
          this.selection = {
            kind: "character",
            npcId: CC
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      nc(CC) {
        this.received = !0, this.scripts = CC.questDialogueScripts, this.speakers = new Map(CC.questDialogueSpeakers.map((CC => [CC.dialogueSpeakerId, CC]))), this.emit()
      }
      setTranslator(CC) {
        this.translate = CC, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      request() {
        const CC = this.now();
        CC >= this.requestAvailableAt && (this.requestAvailableAt = CC + 3e3, this.requestDialogue())
      }
      buildSnapshot() {
        var CC;
        const DC = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...DC,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const lC = this.selection;
        if ("quest" === lC.kind) {
          const CC = this.scripts.find((CC => CC.dialogueQuestId === lC.questId));
          return {
            ...DC,
            characters: [],
            questFocus: lC.questId,
            conversations: CC ? [this.conversation(CC)] : []
          }
        }
        const oC = [];
        for (let PC = this.scripts.length - 1; PC >= 0; PC--) {
          const CC = this.scripts[PC].dialogueLines;
          for (let DC = CC.length - 1; DC >= 0; DC--) oC.includes(CC[DC].dialogueSpeakerId) || oC.push(CC[DC].dialogueSpeakerId)
        }
        const aC = null !== lC.npcId && oC.includes(lC.npcId) ? lC.npcId : null !== (CC = oC[0]) && void 0 !== CC ? CC : null;
        return {
          ...DC,
          characters: oC.map((CC => {
            var DC, lC;
            return {
              id: CC,
              styling: null !== (DC = null === (lC = this.speakers.get(CC)) || void 0 === lC ? void 0 : lC.dialogueSpeakerStyling) && void 0 !== DC ? DC : CC,
              selected: CC === aC
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((CC => CC.dialogueLines.some((CC => CC.dialogueSpeakerId === aC)))).map((CC => this.conversation(CC))).reverse()
        }
      }
      conversation(CC) {
        let DC = null;
        return {
          questId: CC.dialogueQuestId,
          questName: this.translate(CC.dialogueQuestNameKey),
          completed: CC.dialogueQuestCompleted,
          lines: CC.dialogueLines.map(((CC, lC) => {
            var oC;
            const aC = CC.dialogueSpeakerId === DC || null === (oC = this.speakers.get(CC.dialogueSpeakerId)) || void 0 === oC ? void 0 : oC.dialogueSpeakerStyling;
            return DC = CC.dialogueSpeakerId, {
              key: lC,
              display: {
                line: {
                  translationKey: CC.dialogueLineKey,
                  params: this.params(CC.dialogueLineParams)
                },
                speakerName: aC,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(CC) {
        if (void 0 !== CC) return Object.fromEntries(Object.entries(CC).map((CC => {
          let [DC, lC] = CC;
          return [DC, "string" === typeof lC ? lC : this.translate(lC.translationKey)]
        })))
      }
    }
    var mo = lC(682),
      fo = lC(1404),
      Go = lC(125);
    const go = "skyblockAutographsView";

    function zo(CC) {
      const DC = mo.e[CC];
      return {
        label: DC.chatTag.map((CC => CC.str)).join(""),
        icon: DC.icon,
        colour: DC.mainRGB
      }
    }
    class Yo extends LC {
      constructor(CC) {
        let DC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = DC, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      nc(CC) {
        this.signatures = CC.autographSignatures, CC.autographOpen ? this.show() : this.emit()
      }
      setTranslator(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = DC, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var CC;
        const DC = null !== (CC = this.signatures) && void 0 !== CC ? CC : [],
          lC = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          oC = [...DC].sort(((CC, DC) => Number(null !== DC.autographRank) - Number(null !== CC.autographRank) || DC.autographSignedAtMs - CC.autographSignedAtMs)).map((CC => ({
            key: `${CC.autographSignedAtMs}|${CC.autographSignerName}`,
            name: (0, fo.d)(CC.autographSignerName, !Go.featureFlags.canSeeRealPlayerNames),
            rank: null === CC.autographRank ? null : zo(CC.autographRank),
            signedOn: lC.format(CC.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: oC,
          total: oC.length,
          rankTotal: oC.filter((CC => null !== CC.rank)).length
        }
      }
    }
    const No = "skyblockHudView",
      po = () => {},
      Ca = {
        getItem: () => null,
        setItem: po,
        removeItem: po
      };
    class Da {
      constructor(CC) {
        let {
          translate: DC,
          translateWithIcons: lC,
          setMenuOpen: oC = po,
          dismissMenu: aC = () => {
            oC(!1)
          },
          publishSkills: PC = po,
          publishQuests: AC = po,
          publishQuestNotification: KC = po,
          publishDungeons: LC = po,
          publishCollections: vC = po,
          publishMap: cC = po,
          publishHud: hC = po,
          publishPortalTransit: kC = po,
          publishDailyReward: QC = po,
          publishMailbox: rC = po,
          publishQuestGraph: yC = po,
          publishForge: iC = po,
          publishSmuggler: XC = po,
          publishKeepersChair: RC = po,
          publishReachLog: EC = po,
          publishLampLight: nC = po,
          publishMagmaward: wC = po,
          publishGlowtide: uC = po,
          publishGlowMeter: jC = po,
          publishHushWait: SC = po,
          publishPassage: BC = po,
          publishTideCharts: sC = po,
          publishRegulars: ZC = po,
          publishHiddenWaters: UC = po,
          publishDialogue: TC = po,
          publishAutographs: dC = po,
          isLoadingScreenUp: MC = () => !1,
          onDailyRewardCoinLanded: IC = po,
          onDailyRewardStarted: eC = po,
          onDailyRewardFinished: qC = po,
          onDailyRewardItemLanded: tC = po,
          onMailboxStarted: FC = po,
          journeyStorage: JC = Ca,
          requestTracking: OC = po,
          requestTravel: VC = po,
          requestDungeonEnter: HC = po,
          requestQuestJump: WC = po,
          requestQuestArrive: mC = po,
          requestForge: fC = po,
          requestSmuggle: GC = po,
          requestKeepersChairAim: gC = po,
          requestReachLogOpen: zC = po,
          requestLampLight: YC = po,
          requestDialogue: NC = po
        } = CC;
        this.navigation = void 0, this.map = void 0, this.compass = new xC, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.commandPacer = new Ko.b, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = CC => CC, this.close = () => {
          for (const CC of this.panels) CC.close()
        }, this.setMenuOpen = oC, this.publishHud = hC, this.portalTransit = new Rl(kC, JC), this.magmaward = new Ro(wC), this.glowtide = new xo(uC), this.glowMeter = new wo(jC), this.hushWait = new jo(SC), this.dailyReward = new nl(QC, (() => MC() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (CC => {
          this.quests.setNotificationsHeld(CC)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), IC, eC, qC, tC);
        const pC = CC => {
          this.panels.some((CC => CC.isOpen())) || (CC ? aC() : this.setMenuOpen(!1))
        };
        this.skills = new JD(PC, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), DC, void 0, void 0, pC), this.quests = new mD(AC, OC, DC, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, pC, KC), this.dungeons = new gD(LC, DC, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, pC, HC), this.collections = new yl(vC, DC, (() => {
          this.beforePanelOpen(this.collections)
        }), pC), this.map = new bC(cC, VC, DC, (() => {
          this.beforePanelOpen(this.map)
        }), pC), this.questGraph = new Tl(yC, DC, (() => {
          this.beforePanelOpen(this.questGraph)
        }), pC, WC, mC, JC), this.forge = new Yl(iC, DC, (() => {
          this.beforePanelOpen(this.forge)
        }), pC, fC), this.smuggler = new Co(XC, DC, (() => {
          this.beforePanelOpen(this.smuggler)
        }), pC, GC), this.lampLight = new io(nC, DC, YC, this.commandPacer), this.keepersChair = new vo(RC, DC, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (CC => {
          this.lampLight.onChairClosed(), pC(CC)
        }), gC, Date.now, this.commandPacer), this.reachLog = new ro(EC, DC, (() => {
          this.beforePanelOpen(this.reachLog)
        }), pC, zC, this.commandPacer), this.passage = new Ao(BC, DC, (() => {
          this.beforePanelOpen(this.passage)
        }), pC), this.tideCharts = new Io(sC, DC, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), pC), this.regulars = new Jo(ZC, DC, (() => {
          this.beforePanelOpen(this.regulars)
        }), (CC => {
          this.regulars.takeReturnToReachLog() && !CC && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), pC(CC)
        })), this.hiddenWaters = new Vo(UC), this.dialogue = new Wo(TC, DC, (() => {
          this.beforePanelOpen(this.dialogue)
        }), pC, NC), this.autographs = new Yo(dC, (() => {
          this.beforePanelOpen(this.autographs)
        }), pC), this.mailbox = new Sl(rC, (() => MC() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), FC), this.quests.translateWithIcons = null !== lC && void 0 !== lC ? lC : null, this.skills.onLevelUp = CC => {
          this.quests.notify(CC)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new tD(this.map, this.quests, this.compass, DC)
      }
      getHudSnapshot() {
        const CC = this.hudSnapshot,
          DC = this.dailyReward.getHeldCoins();
        return null === CC || DC <= 0 || !("hudPurseCoins" in CC) ? CC : {
          ...CC,
          hudPurseCoins: Math.max(0, CC.hudPurseCoins - DC)
        }
      }
      receiveHud(CC) {
        this.hudSnapshot = CC, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(CC) {
        this.setMenuOpen(!0);
        const DC = CC === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = CC;
        for (const lC of this.panels) lC === CC || DC && lC === this.reachLog || lC.close();
        this.openingPanel = null
      }
      setTranslator(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DC => this.resolveItemName(DC, CC);
        this.quests.translateWithIcons = null !== lC && void 0 !== lC ? lC : null, this.navigation.setTranslator(CC, DC), this.lampLight.setTranslator(CC, DC), this.mailbox.setItemName(oC);
        for (const aC of this.panels) aC.setTranslator(CC, DC, oC)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose(), this.commandPacer.dispose();
        for (const CC of this.panels) CC.dispose()
      }
    }
    var la = lC(1214),
      oa = lC.n(la),
      aa = lC(22),
      Pa = lC(38756),
      Aa = lC(4888),
      Ka = lC(2203),
      La = lC(2186),
      va = lC(35868),
      ba = lC(1312),
      ca = lC(1692),
      ha = lC(1431);

    function ka(CC) {
      let {
        controller: DC,
        minimap: lC,
        children: oC
      } = CC;
      const aC = (0, ca.k)(No, DC.getHudSnapshot()),
        [PC, AC] = (0, wC.useState)(DC.skills.getSnapshot().overallLevel);
      (0, ca.h)(FD, (CC => {
        AC(CC.overallLevel)
      }));
      const KC = (0, wC.useRef)(null);
      (0, ca.h)(xl, (CC => {
        ! function(CC, DC) {
          if (null === CC || "function" !== typeof CC.animate) return;
          const lC = DC ? 1.35 : 1.15;
          CC.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${lC})`
          }, {
            transform: "scale(1)"
          }], {
            duration: DC ? 320 : 160,
            easing: "ease-out"
          }), CC.classList.toggle("Receiving", !DC), DC && (CC.classList.remove("Shine"), CC.offsetWidth, CC.classList.add("Shine"))
        }(KC.current, CC)
      }));
      const {
        t: LC
      } = (0, ba.E)(), {
        isTouchScreen: vC
      } = (0, aa.n)(["isTouchScreen"]), [bC, hC] = (0, wC.useState)(null);
      return (0, Aa.l)(bC, ".SkyblockRightHud"), null !== aC || lC ? (0, ha.jsx)(Pa.f, {
        placement: "topRight",
        children: (0, ha.jsxs)("div", {
          className: oa()("SkyblockRightHud", {
            TouchScreen: vC
          }),
          children: [lC, null !== aC && (0, ha.jsxs)("div", {
            ref: hC,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in aC ? (0, ha.jsx)("div", {
              className: "SkyblockHudHelp",
              children: aC.hudHelpText
            }) : (0, ha.jsxs)(ha.Fragment, {
              children: [(0, ha.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, ha.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, ha.jsx)("strong", {
                    style: {
                      color: cC.I.cyanUiText
                    },
                    children: LC(aC.hudZoneNameKey)
                  }), null !== PC && (0, ha.jsx)("span", {
                    style: {
                      color: cC.I.goldUiText
                    },
                    children: LC("skyblockGame:level", {
                      level: (0, va.f)(PC)
                    })
                  })]
                }), (0, ha.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: KC,
                  children: [(0, ha.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, ha.jsx)(Ka.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, va.f)(aC.hudPurseCoins)]
                })]
              }), aC.hudClockText.length > 0 && (0, ha.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, ha.jsx)(La.b, {
                  text: aC.hudClockText
                })
              })]
            }), oC, "hudZoneNameKey" in aC && (0, ha.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Qa = lC(40662);

    function ra(CC) {
      let {
        controller: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)();
      return (0, ha.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: DC.display.mountPlayer,
        title: lC("skyblockGame:mapYouAreHere"),
        children: (0, ha.jsx)(Qa.b, {
          icon: "player"
        })
      })
    }
    const ya = lC(40668),
      ia = Object.fromEntries(ya.keys().map((CC => [CC.replace(/^\.\/(.*)\.png$/, "$1"), ya(CC)])));

    function Xa(CC, DC) {
      var lC;
      return null !== (lC = ia[CC]) && void 0 !== lC ? lC : ia[DC]
    }

    function Ra(CC) {
      let {
        imageKey: DC,
        fallbackImageKey: lC,
        geometryKey: oC,
        alt: aC,
        className: PC
      } = CC;
      const [AC, KC] = (0, wC.useState)((() => function(CC, DC) {
        return [{
          id: 0,
          imageKey: CC,
          geometryKey: DC,
          phase: "shown"
        }]
      }(DC, oC))), LC = function(CC, DC, lC) {
        const oC = CC[CC.length - 1];
        if (oC.imageKey === DC && oC.geometryKey === lC) return CC;
        const aC = {
          id: oC.id + 1,
          imageKey: DC,
          geometryKey: lC,
          phase: "entering"
        };
        return oC.geometryKey === lC ? [{
          ...oC,
          phase: "leaving"
        }, aC] : [aC]
      }(AC, DC, oC);
      return LC !== AC && KC(LC), (0, ha.jsx)(ha.Fragment, {
        children: LC.map((CC => (0, ha.jsx)("img", {
          className: oa()("SkyblockMapTerrainImage", PC, {
            Entering: "entering" === CC.phase,
            Leaving: "leaving" === CC.phase
          }),
          src: Xa(CC.imageKey, lC),
          alt: "leaving" === CC.phase ? "" : aC,
          onAnimationEnd: () => {
            KC((DC => function(CC, DC) {
              return CC.flatMap((CC => CC.id !== DC ? [CC] : "leaving" === CC.phase ? [] : [{
                ...CC,
                phase: "shown"
              }]))
            }(DC, CC.id)))
          }
        }, CC.id)))
      })
    }
    var Ea = lC(5584),
      xa = lC(1700);

    function na(CC) {
      if ("Tab" !== CC.key) return;
      const DC = Array.from(CC.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        lC = DC.indexOf(document.activeElement);
      var oC;
      if (CC.shiftKey && lC <= 0) CC.preventDefault(), null === (oC = DC.at(-1)) || void 0 === oC || oC.focus();
      else if (!CC.shiftKey && (-1 === lC || lC === DC.length - 1)) {
        var aC;
        CC.preventDefault(), null === (aC = DC[0]) || void 0 === aC || aC.focus()
      }
    }

    function wa() {
      const CC = (0, wC.useRef)(null);
      return (0, wC.useCallback)((DC => {
        var lC;
        DC ? (CC.current = document.activeElement, DC.focus()) : null === (lC = CC.current) || void 0 === lC || lC.focus()
      }), [])
    }

    function ua(CC) {
      let {
        percent: DC,
        label: lC,
        levelUpToken: oC,
        colour: aC
      } = CC;
      return (0, ha.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": lC,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": DC,
        "aria-valuetext": lC,
        children: [(0, ha.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${DC/100})`
          }
        }), null !== oC && void 0 !== oC && (0, ha.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": aC
          }
        }, oC)]
      })
    }

    function ja(CC) {
      let {
        mount: DC
      } = CC;
      return (0, ha.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: DC,
        hidden: !0,
        children: (0, ha.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, ha.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, ha.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Sa(CC, DC, lC, oC) {
      (0, wC.useLayoutEffect)((() => {
        const aC = CC.current;
        if (!lC || null === DC || void 0 === DC || !DC.local || !aC) return;
        const PC = Array.from(aC.querySelectorAll(".SkyblockMapNode")),
          AC = [...DC.points, ...DC.portals],
          KC = () => {
            const CC = aC.clientWidth,
              lC = aC.clientHeight,
              KC = PC.map(((aC, PC) => {
                const KC = AC[PC];
                return {
                  id: KC.id,
                  portal: PC >= DC.points.length,
                  x: KC.position[0] * CC / 100,
                  y: KC.position[1] * lC / 100,
                  width: aC.offsetWidth / oC,
                  height: aC.offsetHeight / oC
                }
              })),
              LC = new Map(AC.map(((CC, DC) => [CC.id, PC[DC]])));
            for (const DC of function(CC, DC, lC) {
                const oC = [],
                  aC = [...CC].sort(((CC, DC) => Number(DC.portal) - Number(CC.portal) || CC.id.localeCompare(DC.id)));
                for (const PC of aC) {
                  const CC = CC => Math.max(PC.width / 2, Math.min(DC - PC.width / 2, CC)),
                    aC = CC => Math.max(PC.height / 2, Math.min(lC - PC.height / 2, CC)),
                    AC = [CC(PC.x)],
                    KC = [aC(PC.y)];
                  for (const DC of oC) AC.push(CC(DC.x - (DC.width + PC.width) / 2 - 4), CC(DC.x + (DC.width + PC.width) / 2 + 4)), KC.push(aC(DC.y - (DC.height + PC.height) / 2 - 4), aC(DC.y + (DC.height + PC.height) / 2 + 4));
                  let LC = {
                      ...PC,
                      x: AC[0],
                      y: KC[0]
                    },
                    vC = 1 / 0,
                    bC = 1 / 0;
                  for (const DC of new Set(AC))
                    for (const CC of new Set(KC)) {
                      let lC = 0;
                      for (const AC of oC) lC += Math.max(0, (PC.width + AC.width) / 2 + 4 - Math.abs(DC - AC.x)) * Math.max(0, (PC.height + AC.height) / 2 + 4 - Math.abs(CC - AC.y));
                      const aC = (DC - PC.x) ** 2 + (CC - PC.y) ** 2;
                      (lC < vC || lC === vC && aC < bC) && (LC = {
                        ...PC,
                        x: DC,
                        y: CC
                      }, vC = lC, bC = aC)
                    }
                  oC.push(LC)
                }
                return oC
              }(KC, CC, lC)) {
              const CC = LC.get(DC.id);
              CC.style.left = `${DC.x}px`, CC.style.top = `${DC.y}px`
            }
          };
        KC();
        const LC = new ResizeObserver(KC);
        LC.observe(aC);
        for (const CC of PC) LC.observe(CC);
        return () => {
          LC.disconnect()
        }
      }), [CC, DC, lC, oC])
    }
    var Ba = lC(40737),
      sa = lC(40754);

    function Za(CC) {
      var DC, lC, oC, aC;
      let {
        controller: PC,
        navigation: AC
      } = CC;
      const KC = (0, ca.k)(vC, PC.getSnapshot()),
        {
          t: LC
        } = (0, ba.E)(),
        bC = wa(),
        cC = KC.presentation,
        hC = (0, wC.useRef)(null),
        kC = (0, wC.useRef)(null),
        QC = Boolean(KC.open && (null === cC || void 0 === cC ? void 0 : cC.local) && cC.background),
        rC = (0, Ba.e)(hC, QC, `${KC.open}|${KC.tab}|${null===cC||void 0===cC||null===(DC=cC.background)||void 0===DC?void 0:DC.geometryKey}`, null !== (lC = null === cC || void 0 === cC || null === (oC = cC.background) || void 0 === oC ? void 0 : oC.ratio) && void 0 !== lC ? lC : 2);
      if (Sa(kC, cC, KC.open, rC.view.zoom), !cC || !KC.open) return null;
      const yC = cC.local ? cC.background : null,
        iC = {
          "--map-ratio": String(null !== (aC = null === yC || void 0 === yC ? void 0 : yC.ratio) && void 0 !== aC ? aC : 2),
          backgroundColor: null === yC || void 0 === yC ? void 0 : yC.colour
        },
        XC = {
          "--map-zoom": String(rC.view.zoom),
          transform: `translate(${100*rC.view.x}%, ${100*rC.view.y}%) scale(${rC.view.zoom})`
        };
      return (0, ha.jsx)(Ea.e, {
        show: KC.open,
        close: PC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: bC,
          onKeyDown: na,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, ha.jsx)("h2", {
                id: "skyblockMapTitle",
                children: LC("skyblockGame:map")
              }), cC.minimap && (0, ha.jsx)("p", {
                children: cC.minimap.caption
              })]
            }), (0, ha.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((CC => (0, ha.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": CC === KC.tab ? "true" : void 0,
                className: oa()({
                  Selected: CC === KC.tab
                }),
                "aria-pressed": CC === KC.tab,
                onClick: () => {
                  PC.selectTab(CC)
                },
                children: LC("local" === CC ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, CC)))
            }), (0, ha.jsx)(xa.i, {
              padIgnore: !0,
              onClick: PC.dismiss
            })]
          }), (0, ha.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, ha.jsxs)("div", {
              ref: hC,
              className: oa()("SkyblockMapCanvas", {
                Local: cC.local,
                Overview: !cC.local,
                Zoomed: rC.view.zoom > 1
              }),
              style: iC,
              children: [(0, ha.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: QC ? XC : void 0,
                children: (0, ha.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: kC,
                  children: [yC && (0, ha.jsx)(Ra, {
                    className: "SkyblockMapTerrain",
                    imageKey: yC.imageKey,
                    fallbackImageKey: yC.fallbackImageKey,
                    geometryKey: yC.geometryKey,
                    alt: yC.label
                  }), cC.local && (0, ha.jsx)(ja, {
                    mount: AC.display.mountMapSearchArea
                  }), !cC.local && (0, ha.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: cC.connections.map((CC => (0, ha.jsx)("line", {
                      className: oa()({
                        Explored: CC.explored
                      }),
                      x1: CC.start[0],
                      y1: CC.start[1],
                      x2: CC.end[0],
                      y2: CC.end[1]
                    }, CC.id)))
                  }), cC.points.map((CC => {
                    const DC = !cC.local && CC.thumbnail ? ia[CC.thumbnail] : void 0;
                    return (0, ha.jsxs)("div", {
                      className: oa()("SkyblockMapNode", {
                        Current: CC.current
                      }),
                      style: {
                        left: `${CC.position[0]}%`,
                        top: `${CC.position[1]}%`
                      },
                      children: [(0, ha.jsxs)(xa.f, {
                        className: oa()("SkyblockMapPin", {
                          Unknown: !CC.visited,
                          Current: CC.current
                        }),
                        disabled: KC.pending,
                        onClick: () => {
                          PC.travel(CC.travelKind, CC.travelId)
                        },
                        children: [DC && (0, ha.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: DC,
                          alt: ""
                        }), !DC && (0, ha.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, ha.jsx)(Qa.b, {
                            icon: CC.icon
                          })
                        }), (0, ha.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: CC.name
                        })]
                      }), CC.current && (0, ha.jsx)("span", {
                        className: oa()("SkyblockMapHereBadge", {
                          Above: CC.position[1] > 50
                        }),
                        children: LC("skyblockGame:mapYouAreHere")
                      })]
                    }, CC.id)
                  })), cC.portals.map((CC => (0, ha.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${CC.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${CC.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, ha.jsxs)(xa.f, {
                      className: "SkyblockMapPin",
                      disabled: KC.pending,
                      onClick: () => {
                        PC.travel(CC.travelKind, CC.travelId)
                      },
                      children: [(0, ha.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: CC.colour
                        },
                        "aria-hidden": "true",
                        children: (0, ha.jsx)(Qa.b, {
                          icon: CC.icon
                        })
                      }), (0, ha.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: CC.name
                      })]
                    })
                  }, CC.id))), cC.local && (0, ha.jsx)(ra, {
                    controller: AC
                  })]
                })
              }), QC && (0, ha.jsx)(sa.c, {
                zoom: rC,
                zoomInLabel: LC("skyblockGame:mapZoomIn"),
                zoomOutLabel: LC("skyblockGame:mapZoomOut")
              }), (0, ha.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: KC.feedback
              })]
            })
          }), (0, ha.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [cC.progress && (0, ha.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, ha.jsx)("span", {
                children: cC.progress
              }), (0, ha.jsx)(ua, {
                percent: cC.percent,
                label: cC.progress
              })]
            }), cC.noLandmarks && (0, ha.jsx)("span", {
              children: LC("skyblockGame:mapNoLandmarks")
            }), cC.canTravel && (0, ha.jsx)("span", {
              className: "SkyblockMapHint",
              children: LC("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Ua(CC) {
      let {
        view: DC,
        controller: lC,
        navigation: oC
      } = CC;
      const {
        t: aC
      } = (0, ba.E)(), {
        isTouchScreen: PC
      } = (0, aa.n)(["isTouchScreen"]);
      return (0, ha.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": aC("skyblockGame:mapLocal"),
        children: [PC && (0, ha.jsx)(xa.f, {
          className: "SkyblockMinimapOpen",
          onClick: lC.showLocal,
          children: aC("skyblockGame:map")
        }), (0, ha.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: DC.colour
          },
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: oC.display.mountTerrain,
            style: {
              width: DC.width,
              height: DC.height
            },
            children: [(0, ha.jsx)(Ra, {
              imageKey: DC.imageKey,
              fallbackImageKey: DC.fallbackImageKey,
              geometryKey: DC.geometryKey,
              alt: DC.label
            }), (0, ha.jsx)(ja, {
              mount: oC.display.mountMinimapSearchArea
            }), DC.markers.map((CC => (0, ha.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${CC.position[0]}%`,
                top: `${CC.position[1]}%`,
                color: CC.colour
              },
              title: CC.name,
              children: (0, ha.jsx)(Qa.b, {
                icon: CC.icon
              })
            }, CC.id)))]
          }), (0, ha.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: aC("skyblockGame:mapYouAreHere"),
            children: (0, ha.jsx)(Qa.b, {
              icon: "player"
            })
          })]
        }), (0, ha.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: DC.caption
        })]
      })
    }

    function Ta(CC) {
      let {
        controller: DC
      } = CC;
      return (0, ha.jsxs)("div", {
        className: "SkyblockCompass",
        ref: DC.display.mountCompass,
        children: [(0, ha.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, ha.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, ha.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function da(CC) {
      let {
        controller: DC,
        surface: lC
      } = CC;
      const {
        t: oC
      } = (0, ba.E)(), aC = (0, ca.k)(FD, DC.getSnapshot()), PC = wa();
      return aC.enabled ? (0, ha.jsxs)(ha.Fragment, {
        children: ["hud" === lC && (0, ha.jsx)(Pa.f, {
          placement: "statBars",
          children: aC.hud && (0, ha.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": aC.hud.colour
            },
            children: [(0, ha.jsx)(ua, {
              percent: aC.hud.skill.percent,
              label: aC.hud.skill.xp,
              levelUpToken: aC.hud.levelUpToken,
              colour: aC.hud.colour
            }), (0, ha.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, ha.jsxs)("span", {
                children: [aC.hud.skill.label, " \xb7 ", aC.hud.skill.level]
              }), (0, ha.jsx)("span", {
                children: aC.hud.gain
              })]
            })]
          })
        }), "hud" === lC && (0, ha.jsx)(Pa.f, {
          children: aC.hud && (0, ha.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, ha.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, ha.jsx)("strong", {
                children: aC.hud.skill.label
              }), (0, ha.jsx)("span", {
                children: aC.hud.gain
              })]
            }), (0, ha.jsx)(ua, {
              percent: aC.hud.skill.percent,
              label: aC.hud.skill.xp,
              levelUpToken: aC.hud.levelUpToken,
              colour: aC.hud.colour
            }), (0, ha.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, ha.jsx)("span", {
                children: aC.hud.skill.level
              }), (0, ha.jsx)("span", {
                children: aC.hud.skill.xp
              })]
            })]
          })
        }), "menu" === lC && (0, ha.jsx)(Ea.e, {
          show: aC.open,
          close: DC.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, ha.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: PC,
            onKeyDown: na,
            children: [(0, ha.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, ha.jsxs)("div", {
                children: [(0, ha.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: oC("skyblockGame:skills")
                }), (0, ha.jsx)("p", {
                  children: oC("skyblockGame:skillsIntro")
                })]
              }), (0, ha.jsx)(xa.i, {
                padIgnore: !0,
                onClick: DC.dismiss
              })]
            }), (0, ha.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, ha.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: aC.skills.map((CC => (0, ha.jsxs)(xa.f, {
                  className: oa()("SkyblockSkillCard", {
                    Selected: CC.selected
                  }),
                  ariaPressed: CC.selected,
                  onClick: () => {
                    DC.select(CC.id)
                  },
                  children: [(0, ha.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, ha.jsx)(Ka.c, {
                      itemName: CC.icon,
                      amount: 0
                    })
                  }), (0, ha.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, ha.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, ha.jsx)("strong", {
                        children: CC.label
                      }), (0, ha.jsx)("span", {
                        children: CC.level
                      })]
                    }), (0, ha.jsx)(ua, {
                      percent: CC.percent,
                      label: `${CC.label}: ${CC.xp}`
                    }), (0, ha.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: CC.xp
                    })]
                  })]
                }, CC.id)))
              }), aC.detail && (0, ha.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, ha.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, ha.jsx)(Ka.c, {
                    itemName: aC.detail.icon,
                    amount: 0
                  })
                }), (0, ha.jsx)("h3", {
                  children: aC.detail.label
                }), (0, ha.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: aC.detail.level
                }), (0, ha.jsx)("p", {
                  children: aC.detail.description
                }), (0, ha.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, ha.jsx)("strong", {
                    children: oC("skyblockGame:currentBenefit")
                  }), (0, ha.jsx)("span", {
                    children: aC.detail.benefit
                  })]
                }), (0, ha.jsx)(ua, {
                  percent: aC.detail.percent,
                  label: aC.detail.xp
                }), (0, ha.jsx)("p", {
                  children: aC.detail.xp
                }), (0, ha.jsx)("h4", {
                  children: oC("skyblockGame:earnXp")
                }), (0, ha.jsx)("ul", {
                  children: aC.detail.sources.map((CC => (0, ha.jsx)("li", {
                    children: CC
                  }, CC)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ma = lC(1621),
      Ia = lC(5973),
      ea = lC(368);

    function qa(CC) {
      let {
        item: DC
      } = CC;
      return (0, ha.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, ha.jsx)(Ka.c, {
          itemName: DC,
          amount: 0
        })
      })
    }

    function ta(CC) {
      let {
        name: DC,
        percent: lC,
        progress: oC
      } = CC;
      return (0, ha.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, ha.jsx)(ua, {
          percent: lC,
          label: `${(0,ea.sb)(DC)}: ${oC}`
        }), (0, ha.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: oC
        })]
      })
    }

    function Fa(CC) {
      let {
        subquests: DC,
        showDescriptions: lC = !1
      } = CC;
      return (0, ha.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: DC.map((CC => {
          const DC = lC && "completed" === CC.status,
            oC = (0, ha.jsxs)("li", {
              className: oa()("SkyblockQuestStep", CC.status, {
                JustFinished: CC.justFinished,
                JustUnlocked: CC.justUnlocked
              }),
              tabIndex: DC ? 0 : void 0,
              children: [null !== CC.iconItem && (0, ha.jsx)(qa, {
                item: CC.iconItem
              }), null === CC.iconItem && (0, ha.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === CC.status ? "\u2713" : "skipped" === CC.status ? "\u2212" : "\u25cb"
              }), (0, ha.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, ha.jsx)("strong", {
                  children: (0, ha.jsx)(Ia.c, {
                    text: CC.name
                  })
                }), lC && !DC && (0, ha.jsx)("span", {
                  children: (0, ha.jsx)(Ia.c, {
                    text: CC.description
                  })
                }), null !== CC.barPercent && (0, ha.jsx)(ta, {
                  name: CC.name,
                  percent: CC.barPercent,
                  progress: CC.progress
                }), null === CC.barPercent && !DC && (0, ha.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: CC.statusLabel
                })]
              })]
            }, CC.id);
          return DC ? (0, ha.jsx)(Ma.f, {
            delayShow: 200,
            tooltipInner: (0, ha.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, ha.jsx)("span", {
                children: (0, ha.jsx)(Ia.c, {
                  text: CC.description
                })
              }), (0, ha.jsx)("strong", {
                children: CC.statusLabel
              })]
            }),
            children: oC
          }, CC.id) : oC
        }))
      })
    }

    function Ja(CC) {
      let {
        quest: DC,
        select: lC
      } = CC;
      const {
        t: oC
      } = (0, ba.E)(), aC = DC.focusStep;
      return (0, ha.jsxs)(xa.f, {
        className: oa()("SkyblockQuestCard", {
          Selected: DC.selected,
          Tracked: DC.tracked
        }),
        onClick: () => {
          lC(DC.id)
        },
        children: [(0, ha.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, ha.jsx)("strong", {
            children: (0, ha.jsx)(Ia.c, {
              text: DC.name
            })
          }), DC.tracked && (0, ha.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: oC("skyblockGame:currentQuest")
          })]
        }), aC && (0, ha.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== aC.iconItem && (0, ha.jsx)(qa, {
            item: aC.iconItem
          }), (0, ha.jsx)(ta, {
            name: aC.name,
            percent: aC.barPercent,
            progress: aC.progress
          })]
        }), (0, ha.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: DC.progress
        })]
      })
    }

    function Oa(CC) {
      let {
        controller: DC,
        surface: lC
      } = CC;
      const oC = (0, ca.k)(HD, DC.getSnapshot()),
        {
          t: aC
        } = (0, ba.E)(),
        PC = wa();
      return oC.enabled ? (0, ha.jsxs)(ha.Fragment, {
        children: ["hud" === lC && (0, ha.jsx)(ha.Fragment, {
          children: oC.tracked && (0, ha.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: VD,
            children: (0, ha.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [oC.trackedStepPulse > 0 && (0, ha.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, oC.trackedStepPulse), (0, ha.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: aC("skyblockGame:currentQuest")
              }), (0, ha.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, ha.jsx)("strong", {
                  children: (0, ha.jsx)(Ia.c, {
                    text: oC.tracked.name
                  })
                }), null !== oC.tracked.clock && (0, ha.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: oC.tracked.clock
                })]
              }), (0, ha.jsx)(Fa, {
                subquests: oC.tracked.subquests
              })]
            })
          })
        }), "menu" === lC && (0, ha.jsx)(Ea.e, {
          show: oC.open,
          close: DC.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, ha.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: PC,
            onKeyDown: na,
            children: [(0, ha.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, ha.jsx)("div", {
                children: (0, ha.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: aC("skyblockGame:quests")
                })
              }), (0, ha.jsx)(xa.i, {
                padIgnore: !0,
                onClick: DC.dismiss
              })]
            }), (0, ha.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, ha.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, ha.jsx)("h3", {
                  children: aC("skyblockGame:current")
                }), 0 === oC.active.length && (0, ha.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: aC("skyblockGame:noActiveQuests")
                }), oC.active.map((CC => (0, ha.jsx)(Ja, {
                  quest: CC,
                  select: DC.select
                }, CC.id))), (0, ha.jsx)("h3", {
                  children: (0, ha.jsxs)("button", {
                    type: "button",
                    className: oa()("SkyblockQuestSectionToggle", {
                      Expanded: oC.completedExpanded
                    }),
                    "aria-expanded": oC.completedExpanded,
                    onClick: DC.toggleCompleted,
                    children: [(0, ha.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), aC("skyblockGame:completed"), (0, ha.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: oC.completed.length
                    })]
                  })
                }), oC.completedExpanded && 0 === oC.completed.length && (0, ha.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: aC("skyblockGame:noCompletedQuests")
                }), oC.completedExpanded && oC.completed.map((CC => (0, ha.jsx)(Ja, {
                  quest: CC,
                  select: DC.select
                }, CC.id)))]
              }), oC.detail && (0, ha.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [oC.detail.completed && (0, ha.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: aC("skyblockGame:completedQuest")
                }), (0, ha.jsx)("h3", {
                  children: (0, ha.jsx)(Ia.c, {
                    text: oC.detail.name
                  })
                }), (0, ha.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, ha.jsx)(Ia.c, {
                    text: oC.detail.description
                  })
                }), (0, ha.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [oC.detail.progress, null !== oC.detail.clock && (0, ha.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: oC.detail.clock
                  })]
                }), (0, ha.jsx)(Fa, {
                  subquests: oC.detail.subquests,
                  showDescriptions: !0
                }), oC.detail.tracked && (0, ha.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: oC.detail.trackLabel
                }), !oC.detail.completed && !oC.detail.tracked && (0, ha.jsx)(xa.k, {
                  onClick: DC.trackSelected,
                  disabled: !oC.detail.canTrack,
                  children: oC.detail.trackLabel
                }), oC.detail.canViewDialogue && (0, ha.jsx)(xa.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: DC.viewDialogue,
                  children: aC("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Va = lC(1581),
      Ha = lC(3907);

    function Wa(CC, DC, lC, oC, aC) {
      const PC = CC => "linear" === aC ? CC : {
          uP: aC,
          point: CC
        },
        AC = {};
      for (const [KC, LC] of oC)
        for (const [DC, lC] of Object.entries(CC(KC, LC, PC))) AC[DC] ??= {
          timeline: []
        }, AC[DC].timeline.push(lC);
      return {
        RP: DC,
        loop: lC,
        xP: AC
      }
    }
    const ma = .547,
      fa = .022,
      Ga = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      ga = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function za(CC, DC, lC) {
      const {
        drop: oC = 0,
        shift: aC = 0,
        torso: PC = 0,
        nod: AC = 0,
        tilt: KC = 0,
        legs: LC = [0, 0],
        arms: vC = 0,
        spread: bC = 0
      } = DC, cC = ma * Math.cos(PC) - fa * Math.sin(PC), hC = ma * Math.sin(PC) + fa * Math.cos(PC), kC = lC([0, -oC, aC]);
      return {
        LowerBody: {
          timeFraction: CC,
          position: kC,
          rotation: lC([0, 0, 0])
        },
        UpperBody: {
          timeFraction: CC,
          position: kC,
          rotation: lC([PC, 0, KC])
        },
        HeadMesh: {
          timeFraction: CC,
          position: lC([0, cC - ma - oC, hC - fa + aC]),
          rotation: lC([PC + AC, 0, KC])
        },
        LegLeftMesh: {
          timeFraction: CC,
          rotation: lC([LC[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: CC,
          rotation: lC([LC[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: CC,
          rotation: lC([vC, 0, bC])
        },
        ArmRightMesh: {
          timeFraction: CC,
          rotation: lC([vC, 0, -bC])
        }
      }
    }

    function Ya(CC, DC, lC) {
      return Wa(za, CC, DC, lC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Na(CC) {
      return "number" === typeof CC ? [CC, CC] : CC
    }

    function pa(CC, DC, lC) {
      const {
        rise: oC = 0,
        shift: aC = 0,
        torso: PC = 0,
        twist: AC = 0,
        tilt: KC = 0,
        nod: LC = 0,
        cock: vC = 0,
        arms: bC = 0,
        spread: cC = 0
      } = DC, [hC, kC] = Na(bC), [QC, rC] = Na(cC);
      return {
        TorsoNode: {
          timeFraction: CC,
          position: lC([0, oC, aC]),
          rotation: lC([PC, AC, KC])
        },
        HeadMesh: {
          timeFraction: CC,
          rotation: lC([LC, 0, vC])
        },
        ArmLeftMesh: {
          timeFraction: CC,
          rotation: lC([hC, 0, QC])
        },
        ArmRightMesh: {
          timeFraction: CC,
          rotation: lC([kC, 0, -rC])
        }
      }
    }
    const CP = [1.0625, -1, 0];

    function DP(CC) {
      return "number" === typeof CC ? [CC, CC] : CC
    }

    function lP(CC, DC, lC) {
      const {
        drop: oC = 0,
        shift: aC = 0,
        torso: PC = 0,
        tilt: AC = 0,
        nod: KC = 0,
        cock: LC = 0,
        legs: vC = [0, 0],
        arms: bC = 0,
        spread: cC = 0
      } = DC, [hC, kC] = DP(bC), [QC, rC] = DP(cC), yC = -PC, iC = -AC, [XC, RC, EC] = function(CC, DC) {
        const [lC, oC, aC] = [-CP[0], CP[1], -CP[2]], PC = lC * Math.cos(DC) - oC * Math.sin(DC), AC = lC * Math.sin(DC) + oC * Math.cos(DC);
        return [PC - lC, -(AC * Math.cos(CC) - aC * Math.sin(CC) - oC), AC * Math.sin(CC) + aC * Math.cos(CC) - aC]
      }(yC, iC), xC = lC([0, -oC, aC]);
      return {
        TorsoNode: {
          timeFraction: CC,
          position: lC([XC, RC - oC, EC + aC]),
          rotation: lC([yC, 0, iC])
        },
        HeadMesh: {
          timeFraction: CC,
          rotation: lC([-KC, 0, -LC])
        },
        ArmLeftMesh: {
          timeFraction: CC,
          rotation: lC([-hC, 0, -QC])
        },
        ArmRightMesh: {
          timeFraction: CC,
          rotation: lC([-kC, 0, rC])
        },
        LegLeftMesh: {
          timeFraction: CC,
          position: xC,
          rotation: lC([-vC[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: CC,
          position: xC,
          rotation: lC([-vC[1], 0, 0])
        }
      }
    }
    var oP = lC(39204),
      aP = lC(40543),
      PP = lC(40763);

    function AP(CC, DC, lC) {
      var oC, aC;
      const PC = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return CC + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - CC) * lC
        },
        [AC, KC] = null !== (oC = CC.legs) && void 0 !== oC ? oC : [0, 0],
        [LC, vC] = null !== (aC = DC.legs) && void 0 !== aC ? aC : [0, 0];
      return {
        drop: PC(CC.drop, DC.drop),
        shift: PC(CC.shift, DC.shift),
        torso: PC(CC.torso, DC.torso),
        nod: PC(CC.nod, DC.nod),
        tilt: PC(CC.tilt, DC.tilt),
        legs: [PC(AC, LC), PC(KC, vC)],
        arms: PC(CC.arms, DC.arms),
        spread: PC(CC.spread, DC.spread)
      }
    }
    const KP = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      LP = Ya(4400, !0, [
        [0, KP],
        [.16, {
          ...KP,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, KP],
        [.44, {
          ...KP,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, AP(KP, Ga, .7)],
        [.66, AP(KP, Ga, .78)],
        [.74, AP(KP, ga, .65)],
        [.86, {
          ...KP,
          drop: .14
        }],
        [1, KP]
      ], "catmull-rom-spline"),
      vP = {
        ...KP,
        drop: .14,
        torso: .3,
        spread: .4
      },
      bP = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      cP = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      hP = {
        caveGolem: LP,
        magmaGolem: Ya(3600, !0, [
          [0, vP],
          [.12, {
            ...vP,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...vP,
            tilt: -.08
          }],
          [.4, {
            ...vP,
            tilt: .06,
            drop: .11
          }],
          [.52, AP(vP, Ga, .9)],
          [.62, AP(vP, ga, .8)],
          [.7, AP(vP, ga, .45)],
          [.78, AP(vP, ga, .85)],
          [.9, {
            ...vP,
            drop: .17
          }],
          [1, vP]
        ], "catmull-rom-spline"),
        frostWraith: function(CC, DC, lC) {
          return Wa(pa, CC, DC, lC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, bP],
          [.14, {
            ...bP,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...bP,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...bP,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...bP,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...bP,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...bP,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...bP,
            rise: .16,
            tilt: -.04
          }],
          [1, bP]
        ], "catmull-rom-spline"),
        tikiTerror: function(CC, DC, lC) {
          return Wa(lP, CC, DC, lC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, cP],
          [.16, {
            ...cP,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, cP],
          [.44, {
            ...cP,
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
            ...cP,
            drop: .1
          }],
          [1, cP]
        ], "catmull-rom-spline")
      },
      kP = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      QP = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      rP = Object.fromEntries(Object.entries(hP).map((CC => {
        let [DC, lC] = CC;
        return [DC, (0, PP.b)((0, oP.g)(lC), DC)]
      })));

    function yP(CC) {
      const DC = function(CC) {
        var DC;
        const lC = (0, aP.d)(CC).poseRig;
        return null !== (DC = QP[CC]) && void 0 !== DC ? DC : void 0 === lC ? null : kP[lC]
      }(CC);
      return null === DC ? null : rP[DC]
    }

    function iP(CC) {
      return {
        "--difficulty-colour": CC
      }
    }
    const XP = (0, wC.lazy)((() => (0, Ha.e)(lC.e(233).then((() => lC(54385))), (CC => CC.MobPreview))));

    function RP(CC) {
      var DC, lC, oC;
      let {
        picker: aC,
        controller: PC
      } = CC;
      const {
        t: AC
      } = (0, ba.E)(), KC = wa(), {
        page: LC
      } = aC;
      return (0, ha.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: KC,
        onKeyDown: CC => {
          "ArrowLeft" === CC.key ? (CC.preventDefault(), CC.stopPropagation(), PC.previous()) : "ArrowRight" === CC.key ? (CC.preventDefault(), CC.stopPropagation(), PC.next()) : na(CC)
        },
        style: iP(LC.colour),
        children: [(0, ha.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, ha.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: aC.dungeonName
          }), (0, ha.jsx)(xa.i, {
            padIgnore: !0,
            onClick: PC.dismiss
          })]
        }), (0, ha.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, ha.jsx)(xa.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !aC.canPrevious,
              onClick: PC.previous,
              children: (0, ha.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, ha.jsx)(Va.b, {
                  name: "angle-up"
                })
              })
            }), (0, ha.jsxs)("div", {
              className: oa()("SkyblockBossPickerBoss", {
                Locked: !LC.unlocked
              }),
              children: [null !== LC.bossMobType && (0, ha.jsx)(wC.Suspense, {
                fallback: (0, ha.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, ha.jsx)(XP, {
                  className: "SkyblockBossPickerModel",
                  mobType: LC.bossMobType,
                  variation: LC.bossMobVariation,
                  animation: null !== (DC = yP(LC.bossMobType)) && void 0 !== DC ? DC : void 0
                })
              }), null === LC.bossMobType && (0, ha.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, ha.jsx)(xa.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !aC.canNext,
              onClick: PC.next,
              children: (0, ha.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, ha.jsx)(Va.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, ha.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [LC.beaten && (0, ha.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), LC.label]
            }), (0, ha.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (lC = LC.bossName) && void 0 !== lC ? lC : "???"
            }), (0, ha.jsxs)("span", {
              className: oa()("SkyblockBossPickerRecord", {
                Locked: null !== LC.lockedHint
              }),
              children: [null !== LC.lockedHintHighlight && (0, ha.jsxs)(ha.Fragment, {
                children: [LC.lockedHintHighlight.before, (0, ha.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: iP(LC.lockedHintHighlight.colour),
                  children: [null !== LC.lockedHintHighlight.icon && (0, ha.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, ha.jsx)(Ka.c, {
                      itemName: LC.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), LC.lockedHintHighlight.name]
                }), LC.lockedHintHighlight.after]
              }), null === LC.lockedHintHighlight && (null !== (oC = LC.lockedHint) && void 0 !== oC ? oC : LC.summary)]
            })]
          }), (0, ha.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: aC.pages.map((CC => (0, ha.jsx)("span", {
              className: oa()("SkyblockBossPickerDot", {
                Current: CC.current,
                Locked: !CC.unlocked
              }),
              style: iP(CC.colour)
            }, CC.difficulty)))
          }), (0, ha.jsx)(xa.r, {
            className: "SkyblockBossPickerFight",
            disabled: !LC.unlocked,
            onClick: PC.enter,
            children: AC("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function EP(CC) {
      let {
        dungeon: DC,
        select: lC
      } = CC;
      return (0, ha.jsxs)(xa.f, {
        className: oa()("SkyblockDungeonCard", {
          Selected: DC.selected
        }),
        onClick: () => {
          lC(DC.id)
        },
        children: [(0, ha.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, ha.jsx)("strong", {
            children: DC.name
          }), (0, ha.jsx)("span", {
            children: DC.beatenSummary
          })]
        }), (0, ha.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: DC.difficulties.map((CC => (0, ha.jsxs)("span", {
            className: oa()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: CC.beaten
            }),
            style: iP(CC.colour),
            title: CC.summary,
            children: [CC.beaten && (0, ha.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), CC.label]
          }, CC.difficulty)))
        })]
      })
    }

    function xP(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(GD, DC.getSnapshot()),
        {
          t: oC
        } = (0, ba.E)(),
        aC = wa();
      return lC.enabled ? (0, ha.jsxs)(Ea.e, {
        show: lC.open,
        close: DC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [lC.picker && (0, ha.jsx)(RP, {
          picker: lC.picker,
          controller: DC
        }), !lC.picker && (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: aC,
          onKeyDown: na,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: oC("skyblockGame:dungeons")
              }), (0, ha.jsx)("p", {
                children: oC("skyblockGame:dungeonsIntro")
              })]
            }), (0, ha.jsx)(xa.i, {
              padIgnore: !0,
              onClick: DC.dismiss
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, ha.jsx)("div", {
              className: "SkyblockDungeonList",
              children: lC.dungeons.map((CC => (0, ha.jsx)(EP, {
                dungeon: CC,
                select: DC.select
              }, CC.id)))
            }), lC.detail && (0, ha.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, ha.jsx)("h3", {
                children: lC.detail.name
              }), (0, ha.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: lC.detail.difficulties.map((CC => (0, ha.jsxs)("li", {
                  className: oa()("SkyblockDungeonRecord", {
                    Beaten: CC.beaten
                  }),
                  children: [(0, ha.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: iP(CC.colour),
                    children: [CC.beaten && (0, ha.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), CC.label]
                  }), (0, ha.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: CC.summary
                  })]
                }, CC.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function nP(CC) {
      let {
        collection: DC,
        select: lC
      } = CC;
      return (0, ha.jsxs)(xa.f, {
        className: oa()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: DC.selected,
          Locked: DC.locked
        }),
        ariaPressed: DC.selected,
        onClick: () => {
          lC(DC.id)
        },
        children: [(0, ha.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, ha.jsx)(Ka.c, {
            itemName: DC.icon,
            amount: 0
          })
        }), (0, ha.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, ha.jsx)("strong", {
              children: DC.name
            }), (0, ha.jsx)("span", {
              children: DC.tier
            })]
          }), (0, ha.jsx)(ua, {
            percent: DC.percent,
            label: `${DC.name}: ${DC.progress}`
          }), (0, ha.jsx)("span", {
            className: "SkyblockSkillXp",
            children: DC.progress
          })]
        })]
      })
    }

    function wP(CC) {
      let {
        collection: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)();
      return (0, ha.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, ha.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, ha.jsx)(Ka.c, {
            itemName: DC.icon,
            amount: 0
          })
        }), (0, ha.jsx)("h3", {
          children: DC.name
        }), (0, ha.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: DC.tier
        }), (0, ha.jsx)("p", {
          children: DC.locked ? lC("skyblockGame:collectionLocked") : DC.count
        }), null !== DC.nextReward && (0, ha.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, ha.jsx)("strong", {
            children: lC("skyblockGame:collectionNextReward")
          }), (0, ha.jsx)("span", {
            children: DC.nextReward
          })]
        }), (0, ha.jsx)(ua, {
          percent: DC.percent,
          label: DC.progress
        }), (0, ha.jsx)("p", {
          children: DC.progress
        })]
      })
    }

    function uP(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(rl, DC.getSnapshot()),
        {
          t: oC
        } = (0, ba.E)(),
        aC = wa();
      return lC.enabled ? (0, ha.jsx)(Ea.e, {
        show: lC.open,
        close: DC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: aC,
          onKeyDown: na,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: oC("skyblockGame:collections")
              }), (0, ha.jsxs)("p", {
                children: [oC("skyblockGame:collectionsIntro"), " ", lC.tiersUnlocked]
              })]
            }), (0, ha.jsx)(xa.i, {
              padIgnore: !0,
              onClick: DC.dismiss
            })]
          }), (0, ha.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: lC.categories.map((CC => (0, ha.jsxs)(xa.f, {
              className: oa()("SkyblockCollectionCategory", {
                Selected: CC.selected
              }),
              ariaPressed: CC.selected,
              padTabSelected: CC.selected,
              onClick: () => {
                DC.selectCategory(CC.id)
              },
              children: [(0, ha.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, ha.jsx)(Ka.c, {
                  itemName: CC.icon,
                  amount: 0
                })
              }), (0, ha.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, ha.jsx)("strong", {
                  children: CC.label
                }), (0, ha.jsx)("span", {
                  children: CC.tiers
                })]
              })]
            }, CC.id)))
          }), (0, ha.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, ha.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: lC.collections.map((CC => (0, ha.jsx)(nP, {
                collection: CC,
                select: DC.select
              }, CC.id)))
            }), lC.detail && (0, ha.jsx)(wP, {
              collection: lC.detail
            })]
          })]
        })
      }) : null
    }
    const jP = ["completed", "active", "available", "locked"],
      SP = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function BP(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(Bl, DC.getSnapshot()),
        {
          t: oC
        } = (0, ba.E)(),
        aC = wa();
      return lC.enabled ? (0, ha.jsx)(Ea.e, {
        show: lC.open,
        close: DC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: aC,
          onKeyDown: na,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: oC("skyblockDevQuests:title")
              }), (0, ha.jsx)("p", {
                children: oC("skyblockDevQuests:intro")
              })]
            }), (0, ha.jsx)(xa.i, {
              onClick: DC.dismiss
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [jP.map((CC => (0, ha.jsx)("span", {
              className: oa()("SkyblockQuestGraphLegendState", CC),
              children: oC(`skyblockDevQuests:state_${CC}`)
            }, CC))), SP.map((CC => (0, ha.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, ha.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, ha.jsx)("line", {
                  className: oa()("SkyblockQuestGraphEdge", CC),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), oC(`skyblockDevQuests:edge_${CC}`)]
            }, CC)))]
          }), (0, ha.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, ha.jsxs)("div", {
              className: oa()("SkyblockQuestGraphCanvas", {
                Planning: lC.planning
              }),
              style: {
                width: lC.width,
                height: lC.height
              },
              children: [(0, ha.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: lC.width,
                height: lC.height,
                "aria-hidden": "true",
                children: [(0, ha.jsx)("defs", {
                  children: (0, ha.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, ha.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), lC.edges.map((CC => (0, ha.jsx)("path", {
                  className: oa()("SkyblockQuestGraphEdge", CC.kind, {
                    InPlan: CC.inPlan
                  }),
                  d: CC.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, CC.key)))]
              }), lC.nodes.map((CC => (0, ha.jsxs)("button", {
                type: "button",
                className: oa()("SkyblockQuestGraphNode", CC.state, {
                  InPlan: CC.inPlan,
                  Hovered: CC.hovered
                }),
                style: {
                  left: CC.left,
                  top: CC.top,
                  width: 190,
                  height: 52
                },
                title: CC.id,
                onMouseEnter: () => {
                  DC.hover(CC.id)
                },
                onMouseLeave: () => {
                  DC.hover(null)
                },
                onFocus: () => {
                  DC.hover(CC.id)
                },
                onBlur: () => {
                  DC.hover(null)
                },
                onClick: () => {
                  DC.jump(CC.id)
                },
                children: [(0, ha.jsx)("strong", {
                  children: CC.name
                }), (0, ha.jsx)("span", {
                  children: CC.detail
                })]
              }, CC.id)))]
            })
          })]
        })
      }) : null
    }
    const sP = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      ZP = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${Ol}ms`,
        "--forge-duration": "2150ms"
      },
      UP = Array.from({
        length: 18
      }, ((CC, DC) => ({
        "--ember-left": `${(4+92*(.618034*DC%1)).toFixed(1)}%`,
        "--ember-size": 3 + DC % 3 * 2 + "px",
        "--ember-drift": 14 * (DC % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*DC%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*DC%8).toFixed(2)}s`
      })));

    function TP(CC) {
      if (CC.style.removeProperty("--part-size"), null === CC.parentElement || "wrap" === getComputedStyle(CC.parentElement).flexWrap) return;
      const DC = [...CC.children],
        lC = getComputedStyle(CC),
        oC = parseFloat(lC.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        aC = (CC.clientHeight - parseFloat(lC.rowGap) * (DC.length - 1)) / DC.length,
        PC = DC.map((CC => {
          const DC = getComputedStyle(CC),
            lC = CC.querySelector("h3"),
            PC = CC.querySelector(".SkyblockForgeParts");
          if (null === lC || null === PC) return oC;
          const AC = aC - parseFloat(DC.paddingTop) - parseFloat(DC.paddingBottom) - lC.offsetHeight - parseFloat(getComputedStyle(lC).marginBottom),
            KC = parseFloat(getComputedStyle(PC).columnGap),
            LC = PC.children.length;
          let vC = 0;
          for (let oC = 1; oC <= LC; oC++) {
            const CC = Math.ceil(LC / oC);
            vC = Math.max(vC, Math.min((PC.clientWidth - KC * (oC - 1)) / oC, (AC - KC * (CC - 1)) / CC))
          }
          return vC
        }));
      CC.style.setProperty("--part-size", `${Math.floor(Math.max(oC,Math.min(...PC)))}px`)
    }

    function dP(CC) {
      var DC, lC, oC, aC, PC;
      let {
        controller: AC
      } = CC;
      const KC = (0, ca.k)(gl, AC.getSnapshot()),
        {
          t: LC
        } = (0, ba.E)(),
        vC = wa(),
        bC = function() {
          const CC = (0, wC.useRef)(null),
            DC = (0, wC.useRef)(null);
          return (0, wC.useLayoutEffect)((() => {
            null !== CC.current && TP(CC.current)
          })), (0, wC.useCallback)((lC => {
            var oC;
            null === (oC = DC.current) || void 0 === oC || oC.disconnect(), DC.current = null, CC.current = lC, null !== lC && (DC.current = new ResizeObserver((() => {
              TP(lC)
            })), DC.current.observe(lC))
          }), [])
        }(),
        hC = function(CC) {
          const DC = (0, wC.useRef)(null);
          return (0, wC.useLayoutEffect)((() => {
            const CC = DC.current;
            if (null !== CC) {
              CC.style.removeProperty("font-size");
              for (let DC = 1.7; DC > 1.1 && CC.scrollWidth > CC.clientWidth; DC -= .1) CC.style.fontSize = DC - .1 + "rem"
            }
          }), [CC]), (0, wC.useCallback)((CC => {
            DC.current = CC
          }), [])
        }(null === (DC = KC.preview) || void 0 === DC ? void 0 : DC.name),
        kC = (0, wC.useRef)(null),
        QC = (0, wC.useRef)({}),
        rC = KC.forging,
        yC = null !== (lC = null === rC || void 0 === rC ? void 0 : rC.preview.tier) && void 0 !== lC ? lC : 0,
        iC = null !== (oC = null === rC || void 0 === rC ? void 0 : rC.preview.named) && void 0 !== oC && oC,
        XC = (0, wC.useMemo)((() => {
          return null === rC ? null : {
            flames: (CC = yC, DC = iC, Array.from({
              length: 26 + 6 * CC + (DC ? 20 : 0)
            }, ((CC, DC) => {
              const lC = DC < 6,
                oC = Math.random() * Math.PI * 2,
                aC = lC ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                PC = Math.cos(oC) * aC,
                AC = Math.sin(oC) * aC - 2 - 3 * Math.random(),
                KC = Math.random(),
                [LC, vC, bC] = lC ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : KC < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : KC < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [KC < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": LC,
                "--x0": `${(.15*PC).toFixed(2)}rem`,
                "--y0": `${(.15*AC).toFixed(2)}rem`,
                "--x": `${PC.toFixed(2)}rem`,
                "--y": `${AC.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${vC.toFixed(2)}rem`,
                "--duration": `${Math.round(bC)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: Wl(yC, iC)
          };
          var CC, DC
        }), [null === rC || void 0 === rC ? void 0 : rC.id]);
      if (!KC.enabled) return null;
      const RC = KC.preview,
        EC = KC.arriving,
        xC = null !== EC && !EC.sameSword,
        nC = null !== RC && (0, ha.jsx)(Ka.c, {
          itemName: RC.baseSword,
          amount: 0,
          enchantmentTier: RC.enchantmentTier
        });
      return (0, ha.jsx)(Ea.e, {
        show: KC.open,
        close: AC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: vC,
          onKeyDown: na,
          children: [(0, ha.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: UP.map(((CC, DC) => (0, ha.jsx)("span", {
              style: CC
            }, DC)))
          }), (0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: LC("skyblockGame:forgeTitle")
              }), (0, ha.jsx)("p", {
                children: LC("skyblockGame:forgeIntro")
              })]
            }), (0, ha.jsx)(xa.i, {
              onClick: AC.dismiss
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, ha.jsx)("div", {
              ref: bC,
              className: oa()("SkyblockForgeSlots", {
                Locked: null !== rC
              }),
              children: KC.slots.map((CC => (0, ha.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, ha.jsx)("h3", {
                  children: CC.label
                }), (0, ha.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: CC.parts.map((DC => (0, ha.jsx)("button", {
                    type: "button",
                    className: oa()("SkyblockForgePart", {
                      Selected: DC.selected,
                      Missing: DC.placeholder
                    }),
                    disabled: DC.placeholder,
                    title: DC.placeholder ? LC("skyblockGame:forgePickParts") : DC.itemName,
                    "aria-pressed": DC.selected,
                    onClick: () => {
                      AC.select(CC.kind, DC.material)
                    },
                    children: (0, ha.jsx)(Ka.c, {
                      itemName: DC.itemName,
                      amount: DC.owned
                    })
                  }, DC.material)))
                })]
              }, CC.kind)))
            }), (0, ha.jsxs)("div", {
              className: oa()("SkyblockForgeAnvil", {
                Named: null === RC || void 0 === RC ? void 0 : RC.named
              }),
              style: {
                "--tier": null === RC ? "transparent" : cC.qb[RC.enchantmentTier]
              },
              children: [(0, ha.jsxs)("div", {
                className: oa()("SkyblockForgeAltar", {
                  Forging: null !== rC
                }),
                style: null === rC ? void 0 : ZP,
                children: [(0, ha.jsxs)("div", {
                  className: oa()("SkyblockForgeMount", {
                    Arrive: null !== EC
                  }),
                  children: [null === RC && (0, ha.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, ha.jsx)(Ka.c, {
                      itemName: KC.unformedSword,
                      amount: 0
                    })
                  }), null !== RC && (0, ha.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== RC && null === rC && (0, ha.jsx)("div", {
                    ref: kC,
                    className: "SkyblockForgeFloat",
                    children: (0, ha.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: nC
                    })
                  }), null !== RC && (0, ha.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Hl.map(((CC, DC) => (0, ha.jsx)("span", {
                      className: oa()({
                        Rune: "" !== CC.rune
                      }),
                      style: CC.style,
                      children: CC.rune
                    }, DC)))
                  }), null !== rC && null !== XC && (0, ha.jsxs)(ha.Fragment, {
                    children: [(0, ha.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: XC.flames.map(((CC, DC) => (0, ha.jsx)("span", {
                        style: CC
                      }, DC)))
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: QC.current,
                      children: (0, ha.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: nC
                      })
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (yC >= 4 || iC) && (0, ha.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: XC.sparks.map(((CC, DC) => (0, ha.jsx)("span", {
                        style: CC
                      }, DC)))
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, ha.jsx)("p", {
                  className: oa()("SkyblockForgeStatus", null === (aC = KC.status) || void 0 === aC ? void 0 : aC.tone),
                  children: null === (PC = KC.status) || void 0 === PC ? void 0 : PC.text
                })]
              }), null === RC && (0, ha.jsx)("p", {
                className: oa()("SkyblockForgeName Waiting", {
                  ArriveText: xC
                }),
                children: LC(KC.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== RC && (0, ha.jsx)("h3", {
                ref: hC,
                className: oa()("SkyblockForgeName", {
                  ArriveText: xC
                }),
                title: RC.name,
                children: RC.name
              }), (null === RC || void 0 === RC ? void 0 : RC.named) && (0, ha.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: LC("skyblockGame:forgeSecret")
              }), (0, ha.jsxs)(xa.r, {
                className: "SkyblockForgeButton",
                disabled: !KC.canForge,
                title: null === RC ? void 0 : LC("skyblockGame:forgeCoalOwned", {
                  owned: String(KC.coalOwned)
                }),
                onClick: () => {
                  QC.current = function(CC) {
                    const DC = null === CC ? "none" : getComputedStyle(CC).transform,
                      lC = new DOMMatrixReadOnly("none" === DC ? void 0 : DC);
                    return {
                      "--settle-y": `${lC.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(lC.b,lC.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(kC.current), Gl(), AC.forge(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                },
                children: [LC("skyblockGame:forgeButton"), null !== RC && (0, ha.jsxs)("span", {
                  className: oa()("SkyblockForgeCost", {
                    Short: RC.coalShort
                  }),
                  children: [(0, ha.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, ha.jsx)(Ka.c, {
                      itemName: dl.b,
                      amount: 0
                    })
                  }), RC.coalCost]
                })]
              })]
            }), (0, ha.jsxs)("div", {
              className: oa()("SkyblockForgeDetails", {
                Named: null === RC || void 0 === RC ? void 0 : RC.named
              }),
              children: [(0, ha.jsx)("p", {
                className: oa()("SkyblockForgeLore", {
                  ArriveText: xC
                }),
                title: null === RC || void 0 === RC ? void 0 : RC.lore,
                children: null === RC || void 0 === RC ? void 0 : RC.lore
              }), (0, ha.jsxs)("dl", {
                className: oa()("SkyblockForgeStats", {
                  ArriveText: xC
                }),
                children: [null === RC && sP.map((CC => (0, ha.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, ha.jsx)("dt", {
                    children: LC(CC)
                  }), (0, ha.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, CC))), null === RC || void 0 === RC ? void 0 : RC.stats.map((CC => (0, ha.jsxs)("div", {
                  className: oa()("SkyblockForgeStat", {
                    Better: CC.better
                  }),
                  children: [(0, ha.jsx)("dt", {
                    children: CC.label
                  }), (0, ha.jsx)("dd", {
                    children: CC.value
                  })]
                }, CC.label)))]
              }), (0, ha.jsx)("ul", {
                className: oa()("SkyblockForgeEffects", {
                  ArriveText: xC
                }),
                children: null === RC || void 0 === RC ? void 0 : RC.effects.map((CC => (0, ha.jsx)("li", {
                  children: CC
                }, CC)))
              })]
            })]
          })]
        })
      })
    }
    var MP = lC(40771);
    const IP = "Doom Rivet",
      eP = "Doom Crest",
      qP = {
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

    function tP(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(Nl, DC.getSnapshot()),
        oC = wa();
      return lC.enabled ? (0, ha.jsx)(MP.b, {
        keys: qP,
        open: lC.open,
        onDismiss: DC.dismiss,
        wallet: [{
          itemName: IP,
          amount: lC.rivetsOwned
        }, {
          itemName: eP,
          amount: lC.crestsOwned
        }],
        deals: lC.deals.map((CC => ({
          ...CC,
          prices: [{
            itemName: IP,
            amount: CC.rivets,
            owned: lC.rivetsOwned
          }, {
            itemName: eP,
            amount: CC.crests,
            owned: lC.crestsOwned
          }].filter((CC => {
            let {
              amount: DC
            } = CC;
            return DC > 0
          }))
        }))),
        rotatesAtMs: lC.rotatesAtMs,
        status: lC.status,
        pending: lC.pending,
        boughtCount: lC.boughtCount,
        onBuy: DC.buy,
        panelRef: oC,
        onKeyDown: na
      }) : null
    }

    function FP(CC) {
      let {
        phase: DC,
        className: lC
      } = CC;
      return (0, ha.jsx)("span", {
        className: oa()("SkyblockMoon", `Moon-${DC}`, lC),
        "aria-hidden": "true"
      })
    }

    function JP(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(Do, DC.getSnapshot()),
        {
          t: oC
        } = (0, ba.E)();
      return lC.enabled ? (0, ha.jsx)(Pa.f, {
        placement: "statBars",
        children: (0, ha.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: oa()("SkyblockPassageChip", lC.open && "Open"),
          "aria-label": oC("skyblockGame:passageChipLabel", {
            phase: lC.phaseName
          }),
          title: oC("skyblockGame:passageChipLabel", {
            phase: lC.phaseName
          }),
          onMouseDown: CC => {
            CC.preventDefault()
          },
          onClick: DC.toggle,
          children: (0, ha.jsx)(FP, {
            phase: lC.phase
          }, lC.phase)
        })
      }) : null
    }

    function OP(CC) {
      let {
        fish: DC
      } = CC;
      return (0, ha.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, ha.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, ha.jsx)(Ka.c, {
            itemName: DC.itemName,
            amount: 0
          })
        }), (0, ha.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: DC.displayName
          }), (0, ha.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: DC.where
          })]
        })]
      })
    }

    function VP(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(Do, DC.getSnapshot()),
        {
          t: oC
        } = (0, ba.E)(),
        aC = wa();
      return lC.enabled ? (0, ha.jsx)(Ea.e, {
        show: lC.open,
        close: DC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: aC,
          onKeyDown: na,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, ha.jsx)(FP, {
              phase: lC.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: oC("skyblockGame:passageTitle")
              }), (0, ha.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: lC.phaseName
              })]
            }), (0, ha.jsx)(xa.i, {
              padIgnore: !0,
              onClick: DC.dismiss
            })]
          }), (0, ha.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: oC("skyblockGame:passageIntro")
          }), (0, ha.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, ha.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, ha.jsx)("h3", {
                children: oC("skyblockGame:passageVisiting")
              }), (0, ha.jsx)("ul", {
                className: "SkyblockPassageList",
                children: lC.visitors.map((CC => (0, ha.jsx)(OP, {
                  fish: CC
                }, CC.itemName)))
              })]
            }), (0, ha.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== lC.resting && (0, ha.jsxs)(ha.Fragment, {
                children: [(0, ha.jsx)("h3", {
                  children: oC("skyblockGame:passageResting")
                }), (0, ha.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, ha.jsx)(OP, {
                    fish: lC.resting
                  })
                })]
              }), (0, ha.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, ha.jsx)(FP, {
                  phase: lC.nextPhase
                }), (0, ha.jsx)("span", {
                  children: lC.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function HP() {
      return (0, ha.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((CC => (0, ha.jsx)("i", {
          style: {
            "--sparkle-index": CC
          }
        }, CC)))
      })
    }

    function WP(CC) {
      var DC;
      let {
        charm: lC,
        view: oC,
        controller: aC
      } = CC;
      const {
        t: PC
      } = (0, ba.E)(), AC = oC.shop, KC = (null === (DC = oC.sparkle) || void 0 === DC ? void 0 : DC.id) === lC.id;
      return (0, ha.jsxs)("li", {
        className: oa()("SkyblockLampLightCharm", lC.owned && "Owned", lC.socketed && "Socketed"),
        children: [KC && (0, ha.jsx)(HP, {}, oC.sparkle.count), (0, ha.jsx)("h4", {
          children: lC.name
        }), (0, ha.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: lC.effect
        }), (0, ha.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: lC.lines.map((CC => (0, ha.jsxs)("li", {
            className: oa()("SkyblockLampLightOddsLine", "better" === CC.tone ? "Better" : "worse" === CC.tone ? "Worse" : "Same"),
            children: [(0, ha.jsx)("span", {
              className: "Before",
              children: CC.before
            }), (0, ha.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, ha.jsx)("span", {
              className: "After",
              children: CC.after
            })]
          }, CC.label)))
        }), (0, ha.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: lC.owned ? lC.socketed ? (0, ha.jsxs)(ha.Fragment, {
            children: [(0, ha.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: PC("skyblockGame:lampLightSocketed")
            }), (0, ha.jsx)(xa.P, {
              disabled: !oC.canCommand,
              ariaLabel: PC("skyblockGame:lampLightRemoveLabel", {
                charm: lC.name
              }),
              onClick: () => {
                aC.socket(null)
              },
              children: PC("skyblockGame:lampLightRemove")
            })]
          }) : (0, ha.jsx)(xa.f, {
            disabled: !oC.canCommand || !AC.heldRod,
            ariaLabel: PC("skyblockGame:lampLightSocketLabel", {
              charm: lC.name
            }),
            onClick: () => {
              aC.socket(lC.id)
            },
            children: PC("skyblockGame:lampLightSocket")
          }) : (0, ha.jsx)(xa.f, {
            disabled: !oC.canCommand || !lC.affordable,
            ariaLabel: PC("skyblockGame:lampLightBuyLabel", {
              item: lC.name,
              cost: lC.cost
            }),
            onClick: () => {
              aC.buy(lC.id)
            },
            children: lC.cost
          })
        })]
      })
    }

    function mP(CC) {
      var DC;
      let {
        tint: lC,
        view: oC,
        controller: aC
      } = CC;
      const {
        t: PC
      } = (0, ba.E)();
      return (0, ha.jsxs)("li", {
        className: oa()("SkyblockLampLightTint", lC.wearing && "Wearing"),
        style: {
          "--tint-colour": lC.colour
        },
        children: [(null === (DC = oC.sparkle) || void 0 === DC ? void 0 : DC.id) === lC.id && (0, ha.jsx)(HP, {}, oC.sparkle.count), (0, ha.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, ha.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: lC.name
        }), lC.wearing ? (0, ha.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: PC("skyblockGame:lampLightWearing")
        }) : (0, ha.jsx)(xa.f, {
          disabled: !oC.canCommand || !lC.owned && !lC.affordable,
          ariaLabel: lC.owned ? PC("skyblockGame:lampLightWearLabel", {
            tint: lC.name
          }) : PC("skyblockGame:lampLightBuyLabel", {
            item: lC.name,
            cost: lC.cost
          }),
          onClick: () => {
            lC.owned ? aC.wearTint(lC.id) : aC.buy(lC.id)
          },
          children: lC.owned ? PC("skyblockGame:lampLightWear") : lC.cost
        })]
      })
    }

    function fP(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(yo, DC.getSnapshot()),
        {
          t: oC
        } = (0, ba.E)(),
        aC = lC.shop;
      return (0, ha.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, ha.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: lC.balance
          }), (0, ha.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": lC.releasing,
            className: oa()("SkyblockLampLightSwitch", lC.releasing && "On"),
            disabled: lC.releasing ? "ready" !== lC.status : !lC.canCommand,
            onClick: () => {
              DC.setRelease(!lC.releasing)
            },
            children: [(0, ha.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, ha.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), oC("skyblockGame:lampLightRelease")]
          }), (0, ha.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: oC("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== lC.notice && (0, ha.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: lC.notice
        }), null !== aC && (0, ha.jsxs)(ha.Fragment, {
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, ha.jsx)("h3", {
              children: oC("skyblockGame:lampLightCharms")
            }), (0, ha.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: aC.oddsFor
            }), (0, ha.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((CC => (0, ha.jsx)("button", {
                type: "button",
                "aria-pressed": lC.situation === CC,
                className: oa()("SkyblockLampLightSituation", lC.situation === CC && "Selected"),
                onClick: () => {
                  DC.setSituation(CC)
                },
                children: oC("open" === CC ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, CC)))
            })]
          }), !aC.heldRod && (0, ha.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: oC("skyblockGame:lampLightHoldRod")
          }), (0, ha.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: aC.charms.map((CC => (0, ha.jsx)(WP, {
              charm: CC,
              view: lC,
              controller: DC
            }, CC.id)))
          }), (0, ha.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, ha.jsx)("h3", {
              children: oC("skyblockGame:lampLightTints")
            })
          }), (0, ha.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, ha.jsxs)("li", {
              className: oa()("SkyblockLampLightTint", "Islands", aC.wearingIslandColours && "Wearing"),
              children: [(0, ha.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, ha.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: oC("skyblockGame:lampLightIslandColours")
              }), aC.wearingIslandColours ? (0, ha.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: oC("skyblockGame:lampLightWearing")
              }) : (0, ha.jsx)(xa.f, {
                disabled: !lC.canCommand,
                ariaLabel: oC("skyblockGame:lampLightWearLabel", {
                  tint: oC("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  DC.wearTint(null)
                },
                children: oC("skyblockGame:lampLightWear")
              })]
            }), aC.tints.map((CC => (0, ha.jsx)(mP, {
              tint: CC,
              view: lC,
              controller: DC
            }, CC.id)))]
          })]
        })]
      })
    }

    function GP(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(yo, DC.getSnapshot()),
        {
          t: oC
        } = (0, ba.E)();
      return lC.releasing ? (0, ha.jsx)(Pa.f, {
        children: (0, ha.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            DC.setRelease(!1)
          },
          children: [(0, ha.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, ha.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [oC("skyblockGame:lampLightReleasing"), " \xb7 ", lC.balance]
          }), (0, ha.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: oC("skyblockGame:lampLightKeepCatches")
          }), null !== lC.gained && (0, ha.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: lC.gained.text
          }, lC.gained.count)]
        })
      }) : null
    }

    function gP(CC) {
      let {
        island: DC,
        view: lC,
        aim: oC
      } = CC;
      const {
        t: aC
      } = (0, ba.E)(), PC = DC.featuredFish;
      return (0, ha.jsxs)("li", {
        className: oa()("SkyblockKeepersChairIsland", `Island-${DC.id}`, DC.favoured && "Aimed", !DC.relit && "Dark"),
        children: [(0, ha.jsx)("h3", {
          children: DC.name
        }), DC.relit && null !== PC ? (0, ha.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: aC("skyblockGame:keepersChairTideNotice")
          }), (0, ha.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, ha.jsx)(Ka.c, {
              itemName: PC.itemName,
              amount: 0
            })
          }), (0, ha.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: PC.displayName
          })]
        }) : (0, ha.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, ha.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: aC("skyblockGame:keepersChairDark")
          })
        }), DC.relit && (DC.favoured ? (0, ha.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: aC("skyblockGame:keepersChairAimed")
        }) : (0, ha.jsx)(xa.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !lC.canAim,
          ariaLabel: aC("skyblockGame:keepersChairAimLabel", {
            island: DC.name
          }),
          onClick: () => {
            oC(DC.id)
          },
          children: aC("skyblockGame:keepersChairAim")
        }))]
      }, DC.favoured ? lC.aimedCount : 0)
    }

    function zP(CC) {
      let {
        controller: DC,
        lampLight: lC
      } = CC;
      const oC = (0, ca.k)(Lo, DC.getSnapshot()),
        aC = (0, ca.k)(yo, lC.getSnapshot()),
        [PC, AC] = (0, wC.useState)("lamp"),
        {
          t: KC
        } = (0, ba.E)(),
        LC = wa();
      if (!oC.enabled) return null;
      const vC = "light" === PC && aC.enabled;
      return (0, ha.jsx)(Ea.e, {
        show: oC.open,
        close: DC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: oa()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", vC && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: LC,
          onKeyDown: na,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: KC("skyblockGame:keepersChairTitle")
              }), (0, ha.jsx)("p", {
                children: KC(vC ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, ha.jsx)(xa.i, {
              padIgnore: !0,
              ariaLabel: KC("skyblockGame:keepersChairClose"),
              onClick: DC.dismiss
            })]
          }), aC.enabled && (0, ha.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((CC => (0, ha.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === CC === vC,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === CC === vC ? "true" : void 0,
              className: oa()("SkyblockKeepersChairTab", "light" === CC === vC && "Selected"),
              onClick: () => {
                AC(CC)
              },
              children: [KC("lamp" === CC ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === CC && (0, ha.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: aC.balance
              })]
            }, CC)))
          }), vC ? (0, ha.jsx)(fP, {
            controller: lC
          }) : (0, ha.jsx)(YP, {
            view: oC,
            controller: DC
          })]
        })
      })
    }

    function YP(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, ba.E)();
      return (0, ha.jsxs)(ha.Fragment, {
        children: [(0, ha.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: DC.islands.map((CC => (0, ha.jsx)(gP, {
            island: CC,
            view: DC,
            aim: lC.aim
          }, CC.id)))
        }), null !== DC.almanac && (0, ha.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: oC("skyblockGame:passageTitle")
          }), (0, ha.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, ha.jsx)(FP, {
              phase: DC.almanac.phase
            }), DC.almanac.phaseName]
          }), (0, ha.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, ha.jsx)(FP, {
              phase: DC.almanac.nextPhase
            }), DC.almanac.next]
          })]
        }), (0, ha.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: oC("skyblockGame:keepersChairFavour")
          }), DC.aimed && (0, ha.jsx)(xa.P, {
            className: "SkyblockKeepersChairRest",
            disabled: !DC.canAim,
            onClick: () => {
              lC.aim(null)
            },
            children: oC("skyblockGame:keepersChairRest")
          })]
        }), null !== DC.status && (0, ha.jsx)("p", {
          className: oa()("SkyblockKeepersChairStatus", "refused" === DC.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: DC.status.text
        })]
      })
    }

    function NP(CC) {
      let {
        controller: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)(), oC = (0, ca.k)(bo, DC.getSnapshot());
      if (!oC.enabled) return null;
      const aC = oC.freshCount > 0 ? lC("skyblockGame:reachLogOpenNews", {
        count: oC.freshCount
      }) : lC("skyblockGame:reachLogOpen");
      return (0, ha.jsx)(Pa.f, {
        placement: "statBars",
        children: (0, ha.jsxs)("button", {
          type: "button",
          className: oa()("SkyblockReachLogButton", oC.freshCount > 0 && "HasNews", oC.pending && "Pending"),
          "aria-label": aC,
          title: aC,
          onClick: DC.ask,
          children: [oC.news && (0, ha.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${oC.newsToken}`), (0, ha.jsx)("span", {
            className: oa()("SkyblockReachLogIcon", oC.news && "Jump"),
            "aria-hidden": "true",
            children: (0, ha.jsx)(Ka.c, {
              itemName: ho,
              amount: 0
            })
          }, `icon:${oC.newsToken}`), oC.freshCount > 0 && (0, ha.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: oC.freshCount
          })]
        })
      })
    }

    function pP(CC) {
      let {
        gift: DC
      } = CC;
      return (0, ha.jsx)("li", {
        className: oa()("SkyblockRegularsGift", DC.given && "Given"),
        children: DC.text
      })
    }

    function CA(CC) {
      let {
        regular: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)();
      return (0, ha.jsxs)("li", {
        className: oa()("SkyblockRegularsCard", DC.tagged ? "Tagged" : "Untagged", DC.resting && "Resting"),
        children: [(0, ha.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: DC.fishName,
            children: (0, ha.jsx)(Ka.c, {
              itemName: DC.itemName,
              amount: 0
            })
          }), (0, ha.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, ha.jsx)("h3", {
              children: DC.name
            }), (0, ha.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: DC.fishName
            })]
          })]
        }), (0, ha.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: DC.line
        }), (0, ha.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: DC.size
          }), DC.tagged && (0, ha.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: DC.resting ? lC("skyblockGame:regularsResting") : DC.meetings
          })]
        }), (0, ha.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: DC.chance
        }), (0, ha.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: DC.gifts.map((CC => (0, ha.jsx)(pP, {
            gift: CC
          }, CC.text)))
        }), DC.history.length > 0 && (0, ha.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: DC.history.map(((CC, DC) => (0, ha.jsx)("li", {
            children: CC
          }, DC)))
        })]
      })
    }

    function DA(CC) {
      let {
        controller: DC,
        island: lC
      } = CC;
      const {
        t: oC
      } = (0, ba.E)(), aC = (0, ca.k)(eo, DC.getSnapshot()), PC = aC.islands.find((CC => CC.id === lC));
      if (!aC.enabled || void 0 === PC) return null;
      const AC = oC("skyblockGame:regularsOpen");
      return (0, ha.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": AC,
        title: AC,
        onClick: () => {
          DC.openIsland(lC)
        },
        children: [(0, ha.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: oC("skyblockGame:regularsTitle")
        }), PC.regulars.map((CC => (0, ha.jsx)("span", {
          className: oa()("SkyblockRegularsStripIcon", CC.tagged && "Tagged"),
          title: CC.name,
          children: (0, ha.jsx)(Ka.c, {
            itemName: CC.itemName,
            amount: 0
          })
        }, CC.id)))]
      })
    }

    function lA(CC) {
      var DC;
      let {
        controller: lC
      } = CC;
      const oC = (0, ca.k)(eo, lC.getSnapshot()),
        {
          t: aC
        } = (0, ba.E)(),
        PC = wa();
      if (!oC.enabled) return null;
      const AC = null !== (DC = oC.islands.find((CC => CC.id === oC.selected))) && void 0 !== DC ? DC : null;
      return (0, ha.jsx)(Ea.e, {
        show: oC.open,
        close: lC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: PC,
          onKeyDown: na,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: aC("skyblockGame:regularsTitle")
              }), (0, ha.jsx)("p", {
                children: aC("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, ha.jsx)(xa.i, {
              padIgnore: !0,
              onClick: lC.dismiss
            })]
          }), (0, ha.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: oC.islands.map((CC => {
              const DC = CC.id === oC.selected;
              return (0, ha.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": DC,
                "data-pad-tab": !0,
                "data-pad-selected": DC ? "true" : void 0,
                className: oa()("SkyblockReachLogTab", `Island-${CC.id}`, DC && "Selected", CC.charm.given && "GoldPage"),
                onClick: () => {
                  lC.selectIsland(CC.id)
                },
                children: (0, ha.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: CC.name
                })
              }, CC.id)
            }))
          }), (0, ha.jsxs)("div", {
            className: oa()("SkyblockRegularsPage", null !== AC && `Island-${AC.id}`),
            role: "tabpanel",
            children: [(0, ha.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: aC("skyblockGame:regularsHow")
            }), null !== AC && (0, ha.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: AC.regulars.map((CC => (0, ha.jsx)(CA, {
                regular: CC
              }, CC.id)))
            })]
          }), null !== AC && (0, ha.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, ha.jsx)("span", {
              className: oa()("SkyblockRegularsCharm", AC.charm.given && "Given"),
              children: AC.charm.text
            })
          })]
        })
      })
    }
    const oA = [{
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
      aA = Array.from({
        length: 6
      }, ((CC, DC) => ({
        "--x": `${(88*(.618034*DC%1)).toFixed(1)}%`,
        "--y": `${(10+37*DC%70).toFixed(1)}%`,
        "--size": 7 + DC % 3 * 3 + "rem",
        "--drift-x": 3 * (DC % 3 - 1) + "rem",
        "--drift-y": 2 * (DC % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + DC % 4 * 3 + "s",
        "--delay": 2.5 * -DC + "s"
      }))),
      PA = Array.from({
        length: 14
      }, ((CC, DC) => ({
        "--left": `${(3+94*((.618034*DC+.3)%1)).toFixed(1)}%`,
        "--size": 4 + DC % 4 * 2 + "px",
        "--sway": DC % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*DC%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*DC%12).toFixed(2)}s`
      }))),
      AA = (0, wC.memo)((function(CC) {
        let {
          island: DC
        } = CC;
        return (0, ha.jsxs)("div", {
          className: oa()("SkyblockReachLogDepths", null !== DC && `Island-${DC}`),
          "aria-hidden": "true",
          children: [oA.map(((CC, DC) => (0, ha.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: CC
          }, `shaft${DC}`))), aA.map(((CC, DC) => (0, ha.jsx)("span", {
            className: oa()("SkyblockReachLogMote", DC % 2 === 1 && "Violet"),
            style: CC
          }, `mote${DC}`))), PA.map(((CC, DC) => (0, ha.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: CC
          }, `bubble${DC}`)))]
        })
      })),
      KA = 100;

    function LA(CC) {
      let {
        view: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)();
      if (null === DC || 0 === DC.total) return null;
      const oC = KA * DC.aspect,
        aC = lC("skyblockGame:hiddenWatersCount", {
          found: DC.found,
          total: DC.total
        });
      return (0, ha.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${lC("skyblockGame:hiddenWatersTitle")}: ${aC}`,
        children: [(0, ha.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${oC}`,
          "aria-hidden": "true",
          children: [DC.islands.map(((CC, DC) => (0, ha.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (CC.left + CC.width / 2) * KA,
            cy: (CC.top + CC.height / 2) * oC,
            rx: CC.width / 2 * KA,
            ry: CC.height / 2 * oC
          }, DC))), DC.pins.map(((CC, DC) => (0, ha.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: CC.left * KA,
            cy: CC.top * oC,
            r: 13
          }, DC)))]
        }), (0, ha.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: lC("skyblockGame:hiddenWatersTitle")
          }), (0, ha.jsx)("span", {
            className: DC.found === DC.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: aC
          })]
        })]
      })
    }

    function vA(CC) {
      let {
        view: DC,
        island: lC
      } = CC;
      const {
        t: oC
      } = (0, ba.E)(), aC = null === DC || void 0 === DC ? void 0 : DC.glimpses.get(lC);
      return void 0 === aC || 0 === aC.length ? null : (0, ha.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, ha.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: oC("skyblockGame:hiddenWatersGlimpsed")
        }), (0, ha.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: aC.map((CC => (0, ha.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, ha.jsx)(Ka.c, {
              itemName: CC,
              amount: 0
            })
          }, CC)))
        })]
      })
    }
    const bA = ["Bronze", "Silver", "Gold"],
      cA = [{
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
      hA = cA.slice(0, 2);

    function kA(CC) {
      return CC ? cA : hA
    }

    function QA(CC) {
      let {
        fish: DC,
        letGoShown: lC
      } = CC;
      const {
        t: oC
      } = (0, ba.E)();
      return (0, ha.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [bA.map(((CC, lC) => {
          const aC = lC < DC.marks;
          return (0, ha.jsx)("span", {
            className: oa()("SkyblockReachLogPip", CC, aC && "Earned", aC && DC.fresh && lC === DC.marks - 1 && "Newest"),
            title: oC(co[lC])
          }, CC)
        })), (0, ha.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), kA(lC).map(((CC, lC) => (0, ha.jsx)("span", {
          className: oa()("SkyblockReachLogRibbon", CC.className, !0 === DC.ribbons[lC] && "Earned"),
          title: oC(CC.titleKey)
        }, CC.className)))]
      })
    }

    function rA(CC) {
      let {
        letGoShown: DC,
        haloShown: lC
      } = CC;
      const {
        t: oC
      } = (0, ba.E)();
      return (0, ha.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, ha.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: oC("skyblockGame:reachLogMarks"),
          children: [(0, ha.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), oC("skyblockGame:reachLogLegendMarks")]
        }), kA(DC).map((CC => (0, ha.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: oC(CC.titleKey),
          children: [(0, ha.jsx)("span", {
            className: oa()("SkyblockReachLogRibbon", CC.className, "Earned")
          }), oC(CC.legendKey)]
        }, CC.className))), (0, ha.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: oC("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, ha.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), oC("skyblockGame:reachLogLegendGlimmer")]
        }), lC && (0, ha.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: oC("skyblockGame:reachLogHaloTitle"),
          children: [(0, ha.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), oC("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function yA(CC) {
      let {
        returner: DC
      } = CC;
      return (0, ha.jsxs)("div", {
        className: oa()("SkyblockReachLogReturner", DC.back && "Back"),
        children: [(0, ha.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, ha.jsx)(Ka.c, {
            itemName: DC.itemName,
            amount: 0
          })
        }), (0, ha.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: DC.line
        })]
      })
    }

    function iA(CC) {
      let {
        fish: DC,
        letGoShown: lC
      } = CC;
      const {
        t: oC
      } = (0, ba.E)();
      return (0, ha.jsxs)("li", {
        className: oa()("SkyblockReachLogCard", DC.caught ? "Caught" : "Unknown", DC.marks >= 3 && "GoldCard", DC.fresh && "Fresh", DC.visitor && "Visitor"),
        children: [DC.visitor && (0, ha.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: oC("skyblockGame:reachLogVisitor")
        }), DC.fresh && Array.from({
          length: 4
        }, ((CC, DC) => (0, ha.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, DC))), (0, ha.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [DC.halo && (0, ha.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: oC("skyblockGame:reachLogHaloTitle")
          }), (0, ha.jsx)(Ka.c, {
            itemName: DC.itemName,
            amount: 0
          }), DC.glimmer && (0, ha.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: oC("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, ha.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: DC.name
        }), (0, ha.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: DC.chance
        }), (0, ha.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: DC.best
        }), (0, ha.jsx)(QA, {
          fish: DC,
          letGoShown: lC
        })]
      })
    }

    function XA(CC) {
      let {
        page: DC,
        letGoShown: lC,
        hiddenWaters: oC
      } = CC;
      const {
        t: aC
      } = (0, ba.E)();
      return DC.awake ? (0, ha.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: DC.fish.map((CC => (0, ha.jsx)(iA, {
          fish: CC,
          letGoShown: lC
        }, CC.itemName)))
      }) : (0, ha.jsxs)(ha.Fragment, {
        children: [(0, ha.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: aC("skyblockGame:reachLogAsleep")
        }), (0, ha.jsx)(vA, {
          view: oC,
          island: DC.id
        })]
      })
    }

    function RA(CC) {
      var DC, lC;
      let {
        controller: oC,
        regulars: aC,
        hiddenWaters: PC
      } = CC;
      const AC = (0, ca.k)(bo, oC.getSnapshot()),
        KC = function(CC) {
          return (0, ca.k)(Oo, CC.getSnapshot())
        }(PC),
        LC = (0, ca.k)(eo, aC.getSnapshot()),
        {
          t: vC
        } = (0, ba.E)(),
        bC = wa();
      if (!AC.enabled) return null;
      const cC = null !== (DC = AC.pages.find((CC => CC.id === AC.selected))) && void 0 !== DC ? DC : null;
      return (0, ha.jsx)(Ea.e, {
        show: AC.open,
        close: oC.dismiss,
        togglePointerLock: !1,
        className: oa()("SkyblockSkillsOverlay", LC.open && "SkyblockReachLogUnderLedger"),
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: bC,
          onKeyDown: na,
          children: [(0, ha.jsx)(AA, {
            island: null !== (lC = null === cC || void 0 === cC ? void 0 : cC.id) && void 0 !== lC ? lC : null
          }), (0, ha.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: vC("skyblockGame:reachLogTitle")
              }), (0, ha.jsx)("p", {
                children: vC("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, ha.jsx)(LA, {
              view: KC
            }), (0, ha.jsx)(xa.i, {
              padIgnore: !0,
              onClick: oC.dismiss
            })]
          }), (0, ha.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: AC.pages.map((CC => {
              const DC = CC.id === AC.selected,
                lC = CC.fish.some((CC => CC.fresh));
              return (0, ha.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": DC,
                "data-pad-tab": !0,
                "data-pad-selected": DC ? "true" : void 0,
                className: oa()("SkyblockReachLogTab", `Island-${CC.id}`, DC && "Selected", !CC.awake && "Asleep", CC.gold && "GoldPage", lC && "HasNews"),
                onClick: () => {
                  oC.selectPage(CC.id)
                },
                children: [(0, ha.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: CC.name
                }), CC.awake && (0, ha.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: vC("skyblockGame:reachLogCaughtCount", {
                    caught: CC.caught,
                    total: CC.total
                  })
                })]
              }, CC.id)
            }))
          }), (0, ha.jsxs)("div", {
            className: oa()("SkyblockReachLogPage", null !== cC && `Island-${cC.id}`),
            role: "tabpanel",
            children: [null !== cC && (0, ha.jsx)(XA, {
              page: cC,
              letGoShown: AC.letGoShown,
              hiddenWaters: KC
            }), !0 === (null === cC || void 0 === cC ? void 0 : cC.awake) && null !== cC.returner && (0, ha.jsx)(yA, {
              returner: cC.returner
            }), !0 === (null === cC || void 0 === cC ? void 0 : cC.awake) && (0, ha.jsx)(DA, {
              controller: aC,
              island: cC.id
            })]
          }), (0, ha.jsx)("footer", {
            className: oa()("SkyblockReachLogFooter", null !== cC && `Island-${cC.id}`, !0 === (null === cC || void 0 === cC ? void 0 : cC.gold) && "GoldPage"),
            children: !0 === (null === cC || void 0 === cC ? void 0 : cC.gold) ? (0, ha.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: vC("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, ha.jsxs)(ha.Fragment, {
              children: [(0, ha.jsx)(rA, {
                letGoShown: AC.letGoShown,
                haloShown: !0 === (null === cC || void 0 === cC ? void 0 : cC.fish.some((CC => CC.halo)))
              }), (0, ha.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: vC("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var EA = lC(5967);

    function xA(CC) {
      let {
        conversation: DC,
        completedLabel: lC
      } = CC;
      return (0, ha.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, ha.jsxs)("header", {
          children: [(0, ha.jsx)("h3", {
            children: DC.questName
          }), DC.completed && (0, ha.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: lC
          })]
        }), DC.lines.map((CC => (0, ha.jsx)(EA.b, {
          display: CC.display
        }, CC.key)))]
      })
    }

    function nA(CC) {
      let {
        controller: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)(), oC = (0, ca.k)(Ho, DC.getSnapshot()), aC = wa();
      if (!oC.enabled) return null;
      const PC = !oC.loading && 0 === oC.conversations.length;
      return (0, ha.jsx)(Ea.e, {
        show: oC.open,
        close: DC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: aC,
          onKeyDown: na,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: lC("skyblockDialogue:title")
              }), (0, ha.jsx)("p", {
                children: lC("skyblockDialogue:intro")
              })]
            }), (0, ha.jsx)(xa.i, {
              padIgnore: !0,
              onClick: DC.dismiss
            })]
          }), (0, ha.jsxs)("div", {
            className: oa()("SkyblockDialogueBody", {
              SingleColumn: null !== oC.questFocus || 0 === oC.characters.length
            }),
            children: [null === oC.questFocus && oC.characters.length > 0 && (0, ha.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: oC.characters.map((CC => (0, ha.jsx)(xa.f, {
                className: oa()("SkyblockDialogueCharacter", {
                  Selected: CC.selected
                }),
                onClick: () => {
                  DC.selectCharacter(CC.id)
                },
                children: (0, ha.jsx)(La.b, {
                  text: CC.styling
                })
              }, CC.id)))
            }), (0, ha.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== oC.questFocus && (0, ha.jsx)(xa.f, {
                className: "SkyblockDialogueBack",
                onClick: DC.showCharacters,
                children: lC("skyblockDialogue:allCharacters")
              }), oC.loading && (0, ha.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: lC("skyblockDialogue:loading")
              }), PC && (0, ha.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: lC(null === oC.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), oC.conversations.map((CC => (0, ha.jsx)(xA, {
                conversation: CC,
                completedLabel: oC.completedLabel
              }, CC.questId)))]
            })]
          })]
        })
      })
    }

    function wA(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(go, DC.getSnapshot()),
        {
          t: oC
        } = (0, ba.E)(),
        aC = wa();
      return lC.enabled ? (0, ha.jsx)(Ea.e, {
        show: lC.open,
        close: DC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: aC,
          onKeyDown: na,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: oC("skyblockGame:autographBook")
              }), (0, ha.jsx)("p", {
                children: oC("skyblockGame:autographBookIntro")
              })]
            }), (0, ha.jsx)(xa.i, {
              padIgnore: !0,
              onClick: DC.dismiss
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, ha.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, ha.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, ha.jsx)("strong", {
                  children: lC.total
                }), (0, ha.jsx)("span", {
                  children: oC("skyblockGame:autographTotal")
                })]
              }), (0, ha.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, ha.jsx)("strong", {
                  children: lC.rankTotal
                }), (0, ha.jsx)("span", {
                  children: oC("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === lC.entries.length ? (0, ha.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: oC("skyblockGame:autographBookEmpty")
            }) : (0, ha.jsx)("ul", {
              className: "SkyblockAutographList",
              children: lC.entries.map((CC => (0, ha.jsxs)("li", {
                className: oa()("SkyblockAutograph", {
                  Ranked: null !== CC.rank
                }),
                style: null === CC.rank ? void 0 : {
                  color: CC.rank.colour
                },
                children: [null !== CC.rank && (0, ha.jsx)(Va.b, {
                  className: "SkyblockAutographRankIcon",
                  name: CC.rank.icon,
                  kit: (0, Va.e)(CC.rank.icon)
                }), (0, ha.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, ha.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: CC.name
                  }), (0, ha.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== CC.rank && (0, ha.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: CC.rank.label
                    }), (0, ha.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: CC.signedOn
                    })]
                  })]
                })]
              }, CC.key)))
            })]
          })]
        })
      }) : null
    }
    const uA = (0, wC.memo)((function(CC) {
        let {
          controller: DC
        } = CC;
        return (0, ha.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: DC.display.mountWaypoint,
          children: [(0, ha.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, ha.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, ha.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, ha.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, ha.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, ha.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      jA = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function SA(CC) {
      return "next" === CC.phase ? "\u2192" : jA[CC.kind]
    }
    const BA = (0, wC.memo)((function(CC) {
      let {
        controller: DC,
        display: lC
      } = CC;
      const oC = (0, ca.k)(WD, DC.getNotificationSnapshot()),
        [aC, PC] = (0, wC.useState)(!1);
      return (0, ca.h)("qteStateUpdated", (CC => {
        PC(CC.isActive)
      })), (0, ha.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (aC ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [oC && (0, ha.jsxs)("div", {
          className: `SkyblockQuestNotification ${oC.kind} ${oC.phase}`,
          style: {
            "--quest-notification-duration": `${oC.durationMs}ms`,
            ...oC.accent && {
              "--quest-notification-accent": oC.accent
            }
          },
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (oC.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, ha.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: SA(oC)
            }), oC.iconItem && (0, ha.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, ha.jsx)(Ka.c, {
                itemName: oC.iconItem,
                amount: 0
              })
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, ha.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: oC.title
            }), (0, ha.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, ha.jsx)(Ia.c, {
                text: oC.name
              })
            }), oC.description && (0, ha.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, ha.jsx)(Ia.c, {
                text: oC.description
              })
            }), oC.reward && (0, ha.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, ha.jsx)(Ia.c, {
                text: oC.reward
              })
            })]
          })]
        }, oC.token), (null === oC || void 0 === oC ? void 0 : oC.waypointNameKey) && (0, ha.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": oC.waypointNameKey,
          "data-notification-token": oC.token,
          ref: lC.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${oC.token}`)]
      })
    }));

    function sA(CC) {
      const DC = parseInt(CC.replace("#", ""), 16);
      return `${DC>>16&255}, ${DC>>8&255}, ${255&DC}`
    }
    const ZA = (0, wC.memo)((function(CC) {
      let {
        controller: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)(), oC = (0, ca.k)(il, DC.getSnapshot());
      if (!oC) return null;
      const aC = "arrival" === oC.phase;
      return (0, ha.jsxs)("div", {
        className: oa()("SkyblockPortalTransit", {
          Departure: !aC,
          Arrival: aC
        }),
        style: {
          "--portal-rgb": sA(oC.colour),
          "--portal-duration": `${oC.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, ha.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, ha.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            DC.finishArrival(oC.token)
          }
        }), (0, ha.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, ha.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !aC && (0, ha.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: lC("skyblockGame:portalTransitHeading")
          }), (0, ha.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: lC(oC.zoneNameKey)
          })]
        })]
      }, oC.token)
    }));

    function UA() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    }

    function TA() {
      const CC = document.querySelector(".SkyblockHudCoins"),
        DC = null === CC || void 0 === CC ? void 0 : CC.getBoundingClientRect();
      return DC && DC.width > 0 ? {
        x: DC.left + Math.min(DC.width, 24) / 2,
        y: DC.top + DC.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function dA(CC) {
      return {
        x: CC.left + CC.width / 2,
        y: CC.top + CC.height / 2
      }
    }

    function MA() {
      var CC;
      const DC = null === (CC = document.querySelector(".HotBar")) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
      return DC && DC.width > 0 ? dA(DC) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function IA(CC) {
      let {
        items: DC,
        origins: lC,
        target: oC
      } = CC;
      return (0, ha.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: DC.map(((CC, DC) => {
          const aC = lC[DC];
          return (0, ha.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${aC.x}px`,
              top: `${aC.y}px`,
              "--item-dx": oC.x - aC.x + "px",
              "--item-dy": oC.y - aC.y + "px",
              "--item-delay": 2e3 + 160 * DC + "ms",
              "--item-flight": "700ms"
            },
            children: (0, ha.jsx)(Ka.c, {
              itemName: CC.dailyRewardItemName,
              amount: 0
            })
          }, CC.dailyRewardItemName)
        }))
      })
    }

    function eA(CC, DC) {
      const lC = -Math.PI / 2 + 1.25 * (CC / (DC - 1) * 2 - 1),
        oC = 70 + CC % 3 * 22;
      return {
        x: Math.cos(lC) * oC,
        y: Math.sin(lC) * oC * .7
      }
    }

    function qA(CC) {
      let {
        origin: DC,
        target: lC,
        count: oC
      } = CC;
      const aC = [];
      for (let PC = 0; PC < oC; PC++) {
        const CC = eA(PC, oC);
        aC.push((0, ha.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${DC.x}px`,
            top: `${DC.y}px`,
            "--coin-bx": `${CC.x}px`,
            "--coin-by": `${CC.y}px`,
            "--coin-dx": lC.x - DC.x + "px",
            "--coin-dy": lC.y - DC.y + "px",
            "--coin-delay": `${wl(PC,oC)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, ha.jsx)(Ka.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, PC))
      }
      return (0, ha.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: aC
      })
    }

    function tA(CC) {
      let {
        day: DC
      } = CC;
      const lC = uC[DC - 1];
      return (0, ha.jsxs)(ha.Fragment, {
        children: [(0, ha.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, ha.jsx)(Ka.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, va.f)(lC.dailyRewardCoins)]
        }), lC.dailyRewardItems.map((CC => (0, ha.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, ha.jsx)(Ka.c, {
            itemName: CC.dailyRewardItemName,
            amount: 0
          }), "\xd7", CC.dailyRewardItemAmount]
        }, CC.dailyRewardItemName)))]
      })
    }

    function FA(CC) {
      let {
        day: DC
      } = CC;
      const lC = SC(DC);
      return (0, ha.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: uC.map(((CC, oC) => {
          const aC = oC + 1;
          return (0, ha.jsxs)("li", {
            className: oa()("SkyblockDailyRewardTile", {
              Claimed: aC < DC && aC !== lC,
              Today: aC === DC,
              Tomorrow: aC === lC,
              Jackpot: aC === jC
            }),
            children: [(0, ha.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: aC
            }), (0, ha.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, ha.jsx)(Ka.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, va.f)(CC.dailyRewardCoins)]
            }), CC.dailyRewardItems.map((CC => (0, ha.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, ha.jsx)(Ka.c, {
                itemName: CC.dailyRewardItemName,
                amount: 0
              }), "\xd7", CC.dailyRewardItemAmount]
            }, CC.dailyRewardItemName)))]
          }, aC)
        }))
      })
    }

    function JA(CC) {
      let {
        view: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)(), oC = (0, wC.useRef)(null), aC = (0, wC.useRef)(null), [PC, AC] = (0, wC.useState)(null);
      (0, wC.useLayoutEffect)((() => {
        var CC;
        const DC = null === (CC = oC.current) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
        if (DC) {
          var lC, PC;
          const CC = Array.from(null !== (lC = null === (PC = aC.current) || void 0 === PC ? void 0 : PC.children) && void 0 !== lC ? lC : [], (CC => dA(CC.getBoundingClientRect())));
          AC({
            origin: dA(DC),
            target: TA(),
            itemOrigins: CC,
            itemTarget: MA()
          })
        }
      }), []);
      const KC = SC(DC.day),
        LC = function(CC, DC) {
          const [lC, oC] = (0, wC.useState)((() => UA() ? CC : 0));
          return (0, wC.useEffect)((() => {
            if (UA()) return;
            const lC = performance.now();
            let aC = 0;
            const PC = AC => {
              const KC = Math.min(Math.max((AC - lC) / DC, 0), 1);
              oC(Math.round(CC * (1 - (1 - KC) ** 3))), KC < 1 && (aC = requestAnimationFrame(PC))
            };
            return aC = requestAnimationFrame(PC), () => {
              cancelAnimationFrame(aC)
            }
          }), [CC, DC]), lC
        }(DC.coins, 450);
      return (0, ha.jsxs)("div", {
        className: oa()("SkyblockDailyReward", {
          Jackpot: DC.day === jC
        }),
        style: {
          "--daily-duration": `${DC.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, ha.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, ha.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, ha.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: lC("skyblockGame:dailyRewardTitle")
            }), (0, ha.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: lC("skyblockGame:dailyRewardDay", {
                day: String(DC.day)
              })
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: oC,
            children: [(0, ha.jsx)(Ka.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, ha.jsxs)("span", {
              children: ["+", (0, va.f)(LC)]
            })]
          }), DC.items.length > 0 && (0, ha.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: aC,
            children: DC.items.map((CC => (0, ha.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, ha.jsx)(Ka.c, {
                itemName: CC.dailyRewardItemName,
                amount: 0
              }), "\xd7", CC.dailyRewardItemAmount]
            }, CC.dailyRewardItemName)))
          }), (0, ha.jsx)(FA, {
            day: DC.day
          }), (0, ha.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [lC("skyblockGame:dailyRewardComeBack"), (0, ha.jsx)(tA, {
              day: KC
            })]
          })]
        }), null !== PC && (0, ha.jsx)(qA, {
          origin: PC.origin,
          target: PC.target,
          count: DC.flyingCoins
        }), null !== PC && PC.itemOrigins.length === DC.items.length && (0, ha.jsx)(IA, {
          items: DC.items,
          origins: PC.itemOrigins,
          target: PC.itemTarget
        })]
      })
    }
    const OA = (0, wC.memo)((function(CC) {
        let {
          controller: DC
        } = CC;
        const lC = (0, ca.k)(El, DC.getSnapshot());
        return lC ? (0, ha.jsx)(JA, {
          view: lC
        }, lC.token) : null
      })),
      VA = "Gold Coin";

    function HA(CC) {
      return 650 + 220 * CC
    }

    function WA(CC) {
      return {
        "--letter-delay": `${HA(CC)}ms`,
        "--letter-land": `${HA(CC)+300}ms`
      }
    }

    function mA(CC) {
      let {
        letterCount: DC
      } = CC;
      return (0, ha.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, ha.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, ha.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, ha.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: DC
        }, ((CC, DC) => (0, ha.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: WA(DC),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, DC)))]
      })
    }

    function fA(CC) {
      var DC, lC, oC;
      let {
        letter: aC,
        index: PC
      } = CC;
      const {
        t: AC
      } = (0, ba.E)(), KC = null !== (DC = null === (lC = aC.items[0]) || void 0 === lC ? void 0 : lC.itemName) && void 0 !== DC ? DC : VA;
      return (0, ha.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: WA(PC),
        children: [(0, ha.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, ha.jsx)(Ka.c, {
            itemName: KC,
            amount: 0
          })
        }), (0, ha.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: AC(aC.reasonKey, null !== (oC = aC.reasonParams) && void 0 !== oC ? oC : void 0)
        }), (0, ha.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [aC.coins > 0 && (0, ha.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, ha.jsx)(Ka.c, {
              itemName: VA,
              amount: 0
            }), "+", (0, va.f)(aC.coins)]
          }), aC.items.map(((CC, DC) => (0, ha.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, ha.jsx)(Ka.c, {
              itemName: CC.itemName,
              amount: 0
            }), CC.label, " \xd7", CC.amount]
          }, DC)))]
        })]
      })
    }

    function GA(CC) {
      let {
        view: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)();
      return (0, ha.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${DC.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${HA(DC.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, ha.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, ha.jsx)(mA, {
              letterCount: DC.letters.length
            }), (0, ha.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: lC("skyblockGame:mailboxTitle")
            })]
          }), (0, ha.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: DC.letters.map(((CC, DC) => (0, ha.jsx)(fA, {
              letter: CC,
              index: DC
            }, DC)))
          }), DC.more > 0 && (0, ha.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: lC("skyblockGame:mailboxMore", {
              count: String(DC.more)
            })
          })]
        })
      })
    }
    const gA = (0, wC.memo)((function(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(jl, DC.getSnapshot());
      return lC ? (0, ha.jsx)(GA, {
        view: lC
      }, lC.token) : null
    }));

    function zA(CC) {
      let {
        controller: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)(), oC = (0, ca.k)(Xo, DC.getSnapshot());
      if (null === oC) return null;
      const aC = oC.fullSet ? "empty" === oC.fuelState ? {
        text: lC("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: lC("skyblockGame:magmawardHudFullSet", {
          worn: String(oC.wornCount)
        }),
        tone: "partial"
      };
      return (0, ha.jsx)(Pa.f, {
        placement: "statBars",
        children: (0, ha.jsxs)("div", {
          className: oa()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${oC.fuelState}`, {
            "SkyblockMagmawardHud-partial": !oC.fullSet,
            "SkyblockMagmawardHud-armed": oC.fullSet && "empty" !== oC.fuelState
          }),
          children: [null !== oC.flare && (0, ha.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${oC.flare}`
          }, `flare:${oC.flareToken}`), (0, ha.jsx)("div", {
            className: oa()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: oC.setLit
            }),
            children: oC.pieces.map(((CC, DC) => (0, ha.jsx)("div", {
              className: oa()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: CC.worn,
                SkyblockMagmawardPieceJustWorn: CC.justWorn
              }),
              children: (0, ha.jsx)(Ka.c, {
                itemName: CC.itemName,
                amount: 0
              })
            }, `${DC}:${CC.wornToken}`)))
          }, `pieces:${oC.setLitToken}`), (0, ha.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, ha.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, ha.jsxs)("div", {
              className: oa()("SkyblockMagmawardFuelCounter", oC.pulse && `SkyblockMagmawardFuelCounter-${oC.pulse}`),
              children: [(0, ha.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, ha.jsx)(Ka.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, ha.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: oC.fuel
              })]
            }, `counter:${oC.pulseToken}`), "burn" === oC.pulse && (0, ha.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${oC.pulseToken}`)]
          }), aC && (0, ha.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${aC.tone} SmallTextBold`,
            children: aC.text
          })]
        })
      })
    }

    function YA(CC) {
      let {
        controller: DC
      } = CC;
      const {
        t: lC,
        selectedLanguage: oC
      } = (0, ba.E)(), aC = (0, ca.k)(Eo, DC.getSnapshot());
      return null === aC ? null : (0, ha.jsx)(Pa.f, {
        placement: "statBars",
        children: (0, ha.jsxs)("div", {
          className: oa()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: aC.inRange
          }),
          style: {
            "--glowtide-colour": aC.colour
          },
          "aria-label": lC("skyblockGame:glowtideChipLabel"),
          children: [(0, ha.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), aC.inRange ? (0, ha.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: lC("skyblockGame:glowtideChipInRange")
          }, `call:${aC.inRangeToken}`) : (0, ha.jsxs)(ha.Fragment, {
            children: [(0, ha.jsx)("div", {
              ref: DC.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, ha.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: lC("skyblockGame:waypointDistance", {
                distance: EC(aC.distance, oC.code)
              })
            })]
          })]
        })
      })
    }

    function NA(CC) {
      let {
        controller: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)(), oC = (0, ca.k)(no, DC.getSnapshot());
      return null === oC ? null : (0, ha.jsx)(Pa.f, {
        placement: "statBars",
        children: (0, ha.jsxs)("div", {
          className: oa()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: oC.full
          }),
          "aria-label": lC("skyblockGame:glowMeterLabel", {
            fill: String(oC.fill),
            mc: String(oC.mc)
          }),
          children: [oC.burst && (0, ha.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${oC.burstToken}`), (0, ha.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, ha.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${oC.ratio})`
              }
            }), oC.gained && (0, ha.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${oC.gainToken}`), oC.full && Array.from({
              length: 5
            }, ((CC, DC) => (0, ha.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, DC)))]
          }), oC.full && oC.rares.map((CC => (0, ha.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, ha.jsx)(Ka.c, {
              itemName: CC,
              amount: 0
            })
          }, CC))), oC.ready && (0, ha.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, ha.jsx)("span", {
              children: lC("skyblockGame:glowMeterReady")
            })
          }, `ready:${oC.fullToken}`)]
        })
      })
    }

    function pA(CC) {
      let {
        controller: DC
      } = CC;
      const {
        t: lC
      } = (0, ba.E)(), oC = (0, ca.k)(uo, DC.getSnapshot());
      if (null === oC) return null;
      const aC = "waiting" === oC.phase,
        PC = {
          animationDuration: `${oC.waitMs}ms`,
          animationDelay: -oC.elapsedMs + "ms"
        },
        AC = aC ? void 0 : {
          animationDuration: `${oC.waitMs}ms`
        };
      return (0, ha.jsxs)("div", {
        className: aC ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [aC && (0, ha.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((CC, DC) => (0, ha.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, DC))), (0, ha.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: PC
          }), (0, ha.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, ha.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, ha.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: PC
            })]
          }), (0, ha.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, ha.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: AC,
          children: lC(oC.line)
        }, oC.lineIndex)]
      }, oC.token)
    }

    function CK(CC) {
      let {
        chart: DC,
        showHere: lC,
        className: oC
      } = CC;
      return (0, ha.jsx)("div", {
        className: oa()("SkyblockTideChartGrid", oC, null !== DC.pictureName && "Complete"),
        "aria-hidden": "true",
        children: DC.cells.map(((CC, oC) => {
          const aC = 0 !== (DC.pulseCells & 1 << oC),
            PC = DC.castCell === oC;
          return (0, ha.jsx)("span", {
            className: oa()("SkyblockTideChartCell", `Cell-${CC}`, aC && "Pulse", PC && "Cast", lC && DC.hereCell === oC && "Here")
          }, `${oC}:${aC?`p${DC.pulseToken}`:""}:${PC?`c${DC.castToken}`:""}`)
        }))
      })
    }

    function DK(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(So, DC.getSnapshot()),
        {
          t: oC
        } = (0, ba.E)(),
        aC = lC.chip;
      if (!lC.enabled || null === aC) return null;
      const PC = oC("skyblockGame:tideChartsChipLabel", {
        island: aC.islandName,
        lit: String(aC.lit),
        ink: String(aC.ink)
      });
      return (0, ha.jsx)(Pa.f, {
        placement: "statBars",
        children: (0, ha.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: oa()("SkyblockTideChartsChip", lC.open && "Open", null !== aC.pictureName && "Complete"),
          "aria-label": PC,
          title: PC,
          onMouseDown: CC => {
            CC.preventDefault()
          },
          onClick: DC.toggle,
          children: [(0, ha.jsx)(CK, {
            chart: aC,
            showHere: !1,
            className: "Mini"
          }), (0, ha.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [aC.lit, "/", aC.ink]
          })]
        })
      })
    }

    function lK(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, ca.k)(So, DC.getSnapshot()),
        {
          t: oC
        } = (0, ba.E)(),
        aC = wa(),
        PC = lC.card;
      return lC.enabled && null !== PC ? (0, ha.jsx)(Ea.e, {
        show: lC.open,
        close: DC.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: aC,
          onKeyDown: na,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: oC("skyblockGame:tideChartsTitle")
              }), (0, ha.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: oC("skyblockGame:tideChartsIntro")
              })]
            }), (0, ha.jsx)(xa.i, {
              padIgnore: !0,
              ariaLabel: oC("skyblockGame:tideChartsClose"),
              onClick: DC.dismiss
            })]
          }), lC.tabs.length > 1 && (0, ha.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": oC("skyblockGame:tideChartsIslands"),
            children: lC.tabs.map((CC => (0, ha.jsx)("button", {
              type: "button",
              className: oa()("SkyblockTideChartsTab", CC.selected && "Selected"),
              "aria-pressed": CC.selected,
              onClick: () => {
                DC.yk(CC.island)
              },
              children: CC.name
            }, CC.island)))
          }), (0, ha.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, ha.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": PC.gridLabel,
              children: (0, ha.jsx)(CK, {
                chart: PC,
                showHere: !0,
                className: "Large"
              })
            }), (0, ha.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, ha.jsx)("h3", {
                children: PC.islandName
              }), (0, ha.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: PC.litText
              }), null === PC.pictureName ? (0, ha.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: oC("skyblockGame:tideChartsPictureHidden")
              }) : (0, ha.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: oC("skyblockGame:tideChartsPictureRevealed", {
                  picture: PC.pictureName
                })
              }, PC.pictureName), (0, ha.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, ha.jsxs)("li", {
                  children: [(0, ha.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), oC("skyblockGame:tideChartsLegendLit")]
                }), (0, ha.jsxs)("li", {
                  children: [(0, ha.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), oC("skyblockGame:tideChartsLegendClear")]
                }), null !== PC.hereCell && (0, ha.jsxs)("li", {
                  children: [(0, ha.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), oC("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, ha.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, ha.jsx)("span", {
                  children: lC.turnsText
                }), (0, ha.jsx)("span", {
                  children: lC.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function oK(CC) {
      var DC;
      let {
        controller: lC
      } = CC;
      const {
        selectedLanguage: oC
      } = (0, ba.E)(), aC = oC.code;
      (0, wC.useEffect)((() => {
        lC.setTranslator(((CC, DC) => (0, ba.A)(aC, CC, DC)), aC, ((CC, DC) => (0, ba.t)(aC, CC, DC)))
      }), [lC, aC]);
      const PC = (0, ca.k)(vC, lC.map.getSnapshot()),
        {
          openInGameMenuName: AC
        } = (0, aa.n)(["openInGameMenuName"]);
      return (0, ha.jsxs)(ha.Fragment, {
        children: [(0, ha.jsx)(BA, {
          controller: lC.quests,
          display: lC.navigation.display
        }), PC.enabled && !AC && (0, ha.jsx)(Ta, {
          controller: lC.navigation
        }), (0, ha.jsx)(ka, {
          controller: lC,
          minimap: PC.enabled && (null === (DC = PC.presentation) || void 0 === DC ? void 0 : DC.minimap) && (0, ha.jsx)(Ua, {
            view: PC.presentation.minimap,
            navigation: lC.navigation,
            controller: lC.map
          }),
          children: (0, ha.jsx)(Oa, {
            controller: lC.quests,
            surface: "hud"
          })
        }), (0, ha.jsx)(uA, {
          controller: lC.navigation
        }), (0, ha.jsx)(ZA, {
          controller: lC.portalTransit
        }), (0, ha.jsx)(OA, {
          controller: lC.dailyReward
        }), (0, ha.jsx)(gA, {
          controller: lC.mailbox
        }), (0, ha.jsx)(zA, {
          controller: lC.magmaward
        }), (0, ha.jsx)(YA, {
          controller: lC.glowtide
        }), (0, ha.jsx)(JP, {
          controller: lC.passage
        }), (0, ha.jsx)(DK, {
          controller: lC.tideCharts
        }), (0, ha.jsx)(NA, {
          controller: lC.glowMeter
        }), (0, ha.jsx)(NP, {
          controller: lC.reachLog
        }), (0, ha.jsx)(pA, {
          controller: lC.hushWait
        }), (0, ha.jsx)(GP, {
          controller: lC.lampLight
        }), (0, ha.jsx)(da, {
          controller: lC.skills,
          surface: "hud"
        })]
      })
    }

    function aK(CC) {
      let {
        controller: DC
      } = CC;
      return (0, ha.jsxs)(ha.Fragment, {
        children: [(0, ha.jsx)(Za, {
          controller: DC.map,
          navigation: DC.navigation
        }), (0, ha.jsx)(da, {
          controller: DC.skills,
          surface: "menu"
        }), (0, ha.jsx)(Oa, {
          controller: DC.quests,
          surface: "menu"
        }), (0, ha.jsx)(xP, {
          controller: DC.dungeons
        }), (0, ha.jsx)(uP, {
          controller: DC.collections
        }), (0, ha.jsx)(BP, {
          controller: DC.questGraph
        }), (0, ha.jsx)(dP, {
          controller: DC.forge
        }), (0, ha.jsx)(tP, {
          controller: DC.smuggler
        }), (0, ha.jsx)(zP, {
          controller: DC.keepersChair,
          lampLight: DC.lampLight
        }), (0, ha.jsx)(RA, {
          controller: DC.reachLog,
          regulars: DC.regulars,
          hiddenWaters: DC.hiddenWaters
        }), (0, ha.jsx)(lA, {
          controller: DC.regulars
        }), (0, ha.jsx)(VP, {
          controller: DC.passage
        }), (0, ha.jsx)(lK, {
          controller: DC.tideCharts
        }), (0, ha.jsx)(nA, {
          controller: DC.dialogue
        }), (0, ha.jsx)(wA, {
          controller: DC.autographs
        })]
      })
    }
    var PK = lC(38480);
    const AK = Ml + Ol;

    function KK(CC, DC) {
      const lC = [{
        sound: "rpgKnifeSlice1",
        beat: Ml,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Ml,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Ml,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Ml,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Ml,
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
        yk: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: AK + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        yk: !0,
        beat: AK + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: AK + 60,
        lead: 180,
        volume: .5 + .06 * CC,
        rate: .82 + .07 * CC
      }];
      return CC >= 4 && lC.push({
        sound: "exp_levelup",
        beat: AK + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), DC && lC.push({
        sound: "trumpetFlare",
        beat: AK + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), lC.push({
        sound: "harp_pling",
        beat: Il,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), lC
    }
    class LK {
      constructor(CC) {
        this.deps = CC, this.pending = new Map, this.localHook = null
      }
      hookWaiting(CC, DC) {
        this.pending.delete(CC);
        const lC = this.deps.now();
        if (null === DC) {
          var oC;
          if ((null === (oC = this.localHook) || void 0 === oC ? void 0 : oC.hookId) === CC) {
            const CC = lC >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(CC)
          }
          return
        }
        const aC = lC + DC;
        this.settle(CC, aC) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(CC, {
          untilMs: lC + 1e3,
          biteAtMs: aC
        }))
      }
      getLocalHook() {
        var CC, DC;
        return null !== (CC = null === (DC = this.localHook) || void 0 === DC ? void 0 : DC.hookId) && void 0 !== CC ? CC : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const CC = this.deps.now();
        for (const [DC, {
            untilMs: lC,
            biteAtMs: oC
          }] of this.pending)(this.settle(DC, oC) || CC > lC) && this.pending.delete(DC)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(CC, DC) {
        const lC = this.deps.getLineOwner(CC);
        if (null === lC) return !1;
        if (!this.deps.isLocalPlayer(lC)) return !0;
        if (this.localHook = {
            hookId: CC,
            biteAtMs: DC
          }, !this.deps.isHushWaiting()) {
          const [DC, lC] = this.deps.getHookPosition(CC);
          this.deps.onCastLanded(DC, lC)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var vK = lC(3176);
    const bK = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      cK = {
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
    class hK {
      constructor(CC) {
        this.deps = CC, this.tell = null
      }
      receiveTell(CC) {
        let {
          biteTellTier: DC
        } = CC;
        this.tell = {
          tier: DC,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(CC) {
        const DC = this.tell;
        if (this.tell = null, !CC) return;
        const lC = null !== DC && this.deps.now() - DC.atMs <= 3e3 ? DC.tier : 0;
        this.deps.vibrate(bK[lC])
      }
      burstAtHook() {
        const CC = this.tell,
          DC = this.deps.getLocalHookPosition();
        null === CC || CC.burst || null === DC || (CC.burst = !0, this.deps.playParticles(function(CC, DC) {
          let [lC, oC, aC] = DC;
          const {
            count: PC,
            rise: AC,
            colour: KC
          } = cK[CC], [LC, vC, bC] = KC;
          return {
            texture: "glint",
            pos1: [lC - .3, oC, aC - .3],
            pos2: [lC + .3, oC + .2, aC + .3],
            dir1: [-.6, AC, -.6],
            dir2: [.6, 1.4 * AC, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: PC,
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
              minColor: [LC, vC, bC, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [LC, vC, bC, 0],
              maxColor: [LC, vC, bC, 0]
            }],
            blendMode: vK.g.Add,
            hideDist: 48
          }
        }(CC.tier, DC)))
      }
    }
    var kK = lC(1386),
      QK = lC(2220),
      rK = lC(46),
      yK = lC(40774),
      iK = lC(226);
    const XK = iK.c.Xi * iK.c.playerEyeToHeightRatio;
    class RK {
      constructor(CC) {
        this.host = CC, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      nc(CC) {
        this.lava = CC, this.nextUpdateAt = 0
      }
      jc() {
        var CC;
        const DC = this.host.now();
        if (DC < this.nextUpdateAt) return;
        this.nextUpdateAt = DC + 250;
        const lC = this.host.playerPosition(),
          oC = lC && this.findNearest([lC[0], lC[1] + XK, lC[2]]);
        if (!oC || oC.distance >= 40) return void this.stop();
        const aC = .5 * Math.min(1, (40 - oC.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(aC) : this.loop = this.host.play("lavaFlow", aC, oC.position, 40 + XK, 9, !0), null === (CC = this.loop) || void 0 === CC || CC.setPosition(oC.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var CC;
        null === (CC = this.loop) || void 0 === CC || CC.stop(), this.loop = null
      }
      findNearest(CC) {
        let DC = -1,
          lC = 1 / 0;
        for (let oC = 0; oC < this.lava.length; oC += 3) {
          const aC = this.lava[oC] - CC[0],
            PC = this.lava[oC + 1] - CC[1],
            AC = this.lava[oC + 2] - CC[2],
            KC = aC * aC + PC * PC + AC * AC;
          KC < lC && (lC = KC, DC = oC)
        }
        return DC < 0 ? null : {
          position: [this.lava[DC], this.lava[DC + 1], this.lava[DC + 2]],
          distance: Math.sqrt(lC)
        }
      }
    }
    var EK = lC(2201),
      xK = lC(40783);
    const nK = {
      "Grey Portal": "Gray"
    };
    for (const ZK of cC.Tc) nK[`${ZK} Portal`] = ZK;
    const wK = Object.keys(nK),
      uK = Object.fromEntries(wK.map((CC => [CC, (0, cC.U)(cC.I[`${(0,cC.we)(nK[CC])}Team`])])));
    Object.fromEntries(wK.map((CC => [CC, cC.I[`${(0,cC.we)(nK[CC])}UiText`]])));
    class jK {
      constructor(CC, DC) {
        this.presentation = CC, this.portal = DC, this.unlocked = void 0
      }
      nc(CC) {
        const DC = !1 === this.unlocked && CC;
        this.unlocked = CC, this.jc();
        const {
          min: lC,
          max: oC,
          unlockedBlock: aC
        } = this.portal;
        if (DC && this.presentation.hasChunk(...lC)) {
          const [CC, DC, PC] = uK[aC];
          this.presentation.playParticles({
            pos1: [...lC],
            pos2: oC.map((CC => CC + 1)),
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
              minColor: [CC, DC, PC, 1],
              maxColor: [Math.min(255, CC + 55), Math.min(255, DC + 55), Math.min(255, PC + 90), 1]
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
      jc() {
        var CC;
        const DC = this.unlocked ? this.portal.unlockedBlock : null !== (CC = this.portal.lockedBlock) && void 0 !== CC ? CC : "Light Gray Portal",
          {
            min: lC,
            max: oC
          } = this.portal;
        for (let aC = lC[0]; aC <= oC[0]; aC++)
          for (let CC = lC[1]; CC <= oC[1]; CC++)
            for (let PC = lC[2]; PC <= oC[2]; PC++) this.presentation.hasChunk(aC, CC, PC) && this.presentation.XE(aC, CC, PC) !== DC && this.presentation.zy(aC, CC, PC, DC)
      }
    }
    var SK = lC(40652);
    lC(40630);
    const BK = {
        farming_1: {
          raises: CC => "NPC" === CC.type && "chef" === CC.variation,
          rise: .4
        },
        fishing_1: {
          raises: CC => "Draugr Warper" === CC.type,
          rise: .4
        }
      },
      sK = (CC, DC, lC, aC) => {
        let {
          localPlayerId: PC
        } = aC;
        const AC = new Da({
          translate: (CC, DC) => (0, ba.A)(kK.e.get().getCurrentLanguageCode(), CC, DC),
          translateWithIcons: (CC, DC) => (0, ba.t)(kK.e.get().getCurrentLanguageCode(), CC, DC),
          setMenuOpen: CC => {
            CC ? (0, WC.x)() : (0, WC.k)()
          },
          dismissMenu: WC.l,
          publishSkills: CC => {
            mC.h.zb(FD, CC, !0)
          },
          publishQuests: CC => {
            mC.h.zb(HD, CC, !0)
          },
          publishQuestNotification: CC => {
            mC.h.zb(WD, CC, !0)
          },
          publishDungeons: CC => {
            mC.h.zb(GD, CC, !0)
          },
          publishCollections: CC => {
            mC.h.zb(rl, CC, !0)
          },
          publishMap: CC => {
            mC.h.zb(vC, CC, !0)
          },
          publishHud: CC => {
            mC.h.zb(No, CC, !0)
          },
          publishPortalTransit: CC => {
            mC.h.zb(il, CC, !0)
          },
          isLoadingScreenUp: () => aa.e.get("loadingOverlayVisible"),
          publishDailyReward: CC => {
            mC.h.zb(El, CC, !0)
          },
          publishMailbox: CC => {
            mC.h.zb(jl, CC, !0)
          },
          publishQuestGraph: CC => {
            mC.h.zb(Bl, CC, !0)
          },
          publishForge: CC => {
            mC.h.zb(gl, CC, !0)
          },
          publishSmuggler: CC => {
            mC.h.zb(Nl, CC, !0)
          },
          publishKeepersChair: CC => {
            mC.h.zb(Lo, CC, !0)
          },
          publishReachLog: CC => {
            mC.h.zb(bo, CC, !0)
          },
          publishLampLight: CC => {
            mC.h.zb(yo, CC, !0)
          },
          publishMagmaward: CC => {
            mC.h.zb(Xo, CC, !0)
          },
          publishGlowtide: CC => {
            mC.h.zb(Eo, CC, !0)
          },
          publishGlowMeter: CC => {
            mC.h.zb(no, CC, !0)
          },
          publishHushWait: CC => {
            mC.h.zb(uo, CC, !0)
          },
          publishPassage: CC => {
            mC.h.zb(Do, CC, !0)
          },
          publishTideCharts: CC => {
            mC.h.zb(So, CC, !0)
          },
          publishRegulars: CC => {
            mC.h.zb(eo, CC, !0)
          },
          publishHiddenWaters: CC => {
            mC.h.zb(Oo, CC, !0)
          },
          publishDialogue: CC => {
            mC.h.zb(Ho, CC, !0)
          },
          publishAutographs: CC => {
            mC.h.zb(go, CC, !0)
          },
          onDailyRewardStarted: CC => {
            UC.playSound(PC, CC.day === jC ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (CC, DC) => {
            UC.playSound(PC, "exp_collect", .35, 1 + .6 * CC / (DC - 1)), mC.h.zb(xl, CC === DC - 1)
          },
          onDailyRewardItemLanded: CC => {
            UC.playSound(PC, "pickUp", .6, 1 + .15 * CC)
          },
          onMailboxStarted: () => {
            UC.playSound(PC, "rpgMetalClick", .6, 1), UC.playSound(PC, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            UC.sendCommand("skyblockDailyRewardDone")
          },
          journeyStorage: rK.m,
          requestTracking: CC => {
            UC.sendCommand(`quests track ${CC}`)
          },
          requestDungeonEnter: (CC, DC) => {
            UC.sendCommand(`dungeonEnter ${CC} ${DC}`)
          },
          requestQuestJump: CC => {
            UC.sendCommand(`${TC} jump ${CC}`)
          },
          requestQuestArrive: (CC, DC) => {
            const lC = `${TC} arrive ${CC}`;
            UC.sendCommand(DC ? `${lC} complete` : lC)
          },
          requestForge: CC => {
            let {
              blade: DC,
              guard: lC,
              handle: oC
            } = CC;
            UC.sendCommand(`forge ${DC} ${lC} ${oC}`)
          },
          requestDialogue: () => {
            UC.sendCommand("quests dialogue")
          },
          requestSmuggle: (CC, DC) => {
            UC.sendCommand(`smuggle ${CC} ${DC}`)
          },
          requestKeepersChairAim: CC => {
            UC.sendCommand(`keeperschair-aim ${CC}`)
          },
          requestReachLogOpen: () => {
            UC.sendCommand("reachlog-open")
          },
          requestLampLight: CC => {
            UC.sendCommand(`${CC}`)
          },
          requestTravel: CC => {
            UC.sendCommand(`map travel ${CC.kind} ${CC.id} ${CC.requestId}`)
          }
        });
        let KC, LC, bC, hC, kC, XC, RC, EC, xC, uC, SC, sC, ZC, UC, dC = null;
        const qC = BK[null !== lC && void 0 !== lC ? lC : ""],
          JC = (CC, DC) => {
            null !== qC && void 0 !== qC && qC.raises(DC) && UC.setNametagOffset(CC, qC.rise)
          },
          OC = new hK({
            getLocalHookPosition: () => {
              const CC = GC.getLocalHook();
              return null !== CC && UC.checkValid(CC) ? UC.ZE(CC) : null
            },
            playParticles: CC => {
              UC.playParticleEffect(CC)
            },
            vibrate: CC => {
              fC.f.play("fishBite", CC)
            },
            now: () => performance.now()
          }),
          GC = new LK({
            getLineOwner: CC => UC.checkValid(CC) ? UC.getLineOwner(CC) : null,
            isLocalPlayer: CC => UC.isLocalPlayer(CC),
            getHookPosition: CC => {
              const [DC, , lC] = UC.ZE(CC);
              return [DC, lC]
            },
            isHushWaiting: () => {
              var CC;
              return "waiting" === (null === (CC = AC.hushWait.getSnapshot()) || void 0 === CC ? void 0 : CC.phase)
            },
            onCastLanded: (CC, DC) => {
              AC.tideCharts.castLanded(CC, DC)
            },
            onLocalHookSettled: () => {
              OC.onLocalHookSettled()
            },
            onLocalWaitEnded: CC => {
              OC.onLocalWaitEnded(CC)
            },
            now: () => performance.now()
          }),
          gC = new RK({
            now: () => performance.now(),
            playerPosition: () => UC.checkValid(PC) ? UC.ZE(PC) : null,
            play: (CC, DC, lC, oC, aC, AC) => UC.playSound(PC, CC, DC, 1, {
              FC: lC,
              maxHearDist: oC,
              refDistance: aC
            }, AC)
          }),
          zC = new Map;
        let YC;
        return {
          onCreate: CC => {
            if (UC = CC, dC = new xK.SkyblockEntityFacing(CC, qC ? JC : null), AC.portalTransit.resumeArrival(null !== lC && void 0 !== lC ? lC : null), (null !== lC && void 0 !== lC ? lC : oC) === oC) {
              let CC = -1 / 0;
              YC = mC.h.subscribe("toggleMenu", (DC => {
                const lC = performance.now();
                "inventory|Workbench" !== DC || "cross_to_hub" !== AC.quests.getTrackedQuestId() || lC - CC < 1e4 || (CC = lC, UC.sendCommand("skyblockWorkbenchOpened"))
              }))
            }
            for (const [oC, aC] of Object.entries(null !== (DC = MC[null !== lC && void 0 !== lC ? lC : ""]) && void 0 !== DC ? DC : {})) {
              var DC;
              zC.set(oC, new jK({
                hasChunk: (DC, lC, oC) => CC.isBlockInLoadedChunk(DC, lC, oC),
                XE: (DC, lC, oC) => CC.blockIdToBlockName(CC.getBlockId(DC, lC, oC)),
                zy: (DC, lC, oC, aC) => {
                  CC.zy(DC, lC, oC, aC)
                },
                playParticles: DC => {
                  CC.playParticleEffect(DC)
                }
              }, aC))
            }
            ZC = (0, EK.f)((CC => (0, uD.g)(CC) ? (0, uD.e)(CC) : null)), AC.resolveItemName = (DC, lC) => {
              const oC = CC.getItemStat(PC, DC, "displayName");
              return oC && "object" === typeof oC && "translationKey" in oC ? lC(oC.translationKey, (0, ba.s)(oC.params, QK.e.shown)) : "string" === typeof oC ? lC(oC) : DC
            }, AC.quests.notifications.onShown = CC => {
              "quest" === CC ? UC.playSound(PC, "magicAccent1", 1, 1) : "skillLevel" === CC ? UC.playSound(PC, "magicAccent1", 1, .6) : "landmark" === CC ? UC.playSound(PC, "trumpetFlare", 1, .6) : "npcNote" === CC ? UC.playSound(PC, "magicAccent2", .8, 1.1) : "started" === CC ? UC.playSound(PC, (0, PK.f)("bigDrumSwish"), 1, 1) : UC.playSound(PC, (0, PK.f)("rpgHandleSmallLeather"), 1, 1)
            }, AC.forge.onPartSelected = () => {
              UC.playSound(PC, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, AC.forge.onOpened = () => {
              ! function(CC) {
                CC.preloadSounds(KK(4, !0).map((CC => CC.sound)))
              }(CC)
            }, AC.forge.onForgeStarted = (DC, lC, oC) => function(CC, DC, lC, oC, aC) {
              const PC = [],
                AC = [],
                KC = lC => {
                  const oC = CC.playSound(DC, lC.yk ? (0, PK.f)(lC.sound) : lC.sound, lC.volume, lC.rate);
                  oC && (AC.push(oC), void 0 !== lC.cutAfter && PC.push(setTimeout((() => {
                    oC.fade(oC.getVolume(), 0, 300)
                  }), lC.cutAfter)))
                };
              for (const LC of KK(lC, oC)) aC ? PC.push(setTimeout((() => {
                KC(LC)
              }), Math.max(0, LC.beat - LC.lead / LC.rate))) : LC.beat !== Ml && "magicAccent2" !== LC.sound && "trumpetFlare" !== LC.sound || KC(LC);
              return () => {
                for (const CC of PC) clearTimeout(CC);
                for (const CC of AC) CC.fade(CC.getVolume(), 0, 120)
              }
            }(CC, PC, DC, lC, oC), AC.smuggler.onBought = () => {
              (0, yK.b)(UC, PC)
            }, AC.compass.register(new QC(AC.map, !0)), AC.compass.register(new QC(AC.map, !1)), AC.compass.register(new yC(AC.map)), AC.compass.register(new iC((() => AC.quests.getSnapshot().compassTarget)));
            for (const lC of ["enemy", "npc"]) AC.compass.register(new rC(AC.map, lC, (DC => CC.checkValid(DC) ? CC.ZE(DC) : void 0), (DC => CC.isAlive(DC))))
          },
          onAfterRender: (CC, DC) => {
            const lC = UC.checkValid(PC) ? UC.ZE(PC) : null;
            AC.navigation.afterRender(lC, performance.now(), DC), AC.glowtide.afterRender(lC, DC.cameraHeading), AC.tideCharts.afterRender(lC), GC.afterRender()
          },
          onClose: () => {
            var CC, DC, lC, oC, aC, PC, vC, cC, QC, rC, yC, iC, XC, nC, wC;
            YC && mC.h.unsubscribe(YC), null === (CC = ZC) || void 0 === CC || CC(), gC.dispose(), null === (DC = dC) || void 0 === DC || DC.dispose(), GC.dispose(), AC.dispose(), null === (lC = KC) || void 0 === lC || lC(), null === (oC = LC) || void 0 === oC || oC(), null === (aC = bC) || void 0 === aC || aC(), null === (PC = hC) || void 0 === PC || PC(), null === (vC = kC) || void 0 === vC || vC(), null === (cC = RC) || void 0 === cC || cC(), null === (QC = undefined) || void 0 === QC || QC(), null === (rC = EC) || void 0 === rC || rC(), null === (yC = xC) || void 0 === yC || yC(), null === (iC = uC) || void 0 === iC || iC(), null === (XC = SC) || void 0 === XC || XC(), null === (nC = undefined) || void 0 === nC || nC(), null === (wC = sC) || void 0 === wC || wC()
          },
          onPlayerChangeBlock: (CC, DC, oC, aC, KC, LC) => {
            if (CC === PC && "Air" === LC) {
              const CC = UC.getClientOption(PC, "creative");
              AC.skills.predictBlock([DC, oC, aC], KC, CC);
              const LC = function(CC, DC) {
                  if ("hub" === DC || "farming_1" === DC || "mining_1" === DC) return !tC.has(CC) || "hub" !== DC && "mining_1" !== DC ? Object.hasOwn(eC, CC) ? eC[CC] : void 0 : IC
                }(KC, lC),
                vC = ("hub" === lC || "mining_1" === lC) && (cC.zd.some((CC => CC === KC)) || Object.hasOwn(FC, KC) || "mining_1" === lC && "Block of Coal" === KC);
              CC || void 0 === LC && !vC || UC.zy(DC, oC, aC, null !== LC && void 0 !== LC ? LC : IC)
            }
          },
          onPlayerAttackEntity: (CC, DC) => {
            if (CC !== PC || "Player" !== UC.getEntityType(DC)) return;
            const [lC, oC, aC] = UC.ZE(DC);
            UC.burstParticlePreset("critical", [lC, oC + 1, aC], 10)
          },
          onChangeBlockFail: CC => {
            for (const {
                co: DC
              }
              of CC) AC.skills.rejectBlock(DC)
          },
          onReceivedMessageFromServer: (CC, DC) => {
            if ("skyblockGatedPortal" === CC) {
              var lC;
              const [CC, oC] = DC;
              return void(null === (lC = zC.get(CC)) || void 0 === lC || lC.nc(oC))
            }
            if ("skyblockDailyReward" === CC) return void AC.dailyReward.nc(DC);
            if ("skyblockMailbox" === CC) return void AC.mailbox.nc(DC);
            if ("skyblockPortalTransit" === CC) return void AC.portalTransit.nc(DC);
            if ("skyblockLava" === CC) return void gC.nc(DC);
            if ("skyblockForge" === CC) return void AC.forge.nc(DC);
            if ("skyblockMagmaward" === CC) return void AC.magmaward.nc(DC);
            if ("skyblockGlowtide" === CC) return void AC.glowtide.nc(DC);
            if ("skyblockGlowMeter" === CC) return void AC.glowMeter.nc(DC);
            if ("skyblockHushWait" === CC) return void AC.hushWait.nc(DC);
            if ("skyblockPassage" === CC) {
              const CC = DC;
              return AC.passage.nc(CC), AC.reachLog.receivePassagePhase(CC.passagePhase), uC ??= (0, nC.x)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: AC.passage.show
              }), void AC.keepersChair.receivePassage({
                keepersChairPassagePhase: CC.passagePhase,
                keepersChairPassageNextPhase: CC.passageNextPhase,
                keepersChairPassageTurnsInMs: CC.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === CC) {
              const CC = DC;
              return AC.tideCharts.nc(CC), void(CC.tideCharts.length > 0 && (SC ??= (0, nC.x)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: AC.tideCharts.show
              })))
            }
            if (CC === VC.B) {
              var oC;
              const {
                hookId: CC,
                waiting: lC
              } = DC;
              return void GC.hookWaiting(CC, null !== (oC = null === lC || void 0 === lC ? void 0 : lC.remainingMs) && void 0 !== oC ? oC : null)
            }
            if ("skyblockBiteTell" === CC) return void OC.receiveTell(DC);
            if ("skyblockSmuggler" === CC) return void AC.smuggler.nc(DC);
            if ("skyblockKeepersChair" === CC) return AC.keepersChair.nc(DC), void AC.lampLight.setAtChair(AC.keepersChair.isAtChair());
            if ("skyblockLampLight" === CC) {
              const CC = DC;
              var aC;
              if (AC.lampLight.nc(CC), CC.lampLightReleasing) xC ??= (0, nC.x)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  AC.lampLight.setRelease(!1)
                }
              });
              else null === (aC = xC) || void 0 === aC || aC(), xC = void 0;
              return
            }
            if ("skyblockRegulars" === CC) return void AC.regulars.nc(DC);
            if ("skyblockHiddenWaters" === CC) return void AC.hiddenWaters.nc(DC);
            if ("skyblockReachLog" === CC) return AC.reachLog.nc(DC), void(EC ??= (0, nC.x)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: ho
              },
              onClick: AC.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === CC) {
              for (const [CC, lC, oC, aC] of DC) UC.zy(CC, lC, oC, aC);
              return
            }
            if ("skyblockHud" === CC) AC.receiveHud(DC);
            else if ("skyblockMap" === CC) AC.map.nc(DC);
            else if (CC === HC.f) AC.skills.nc(DC);
            else if (CC === BC && "dialogue" === DC.kind) AC.dialogue.nc(DC);
            else if (CC === BC) AC.quests.nc(DC);
            else if ("skyblockDungeons" === CC) AC.dungeons.nc(DC);
            else if ("sbCollections" === CC) AC.collections.nc(DC);
            else if ("skyblockQuestGraph" === CC) AC.questGraph.nc(DC);
            else {
              if ("skyblockAutographs" !== CC) return;
              AC.autographs.nc(DC)
            }
            if (!LC && AC.map.getSnapshot().enabled) {
              const CC = (0, nC.x)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: AC.map.show
                }),
                DC = (0, WC.A)(AC.map.show);
              LC = () => {
                CC(), DC()
              }
            }!bC && AC.skills.getSnapshot().enabled && (bC = (0, nC.x)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: AC.skills.show
            })), !RC && AC.collections.getSnapshot().enabled && (RC = (0, nC.x)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: AC.collections.show
            })), !hC && AC.quests.getSnapshot().enabled && (hC = (0, nC.x)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: AC.quests.show
            })), !sC && AC.autographs.getSnapshot().enabled && (sC = (0, nC.x)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: AC.autographs.show
            }));
            const PC = AC.dungeons.getSnapshot().enabled;
            var vC;
            (bC || hC || PC) && XC !== PC && (XC = PC, null === (vC = kC) || void 0 === vC || vC(), kC = (0, nC.x)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: SK
              },
              disabled: !PC,
              panel: !0,
              onClick: AC.dungeons.show
            }));
            KC || (KC = (0, WC.I)((0, wC.createElement)(oK, {
              controller: AC
            }), {
              content: (0, wC.createElement)(aK, {
                controller: AC
              }),
              onClose: AC.close
            }))
          },
          jc: () => {
            var CC;
            for (const DC of zC.values()) DC.jc();
            gC.jc(), null === (CC = dC) || void 0 === CC || CC.jc(), AC.skills.jc(), AC.quests.jc(), AC.dailyReward.jc(), AC.mailbox.jc(), AC.map.jc()
          }
        }
      }
  },
  40615: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      h: () => aC
    });
    var oC = lC(382);
    const aC = (0, oC.Fb)([0, 0, -1]),
      PC = [{
        name: "S",
        bearing: (0, oC.Fb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, oC.Fb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: aC
      }, {
        name: "W",
        bearing: (0, oC.Fb)([1, 0, 0])
      }]
  },
  40610: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      g: () => PC
    });
    var oC = lC(40615);

    function aC(CC, DC, lC) {
      return [100 * (lC.mapMaxX - CC) / (lC.mapMaxX - lC.mapMinX), 100 * (DC - lC.mapMinZ) / (lC.mapMaxZ - lC.mapMinZ)]
    }

    function PC(CC, DC, lC, PC) {
      const [AC, KC] = aC(CC, DC, PC), LC = oC.h - lC;
      return {
        rotation: LC,
        transform: `rotate(${LC}rad) translate(-${AC}%, -${KC}%)`
      }
    }
  },
  38422: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      f: () => oC
    });
    const oC = "skyblockSkills",
      aC = "skills_test_gym"
  },
  40672: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  40674: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  40679: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  40683: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  40689: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  40693: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  40698: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  40706: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  40712: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  40714: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  40718: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  40723: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  40730: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  40735: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);