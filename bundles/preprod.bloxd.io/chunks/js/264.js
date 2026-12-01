export const id = 264;
export const ids = [63, 264];
export const modules = {
  40937: (FF, jF, pF) => {
    var HF = {
      "./combat_1.png": 40943,
      "./dungeon_crumbling_crypt.png": 40948,
      "./dungeon_frozen_hollow.png": 40954,
      "./dungeon_wildwood_grove.png": 40963,
      "./dungeons.png": 40967,
      "./farming_1.png": 40971,
      "./fishing_1.png": 40978,
      "./hub.png": 40981,
      "./island.png": 40989,
      "./mining_1.png": 40998,
      "./mining_1_bridge.png": 41006,
      "./mining_1_gallery.png": 41015,
      "./mining_1_hollow.png": 41017,
      "./mining_1_village.png": 41022
    };

    function oF(FF) {
      var jF = vF(FF);
      return pF(jF)
    }

    function vF(FF) {
      if (!pF.o(HF, FF)) {
        var jF = new Error("Cannot find module '" + FF + "'");
        throw jF.code = "MODULE_NOT_FOUND", jF
      }
      return HF[FF]
    }
    oF.keys = function() {
      return Object.keys(HF)
    }, oF.resolve = vF, FF.exports = oF, oF.id = 40937
  },
  41045: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => vF
    });
    const HF = new WeakMap;

    function oF(FF, jF) {
      return HF.set(FF, jF), FF
    }

    function vF(FF) {
      var jF;
      return null !== (jF = HF.get(FF)) && void 0 !== jF ? jF : null
    }
  },
  40885: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      constructor(FF, jF, pF) {
        this.Hq = FF, this.beforeOpen = jF, this.afterClose = pF, this.open = !1, this.xl = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.xl && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.xl = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.xl || (this.snapshot = this.buildSnapshot(), this.Hq(this.snapshot))
      }
    }
  },
  41064: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      SkyblockEntityFacing: () => tF,
      needsSkyblockEntityFacing: () => WF
    });
    var HF = pF(646),
      oF = pF(3120),
      vF = pF(41067);

    function WF(FF, jF) {
      if (FF.metaInfo === HF.c || "Iron Guardian" === FF.type || "Gold Guardian" === FF.type) return !0;
      if ("Pig" === FF.type) return "sitting" === FF.pose;
      if ("Person" !== FF.meshKind || void 0 === FF.meshOpts) return !1;
      let pF = null === jF || void 0 === jF ? void 0 : jF.get(FF.meshOpts);
      if (void 0 === pF) {
        var vF, WF;
        const HF = (0, oF.i)(FF);
        pF = !1, "pig_napoleon" === (null === HF || void 0 === HF || null === (vF = HF.opts.textures) || void 0 === vF ? void 0 : vF.head) ? pF = !0 : "npc_pig_head" === (null === HF || void 0 === HF || null === (WF = HF.opts.textures) || void 0 === WF ? void 0 : WF.head) && (pF = "sitting" === HF.opts.pose || "sitting"), jF && (jF.size >= 256 && jF.clear(), jF.set(FF.meshOpts, pF))
      }
      return "sitting" === pF ? "sitting" === FF.pose : pF
    }(0, vF.d)("skyblock", ((FF, jF) => {
      jF.setFacingTolerance(WF(FF) ? 0 : null)
    }));
    class tF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = FF, this.alsoVisit = jF, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = FF => {
          var jF;
          const pF = this.api.getEntityInfo(FF);
          pF && (WF(pF, this.meshFacingCache) && (this.api.setFacingTolerance(FF, 0), this.nextFacing.add(FF)), null === (jF = this.alsoVisit) || void 0 === jF || jF.call(this, FF, pF))
        }
      }
      Mq() {
        const {
          api: FF
        } = this, jF = this.nextFacing;
        FF.forEachEntity(this.visit);
        for (const pF of this.facing) jF.has(pF) || FF.setFacingTolerance(pF, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = jF
      }
      dispose() {
        for (const FF of this.facing) this.api.setFacingTolerance(FF, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  40861: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => dt
    });
    const HF = "island";
    var oF = pF(40870);

    function vF(FF, jF, pF) {
      const vF = "local" === jF,
        tF = FF.background,
        KF = jF => tF ? (0, oF.e)(jF[0] - FF.mapOrigin[0], jF[2] - FF.mapOrigin[2], tF.bounds) : [50, 50],
        zF = (FF.insideDungeon ? [] : FF.landmarks).map((FF => {
          var jF, HF;
          return {
            id: FF.id,
            name: pF(FF.visited && FF.nameKey ? null !== (jF = FF.mapLabelKey) && void 0 !== jF ? jF : FF.nameKey : "skyblockGame:mapUnknown"),
            icon: FF.visited && null !== (HF = FF.icon) && void 0 !== HF ? HF : "unknown",
            visited: FF.visited,
            current: !1,
            position: KF(FF.position),
            travelKind: "landmark",
            travelId: FF.id
          }
        })),
        CF = FF.zones.map((jF => {
          var HF;
          return {
            id: jF.id,
            name: pF(jF.visited && jF.nameKey ? jF.nameKey : "skyblockGame:mapUnknown"),
            icon: jF.visited && null !== (HF = jF.icon) && void 0 !== HF ? HF : "unknown",
            visited: jF.visited,
            current: jF.id === FF.zoneId,
            position: jF.position,
            thumbnail: jF.visited ? jF.id : void 0,
            travelKind: "zone",
            travelId: jF.id
          }
        })),
        qF = FF.insideDungeon || !tF ? [] : FF.portals.map((FF => {
          var jF;
          return {
            id: FF.id,
            name: pF(null !== (jF = FF.nameKey) && void 0 !== jF ? jF : "skyblockGame:mapUnknown"),
            icon: FF.visited ? "dungeons" === FF.destination ? "portal_orange" : "portal" : "unknown",
            visited: FF.visited,
            current: !1,
            position: KF(FF.position),
            colour: FF.colour,
            travelKind: "zone",
            travelId: FF.destination
          }
        })),
        gF = vF ? zF : CF,
        iF = gF.filter((FF => FF.visited)).length,
        lF = tF ? (tF.bounds.mapMaxX - tF.bounds.mapMinX) / (tF.bounds.mapMaxZ - tF.bounds.mapMinZ) : 2,
        sF = tF ? JSON.stringify([tF.bounds, FF.mapOrigin]) : "";
      return {
        local: vF,
        points: gF,
        portals: vF ? qF : [],
        progress: gF.length ? pF("skyblockGame:mapDiscovered", {
          current: String(iF),
          total: String(gF.length)
        }) : null,
        percent: gF.length ? 100 * iF / gF.length : 0,
        canTravel: [...gF, ...vF ? qF : []].some((FF => FF.visited && !FF.current)),
        noLandmarks: vF && !FF.insideDungeon && 0 === zF.length,
        background: tF ? {
          imageKey: tF.imageKey,
          fallbackImageKey: FF.zoneId,
          geometryKey: sF,
          label: pF(tF.labelKey),
          colour: tF.backgroundColour,
          ratio: lF
        } : null,
        connections: WF(FF.zones),
        minimap: tF ? {
          imageKey: tF.imageKey,
          fallbackImageKey: FF.zoneId,
          geometryKey: sF,
          label: pF(tF.labelKey),
          colour: tF.backgroundColour,
          caption: pF(FF.zoneId === HF ? "skyblockGame:zoneIsland" : tF.labelKey),
          width: (tF.bounds.mapMaxX - tF.bounds.mapMinX) / tF.minimapSpan * 100 + "%",
          height: (tF.bounds.mapMaxZ - tF.bounds.mapMinZ) / tF.minimapSpan * 100 + "%",
          markers: [...zF, ...qF]
        } : null
      }
    }

    function WF(FF) {
      const jF = new Set;
      return FF.flatMap((pF => pF.connections.flatMap((HF => {
        const oF = FF.find((FF => FF.id === HF)),
          vF = [pF.id, HF].sort().join("|");
        return !oF || jF.has(vF) ? [] : (jF.add(vF), [{
          id: `${pF.id}-${HF}`,
          start: pF.position,
          end: oF.position,
          explored: pF.visited && oF.visited
        }])
      }))))
    }
    var tF = pF(40885);
    class KF extends tF.e {}
    const zF = "skyblockMapView";
    class CF extends KF {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(FF, HF, oF), this.requestTravel = jF, this.translate = pF, this.now = vF, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (FF, jF) => {
          if (!this.map || this.pending || this.xl) return;
          const pF = ("zone" === FF ? this.map.zones : this.map.landmarks).find((FF => FF.id === jF));
          if (pF) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in pF && !pF.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (pF.visited)
              if ("zone" === FF && jF === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const pF = ++this.nextRequestId;
                this.pending = {
                  requestId: pF,
                  expiresAt: this.now() + 1e4
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  kind: FF,
                  id: jF,
                  requestId: pF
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
      Qq(FF) {
        var jF;
        if (!this.xl)
          if ("entities" !== FF.kind)
            if ("open" !== FF.kind) {
              var pF, HF;
              if ("snapshot" === FF.kind)(null === (pF = FF.snapshot) || void 0 === pF ? void 0 : pF.zoneId) !== (null === (HF = this.map) || void 0 === HF ? void 0 : HF.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = FF.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === FF.kind) {
                var oF;
                FF.requestId === (null === (oF = this.pending) || void 0 === oF ? void 0 : oF.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (FF.requestId === (null === (jF = this.pending) || void 0 === jF ? void 0 : jF.requestId)) {
                var vF;
                this.pending = null, this.feedbackKey = null !== (vF = FF.errorKey) && void 0 !== vF ? vF : "", null === FF.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = FF.entities
      }
      Mq() {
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
          presentation: this.map ? vF(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var qF = pF(362);
    const gF = 67.5 * Math.PI / 180;

    function iF(FF, jF) {
      const pF = Math.abs(FF);
      if (pF > gF || jF.trackHalfWidth <= 0) return null;
      const HF = jF.trackHalfWidth,
        oF = jF.screenHalfWidth / (jF.tanHalfFovX * Math.max(.5, Math.cos(jF.pitch))),
        vF = Math.min(Math.atan(.6 * HF / oF), .75 * gF),
        WF = oF * Math.tan(vF);
      let tF;
      if (pF <= vF) tF = oF * Math.tan(pF);
      else {
        const FF = gF - vF,
          jF = Math.max(0, oF * FF / (Math.cos(vF) ** 2 * (HF - WF)) - 1),
          KF = (pF - vF) / FF;
        tF = WF + (HF - WF) * (1 + jF) * KF / (1 + jF * KF)
      }
      return 50 + Math.sign(FF) * tF * 50 / HF
    }
    class lF {
      constructor(FF, jF) {
        this.map = FF, this.visited = jF, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = jF ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const FF = this.map.getSnapshot().map;
        return !FF || FF.insideDungeon ? [] : FF.landmarks.filter((FF => FF.visited === this.visited)).map((FF => {
          var jF, pF;
          return {
            id: `landmark:${FF.id}`,
            position: FF.position,
            icon: null !== (jF = FF.icon) && void 0 !== jF ? jF : "unknown",
            nameKey: null !== (pF = FF.nameKey) && void 0 !== pF ? pF : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class sF {
      constructor(FF, jF, pF, HF) {
        this.map = FF, this.kind = jF, this.position = pF, this.alive = HF, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = jF, this.range = "enemy" === jF ? 48 : 64, this.limit = 12
      }
      LJ(FF) {
        if ("enemy" !== this.kind || this.alive(FF.Uv)) return this.position(FF.Uv)
      }
      getPoints() {
        const FF = [];
        for (const HF of this.map.getEntities()) {
          if (HF.kind !== this.kind || "enemy" === this.kind && !this.alive(HF.compassEntityId)) continue;
          const oF = this.position(HF.compassEntityId);
          var jF, pF;
          if (oF) FF.push({
            id: `${this.kind}:${HF.compassEntityId}`,
            Uv: HF.compassEntityId,
            kind: this.kind,
            icon: null !== (jF = HF.icon) && void 0 !== jF ? jF : HF.npcSkin ? `npc_${HF.npcSkin}` : this.kind,
            displayName: HF.displayName,
            position: oF,
            nameKey: null !== (pF = HF.nameKey) && void 0 !== pF ? pF : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return FF
      }
    }
    class ZF {
      constructor(FF) {
        this.map = FF, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const FF = this.map.getSnapshot().map;
        return !FF || FF.insideDungeon ? [] : FF.portals.map((FF => {
          var jF;
          return {
            id: "portal:" + FF.id,
            kind: "portal",
            position: FF.position,
            nameKey: null !== (jF = FF.nameKey) && void 0 !== jF ? jF : "skyblockGame:compassUnvisitedZone",
            icon: FF.visited ? "dungeons" === FF.destination ? "portal_orange" : "portal" : "unknown",
            colour: FF.colour
          }
        }))
      }
    }
    class yF {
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

    function JF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.position;
      const oF = HF[0] - jF[0],
        vF = HF[2] - jF[2];
      return {
        ...FF,
        position: HF,
        offset: qF.c.computeShortestRotation(pF, (0, qF.Hb)([oF, 0, vF])),
        distance: Math.hypot(oF, HF[1] - jF[1], vF)
      }
    }
    let RF;

    function DF(FF, jF) {
      var pF;
      return (null === (pF = RF) || void 0 === pF ? void 0 : pF.locale) !== jF && (RF = {
        locale: jF,
        near: new Intl.NumberFormat(jF, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(jF, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (FF < 10 ? RF.near : RF.far).format(FF)
    }
    class hF {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(FF) {
        return this.providers.set(FF.id, FF), this.refreshAt = 0, () => {
          this.providers.get(FF.id) === FF && (this.providers.delete(FF.id), this.refreshAt = 0)
        }
      }
      frame(FF, jF, pF) {
        if (pF >= this.refreshAt) {
          this.refreshAt = pF + 200, this.candidates = [];
          for (const jF of this.providers.values()) {
            if (!jF.enabled) continue;
            const pF = jF.getPoints().map((jF => {
              const pF = jF.position;
              return {
                point: jF,
                distance: Math.hypot(pF[0] - FF[0], pF[1] - FF[1], pF[2] - FF[2])
              }
            })).filter((FF => FF.distance <= jF.range)).sort(((FF, jF) => FF.distance - jF.distance)).slice(0, jF.limit);
            for (const {
                point: FF
              }
              of pF) this.candidates.push({
              provider: jF,
              point: FF
            })
          }
        }
        const HF = [];
        for (const {
            point: oF,
            provider: vF
          }
          of this.candidates) {
          if (!vF.enabled) continue;
          const pF = vF.LJ ? vF.LJ(oF) : oF.position;
          if (pF) {
            const vF = JF(oF, FF, jF, pF);
            Math.abs(vF.offset) <= gF && HF.push(vF)
          }
        }
        return HF
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var bF = pF(3590),
      OF = pF(51);
    const YF = [{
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
      XF = YF.length;

    function QF(FF) {
      return FF >= XF ? 1 : FF + 1
    }
    const mF = "skyblockQuests",
      IF = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      MF = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function TF(FF) {
      let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const pF = Math.max(0, Math.floor(FF)),
        HF = Math.floor(pF % 1e3 / 100),
        oF = Math.floor(pF / 1e3),
        vF = oF % 60,
        WF = Math.floor(oF / 60),
        tF = WF % 60,
        KF = Math.floor(WF / 60),
        zF = FF => FF < 10 ? `0${FF}` : String(FF),
        CF = jF ? `.${HF}` : "";
      return KF > 0 ? `${KF}:${zF(tF)}:${zF(vF)}${CF}` : `${tF}:${zF(vF)}${CF}`
    }
    const LF = "devquests",
      xF = "none",
      fF = {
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
      aF = "Compressed Messy Stone",
      VF = {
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
      EF = ["Stone", "Diorite", "Andesite", "Granite"],
      dF = new Set(EF),
      nF = (Object.keys(VF), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const BF = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function AF(FF, jF) {
      const pF = Math.floor(5 * FF / (2 * jF + 1));
      return Math.min(4, Math.max(0, pF))
    }
    var UF = pF(1371);
    var eF = pF(38681);
    var GF = pF(3581),
      SF = pF(23),
      wF = pF(10432);
    const cF = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      uF = 1e3;

    function rF(FF) {
      return Math.max(0, FF)
    }

    function kF(FF) {
      return 1 + .01 * rF(FF)
    }

    function PF(FF) {
      return 1 + .005 * rF(FF)
    }

    function NF(FF) {
      return 1 + .005 * rF(FF)
    }

    function Fj(FF) {
      return .01 * rF(FF)
    }

    function jj(FF) {
      return 150 / (150 + rF(FF))
    }

    function pj(FF) {
      return 1 + .002 * rF(FF)
    }

    function Hj(FF) {
      return Math.round(10 * FF) / 10
    }

    function oj(FF, jF) {
      switch (FF) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Hj(100 * (PF(jF) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Hj(100 * (kF(jF) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Hj(100 * (NF(jF) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Hj(100 * Fj(jF))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Hj(100 * (1 - jj(jF)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Hj(100 * (pj(jF) - 1))
          }
      }
    }

    function vj(FF) {
      return "farming" === FF ? 200 : 100
    }

    function Wj(FF, jF) {
      if (!Number.isSafeInteger(FF) || FF < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const pF = vj(jF),
        HF = FF => function(FF, jF) {
          return vj(FF) * jF * (jF + 1) / 2
        }(jF, FF);
      let oF = Math.min(uF, Math.floor((Math.sqrt(8 * FF / pF + 1) - 1) / 2));
      return oF < uF && HF(oF + 1) <= FF ? oF++ : HF(oF) > FF && oF--, {
        totalXp: FF,
        level: oF,
        xpIntoLevel: FF - HF(oF),
        xpForNextLevel: oF === uF ? null : pF * (oF + 1)
      }
    }
    const tj = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function Kj(FF) {
      return tj.has(FF)
    }
    const zj = new Set(qF.yb);

    function Cj(FF) {
      return zj.has(FF)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const qj = {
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
      gj = {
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
      ij = {
        ...gj,
        ...Object.fromEntries(Object.entries(nF).map((FF => {
          let [jF, pF] = FF;
          return [jF, 9 * gj[pF]]
        })))
      },
      lj = {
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
      sj = {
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
    const Zj = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      yj = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Jj(FF) {
      return `rgb(${yj[FF].join(", ")})`
    }

    function Rj(FF, jF, pF) {
      if (!pF) return FF(jF);
      const HF = {};
      for (const [oF, vF] of Object.entries(pF)) HF[oF] = "string" === typeof vF ? vF : FF(vF.translationKey);
      return FF(jF, HF)
    }
    class Dj {
      constructor(FF, jF) {
        this.now = FF, this.getJournal = jF, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.dz = !1, this.onShown = () => {}
      }
      enqueue(FF) {
        const jF = hj(FF);
        if (jF) this.pending.push(FF);
        else {
          const jF = this.pending.findIndex(hj);
          this.pending.splice(-1 === jF ? this.pending.length : jF, 0, FF)
        }
        return (null === this.current || null !== this.followUp && !jF) && (this.advance(), !0)
      }
      setHeld(FF) {
        return this.dz = FF, !FF && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Mq() {
        const FF = this.getJournal(),
          jF = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === jF ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === jF || void 0 === jF ? void 0 : jF.kind) && FF && FF.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === jF || void 0 === jF ? void 0 : jF.kind)) {
          const FF = this.findFollowUp(this.current);
          if ("step" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || FF.questId !== jF.questId || FF.step.id !== jF.step.id) return this.showFollowUp(FF, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(FF, jF, pF) {
        var HF, oF, vF, WF;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, FF, pF);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, FF);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, FF, jF);
        const {
          questCompletionKind: tF,
          questCompletionNameKey: KF
        } = this.current, zF = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, CF = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, qF = "step" === (null === (HF = this.followUp) || void 0 === HF ? void 0 : HF.kind) ? this.followUp : null, gF = "explore" === (null === (oF = this.followUp) || void 0 === oF ? void 0 : oF.kind);
        let iF;
        return iF = gF ? FF("skyblockGame:questExploreTitle") : null !== qF ? "quest" === tF ? FF("skyblockGame:questNextQuestTitle", {
          quest: FF(qF.questNameKey)
        }) : FF("skyblockGame:questNextStepTitle") : FF("started" === tF ? "skyblockGame:questStartedTitle" : "quest" === tF ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? tF : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: iF,
          name: gF ? jF("skyblockGame:questExploreName") : null !== qF ? Rj(jF, qF.step.nameKey, qF.step.nameParams) : Rj(jF, KF, zF),
          description: gF ? jF("skyblockGame:questExploreDescription") : null === qF ? null : Rj(jF, qF.step.descriptionKey, qF.step.descriptionParams),
          reward: null === this.followUp && CF > 0 ? jF("skyblockGame:questCoinRewardSuffix", {
            amount: CF.toLocaleString(pF)
          }) : null,
          iconItem: null !== (vF = null === qF || void 0 === qF ? void 0 : qF.step.questIconItem) && void 0 !== vF ? vF : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== qF && (null === (WF = this.getJournal()) || void 0 === WF ? void 0 : WF.trackedQuestId) === qF.questId ? qF.step.nameKey : null
        }
      }
      getSkillLevelView(FF, jF, pF) {
        let {
          skill: HF,
          beforeLevel: oF,
          level: vF
        } = FF;
        const WF = oj(HF, oF),
          tF = oj(HF, vF);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: jF(`skyblockGame:${HF}`),
          name: jF("skyblockGame:skillLevelUp", {
            to: vF.toLocaleString(pF)
          }),
          description: WF.percent === tF.percent ? null : jF(`${tF.translationKey}Change`, {
            before: WF.percent.toLocaleString(pF),
            after: tF.percent.toLocaleString(pF)
          }),
          reward: null,
          iconItem: Zj[HF],
          accent: Jj(HF),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(FF, jF) {
        let {
          landmarkNameKey: pF
        } = FF;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: jF("skyblockGame:landmarkDiscovered"),
          name: jF(pF),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(FF, jF, pF) {
        let {
          titleKey: HF,
          textKey: oF,
          params: vF = {},
          nameKeys: WF = {},
          iconItem: tF = null
        } = FF;
        const KF = {
          ...vF
        };
        for (const [zF, CF] of Object.entries(WF)) KF[zF] = jF(CF);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: jF(HF),
          name: pF(oF, KF),
          description: null,
          reward: null,
          iconItem: tF,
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
      showFollowUp(FF, jF) {
        null === FF || this.dz ? this.advance() : (this.followUp = FF, this.token++, this.shownAt = this.now(), this.expiresAt = null !== jF && void 0 !== jF ? jF : this.shownAt + this.durationMs())
      }
      findFollowUp(FF) {
        var jF;
        const pF = this.getJournal();
        if (!pF || this.hasPendingQuestPopup() || hj(FF)) return null;
        const HF = "started" === FF.questCompletionKind ? pF.active.some((jF => jF.id === FF.questCompletionQuestId)) : "quest" === FF.questCompletionKind ? pF.completed.some((jF => jF.id === FF.questCompletionQuestId)) : [...pF.active, ...pF.completed].some((jF => jF.id === FF.questCompletionQuestId && jF.subquests.some((jF => jF.id === FF.questCompletionStepId && "completed" === jF.status))));
        if (!HF) return null;
        if ("quest" === FF.questCompletionKind && 0 === pF.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const oF = pF.active.find((FF => FF.id === pF.trackedQuestId)),
          vF = null !== (jF = null === oF || void 0 === oF ? void 0 : oF.subquests.find((FF => "ready" === FF.status))) && void 0 !== jF ? jF : null === oF || void 0 === oF ? void 0 : oF.subquests.find((FF => "active" === FF.status));
        return vF ? {
          kind: "step",
          questId: oF.id,
          questNameKey: oF.nameKey,
          step: vF
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((FF => !hj(FF)))
      }
      advance() {
        var FF;
        this.current = this.dz ? null : null !== (FF = this.pending.shift()) && void 0 !== FF ? FF : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function hj(FF) {
      return bj(FF.questCompletionKind)
    }

    function bj(FF) {
      return "skillLevel" === FF || "landmark" === FF || "npcNote" === FF
    }
    var Oj = pF(40889),
      Yj = pF(40893),
      Xj = pF(40844),
      Qj = pF(3134);
    const mj = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Ij(FF) {
      const jF = new Qj.h(FF);
      return {
        radius: 45,
        squareness: 3,
        wobbles: mj.map((FF => {
          let {
            lobes: pF,
            amount: HF
          } = FF;
          return {
            lobes: pF[Math.floor(jF.next() * pF.length)],
            amount: HF[0] + jF.next() * (HF[1] - HF[0]),
            phase: 2 * jF.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Mj(FF) {
      let {
        radius: jF,
        squareness: pF,
        wobbles: HF,
        samples: oF
      } = FF;
      const vF = [];
      for (let WF = 0; WF < oF; WF++) {
        const FF = 2 * Math.PI * WF / oF,
          tF = Math.cos(FF),
          KF = Math.sin(FF),
          zF = jF * (Math.abs(tF) ** pF + Math.abs(KF) ** pF) ** (-1 / pF) * HF.reduce(((jF, pF) => {
            let {
              lobes: HF,
              amount: oF,
              phase: vF
            } = pF;
            return jF + oF * Math.sin(HF * FF + vF)
          }), 1);
        vF.push(`${(50+zF*tF).toFixed(2)} ${(50+zF*KF).toFixed(2)}`)
      }
      return `M${vF.join("L")}Z`
    }
    var Tj = pF(2355),
      Lj = pF(4612);
    const xj = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class fj {
      constructor() {
        this.compassSpacing = 1, this.compassSize = {
          trackHalfWidth: 0,
          screenHalfWidth: 0
        }, this.compass = null, this.compassTop = null, this.terrain = null, this.searchAreaPath = {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.xl = !1, this.mountCompass = FF => {
          var jF;
          if (null === (jF = this.stopLayout) || void 0 === jF || jF.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, this.compassTop = null, !FF || this.xl) return;
          const pF = FF.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: FF,
            track: pF,
            label: FF.querySelector(".SkyblockCompassLabel")
          }, pF.replaceChildren();
          for (let vF = 0; vF < 4; vF++) {
            const FF = document.createElement("span");
            FF.className = "SkyblockCompassCardinal", pF.appendChild(FF), this.cardinals.push(FF)
          }
          const HF = (0, Xj.e)(xj, [FF], this.layout);
          this.render(this.frame);
          const oF = Tj.c.add(FF);
          this.stopLayout = () => {
            HF(), oF(), pF.replaceChildren()
          }
        }, this.mountTerrain = FF => {
          this.terrain = this.xl ? null : FF, this.render(this.frame)
        }, this.mountMinimapSearchArea = FF => {
          this.mountSearchArea("minimap", FF)
        }, this.mountMapSearchArea = FF => {
          this.mountSearchArea("map", FF)
        }, this.mountPlayer = FF => {
          this.player = this.xl ? null : FF, this.render(this.frame)
        }, this.mountWaypoint = FF => {
          var jF, pF;
          if (null === (jF = this.stopWaypoint) || void 0 === jF || jF.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !FF || this.xl) return;
          const HF = FF.querySelector(".SkyblockQuestWaypointMarker");
          HF.replaceChildren((0, Yj.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: FF,
            marker: HF,
            clip: FF.querySelector(".SkyblockQuestWaypointTextClip"),
            text: FF.querySelector(".SkyblockQuestWaypointText"),
            label: FF.querySelector(".SkyblockQuestWaypointLabel"),
            distance: FF.querySelector(".SkyblockQuestWaypointDistance"),
            hint: FF.querySelector(".SkyblockQuestWaypointHint")
          };
          const oF = () => {
              this.waypointMarkerSize = {
                width: HF.offsetWidth,
                height: HF.offsetHeight
              }, this.waypointInset = {
                x: HF.offsetWidth / 2 + 8,
                top: HF.offsetHeight + 8,
                bottom: 8
              }
            },
            vF = new ResizeObserver((() => {
              oF(), this.render(this.frame)
            }));
          vF.observe(HF, {
            box: "border-box"
          });
          const WF = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", WF), null === (pF = window.visualViewport) || void 0 === pF || pF.addEventListener("resize", WF), this.stopWaypoint = () => {
            var FF;
            vF.disconnect(), window.removeEventListener("resize", WF), null === (FF = window.visualViewport) || void 0 === FF || FF.removeEventListener("resize", WF)
          }, WF(), oF(), this.render(this.frame)
        }, this.mountWaypointOrigin = FF => {
          var jF;
          if (null === (jF = this.stopWaypointOrigin) || void 0 === jF || jF.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = FF && !this.xl ? Number(FF.dataset.notificationToken) : null, FF && !this.xl && !(0, Lj.b)()) {
            const jF = {
              nameKey: FF.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = jF;
            const pF = () => {
                const pF = FF.getBoundingClientRect();
                jF.x = (pF.left + pF.width / 2) / window.innerWidth * 100, jF.y = (pF.top + pF.height / 2) / window.innerHeight * 100
              },
              HF = new ResizeObserver(pF);
            HF.observe(FF.parentElement), HF.observe(FF), window.addEventListener("resize", pF), this.stopWaypointOrigin = () => {
              HF.disconnect(), window.removeEventListener("resize", pF)
            }, pF()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const FF = this.compass.root,
            jF = getComputedStyle(FF),
            pF = getComputedStyle(document.documentElement),
            HF = parseFloat(pF.fontSize),
            oF = parseFloat(jF.getPropertyValue("--compass-icon-size")) * HF,
            vF = "1" === jF.getPropertyValue("--compass-fit-top").trim(),
            WF = vF ? 1 : 8,
            tF = Array.from(document.querySelectorAll(xj), (FF => {
              var jF;
              return (null !== (jF = FF.querySelector(".MiddleTextTop")) && void 0 !== jF ? jF : FF).getBoundingClientRect()
            })).filter((FF => FF.width > 0 && FF.height > 0));
          let KF = (parseFloat(pF.getPropertyValue("--notchTop")) || 0) + WF,
            zF = "";
          if (vF) {
            const jF = window.innerWidth / 2,
              pF = FF.getBoundingClientRect().height,
              vF = [KF, ...tF.map((FF => Math.max(KF, FF.bottom + WF)))].sort(((FF, jF) => FF - jF));
            for (const FF of vF) {
              let vF = jF - 8;
              for (const HF of tF) HF.bottom + WF <= FF || HF.top >= FF + pF + WF || (vF = Math.min(vF, HF.right <= jF ? jF - HF.right - 8 : HF.left - jF - 8));
              const CF = 2 * vF - oF;
              if (CF >= 16 * HF) {
                zF = `${CF}px`, KF = FF;
                break
              }
            }
          }
          FF.style.maxWidth !== zF && (FF.style.maxWidth = zF);
          const CF = FF.getBoundingClientRect(),
            qF = this.compassSize.trackHalfWidth;
          if (CF.width > 0) {
            const FF = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: FF.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * oF / FF.width
          }
          if (!zF)
            for (const gF of tF) gF.right > CF.left - 8 && gF.left < CF.right + 8 && (KF = Math.max(KF, gF.bottom + WF));
          this.compassTop !== KF && (this.compassTop = KF, FF.style.top = `${KF}px`, Tj.c.changed()), this.compassSize.trackHalfWidth !== qF && this.render(this.frame)
        }
      }
      mountSearchArea(FF, jF) {
        this.searchAreas[FF] = this.xl ? null : jF, this.render(this.frame)
      }
      render(FF) {
        if (this.xl) return;
        if (this.frame = FF, this.compass && (aj(this.compass.root, !FF), FF)) {
          const jF = this.compassSize.trackHalfWidth / 50;
          FF.compass.cardinals.forEach(((FF, pF) => {
            const HF = this.cardinals[pF];
            HF.textContent !== FF.name && (HF.textContent = FF.name), aj(HF, FF.hidden), HF.style.translate = FF.left * jF + "px"
          }));
          const pF = new Set;
          FF.compass.markers.forEach(((HF, oF) => {
            var vF;
            pF.add(HF.id);
            let WF = this.markers.get(HF.id);
            WF || (WF = document.createElement("span"), WF.className = "SkyblockCompassMarker", this.markers.set(HF.id, WF), this.compass.track.appendChild(WF)), WF.dataset.icon !== HF.icon && (WF.dataset.icon = HF.icon, WF.replaceChildren((0, Yj.d)(HF.icon))), WF.style.color = null !== (vF = HF.colour) && void 0 !== vF ? vF : "", WF.style.translate = HF.left * jF + "px", WF.style.zIndex = String(FF.compass.markers.length - oF), WF.title !== HF.name && (WF.title = HF.name)
          }));
          for (const [FF, HF] of this.markers) pF.has(FF) || (HF.remove(), this.markers.delete(FF));
          this.compass.label.textContent !== FF.compass.label && (this.compass.label.textContent = FF.compass.label)
        }
        this.terrain && (aj(this.terrain, !(null !== FF && void 0 !== FF && FF.minimap)), null !== FF && void 0 !== FF && FF.minimap && (this.terrain.style.transform = FF.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", FF.minimap.iconRotation)));
        const jF = null === FF || void 0 === FF ? void 0 : FF.searchArea;
        for (const pF of [this.searchAreas.minimap, this.searchAreas.map])
          if (pF && (aj(pF, !jF), jF)) {
            if (this.searchAreaPath.seed !== jF.shapeSeed && (this.searchAreaPath = {
                seed: jF.shapeSeed,
                d: Mj(Ij(jF.shapeSeed))
              }), pF.dataset.shapeSeed !== jF.shapeSeed) {
              pF.dataset.shapeSeed = jF.shapeSeed;
              for (const FF of pF.querySelectorAll("path")) FF.setAttribute("d", this.searchAreaPath.d)
            }
            pF.style.left = `${jF.left}%`, pF.style.top = `${jF.top}%`, pF.style.width = `${jF.width}%`, pF.style.height = `${jF.height}%`
          } if (this.player && (aj(this.player, !(null !== FF && void 0 !== FF && FF.player) || FF.player.hidden), null !== FF && void 0 !== FF && FF.player && (this.player.style.left = `${FF.player.left}%`, this.player.style.top = `${FF.player.top}%`, this.player.style.setProperty("--map-player-rotation", FF.player.rotation))), this.waypoint) {
          const {
            root: jF,
            marker: pF,
            clip: HF,
            text: oF,
            label: vF,
            distance: WF,
            hint: tF
          } = this.waypoint, KF = !(null !== FF && void 0 !== FF && FF.waypoint) || null !== FF.waypoint.popupToken && FF.waypoint.popupToken !== this.waypointOriginToken;
          aj(jF, KF);
          let zF = 1;
          const CF = this.waypointLaunch;
          if (!KF && CF && FF.waypoint.nameKey === CF.nameKey) {
            const FF = performance.now();
            CF.startedAt ??= FF, zF = Math.min(1, Math.max(0, (FF - CF.startedAt - 450) / 1e3)), pF.style.opacity = String(Math.min(1, (FF - CF.startedAt) / 150)), 1 === zF && (this.waypointLaunch = null)
          } else pF.style.opacity = "", CF && null !== CF.startedAt && (this.waypointLaunch = null);
          if (jF.classList.toggle("Launching", zF < 1), null !== FF && void 0 !== FF && FF.waypoint) {
            const jF = this.waypointInset,
              KF = "quest_talk" === FF.waypoint.markerIcon ? function(FF, jF, pF) {
                if (!FF.text || null === FF.blockHeight || 0 === FF.nearness) return FF;
                const HF = FF.blockHeight / 100 * pF.height,
                  oF = -FF.nearness * (Vj * HF + jF.width / 2),
                  vF = FF.nearness * (Ej * HF + jF.height / 2);
                return {
                  ...FF,
                  text: {
                    x: FF.text.x + oF / pF.width * 100,
                    y: FF.text.y + vF / pF.height * 100
                  }
                }
              }(FF.waypoint, this.waypointMarkerSize, this.viewport) : FF.waypoint,
              qF = (0, Oj.d)(KF, jF, this.viewport),
              gF = zF * zF * (3 - 2 * zF),
              iF = zF < 1 ? CF.x + (qF.x - CF.x) * gF : qF.x,
              lF = zF < 1 ? CF.y + (qF.y - CF.y) * gF : qF.y;
            pF.style.translate = `${iF}vw ${lF}vh`, HF.style.clipPath = `inset(${jF.top}px ${jF.x}px ${jF.bottom}px)`, aj(oF, zF < 1 || !FF.waypoint.text), oF.style.opacity = String(1 - FF.waypoint.nearness), FF.waypoint.text && (oF.style.translate = `${FF.waypoint.text.x}vw ${FF.waypoint.text.y}vh`), vF.textContent !== FF.waypoint.name && (vF.textContent = FF.waypoint.name), this.markerIcon !== FF.waypoint.markerIcon && (this.markerIcon = FF.waypoint.markerIcon, pF.replaceChildren((0, Yj.d)(this.markerIcon))), WF.textContent !== FF.waypoint.distance && (WF.textContent = FF.waypoint.distance), aj(tF, null === FF.waypoint.hint), null !== FF.waypoint.hint && tF.textContent !== FF.waypoint.hint && (tF.textContent = FF.waypoint.hint)
          }
        }
      }
      dispose() {
        var FF, jF;
        this.mountWaypointOrigin(null), this.render(null), null === (FF = this.stopLayout) || void 0 === FF || FF.call(this), this.stopLayout = null, null === (jF = this.stopWaypoint) || void 0 === jF || jF.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.xl = !0
      }
    }

    function aj(FF, jF) {
      FF.hidden !== jF && (FF.hidden = jF)
    }
    const Vj = .55,
      Ej = .6;
    var dj = pF(40879);
    const nj = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class Bj {
      constructor(FF, jF, pF, HF) {
        this.map = FF, this.quests = jF, this.compass = pF, this.display = new fj, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.xl = !1, this.snapshot = null, this.texts = new Map, this.translate = HF
      }
      setTranslator(FF, jF) {
        this.translate = FF, this.locale = jF, this.metresFormat = new Intl.NumberFormat(jF), this.texts.clear()
      }
      translateCached(FF, jF) {
        const pF = void 0 === jF ? FF : `${FF} ${jF}`;
        let HF = this.texts.get(pF);
        return void 0 === HF && (this.texts.size >= 500 && this.texts.clear(), HF = this.translate(FF, void 0 === jF ? void 0 : {
          distance: jF
        }), this.texts.set(pF, HF)), HF
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(FF, jF, pF) {
        if (this.xl) return;
        if (!FF) return this.snapshot = null, void this.display.render(null);
        const HF = this.map.getSnapshot().map,
          vF = pF.cameraHeading,
          WF = {
            ...this.display.compassSize,
            tanHalfFovX: pF.tanHalfFovX,
            pitch: pF.cameraPitch
          },
          tF = [];
        if (HF)
          for (const oF of this.compass.frame(FF, vF, jF)) {
            const FF = iF(oF.offset, WF);
            null !== FF && tF.push({
              ...oF,
              left: FF
            })
          }
        const KF = function(FF, jF) {
            const pF = [],
              HF = FF => "quest" === FF.kind ? FF.distance - 1 : FF.distance,
              oF = [...FF].sort(((FF, jF) => HF(FF) - HF(jF) || FF.id.localeCompare(jF.id)));
            for (const vF of oF) {
              let FF = !1;
              if ("quest" !== vF.kind)
                for (const HF of pF)
                  if (Math.abs(HF.left - vF.left) < jF) {
                    FF = !0;
                    break
                  } FF || pF.push(vF)
            }
            return pF
          }(tF, this.display.compassSpacing),
          zF = function(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              pF = null;
            for (const HF of FF) Math.abs(HF.offset) <= jF && (!pF || HF.distance < pF.distance || HF.distance === pF.distance && Math.abs(HF.offset) < Math.abs(pF.offset)) && (pF = HF);
            return pF
          }(KF),
          CF = FF => {
            var jF;
            return null !== (jF = FF.displayName) && void 0 !== jF ? jF : this.translateCached(FF.nameKey)
          },
          gF = {
            compass: {
              markers: KF.map((FF => ({
                id: FF.id,
                icon: FF.icon,
                colour: FF.colour,
                name: CF(FF),
                left: FF.left
              }))),
              cardinals: dj.b.map((FF => {
                let {
                  name: jF,
                  bearing: pF
                } = FF;
                const HF = iF(qF.c.computeShortestRotation(vF, pF), WF);
                return {
                  name: jF,
                  left: null !== HF && void 0 !== HF ? HF : 0,
                  hidden: null === HF
                }
              })),
              label: zF ? `${CF(zF)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",DF(zF.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== HF && void 0 !== HF && HF.background) {
          const jF = FF[0] - HF.mapOrigin[0],
            pF = FF[2] - HF.mapOrigin[2],
            {
              rotation: WF,
              transform: tF
            } = (0, oF.i)(jF, pF, vF, HF.background.bounds);
          gF.minimap = {
            transform: tF,
            iconRotation: -WF + "rad"
          };
          const [KF, zF] = (0, oF.e)(jF, pF, HF.background.bounds);
          gF.player = {
            left: KF,
            top: zF,
            hidden: KF < 0 || zF < 0 || KF > 100 || zF > 100,
            rotation: -WF + "rad"
          }
        }
        const {
          waypoint: lF
        } = this.quests.getSnapshot();
        if ("search" === (null === lF || void 0 === lF ? void 0 : lF.questMarkerIcon) && null !== HF && void 0 !== HF && HF.background) {
          const {
            bounds: FF
          } = HF.background, [jF, pF] = (0, oF.e)(lF.position[0] - HF.mapOrigin[0], lF.position[2] - HF.mapOrigin[2], FF);
          gF.searchArea = {
            left: jF,
            top: pF,
            width: 6400 / (FF.mapMaxX - FF.mapMinX),
            height: 6400 / (FF.mapMaxZ - FF.mapMinZ),
            shapeSeed: lF.nameKey
          }
        }
        const sF = this.quests.getNotificationSnapshot(),
          ZF = "completion" === (null === sF || void 0 === sF ? void 0 : sF.phase) && !bj(sF.kind);
        if (lF && !ZF) {
          const jF = Math.hypot(...lF.position.map(((jF, pF) => jF - FF[pF]))),
            HF = Math.round(jF),
            oF = "talk" === lF.questMarkerIcon ? Math.min(1, Math.max(0, (10 - jF) / 5)) : 0,
            vF = pF.projectWorldPosToViewport(lF.position),
            WF = vF && pF.projectWorldPosToViewport([lF.position[0], lF.position[1] - 1, lF.position[2]]);
          gF.waypoint = {
            ...pF.projectWorldPosToScreenPos(lF.position),
            text: vF,
            nearness: oF * oF * (3 - 2 * oF),
            blockHeight: vF && WF ? WF.y - vF.y : null,
            name: this.translateCached(lF.nameKey),
            nameKey: lF.nameKey,
            markerIcon: lF.questMarkerIcon ? nj[lF.questMarkerIcon] : "quest",
            popupToken: (null === sF || void 0 === sF ? void 0 : sF.waypointNameKey) === lF.nameKey ? sF.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(HF)),
            hint: "search" === lF.questMarkerIcon && Math.hypot(lF.position[0] - FF[0], lF.position[2] - FF[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = gF, this.display.render(gF)
      }
      dispose() {
        this.xl = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Aj = "skyblockSkillsView";
    class Uj extends KF {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          pF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF => FF,
          HF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          oF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF => FF;
        super(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = jF, this.translate = pF, this.locale = HF, this.itemName = oF, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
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
      setTranslator(FF, jF, pF) {
        this.translate = FF, jF !== this.locale && (this.numberFormat = new Intl.NumberFormat(jF)), this.locale = jF, this.itemName = pF, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(FF) {
        let jF = this.skillText.get(FF);
        return jF || (jF = {
          label: this.translate(`skyblockGame:${FF}`),
          description: this.translate(`skyblockGame:${FF}Description`)
        }, this.skillText.set(FF, jF)), jF
      }
      sources(FF) {
        if ("mining" === FF || "fishing" === FF) return this.buildSources(FF);
        let jF = this.sourceText.get(FF);
        return jF || (jF = this.buildSources(FF), this.sourceText.set(FF, jF)), jF
      }
      buildSources(FF) {
        const jF = this.translate;
        return "exploration" === FF ? [jF("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), jF("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === FF ? [jF("skyblockGame:logSource", {
          xp: this.number(qj["Maple Log"])
        })] : "combat" === FF ? [jF("skyblockGame:creatureKillSource"), jF("skyblockGame:noEnvironmentalXp")] : "farming" === FF ? [jF("skyblockGame:cropSource", {
          xp: this.number(lj["Wheat|FreshlyGrown"])
        }), jF("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), jF("skyblockGame:noYoungCropXp")] : Object.entries("mining" === FF ? ij : sj).map((FF => {
          let [pF, HF] = FF;
          return jF("skyblockGame:itemXpSource", {
            item: this.itemName(pF),
            xp: this.number(HF)
          })
        }))
      }
      number(FF) {
        return this.numberFormat.format(FF)
      }
      benefit(FF, jF) {
        const pF = oj(FF, jF);
        return this.translate(pF.translationKey, {
          bonus: this.number(pF.percent)
        })
      }
      Qq(FF) {
        if (!this.xl) {
          if ("snapshot" === FF.kind) this.progress = FF.progress, this.pending.clear(), this.recent = null;
          else if ("award" === FF.kind && this.progress) {
            const {
              award: jF
            } = FF;
            this.progress = {
              ...this.progress,
              [jF.skill]: jF.after
            };
            for (const [FF, HF] of this.pending) HF.skill === jF.skill && this.pending.delete(FF);
            const pF = jF.after.level > jF.before.level;
            this.recordGain(jF.skill, jF.amount, pF ? ++this.nextLevelUpToken : null), pF && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: jF.skill,
              beforeLevel: jF.before.level,
              level: jF.after.level
            })
          } else {
            if ("rejectBlock" === FF.kind) return void this.rejectBlock(FF.position);
            if ("open" === FF.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(FF, jF, pF) {
        if (!this.progress || this.xl || pF) return;
        const HF = function(FF, jF) {
          const pF = FF.split("|")[0];
          return "Air" === jF || jF === `Barkless ${FF}` ? Object.hasOwn(qj, pF) ? {
            skill: "foraging",
            amount: qj[pF]
          } : "Air" !== jF ? null : Object.hasOwn(ij, FF) ? {
            skill: "mining",
            amount: ij[FF]
          } : Kj(FF) ? {
            skill: "farming",
            amount: 10
          } : Cj(FF) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(lj, FF) ? {
            skill: "farming",
            amount: lj[FF]
          } : Object.hasOwn(VF, FF) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(jF, "Air");
        if (!HF) return;
        const oF = FF.join(",");
        if (this.pending.has(oF)) return;
        const vF = this.predictedProgress(HF.skill).totalXp + HF.amount;
        Number.isSafeInteger(vF) && (this.pending.set(oF, {
          ...HF,
          expires: this.now() + 2e3
        }), this.recordGain(HF.skill, 0), this.emit())
      }
      rejectBlock(FF) {
        this.pending.delete(FF.join(",")) && this.emit()
      }
      Mq() {
        if (this.xl) return;
        let FF = !1;
        for (const [jF, pF] of this.pending) pF.expires <= this.now() && (this.pending.delete(jF), FF = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, FF = !0), FF && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(FF, jF) {
        var pF, HF;
        let oF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const vF = (null === (pF = this.recent) || void 0 === pF ? void 0 : pF.skill) === FF && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          WF = (null === (HF = this.recent) || void 0 === HF ? void 0 : HF.skill) === FF && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: FF,
          confirmed: vF + jF,
          expires: this.now() + 3e3,
          levelUpToken: null !== oF && void 0 !== oF ? oF : WF
        }
      }
      pendingXp(FF) {
        let jF = 0;
        for (const pF of this.pending.values()) pF.skill === FF && (jF += pF.amount);
        return jF
      }
      predictedProgress(FF) {
        const jF = this.progress[FF],
          pF = this.pendingXp(FF);
        return pF ? Wj(jF.totalXp + pF, FF) : jF
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var FF, jF, pF;
        const HF = this.progress ? cF.map((FF => {
            const jF = this.predictedProgress(FF);
            return {
              ...this.text(FF),
              icon: Zj[FF],
              benefit: this.benefit(FF, jF.level),
              sources: this.sources(FF),
              id: FF,
              selected: FF === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(jF.level)
              }),
              xp: null === jF.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(jF.xpIntoLevel),
                target: this.number(jF.xpForNextLevel)
              }),
              percent: null === jF.xpForNextLevel ? 100 : Math.min(100, jF.xpIntoLevel / jF.xpForNextLevel * 100)
            }
          })) : [],
          oF = HF.find((FF => {
            var jF;
            return FF.id === (null === (jF = this.recent) || void 0 === jF ? void 0 : jF.skill)
          })),
          vF = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: HF,
          detail: null !== (FF = HF.find((FF => FF.selected))) && void 0 !== FF ? FF : null,
          overallLevel: this.progress ? cF.reduce(((FF, jF) => FF + this.predictedProgress(jF).level), 0) : null,
          hud: oF && vF > 0 ? {
            skill: oF,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(vF)
            }),
            levelUpToken: null !== (jF = null === (pF = this.recent) || void 0 === pF ? void 0 : pF.levelUpToken) && void 0 !== jF ? jF : null,
            colour: Jj(oF.id)
          } : null
        }
      }
    }
    const ej = Math.max(1600, 600, 950) + 400,
      Gj = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Sj = "skyblockQuestsView",
      wj = "skyblockQuestNotificationView";
    class cj extends KF {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          WF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(FF, HF, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = jF, this.translate = pF, this.now = oF, this.locale = vF, this.publishNotification = WF, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var FF, jF;
          this.selected = null !== (FF = null === (jF = this.authoritative) || void 0 === jF ? void 0 : jF.trackedQuestId) && void 0 !== FF ? FF : null, this.show()
        }, this.select = FF => {
          this.selected = FF, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const FF = this.snapshot.detail;
          !this.xl && null !== FF && void 0 !== FF && FF.canTrack && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = this.now() + 2500, this.waitingForTrack = !0, this.requestTracking(FF.id), this.emit())
        }, this.viewDialogue = () => {
          const FF = this.snapshot.detail;
          var jF;
          FF && (null === (jF = this.onViewDialogue) || void 0 === jF || jF.call(this, FF.id))
        }, this.notifications = new Dj(oF, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var FF, jF;
        return null !== (FF = null === (jF = this.authoritative) || void 0 === jF ? void 0 : jF.trackedQuestId) && void 0 !== FF ? FF : null
      }
      notify(FF) {
        !this.xl && this.notifications.enqueue(FF) && this.emitNotification()
      }
      setNotificationsHeld(FF) {
        (this.notifications.setHeld(FF) || FF) && this.emitNotification()
      }
      Mq() {
        var FF, jF;
        if (this.xl) return;
        this.notifications.Mq() && this.emitNotification();
        let pF = !1;
        this.trackAvailableAt && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = 0, this.waitingForTrack = !1, pF = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, pF = !0);
        const HF = uj(this.authoritative);
        null !== HF && void 0 !== HF && null !== (FF = HF.questClock) && void 0 !== FF && FF.running && this.clockText(HF) !== (null === (jF = this.snapshot.tracked) || void 0 === jF ? void 0 : jF.clock) && (pF = !0), pF && this.emit()
      }
      setTranslator(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = FF, this.locale = jF, this.emitNotification(), this.emit()
      }
      Qq(FF) {
        if (!this.xl)
          if ("completion" === FF.kind) this.notify(FF.questCompletion);
          else if ("landmark" === FF.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: FF.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === FF.kind) {
          var jF, pF, HF;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: FF.npcNoteTitleKey,
            textKey: FF.npcNoteTextKey,
            params: null !== (jF = FF.npcNoteParams) && void 0 !== jF ? jF : {},
            nameKeys: null !== (pF = FF.npcNoteNameKeys) && void 0 !== pF ? pF : {},
            iconItem: null !== (HF = FF.npcNoteIconItem) && void 0 !== HF ? HF : null
          })
        } else if ("open" === FF.kind) this.show();
        else if ("guidance" === FF.kind) this.waypoint = FF.waypoint, this.compassTarget = FF.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === FF.kind) {
          this.authoritative = FF.snapshot, this.notifications.Mq() && this.emitNotification(), this.receivedAt = this.now(), this.waitingForTrack = !1;
          const jF = this.trackedStepPulse;
          this.updateTrackedStepPulse(FF.snapshot), this.emit(), this.trackedStepPulse > jF && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.xl || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var FF;
        return null !== (FF = this.translateWithIcons) && void 0 !== FF ? FF : this.translate
      }
      clockText(FF) {
        const jF = FF.questClock;
        if (!jF) return null;
        const pF = jF.elapsedMs + (jF.running ? this.now() - this.receivedAt : 0);
        return void 0 === jF.countdownFromMs ? TF(pF, !1) : TF(1e3 * Math.ceil(Math.max(0, jF.countdownFromMs - pF) / 1e3), !1)
      }
      updateTrackedStepPulse(FF) {
        var jF, pF, HF;
        const oF = uj(FF);
        if (!oF) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const vF = FF => oF.subquests.filter((jF => FF(jF.status))).map((FF => FF.id)),
          WF = vF((FF => "completed" === FF || "skipped" === FF)),
          tF = vF((FF => "locked" !== FF)),
          KF = (null === (jF = this.trackedSteps) || void 0 === jF ? void 0 : jF.questId) === oF.id && oF.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (KF) {
          const FF = WF.filter((FF => !KF.finished.has(FF))),
            jF = vF((FF => "active" === FF || "ready" === FF)).filter((FF => !KF.unlocked.has(FF)));
          FF.length > 0 && this.trackedStepPulse++, (FF.length > 0 || jF.length > 0) && (this.trackedChange = {
            finished: new Set(FF),
            unlocked: new Set(jF),
            expiresAt: this.now() + ej
          })
        } else {
          var zF;
          this.trackedStepPulse = (null === (zF = this.trackedSteps) || void 0 === zF ? void 0 : zF.questId) === oF.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: oF.id,
          progress: oF.progress,
          finished: new Set([...null !== (pF = null === KF || void 0 === KF ? void 0 : KF.finished) && void 0 !== pF ? pF : [], ...WF]),
          unlocked: new Set([...null !== (HF = null === KF || void 0 === KF ? void 0 : KF.unlocked) && void 0 !== HF ? HF : [], ...tF])
        }
      }
      entry(FF, jF) {
        var pF, HF;
        const oF = FF.id === (null === (pF = this.authoritative) || void 0 === pF ? void 0 : pF.trackedQuestId),
          vF = this.now() < this.trackAvailableAt,
          WF = this.questTextTranslator(),
          tF = FF.subquests.map((jF => {
            var pF, HF, vF, tF, KF, zF;
            const CF = null !== (pF = jF.handInNpcName) && void 0 !== pF ? pF : FF.giverName,
              qF = this.translate("skyblockGame:progress", {
                current: jF.progress.toLocaleString(this.locale),
                target: jF.target.toLocaleString(this.locale)
              }),
              gF = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: CF ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [jF.status],
              iF = "active" === jF.status || "ready" === jF.status;
            return {
              id: jF.id,
              name: Rj(WF, jF.nameKey, jF.nameParams),
              description: Rj(WF, jF.descriptionKey, jF.descriptionParams),
              progress: qF,
              status: jF.status,
              statusLabel: gF ? this.translate(gF, {
                npc: CF
              }) : qF,
              iconItem: iF && null !== (HF = jF.questIconItem) && void 0 !== HF ? HF : null,
              barPercent: "active" === jF.status && jF.showsProgressBar ? Math.min(100, 100 * jF.progress / jF.target) : null,
              justFinished: oF && null !== (vF = null === (tF = this.trackedChange) || void 0 === tF ? void 0 : tF.finished.has(jF.id)) && void 0 !== vF && vF,
              justUnlocked: oF && null !== (KF = null === (zF = this.trackedChange) || void 0 === zF ? void 0 : zF.unlocked.has(jF.id)) && void 0 !== KF && KF
            }
          }));
        return {
          id: FF.id,
          name: Rj(WF, FF.nameKey, FF.nameParams),
          description: Rj(WF, FF.descriptionKey, FF.descriptionParams),
          progress: jF ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: FF.progress.toLocaleString(this.locale),
            target: FF.target.toLocaleString(this.locale)
          }),
          completed: jF,
          tracked: oF,
          selected: FF.id === this.selected,
          canTrack: !jF && !oF && !vF,
          trackLabel: this.translate(oF ? "skyblockGame:trackingQuest" : this.waitingForTrack ? "skyblockGame:updating" : vF ? "skyblockGame:pleaseWait" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== FF.id,
          subquests: tF,
          focusStep: null !== (HF = tF.find((FF => null !== FF.barPercent))) && void 0 !== HF ? HF : null,
          clock: this.clockText(FF)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var FF, jF, pF, HF, oF, vF, WF, tF, KF, zF;
        const CF = [...null !== (FF = null === (jF = this.authoritative) || void 0 === jF ? void 0 : jF.active) && void 0 !== FF ? FF : [], ...null !== (pF = null === (HF = this.authoritative) || void 0 === HF ? void 0 : HF.completed) && void 0 !== pF ? pF : []];
        var qF, gF, iF, lF;
        CF.some((FF => FF.id === this.selected)) || (this.selected = null !== (qF = null !== (gF = null === (iF = this.authoritative) || void 0 === iF ? void 0 : iF.trackedQuestId) && void 0 !== gF ? gF : null === (lF = CF[0]) || void 0 === lF ? void 0 : lF.id) && void 0 !== qF ? qF : null);
        const sF = null !== (oF = null === (vF = this.authoritative) || void 0 === vF ? void 0 : vF.active.map((FF => this.entry(FF, !1)))) && void 0 !== oF ? oF : [];
        sF.sort(((FF, jF) => Number(jF.tracked) - Number(FF.tracked)));
        const ZF = null !== (WF = null === (tF = this.authoritative) || void 0 === tF ? void 0 : tF.completed.map((FF => this.entry(FF, !0)))) && void 0 !== WF ? WF : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: sF,
          completed: ZF,
          completedExpanded: this.completedExpanded,
          detail: null !== (KF = [...sF, ...ZF].find((FF => FF.selected))) && void 0 !== KF ? KF : null,
          tracked: null !== (zF = sF.find((FF => FF.tracked))) && void 0 !== zF ? zF : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function uj(FF) {
      var jF;
      return null !== (jF = null === FF || void 0 === FF ? void 0 : FF.active.find((jF => jF.id === FF.trackedQuestId))) && void 0 !== jF ? jF : null
    }
    const rj = "skyblockDungeonsView";
    class kj extends KF {
      constructor(FF, jF) {
        let pF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          HF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = jF, this.locale = pF, this.requestEnter = HF, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            jF = null === FF || void 0 === FF ? void 0 : FF.difficulties[this.pageIndex];
          void 0 !== jF && null !== jF.unlockedBoss && (this.close(), this.requestEnter(FF.id, jF.difficulty))
        }
      }
      setTranslator(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = FF, this.locale = jF, this.emit()
      }
      Qq(FF) {
        var jF, pF;
        if (!this.xl) return "open" === FF.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== FF.kind ? "snapshot" === FF.kind && (this.authoritative = FF.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (jF = null === (pF = this.pickerEntry()) || void 0 === pF ? void 0 : pF.difficulties.length) && void 0 !== jF ? jF : 1) - 1)), null === FF.snapshot && this.open ? this.close() : this.emit()) : this.choose(FF.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(FF) {
        var jF;
        const pF = null === (jF = this.authoritative) || void 0 === jF ? void 0 : jF.dungeons.find((jF => jF.id === FF));
        void 0 !== pF ? this.open && this.pickerDungeonId === FF || (this.pickerDungeonId = FF, this.pageIndex = Math.max(0, pF.difficulties.findLastIndex((FF => null !== FF.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${FF}`)
      }
      turnTo(FF) {
        var jF, pF;
        const HF = null !== (jF = null === (pF = this.pickerEntry()) || void 0 === pF ? void 0 : pF.difficulties.length) && void 0 !== jF ? jF : 0;
        FF < 0 || FF >= HF || FF === this.pageIndex || (this.pageIndex = FF, this.emit())
      }
      pickerEntry() {
        var FF, jF;
        return null !== (FF = null === (jF = this.authoritative) || void 0 === jF ? void 0 : jF.dungeons.find((FF => FF.id === this.pickerDungeonId))) && void 0 !== FF ? FF : null
      }
      difficulty(FF) {
        const jF = FF.completions > 0,
          pF = null === FF.bestMs ? null : TF(FF.bestMs);
        return {
          difficulty: FF.difficulty,
          label: this.translate(IF[FF.difficulty]),
          colour: MF[FF.difficulty],
          beaten: jF,
          bestTime: pF,
          completions: FF.completions,
          summary: jF ? [null === pF ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: pF
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: FF.completions.toLocaleString(this.locale)
          })].filter((FF => null !== FF)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(FF) {
        const jF = FF.difficulties.map((FF => this.difficulty(FF))),
          pF = jF.filter((FF => FF.beaten)).length;
        return {
          id: FF.id,
          name: this.translate(FF.nameKey),
          selected: FF.id === this.selected,
          beatenSummary: `${pF} / ${jF.length}`,
          difficulties: jF
        }
      }
      picker() {
        const FF = this.pickerEntry();
        if (null === FF || 0 === FF.difficulties.length) return null;
        const jF = FF.difficulties.map(((jF, pF) => {
          var HF, oF, vF, WF;
          const tF = jF.unlockedBoss,
            KF = null === tF ? this.lockedHint(FF, pF) : null;
          return {
            ...this.difficulty(jF),
            unlocked: null !== tF,
            bossName: null === tF ? null : this.translate(tF.bossNameKey),
            bossMobType: null !== (HF = null === tF || void 0 === tF ? void 0 : tF.bossMobType) && void 0 !== HF ? HF : null,
            bossMobVariation: null !== (oF = null === tF || void 0 === tF ? void 0 : tF.bossMobVariation) && void 0 !== oF ? oF : null,
            lockedHint: null !== (vF = null === KF || void 0 === KF ? void 0 : KF.text) && void 0 !== vF ? vF : null,
            lockedHintHighlight: null !== (WF = null === KF || void 0 === KF ? void 0 : KF.highlight) && void 0 !== WF ? WF : null,
            current: pF === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(FF.nameKey),
          pages: jF,
          page: jF[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < jF.length - 1
        }
      }
      lockedHint(FF, jF) {
        var pF, HF, oF;
        if (0 === jF && "number" === typeof FF.combatLevelLock) {
          const jF = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: FF.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: jF,
            colour: Jj("combat"),
            icon: Zj.combat
          })
        }
        const vF = null !== (pF = null === (HF = this.authoritative) || void 0 === HF ? void 0 : HF.dungeons) && void 0 !== pF ? pF : [],
          WF = jF > 0 ? FF : null !== (oF = vF[vF.indexOf(FF) - 1]) && void 0 !== oF ? oF : null,
          tF = jF > 0 ? FF.difficulties[jF - 1] : null === WF || void 0 === WF ? void 0 : WF.difficulties[0];
        if (null === WF || void 0 === tF) return null;
        const KF = this.translate(WF.nameKey);
        if (null === tF.unlockedBoss) return WF === FF ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, tF.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: KF
        }, tF.difficulty);
        const zF = this.translate(tF.unlockedBoss.bossNameKey);
        return WF === FF ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: zF
        }, tF.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: zF,
            dungeon: KF
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(FF, jF, pF) {
        return this.hintHighlighting(FF, jF, "difficulty", {
          name: this.translate(IF[pF]),
          colour: MF[pF],
          icon: null
        })
      }
      hintHighlighting(FF, jF, pF, HF) {
        let {
          name: oF,
          colour: vF,
          icon: WF
        } = HF;
        const tF = this.translate(FF, {
          ...jF,
          [pF]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(FF, {
            ...jF,
            [pF]: oF
          }),
          highlight: 2 === tF.length ? {
            before: tF[0],
            name: oF,
            after: tF[1],
            colour: vF,
            icon: WF
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var FF, jF, pF;
        const HF = null !== (FF = null === (jF = this.authoritative) || void 0 === jF ? void 0 : jF.dungeons) && void 0 !== FF ? FF : [];
        var oF, vF;
        HF.some((FF => FF.id === this.selected)) || (this.selected = null !== (oF = null === (vF = HF[0]) || void 0 === vF ? void 0 : vF.id) && void 0 !== oF ? oF : null);
        const WF = HF.map((FF => this.entry(FF)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: WF,
          detail: null !== (pF = WF.find((FF => FF.selected))) && void 0 !== pF ? pF : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const Pj = ["mining", "farming", "foraging", "fishing", "combat"],
      Nj = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Fp = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function jp() {
      for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
      return jF.map(((FF, jF) => ({
        amount: FF,
        coins: Nj[jF],
        xp: Fp[jF]
      })))
    }
    const pp = jp(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Hp = jp(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      op = jp(50, 100, 250, 500, 1e3, 2500, 5e3),
      vp = jp(25, 50, 100, 250, 500, 1e3),
      Wp = jp(10, 25, 50, 100, 250, 500, 1e3),
      tp = jp(1, 5, 10, 25, 50);

    function Kp(FF, jF) {
      return {
        id: FF,
        category: "fishing",
        item: jF,
        drops: [jF],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wp
      }
    }
    const zp = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Hp
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: op
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: op
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: vp
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: vp
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Hp
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: pp
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: pp
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: pp
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: op
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Hp
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Hp
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Hp
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: op
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: op
      }, Kp("wheatfish", "Wheatfish"), Kp("darter", "Darter"), Kp("sunset_minnow", "Sunset Minnow"), Kp("root_flounder", "Root Flounder"), Kp("greenfin_loach", "Greenfin Loach"), Kp("red_strongfish", "Red Strongfish"), Kp("green_strongfish", "Green Strongfish"), Kp("boomerang_fish", "Boomerang Fish"), Kp("seahorse", "Seahorse"), Kp("spined_stickleback", "Spined Stickleback"), Kp("moon_strongfish", "Moon Strongfish"), Kp("boulder_bass", "Boulder Bass"), Kp("grass_snapper", "Grass Snapper"), Kp("crystal_wheatfish", "Crystalized Wheatfish", tp), Kp("moonstone_pupfish", "Moonstone Pupfish", tp), Kp("reedglass_minnow", "Reedglass Minnow"), Kp("mangrove_herring", "Mangrove Herring"), Kp("mudline_perch", "Mudline Perch"), Kp("coastal_mullet", "Coastal Mullet"), Kp("reef_sardine", "Reef Sardine"), Kp("root_perch", "Root Perch"), Kp("driftwood_catfish", "Driftwood Catfish"), Kp("aether_minnow", "Aether Minnow"), Kp("needlefish", "Tri-Pointed Needlefish"), Kp("threadfin_bream", "Threadfin Bream"), Kp("mudbelly_tilapia", "Mudbelly Tilapia"), Kp("rotslab_eel", "Rotslab Eel"), Kp("polarflash_electron", "Polarflash Electron"), Kp("mireback_carp", "Mireback Carp"), Kp("blackwater_bream", "Blackwater Bream"), Kp("stone_grouper", "Stone Grouper"), Kp("shadeback_ray", "Shadeback Ray"), Kp("glacial_silverfish", "Glacial Silverfish"), Kp("hatchetfish", "Hatchetfish"), Kp("moonlit_boomerang", "Moonlit Boomerang Fish"), Kp("murkborne_ray", "Murkborne Ray"), Kp("bamboo_catfish", "Bamboo Catfish"), Kp("mossback_arapaima", "Mossback Arapaima"), Kp("murk_stingray", "Murk Stingray"), Kp("channel_sawfish", "Channel Sawfish"), Kp("boned_sturgeon", "Boned Sturgeon"), Kp("oarfish", "Oarfish"), Kp("snakehead", "Snakehead", tp), Kp("eldertide_leviathan", "Eldertide Leviathan", tp), Kp("pithead", "Pithead"), Kp("electric_eel", "Electric Eel"), Kp("shadow_darter", "Shadow Darter"), Kp("abyss_carp", "Abyss Carp"), Kp("nomai_moray", "Nomai Moray"), Kp("silver_dragonfish", "Silver Dragonfish"), Kp("giant_moray", "Giant Moray"), Kp("coelacanth", "Coelacanth", tp), Kp("frost_herring", "Frost Herring"), Kp("permafrost_halibut", "Permafrost Halibut"), Kp("glacial_lanternfish", "Glacial Lanternfish"), Kp("frozen_grenadier", "Frozen Grenadier"), Kp("blackfin_icefish", "Blackfin Icefish"), Kp("moonfish", "Moonfish"), Kp("alpha_strongfish", "Alpha Moon Strongfish"), Kp("deep_lanternfish", "Deepwater Lanternfish", tp), Kp("pearlescent_moonfish", "Pearlescent Moonfish", tp), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Hp
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: vp
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: vp
      }],
      Cp = (new Map(zp.map((FF => [FF.id, FF]))), new Map),
      qp = new Map;
    for (const nt of zp) {
      for (const [FF, jF] of Object.entries(null !== (gp = nt.blocks) && void 0 !== gp ? gp : {})) {
        var gp;
        Cp.set(FF, {
          collection: nt,
          amount: jF
        })
      }
      for (const FF of null !== (ip = nt.drops) && void 0 !== ip ? ip : []) {
        var ip;
        qp.set(FF, nt)
      }
    }

    function lp(FF, jF) {
      let pF = 0;
      for (; pF < FF.tiers.length && jF >= FF.tiers[pF].amount;) pF++;
      return pF
    }
    const sp = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Zp(FF) {
      return sp[FF - 1]
    }
    const yp = "skyblockCollectionsView";
    class Jp extends KF {
      constructor(FF, jF) {
        let pF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          HF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF => FF;
        super(FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = jF, this.locale = pF, this.itemName = HF, this.counts = null, this.category = "mining", this.selected = zp[0].id, this.snapshot = {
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
      setTranslator(FF, jF, pF) {
        this.translate = FF, this.locale = jF, this.itemName = pF, this.emit()
      }
      Qq(FF) {
        if (!this.xl)
          if ("collOpen" !== FF.kind) {
            (FF.collFull || null === this.counts) && (this.counts = new Map);
            for (const [jF, pF] of FF.collCounts) this.counts.set(jF, pF);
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
        const jF = this.inCategory(this.category).map((FF => this.collectionView(FF))),
          pF = zp.reduce(((FF, jF) => FF + this.tierOf(jF)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: Pj.map((FF => this.categoryView(FF))),
          collections: jF,
          detail: null !== (FF = jF.find((FF => FF.selected))) && void 0 !== FF ? FF : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(pF)
          })
        }
      }
      categoryView(FF) {
        const jF = this.inCategory(FF),
          pF = jF.reduce(((FF, jF) => FF + this.tierOf(jF)), 0),
          HF = jF.reduce(((FF, jF) => FF + jF.tiers.length), 0);
        return {
          id: FF,
          label: this.translate(`skyblockGame:${FF}`),
          icon: Zj[FF],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(pF),
            target: this.number(HF)
          }),
          selected: FF === this.category
        }
      }
      collectionView(FF) {
        var jF, pF;
        const HF = null !== (jF = this.counts.get(FF.id)) && void 0 !== jF ? jF : 0,
          oF = lp(FF, HF),
          vF = null !== (pF = FF.tiers[oF]) && void 0 !== pF ? pF : null,
          WF = 0 === oF ? 0 : FF.tiers[oF - 1].amount;
        return {
          id: FF.id,
          name: this.itemName(FF.item),
          icon: FF.item,
          selected: FF.id === this.selected,
          locked: 0 === HF,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(HF)
          }),
          tier: 0 === oF ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(oF),
          percent: null === vF ? 100 : Math.min(100, (HF - WF) / (vF.amount - WF) * 100),
          progress: null === vF ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(HF),
            target: this.number(vF.amount)
          }),
          nextReward: null === vF ? null : this.reward(FF, vF.coins, vF.xp)
        }
      }
      reward(FF, jF, pF) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(jF),
          xp: this.number(pF),
          skill: this.translate(`skyblockGame:${FF.category}`)
        })
      }
      tierLabel(FF) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Zp(FF)
        })
      }
      tierOf(FF) {
        var jF;
        return lp(FF, null !== (jF = this.counts.get(FF.id)) && void 0 !== jF ? jF : 0)
      }
      inCategory(FF) {
        return zp.filter((jF => jF.category === FF))
      }
      number(FF) {
        return FF.toLocaleString(this.locale)
      }
    }
    const Rp = "skyblockPortalTransitView",
      Dp = "skyblockPortalArrival";
    class hp {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.Hq = FF, this.storage = jF, this.now = pF, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Qq(FF) {
        const jF = {
          zoneNameKey: FF.transitZoneNameKey,
          variation: FF.transitZoneVariation,
          colour: FF.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Dp, jF), this.show("departure", jF.zoneNameKey, jF.colour, FF.transitDurationMs, FF.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Dp)
        }))
      }
      resumeArrival(FF) {
        const jF = this.storage.getItem(Dp);
        this.storage.removeItem(Dp), null === jF || jF.variation !== FF || this.now() - jF.departedAt > 3e4 || this.show("arrival", jF.zoneNameKey, jF.colour, 3200, 2e4)
      }
      finishArrival(FF) {
        var jF;
        "arrival" === (null === (jF = this.view) || void 0 === jF ? void 0 : jF.phase) && this.view.token === FF && (this.clearTimer(), this.view = null, this.Hq(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(FF, jF, pF, HF, oF, vF) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: FF,
          zoneNameKey: jF,
          colour: pF,
          durationMs: HF
        }, this.Hq(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.Hq(null), null === vF || void 0 === vF || vF()
        }), oF)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const bp = "skyblockDailyRewardView",
      Op = "skyblockDailyRewardCoin";
    class Yp {
      constructor(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          KF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.Hq = FF, this.isBusy = jF, this.holdQuestPopups = pF, this.onHeldCoinsChanged = HF, this.onCoinLanded = oF, this.onStarted = vF, this.onFinished = WF, this.onItemLanded = tF, this.now = KF, this.dz = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var FF, jF;
        return null !== (FF = null === (jF = this.playing) || void 0 === jF ? void 0 : jF.view) && void 0 !== FF ? FF : null
      }
      getHeldCoins() {
        var FF, jF;
        let pF = 0;
        for (const HF of this.dz) pF += HF.coins;
        return pF - (null !== (FF = null === (jF = this.playing) || void 0 === jF ? void 0 : jF.released) && void 0 !== FF ? FF : 0)
      }
      Qq(FF) {
        "dailyRewardClaimed" !== FF.kind ? (this.queue.push(FF), this.Mq()) : this.dz.push({
          coins: FF.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Mq() {
        const FF = this.now();
        if (null === this.playing) return this.releaseUnshown(FF), void this.startNext(FF);
        const jF = this.playing,
          pF = FF - jF.startedAt,
          HF = jF.view.flyingCoins,
          oF = function(FF, jF) {
            let pF = 0;
            for (; pF < jF && Qp(pF, jF) <= FF;) pF++;
            return pF
          }(pF, HF);
        if (oF !== jF.landed) {
          for (let FF = oF - jF.landed > 2 ? oF - 1 : jF.landed; FF < oF; FF++) this.onCoinLanded(FF, HF);
          jF.landed = oF, jF.released = Math.round(jF.view.coins * oF / HF), this.onHeldCoinsChanged()
        }
        for (; jF.itemsLanded < jF.view.items.length && 2e3 + 160 * jF.itemsLanded + 630 <= pF;) this.onItemLanded(jF.itemsLanded), jF.itemsLanded++;
        pF >= jF.view.durationMs && (this.finish(), this.startNext(FF))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.dz = [], this.Hq(null)
      }
      startNext(FF) {
        if (0 === this.queue.length || this.isBusy()) return;
        const jF = this.queue.shift();
        this.token++;
        const pF = {
          token: this.token,
          day: jF.dailyRewardDay,
          coins: jF.dailyRewardCoins,
          items: jF.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: jF.dailyRewardDay === XF ? 24 : 14
        };
        this.playing = {
          view: pF,
          startedAt: FF,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.Hq(pF), this.onStarted(pF)
      }
      finish() {
        this.dz.shift(), this.playing = null, this.holdQuestPopups(!1), this.Hq(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(FF) {
        if (this.queue.length > 0 || 0 === this.dz.length) return;
        const jF = this.dz.length;
        this.dz = this.dz.filter((jF => FF - jF.receivedAt < 6e4)), this.dz.length !== jF && this.onHeldCoinsChanged()
      }
    }

    function Xp(FF, jF) {
      return 450 + 715 * FF / (jF - 1)
    }

    function Qp(FF, jF) {
      return Xp(FF, jF) + 650
    }
    const mp = "skyblockMailboxView";
    class Ip {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.Hq = FF, this.isBusy = jF, this.onStarted = pF, this.now = HF, this.waiting = [], this.playing = null, this.token = 0, this.itemName = FF => FF
      }
      getSnapshot() {
        var FF, jF;
        return null !== (FF = null === (jF = this.playing) || void 0 === jF ? void 0 : jF.view) && void 0 !== FF ? FF : null
      }
      setItemName(FF) {
        this.itemName = FF
      }
      Qq(FF) {
        this.waiting.push(...FF.mailLetters), this.Mq()
      }
      Mq() {
        const FF = this.now();
        null !== this.playing && FF - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Hq(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(FF)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.Hq(null)
      }
      start(FF) {
        const jF = this.waiting.slice(0, 3);
        this.token++;
        const pF = {
          token: this.token,
          letters: jF.map((FF => this.toView(FF))),
          more: this.waiting.length - jF.length,
          durationMs: 4500 + 700 * jF.length
        };
        this.waiting = [], this.playing = {
          view: pF,
          startedAt: FF
        }, this.Hq(pF), this.onStarted(pF)
      }
      toView(FF) {
        return {
          coins: FF.mailCoins,
          items: FF.mailItems.map((FF => {
            var jF;
            return {
              itemName: FF.mailItemName,
              amount: FF.mailItemAmount,
              label: null !== (jF = FF.mailItemLabel) && void 0 !== jF ? jF : this.itemName(FF.mailItemName)
            }
          })),
          reasonKey: FF.mailReasonKey,
          reasonParams: FF.mailReasonParams
        }
      }
    }
    const Mp = "skyblockQuestGraphView",
      Tp = "skyblockDevQuestJump";

    function Lp(FF) {
      if (0 === FF.length) return "";
      const jF = [`M ${FF[0].x} ${FF[0].y}`];
      for (let HF = 1; HF < FF.length - 1; HF++) {
        const pF = FF[HF + 1];
        jF.push(`Q ${FF[HF].x} ${FF[HF].y} ${(FF[HF].x+pF.x)/2} ${(FF[HF].y+pF.y)/2}`)
      }
      const pF = FF[FF.length - 1];
      return jF.push(`L ${pF.x} ${pF.y}`), jF.join(" ")
    }

    function xp(FF, jF) {
      return FF < jF ? `${FF}|${jF}` : `${jF}|${FF}`
    }
    class fp extends KF {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(FF, pF, HF), this.translate = jF, this.requestJump = oF, this.requestArrive = vF, this.storage = WF, this.now = tF, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      Qq(FF) {
        if (!this.xl)
          if ("graph" !== FF.kind) {
            if ("jumping" === FF.kind) {
              const jF = {
                questId: FF.graphQuestId,
                variation: FF.graphVariation,
                completes: FF.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Tp, jF)
            }
          } else {
            const jF = ++this.graphCount;
            pF.e(135).then((() => pF(7725))).then((pF => {
              let {
                default: HF
              } = pF;
              this.xl || jF !== this.graphCount || (this.layout = function(FF, jF, pF) {
                var HF, oF;
                const vF = new FF.graphlib.Graph;
                vF.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), vF.setDefaultEdgeLabel((() => ({})));
                const WF = new Set;
                for (const CF of jF) WF.add(CF.graphQuestId), vF.setNode(CF.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const tF = pF.filter((FF => WF.has(FF.graphFromId) && WF.has(FF.graphToId) && FF.graphFromId !== FF.graphToId)),
                  KF = new Map;
                for (const CF of [...tF].sort(((FF, jF) => Number("awaits" === FF.graphEdgeKind) - Number("awaits" === jF.graphEdgeKind)))) {
                  const FF = xp(CF.graphFromId, CF.graphToId);
                  KF.has(FF) || (KF.set(FF, CF), vF.setEdge(CF.graphFromId, CF.graphToId))
                }
                FF.layout(vF);
                const zF = vF.graph();
                return {
                  width: Math.ceil(null !== (HF = zF.width) && void 0 !== HF ? HF : 0),
                  height: Math.ceil(null !== (oF = zF.height) && void 0 !== oF ? oF : 0),
                  nodes: jF.map((FF => {
                    var jF, pF;
                    const HF = vF.node(FF.graphQuestId);
                    return {
                      node: FF,
                      left: (null !== (jF = HF.x) && void 0 !== jF ? jF : 0) - 95,
                      top: (null !== (pF = HF.y) && void 0 !== pF ? pF : 0) - 26
                    }
                  })),
                  edges: tF.map((FF => {
                    var jF;
                    const pF = KF.get(xp(FF.graphFromId, FF.graphToId)),
                      HF = null !== (jF = vF.edge(pF.graphFromId, pF.graphToId).points) && void 0 !== jF ? jF : [];
                    return {
                      edge: FF,
                      key: `${FF.graphFromId}|${FF.graphToId}|${FF.graphEdgeKind}`,
                      path: Lp(pF.graphFromId === FF.graphFromId ? HF : [...HF].reverse())
                    }
                  })),
                  plans: new Map(jF.map((FF => [FF.graphQuestId, new Set([FF.graphQuestId, ...FF.graphPlanIds])])))
                }
              }(HF, FF.graphNodes, FF.graphEdges), this.show())
            })).catch((FF => {
              console.error("The quest graph could not be laid out", FF)
            }))
          }
      }
      resumeJump(FF) {
        const jF = this.storage.getItem(Tp);
        this.storage.removeItem(Tp), null === jF || jF.variation !== FF || this.now() - jF.departedAt > 6e4 || this.requestArrive(jF.questId, jF.completes)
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
        var FF, jF;
        return null !== (FF = null === this.hoveredId || null === (jF = this.layout) || void 0 === jF ? void 0 : jF.plans.get(this.hoveredId)) && void 0 !== FF ? FF : new Set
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
        const jF = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: FF.width,
          height: FF.height,
          nodes: FF.nodes.map((FF => {
            let {
              node: pF,
              left: HF,
              top: oF
            } = FF;
            return {
              id: pF.graphQuestId,
              name: this.translate(pF.graphNameKey),
              detail: null === pF.graphGiverName ? pF.graphZoneId : `${pF.graphGiverName} \xb7 ${pF.graphZoneId}`,
              state: pF.graphState,
              left: HF,
              top: oF,
              inPlan: jF.has(pF.graphQuestId),
              hovered: pF.graphQuestId === this.hoveredId
            }
          })),
          edges: FF.edges.map((FF => {
            let {
              edge: pF,
              key: HF,
              path: oF
            } = FF;
            return {
              key: HF,
              kind: pF.graphEdgeKind,
              path: oF,
              inPlan: jF.has(pF.graphFromId) && jF.has(pF.graphToId)
            }
          })),
          planning: jF.size > 0
        }
      }
    }
    var ap = pF(39384);
    const Vp = 250,
      Ep = 2150,
      dp = -2.8,
      np = 2.2,
      Bp = -27,
      Ap = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Up = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      ep = Math.round(50 + 1e3 * (Up.delay + Up.period / 2)),
      Gp = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Sp = Array.from({
        length: 26
      }, ((FF, jF) => {
        const pF = 2.39996 * jF,
          HF = .5 + .618034 * jF % 1 * .23,
          oF = jF % 3 !== 2;
        return {
          rune: oF ? Gp[7 * jF % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(pF)*HF).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(pF)*HF).toFixed(3)})`,
            "--spin": 40 * (jF % 5 - 2) + "deg",
            "--size": (oF ? 1 + jF % 4 * .2 : .3 + jF % 2 * .15) + "rem",
            "--duration": `${(1.8+7*jF%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*jF%3).toFixed(2)}s`
          }
        }
      }));

    function wp(FF, jF) {
      return Array.from({
        length: 30 + 3 * FF + (jF ? 10 : 0)
      }, ((FF, jF) => {
        const pF = jF < 4,
          HF = pF ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          oF = pF ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          vF = pF ? 2.2 : .6 + Math.random(),
          WF = pF ? .3 : Math.random() < .5 ? .16 : .24,
          tF = pF ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": HF,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${oF.toFixed(2)}rem`,
          "--length": `${vF.toFixed(2)}rem`,
          "--width": `${WF}rem`,
          "--duration": `${Math.round(tF)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function cp(FF) {
      let {
        zeta: jF,
        period: pF
      } = FF;
      const HF = 2 * Math.PI / pF;
      return {
        w: HF,
        decay: jF * HF / Math.sqrt(1 - jF * jF)
      }
    }
    let rp = !1;

    function kp() {
      if (rp) return;
      rp = !0;
      const FF = document.createElement("style");
      FF.textContent = function() {
        const FF = cp(Ap),
          jF = cp(Up),
          pF = jF => Math.exp(-FF.decay * jF) * Math.sin(FF.w * jF),
          HF = pF(Math.atan(FF.w / FF.decay) / FF.w),
          oF = .25,
          vF = 2.15,
          WF = Math.round(215),
          tF = [];
        for (let KF = 0; KF <= WF; KF++) {
          const FF = KF / WF * vF;
          let zF = Math.sin(Math.min(FF, oF) / oF * Math.PI / 2) ** 2,
            CF = 0,
            qF = 1,
            gF = 1 - .2 * zF,
            iF = 1;
          if (FF >= oF) {
            const WF = FF - oF,
              tF = Math.max(0, WF - .05);
            zF = Math.exp(-tF / .05), CF = pF(tF + Ap.lead * (1 - Math.exp(-tF / Ap.rush))) / HF;
            const KF = tF - Up.delay,
              lF = KF <= 0 ? 0 : 1 - Math.exp(-jF.decay * KF) * (Math.cos(jF.w * KF) + jF.decay / jF.w * Math.sin(jF.w * KF)),
              sF = Math.max(0, (FF - 1.77) / (vF - 1.77));
            qF = (1 + (Up.to - 1) * lF) * (1 + .08 * sF), gF = 1.1 + 1.5 * Math.exp(-WF / .07) + .3 * Math.exp(-(((1e3 * WF - ep) / 100) ** 2)) + .8 * sF, iF = 1 - sF ** 1.5
          }
          const lF = .15 * zF + dp * CF,
            sF = -.1 * zF + np * CF,
            ZF = 3 * zF + Bp * CF;
          tF.push(`${(KF/WF*100).toFixed(3)}% { opacity: ${iF.toFixed(3)}; transform: translate(${lF.toFixed(3)}rem, ${sF.toFixed(3)}rem) rotate(${ZF.toFixed(2)}deg) scale(${qF.toFixed(3)}); filter: brightness(${gF.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${tF.join(" ")} }`
      }(), document.head.append(FF)
    }
    const Pp = "skyblockForgeView",
      Np = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class FH extends KF {
      constructor(FF, jF, pF, HF, oF) {
        super(FF, pF, HF), this.translate = jF, this.requestForge = oF, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (FF, jF) => {
          var pF, HF;
          null !== this.forging || (null !== (pF = this.owned[(0, ap.q)(jF, FF)]) && void 0 !== pF ? pF : 0) <= 0 || (this.selected[FF] = this.selected[FF] === jF ? null : jF, this.status = null, null === (HF = this.onPartSelected) || void 0 === HF || HF.call(this), this.emit())
        }, this.forge = FF => {
          var jF, pF;
          const HF = this.selectedParts();
          if (null === HF || this.isPending() || !this.open) return;
          const oF = (0, ap.p)(HF);
          if (null === oF || oF.coalCost > this.coal) return;
          const vF = this.preview(oF),
            WF = null !== (jF = null === (pF = this.onForgeStarted) || void 0 === pF ? void 0 : pF.call(this, vF.tier, vF.named, FF)) && void 0 !== jF ? jF : () => {};
          if (this.dropArrival(), FF) {
            const FF = {
              id: ++this.forgeId,
              preview: vF,
              timers: [],
              stopSounds: WF,
              landed: !1,
              reply: null
            };
            FF.timers.push(setTimeout((() => {
              FF.landed = !0, null !== FF.reply && (this.apply(FF.reply), FF.reply = null, this.emit())
            }), Vp), setTimeout((() => {
              this.finishForge(FF)
            }), Ep)), this.forging = FF
          }
          this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestForge(HF)
        }, this.snapshot = this.buildSnapshot()
      }
      Qq(FF) {
        var jF;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === FF.forgeMessageKind) return this.dropForge(), this.apply(FF), this.status = null, this.show(), void(null === (jF = this.onOpened) || void 0 === jF || jF.call(this));
        const pF = this.forging;
        if (null !== pF && null !== FF.forgeRefusalKey) this.dropForge();
        else if (null !== pF && !pF.landed) return void(pF.reply = FF);
        this.apply(FF), this.emit()
      }
      apply(FF) {
        if (this.owned = FF.forgeOwnedParts, this.coal = FF.forgeCoalOwned, this.keepSelectionOwned("open" === FF.forgeMessageKind), null !== FF.forgeForgedSwordId) {
          var jF;
          const pF = (0, ap.p)(FF.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (jF = null === pF || void 0 === pF ? void 0 : pF.displayName) && void 0 !== jF ? jF : ""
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
        var jF;
        this.forging = null;
        const pF = this.selectedParts(),
          HF = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: FF.id,
          sameSword: null !== pF && (null === (jF = (0, ap.p)(pF)) || void 0 === jF ? void 0 : jF.displayName) === FF.preview.name,
          timer: HF
        }, this.emit()
      }
      dropForge() {
        const FF = this.forging;
        if (null !== FF) {
          this.forging = null;
          for (const jF of FF.timers) clearTimeout(jF);
          FF.stopSounds(), null !== FF.reply && this.apply(FF.reply)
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
        var FF, jF, pF;
        const HF = this.selectedParts(),
          oF = null === HF ? null : (0, ap.p)(HF),
          vF = null !== (FF = null === (jF = this.forging) || void 0 === jF ? void 0 : jF.preview) && void 0 !== FF ? FF : null === oF ? null : this.preview(oF);
        return {
          enabled: this.received,
          open: this.open,
          slots: ap.m.map((FF => ({
            kind: FF,
            label: this.translate(Np[FF]),
            parts: this.partsFor(FF)
          }))),
          coalOwned: this.coal,
          preview: vF,
          unformedSword: ap.j[null !== (pF = this.selected.Blade) && void 0 !== pF ? pF : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((FF => FF > 0)),
          canForge: null !== vF && !vF.coalShort && !this.isPending(),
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
        const jF = [];
        for (const HF of ap.f) {
          var pF;
          const oF = (0, ap.q)(HF, FF),
            vF = null !== (pF = this.owned[oF]) && void 0 !== pF ? pF : 0;
          vF > 0 && jF.push({
            material: HF,
            itemName: oF,
            owned: vF,
            selected: this.selected[FF] === HF,
            placeholder: !1
          })
        }
        if (0 === jF.length) {
          const pF = ap.f[0];
          jF.push({
            material: pF,
            itemName: (0, ap.q)(pF, FF),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return jF
      }
      stats(FF) {
        const jF = [{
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
        return FF.reachBonus > 0 && jF.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${FF.reachBonus.toFixed(1)}`,
          better: !0
        }), FF.damageReduction > 0 && jF.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*FF.damageReduction)}%`,
          better: !0
        }), jF
      }
      selectedParts() {
        const {
          Blade: FF,
          Guard: jF,
          Handle: pF
        } = this.selected;
        return null === FF || null === jF || null === pF ? null : {
          blade: FF,
          guard: jF,
          handle: pF
        }
      }
      keepSelectionOwned(FF) {
        for (const pF of ap.m) {
          var jF;
          const HF = this.selected[pF];
          if (null !== HF && (null !== (jF = this.owned[(0, ap.q)(HF, pF)]) && void 0 !== jF ? jF : 0) > 0) continue;
          if (!FF) {
            this.selected[pF] = null;
            continue
          }
          const oF = [...ap.f].reverse().find((FF => {
            var jF;
            return (null !== (jF = this.owned[(0, ap.q)(FF, pF)]) && void 0 !== jF ? jF : 0) > 0
          }));
          this.selected[pF] = null !== oF && void 0 !== oF ? oF : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), null !== this.pacing && (clearTimeout(this.pacing), this.pacing = null), super.dispose()
      }
    }
    const jH = "skyblockSmugglerView",
      pH = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class HH extends KF {
      constructor(FF, jF, pF, HF, oF) {
        super(FF, pF, HF), this.translate = jF, this.requestBuy = oF, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = FF => FF, this.onBought = null, this.buy = FF => {
          const jF = this.deals[FF];
          void 0 !== jF && !this.isPending() && this.open && !this.soldOut.has(FF) && this.canAfford(jF) && (this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestBuy(this.day, FF))
        }, this.snapshot = this.buildSnapshot()
      }
      Qq(FF) {
        if (this.received = !0, this.day = FF.smugglerDay, this.deals = FF.smugglerDeals, this.rivets = FF.smugglerRivetsOwned, this.crests = FF.smugglerCrestsOwned, this.soldOut = new Set(FF.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + FF.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === FF.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = FF.smugglerBoughtSlot, null !== FF.smugglerBoughtSlot) {
          var jF, pF;
          const HF = this.deals[FF.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === HF ? "" : this.dealName(HF),
              amount: String(null !== (jF = null === HF || void 0 === HF ? void 0 : HF.smugglerDealAmount) && void 0 !== jF ? jF : 0)
            }
          }, this.boughtCount++, null === (pF = this.onBought) || void 0 === pF || pF.call(this)
        } else null !== FF.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: FF.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(FF, jF, pF) {
        this.translate = FF, void 0 !== pF && (this.itemName = pF), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(FF) {
        if (null !== FF.smugglerDealUniqueName) return FF.smugglerDealUniqueName;
        const jF = pH[FF.smugglerDealItem];
        return void 0 === jF ? this.itemName(FF.smugglerDealItem) : this.translate(jF)
      }
      canAfford(FF) {
        return FF.smugglerDealRivets <= this.rivets && FF.smugglerDealCrests <= this.crests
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
          deals: this.deals.map(((FF, jF) => ({
            slot: jF,
            itemName: FF.smugglerDealItem,
            displayName: this.dealName(FF),
            enchantmentTier: FF.smugglerDealEnchantmentTier,
            amount: FF.smugglerDealAmount,
            rivets: FF.smugglerDealRivets,
            crests: FF.smugglerDealCrests,
            soldOut: this.soldOut.has(jF),
            justBought: this.boughtSlot === jF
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
    const oH = "skyblockPassageView",
      vH = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function WH(FF, jF) {
      return FF(vH[jF])
    }

    function tH(FF, jF, pF, HF) {
      const oF = Math.ceil((pF - HF) / 864e5),
        vF = WH(FF, jF);
      return oF > 1 ? FF("skyblockGame:passageNextDays", {
        phase: vF,
        days: String(oF)
      }) : FF("skyblockGame:passageNextSoon", {
        phase: vF
      })
    }
    class KH extends KF {
      constructor(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(FF, pF, HF), this.translate = jF, this.now = oF, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = FF => FF, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Qq(FF) {
        this.message = FF, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(FF, jF, pF) {
        this.translate = FF, void 0 !== pF && (this.itemName = pF), this.emit()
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
          phaseName: WH(this.translate, FF.passagePhase),
          visitors: FF.passageVisitors.map((FF => this.describe(FF))),
          resting: this.describe(FF.passageResting),
          nextPhase: FF.passageNextPhase,
          next: tH(this.translate, FF.passageNextPhase, FF.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    var zH = pF(40921);
    const CH = "skyblockKeepersChairView";
    class qH extends KF {
      constructor(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : new zH.e;
        super(FF, pF, HF), this.translate = jF, this.requestAim = oF, this.now = vF, this.pacer = WF, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.unsubscribePacer = void 0, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = FF => FF, this.aim = FF => {
          !this.awaitingReply && this.open && this.atChair && FF !== this.favoured && (null === FF || this.islands.some((jF => jF.keepersChairIslandId === FF && jF.keepersChairIslandRelit))) && this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestAim(null !== FF && void 0 !== FF ? FF : "none"))
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = WF.subscribe((() => {
          this.emit()
        }))
      }
      Qq(FF) {
        var jF, pF;
        this.received = !0;
        const HF = this.favoured,
          oF = this.atChair;
        var vF;
        return this.islands = FF.keepersChairIslands, this.favoured = FF.keepersChairFavoured, this.passage = null !== (jF = FF.keepersChairPassage) && void 0 !== jF ? jF : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (pF = FF.keepersChairAtChair) || void 0 === pF || pF, "place" === FF.keepersChairMessageKind ? (!oF && this.atChair && "refused" === (null === (vF = this.status) || void 0 === vF ? void 0 : vF.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === FF.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== FF.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: FF.keepersChairRefusalKey,
          island: null
        } : this.favoured !== HF && (this.status = null === this.favoured ? {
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
      setTranslator(FF, jF, pF) {
        this.translate = FF, void 0 !== pF && (this.itemName = pF), this.emit()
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
      islandName(FF) {
        const jF = this.islands.find((jF => jF.keepersChairIslandId === FF));
        return void 0 === jF ? FF : this.translate(jF.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const FF = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          jF = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((FF => {
            const jF = FF.keepersChairFeaturedFish;
            return {
              id: FF.keepersChairIslandId,
              name: this.translate(FF.keepersChairIslandNameKey),
              relit: FF.keepersChairIslandRelit,
              featuredFish: null === jF ? null : {
                itemName: jF,
                displayName: this.itemName(jF)
              },
              favoured: FF.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.isPending(),
          status: null === FF ? null : {
            tone: FF.tone,
            text: this.translate(FF.key, null === FF.island ? void 0 : {
              island: this.islandName(FF.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === jF ? null : {
            phase: jF.keepersChairPassagePhase,
            phaseName: WH(this.translate, jF.keepersChairPassagePhase),
            nextPhase: jF.keepersChairPassageNextPhase,
            next: tH(this.translate, jF.keepersChairPassageNextPhase, jF.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const gH = "skyblockReachLogView",
      iH = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      lH = "Caught Fish",
      sH = [1, 2, 4];

    function ZH(FF, jF) {
      return FF.map((FF => ({
        ...FF,
        reachLogPageFish: FF.reachLogPageFish.map((FF => ({
          ...FF,
          reachLogFishFresh: jF(FF)
        })))
      })))
    }
    class yH extends KF {
      constructor(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : new zH.e;
        super(FF, pF, HF), this.translate = jF, this.requestOpen = oF, this.pacer = vF, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.unsubscribePacer = void 0, this.itemName = FF => FF, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestOpen()))
        }, this.selectPage = FF => {
          this.pages.some((jF => jF.reachLogIslandId === FF)) && (this.selected = FF, this.emit())
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = vF.subscribe((() => {
          this.emit()
        }))
      }
      Qq(FF) {
        if (this.received = !0, "status" === FF.reachLogMessageKind) return !0 === FF.reachLogNews && this.markNews(), this.serverFresh = FF.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const jF = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== FF.reachLogMessageKind)
          if (this.pageViews = null, this.pages = ZH(FF.reachLogPages, (FF => FF.reachLogFishFresh || this.heldFresh.has(FF.reachLogFishItem))), this.letGoShown = FF.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, jF) this.showPages();
          else {
            for (const FF of this.pages)
              for (const jF of FF.reachLogPageFish) jF.reachLogFishFresh && this.heldFresh.add(jF.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(FF, jF, pF) {
        this.translate = FF, this.pageViews = null, void 0 !== pF && (this.itemName = pF), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = ZH(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var FF, jF, pF, HF;
        const oF = this.pages.find((FF => FF.reachLogPageFish.some((FF => FF.reachLogFishFresh))));
        if (void 0 !== oF) return oF.reachLogIslandId;
        if (null !== this.selected && this.pages.some((FF => FF.reachLogIslandId === this.selected))) return this.selected;
        return null !== (FF = null !== (jF = null === (pF = this.pages.filter((FF => FF.reachLogIslandAwake)).at(-1)) || void 0 === pF ? void 0 : pF.reachLogIslandId) && void 0 !== jF ? jF : null === (HF = this.pages[0]) || void 0 === HF ? void 0 : HF.reachLogIslandId) && void 0 !== FF ? FF : null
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
        return this.pages.map((FF => {
          var jF;
          return {
            id: FF.reachLogIslandId,
            name: this.translate(FF.reachLogIslandNameKey),
            awake: FF.reachLogIslandAwake,
            gold: FF.reachLogPageGold,
            caught: FF.reachLogPageFish.filter((FF => FF.reachLogFishCaught && !FF.reachLogFishVisitor)).length,
            total: FF.reachLogPageFish.filter((FF => !FF.reachLogFishVisitor)).length,
            fish: FF.reachLogPageFish.map((FF => {
              const jF = FF.reachLogFishBestKg;
              return {
                itemName: FF.reachLogFishItem,
                name: FF.reachLogFishCaught ? this.itemName(FF.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: FF.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / FF.reachLogFishChance))
                }),
                best: FF.reachLogFishCaught ? null === jF ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: jF.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: FF.reachLogFishMarks,
                ribbons: sH.map((jF => 0 !== (FF.reachLogFishRibbons & jF))),
                glimmer: 0 !== (8 & FF.reachLogFishRibbons),
                halo: 0 !== (32 & FF.reachLogFishRibbons),
                fresh: FF.reachLogFishFresh,
                visitor: FF.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (jF = FF.reachLogPageReturner) && void 0 !== jF ? jF : null)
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
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const JH = "skyblockLampLightView";
    class RH {
      constructor(FF, jF, pF, HF) {
        this.Hq = FF, this.translate = jF, this.requestCommand = pF, this.pacer = HF, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.awaitingTag = null, this.awaitingOff = !1, this.offQueued = !1, this.offTag = null, this.lastTag = 0, this.replyTimeout = null, this.offTimeout = null, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.xl = !1, this.unsubscribePacer = void 0, this.removePriority = void 0, this.getSnapshot = () => this.snapshot, this.setRelease = FF => {
          FF ? this.send("release on") : this.awaitingOff || (this.awaitingOff = !0, this.offQueued = !0, this.sendQueuedOff(), this.emit())
        }, this.buy = FF => {
          this.send(`buy ${FF}`)
        }, this.socket = FF => {
          this.send(`socket ${null!==FF&&void 0!==FF?FF:xF}`)
        }, this.wearTint = FF => {
          this.send(`tint ${null!==FF&&void 0!==FF?FF:xF}`)
        }, this.setSituation = FF => {
          this.situation = FF, this.emit()
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = HF.subscribe((() => {
          this.sendQueuedOff(), this.emit()
        })), this.removePriority = HF.addPriority({
          waiting: () => this.offQueued,
          flush: () => {
            this.sendQueuedOff()
          }
        })
      }
      Qq(FF) {
        if (this.message = FF, null !== FF.lampLightShop && (this.shop = FF.lampLightShop), "open" === FF.lampLightKind && (this.refusalKey = null), "reply" === FF.lampLightKind) {
          var jF;
          const oF = null !== (jF = FF.lampLightReplyTag) && void 0 !== jF ? jF : null,
            vF = null !== oF && oF === this.offTag;
          var pF, HF;
          if (vF ? this.settleOff() : null !== oF && oF !== this.awaitingTag || this.settleReply(), this.refusalKey = FF.lampLightRefusalKey, null !== FF.lampLightBought && !vF) this.sparkle = {
            id: FF.lampLightBought,
            count: (null !== (pF = null === (HF = this.sparkle) || void 0 === HF ? void 0 : HF.count) && void 0 !== pF ? pF : 0) + 1
          }
        }
        FF.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === FF.lampLightKind && (this.lastGained = FF.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(FF) {
        FF !== this.atChair && (this.atChair = FF, FF && (this.refusalKey = null), this.emit())
      }
      setTranslator(FF, jF) {
        this.translate = FF, this.locale = null !== jF && void 0 !== jF ? jF : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.clearReplyTimeout(), this.settleOff(), this.unsubscribePacer(), this.removePriority(), this.message = null, this.shop = null, this.emit(), this.xl = !0
      }
      send(FF) {
        var jF;
        if (null !== this.awaitingTag || "ready" !== (null === (jF = this.message) || void 0 === jF ? void 0 : jF.lampLightStatus) || !this.atChair) return;
        if (this.sendQueuedOff(), this.offQueued || !this.pacer.tryStart()) return;
        const pF = this.nextTag();
        this.awaitingTag = pF, this.replyTimeout = setTimeout((() => {
          this.replyTimeout = null, this.awaitingTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-${FF} ${pF}`), this.emit()
      }
      sendQueuedOff() {
        if (!this.offQueued || !this.pacer.canSendPriority()) return;
        this.offQueued = !1;
        const FF = this.nextTag();
        this.offTag = FF, this.pacer.start(), this.offTimeout = setTimeout((() => {
          this.offTimeout = null, this.awaitingOff = !1, this.offTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-release off ${FF}`)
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
        this.xl || (this.snapshot = this.buildSnapshot(), this.Hq(this.snapshot))
      }
      formatLight(FF) {
        return Math.floor(FF).toLocaleString(this.locale)
      }
      formatPercent(FF) {
        const jF = 100 * FF;
        return jF >= 10 ? Math.round(jF).toLocaleString(this.locale) : jF.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(FF, jF) {
        if ("bite" === FF) return this.translate("skyblockGame:lampLightBite", {
          seconds: (jF.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === FF) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(jF.lampLightRareChance)
        });
        if ("notice" === FF) return null === jF.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(jF.lampLightNoticeChance)
        });
        const pF = "meter" === FF ? jF.lampLightMeterCatches : jF.lampLightBloomCatches;
        return null === pF ? null : this.translate("meter" === FF ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(pF))
        })
      }
      oddsLines(FF, jF) {
        const pF = (FF, jF) => {
            var pF;
            return null !== (pF = {
              bite: jF.lampLightBiteMs,
              rare: jF.lampLightRareChance,
              meter: jF.lampLightMeterCatches,
              bloom: jF.lampLightBloomCatches,
              notice: jF.lampLightNoticeChance
            } [FF]) && void 0 !== pF ? pF : 0
          },
          HF = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          oF = [];
        for (const vF of ["bite", "rare", "meter", "bloom", "notice"]) {
          const WF = this.formatOdds(vF, FF),
            tF = this.formatOdds(vF, jF);
          if (null === WF || null === tF || "bite" !== vF && "rare" !== vF && WF === tF) continue;
          const KF = pF(vF, jF) - pF(vF, FF),
            zF = HF[vF] ? KF < 0 : KF > 0;
          oF.push({
            label: vF,
            before: WF,
            after: tF,
            tone: WF === tF ? "same" : zF ? "better" : "worse"
          })
        }
        return oF
      }
      charmView(FF, jF, pF) {
        const HF = FF.lampLightCharmId.charAt(0).toUpperCase() + FF.lampLightCharmId.slice(1),
          oF = "bloom" === this.situation;
        return {
          id: FF.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${HF}`),
          effect: this.translate(`skyblockGame:lampLightCharm${HF}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(FF.lampLightCharmCost)
          }),
          owned: FF.lampLightCharmOwned,
          affordable: pF >= FF.lampLightCharmCost,
          socketed: jF.lampLightSocketed === FF.lampLightCharmId,
          lines: this.oddsLines(oF ? jF.lampLightBareBloom : jF.lampLightBareOpen, oF ? FF.lampLightCharmBloom : FF.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var FF, jF, pF, HF;
        const oF = this.message,
          vF = "ready" === (null === oF || void 0 === oF ? void 0 : oF.lampLightStatus) ? this.shop : null,
          WF = null !== (FF = null === oF || void 0 === oF ? void 0 : oF.lampLightBalance) && void 0 !== FF ? FF : 0,
          tF = this.atChair,
          KF = "loading" === (null === oF || void 0 === oF ? void 0 : oF.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === oF || void 0 === oF ? void 0 : oF.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          zF = "ready" !== (null === oF || void 0 === oF ? void 0 : oF.lampLightStatus) || tF ? null !== (jF = this.refusalKey) && void 0 !== jF ? jF : KF : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== oF && "locked" !== oF.lampLightStatus,
          status: null !== (pF = null === oF || void 0 === oF ? void 0 : oF.lampLightStatus) && void 0 !== pF ? pF : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(WF)
          }),
          releasing: null !== (HF = null === oF || void 0 === oF ? void 0 : oF.lampLightReleasing) && void 0 !== HF && HF,
          gained: null === oF || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === oF || void 0 === oF ? void 0 : oF.lampLightStatus) && tF && !this.isPending(),
          situation: this.situation,
          shop: null === vF ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: vF.lampLightOddsRod,
              island: this.translate(vF.lampLightIslandNameKey)
            }),
            heldRod: null !== vF.lampLightHeldRod,
            charms: vF.lampLightCharms.map((FF => this.charmView(FF, vF, WF))),
            tints: vF.lampLightTints.map((FF => {
              const jF = FF.lampLightTintId,
                [pF, HF, oF] = FF.lampLightTintColour;
              return {
                id: jF,
                name: this.translate(`skyblockGame:lampLightTint${jF.charAt(0).toUpperCase()}${jF.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(FF.lampLightTintCost)
                }),
                owned: FF.lampLightTintOwned,
                affordable: WF >= FF.lampLightTintCost,
                wearing: vF.lampLightTint === jF,
                colour: `rgb(${pF}, ${HF}, ${oF})`
              }
            })),
            wearingIslandColours: null === vF.lampLightTint
          },
          notice: null === zF ? null : this.translate(zF),
          sparkle: this.sparkle
        }
      }
    }
    const DH = "skyblockMagmawardView";
    class hH {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Hq = FF, this.now = jF, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = BF.map((() => 0)), this.wornAt = BF.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Qq(FF) {
        var jF, pF;
        const HF = BF.map(((jF, pF) => !0 === FF.magmawardPiecesWorn[pF]));
        if (!HF.includes(!0)) return this.snapshot = null, void this.Hq(null);
        const oF = this.now(),
          vF = this.snapshot;
        null === vF && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const WF = FF.magmawardFuelCarried,
          tF = !HF.includes(!1);
        let KF = null !== (jF = null === vF || void 0 === vF ? void 0 : vF.pulse) && void 0 !== jF ? jF : null,
          zF = null !== (pF = null === vF || void 0 === vF ? void 0 : vF.flare) && void 0 !== pF ? pF : null;
        FF.magmawardFuelBurned ? (KF = "burn", zF = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = oF, this.flareAt = oF) : null !== vF && WF > vF.fuel && (KF = "gain", this.pulseToken++, this.pulseAt = oF), tF && null !== vF && !vF.fullSet && (zF = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = oF, this.setLitAt = oF);
        const CF = BF.map(((FF, jF) => (HF[jF] && null !== vF && !vF.pieces[jF].worn && (this.wornTokens[jF]++, this.wornAt[jF] = oF), {
          itemName: FF,
          worn: HF[jF],
          wornToken: this.wornTokens[jF],
          justWorn: HF[jF] && this.isPlaying(this.wornAt[jF], oF)
        })));
        this.snapshot = {
          pieces: CF,
          wornCount: HF.filter(Boolean).length,
          fullSet: tF,
          fuel: WF,
          fuelState: WF <= 0 ? "empty" : WF <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, oF) ? KF : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, oF) ? zF : null,
          flareToken: this.flareToken,
          setLit: tF && this.isPlaying(this.setLitAt, oF),
          setLitToken: this.setLitToken
        }, this.Hq(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Hq(null)
      }
      isPlaying(FF, jF) {
        return jF - FF < 1200
      }
    }
    const bH = "skyblockGlowtideView";
    class OH {
      constructor(FF) {
        this.Hq = FF, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = FF => {
          this.arrow = FF, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Qq(FF) {
        this.bloom = FF.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Hq(null))
      }
      afterRender(FF, jF) {
        const pF = this.bloom;
        if (null === pF || null === FF) return;
        const HF = pF.glowtideBloomX - FF[0],
          oF = pF.glowtideBloomZ - FF[2],
          vF = Math.hypot(HF, oF),
          WF = this.snapshot,
          tF = null !== WF && void 0 !== WF && WF.inRange ? 1 : 0,
          KF = vF <= 12.5 + tF && FF[1] - pF.glowtideBloomY <= 10 + tF;
        !KF || null !== WF && void 0 !== WF && WF.inRange || this.inRangeToken++;
        const zF = {
          colour: pF.glowtideBloomColour,
          inRange: KF,
          distance: Math.round(vF),
          inRangeToken: this.inRangeToken
        };
        (null === WF || zF.colour !== WF.colour || zF.inRange !== WF.inRange || !KF && zF.distance !== WF.distance) && (this.snapshot = zF, this.Hq(zF));
        const CF = qF.c.computeShortestRotation(jF, (0, qF.Hb)([HF, 0, oF]));
        null === this.arrow || Math.abs(CF - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${CF}rad)`, this.arrowTurn = CF)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.Hq(null)
      }
    }
    const YH = "skyblockGlowMeterView";
    class XH {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.Hq = FF, this.now = jF, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Qq(FF) {
        const jF = this.now(),
          {
            glowMeterFill: pF,
            glowMeterCapacity: HF
          } = FF,
          oF = pF >= HF,
          vF = this.snapshot;
        null !== vF && (oF && !vF.full && (this.fullToken++, this.fullAt = jF), vF.full && !oF ? (this.burstToken++, this.burstAt = jF) : pF > vF.fill && (this.gainToken++, this.gainAt = jF)), this.snapshot = {
          fill: pF,
          Nq: HF,
          ratio: Math.min(1, Math.max(0, pF / HF)),
          full: oF,
          rares: FF.glowMeterRares,
          ready: oF && this.isPlaying(this.fullAt, jF),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, jF),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, jF),
          gainToken: this.gainToken
        }, this.Hq(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.Hq(null)
      }
      isPlaying(FF, jF) {
        return jF - FF < 2e3
      }
    }
    const QH = "skyblockHushWaitView";
    class mH {
      constructor(FF) {
        this.Hq = FF, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Qq(FF) {
        let {
          hushWaitMs: jF,
          hushWaitTotalMs: pF,
          hushWaitLines: HF
        } = FF;
        if (this.clearTimers(), this.token++, 0 === HF.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (jF <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: HF[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const oF = Math.max(null !== pF && void 0 !== pF ? pF : jF, jF),
          vF = oF - jF,
          WF = FF => oF * FF / HF.length,
          tF = FF => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: oF,
              elapsedMs: vF,
              line: HF[FF],
              lineIndex: FF
            })
          };
        let KF = 0;
        for (; KF + 1 < HF.length && WF(KF + 1) <= vF;) KF++;
        tF(KF);
        for (let zF = KF + 1; zF < HF.length; zF++) this.later(WF(zF) - vF, (() => {
          tF(zF)
        }));
        this.later(jF, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(FF) {
        this.snapshot = FF, this.Hq(FF)
      }
      later(FF, jF) {
        this.timers.push(setTimeout(jF, FF))
      }
      clearTimers() {
        for (const FF of this.timers) clearTimeout(FF);
        this.timers = []
      }
    }
    const IH = "skyblockTideChartsView",
      MH = 36e5,
      TH = 864e5;

    function LH(FF, jF, pF) {
      const [HF, oF, vF, WF] = FF.tideChartArea, tF = Math.floor(jF), KF = Math.floor(pF);
      return tF >= HF && tF <= vF && KF >= oF && KF <= WF
    }

    function xH(FF, jF, pF) {
      const [HF, oF, vF, WF] = FF.tideChartWater;
      return function(FF, jF, pF, HF, oF, vF) {
        const WF = 4 - AF(Math.floor(oF) - (FF - pF), pF);
        return 5 * AF(Math.floor(vF) - (jF - HF), HF) + WF
      }(HF, oF, vF, WF, jF, pF)
    }

    function fH(FF, jF, pF) {
      const HF = FF.tideCharts;
      for (let oF = 0; oF < HF.length; oF++)
        if (LH(HF[oF], jF, pF)) return HF[oF];
      return null
    }

    function aH(FF, jF, pF) {
      const HF = Math.max(0, jF - pF);
      return HF > TH ? FF("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(HF / TH))
      }) : HF > MH ? FF("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(HF / MH))
      }) : FF("skyblockGame:tideChartsTurnSoon")
    }
    class VH extends KF {
      constructor(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(FF, pF, HF), this.translate = jF, this.now = oF, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Di = FF => {
          this.picked = FF, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Qq(FF) {
        const jF = this.message;
        if (null !== jF)
          for (const HF of FF.tideCharts) {
            var pF;
            const FF = jF.tideCharts.find((FF => FF.tideChartIsland === HF.tideChartIsland)),
              oF = HF.tideChartLit & ~(null !== (pF = null === FF || void 0 === FF ? void 0 : FF.tideChartLit) && void 0 !== pF ? pF : 0);
            void 0 !== FF && 0 !== oF && (this.pulse = {
              island: HF.tideChartIsland,
              cells: oF,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = FF, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(FF, jF) {
        var pF;
        const HF = null === this.message || Number.isNaN(FF) ? null : fH(this.message, FF, jF),
          oF = null !== (pF = null === HF || void 0 === HF ? void 0 : HF.tideChartIsland) && void 0 !== pF ? pF : null,
          vF = null === HF ? -1 : function(FF, jF, pF) {
            const [HF, oF, vF, WF] = FF.tideChartWater;
            return function(FF, jF, pF, HF, oF, vF, WF) {
              return ((oF - FF) / (pF + WF)) ** 2 + ((vF - jF) / (HF + WF)) ** 2 <= 1
            }(HF, oF, vF, WF, jF, pF, 2) ? xH(FF, jF, pF) : -1
          }(HF, FF, jF);
        return (oF !== this.hereIsland || vF !== this.hereCell) && (this.hereIsland = oF, this.hereCell = vF, null !== oF && (this.lastIsland = oF), !0)
      }
      afterRender(FF) {
        if (null === this.message) return;
        this.lastX = null === FF ? Number.NaN : FF[0], this.lastZ = null === FF ? Number.NaN : FF[2];
        const jF = this.locate(this.lastX, this.lastZ),
          pF = this.expirePulses();
        (jF || pF || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const FF = this.now();
        return !(!this.open || FF - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = FF, aH(this.translate, this.message.tideChartTurnsInMs, FF - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(FF, jF) {
        const pF = null === this.message ? null : fH(this.message, FF, jF);
        if (null === pF) return;
        const HF = xH(pF, FF, jF);
        0 === (pF.tideChartPreBlank & 1 << HF) && (this.cast = {
          island: pF.tideChartIsland,
          cell: HF,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const FF = this.now();
        let jF = !1;
        return 0 !== this.pulse.cells && FF - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, jF = !0), null !== this.cast && FF - this.cast.atMs >= 1500 && (this.cast = null, jF = !0), jF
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
      findChart(FF, jF) {
        var pF;
        return null !== (pF = FF.tideCharts.find((FF => FF.tideChartIsland === jF))) && void 0 !== pF ? pF : null
      }
      describe(FF) {
        var jF, pF, HF;
        const oF = FF.tideChartIsland,
          vF = [];
        for (let iF = 0; iF < 25; iF++) {
          const jF = 1 << iF;
          0 !== (FF.tideChartLit & jF) ? vF.push("lit") : 0 !== (FF.tideChartClear & jF) ? vF.push("clear") : 0 !== (FF.tideChartPreBlank & jF) ? vF.push("shore") : vF.push("water")
        }
        const WF = function(FF) {
            let jF = 0;
            for (let pF = FF >>> 0; 0 !== pF; pF &= pF - 1) jF++;
            return jF
          }(FF.tideChartLit),
          tF = FF.tideChartInkCount,
          KF = this.translate(FF.tideChartIslandNameKey),
          zF = this.translate("skyblockGame:tideChartsLit", {
            lit: String(WF),
            ink: String(tF)
          }),
          CF = null === FF.tideChartPictureNameKey ? null : this.translate(FF.tideChartPictureNameKey),
          qF = this.hereIsland === oF && -1 !== this.hereCell ? this.hereCell : null,
          gF = [`${KF}: ${zF}.`];
        if (null !== CF && gF.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: CF
          })), null !== qF) {
          const FF = Math.floor(qF / 5) + 1,
            jF = qF % 5 + 1;
          gF.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(FF),
            column: String(jF)
          }))
        }
        return {
          island: oF,
          islandName: KF,
          cells: vF,
          hereCell: qF,
          lit: WF,
          ink: tF,
          litText: zF,
          pictureName: CF,
          gridLabel: gF.join(" "),
          pulseCells: this.pulse.island === oF ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (jF = this.cast) || void 0 === jF ? void 0 : jF.island) === oF ? this.cast.cell : null,
          castToken: null !== (pF = null === (HF = this.cast) || void 0 === HF ? void 0 : HF.token) && void 0 !== pF ? pF : 0
        }
      }
      buildSnapshot() {
        var FF, jF, pF;
        const HF = this.message;
        if (null === HF || 0 === HF.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const oF = this.findChart(HF, this.hereIsland),
          vF = null !== (FF = null !== (jF = null !== (pF = this.findChart(HF, this.open ? this.picked : null)) && void 0 !== pF ? pF : oF) && void 0 !== jF ? jF : this.findChart(HF, this.lastIsland)) && void 0 !== FF ? FF : HF.tideCharts[0],
          WF = null === oF ? null : this.describe(oF);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: WF,
          card: vF === oF ? WF : this.describe(vF),
          turnsText: aH(this.translate, HF.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(HF.tideChartBookCount)
          }),
          tabs: HF.tideCharts.map((FF => ({
            island: FF.tideChartIsland,
            name: this.translate(FF.tideChartIslandNameKey),
            selected: FF.tideChartIsland === vF.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const EH = "skyblockRegularsView",
      dH = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      nH = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function BH(FF, jF) {
      return "given" === FF ? jF.given : "owed" === FF ? jF.owed : jF.goal
    }
    class AH extends KF {
      constructor(FF, jF, pF, HF) {
        super(FF, pF, HF), this.translate = jF, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = FF => FF, this.openIsland = FF => {
          this.selected = FF, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = FF => {
          this.selected = FF, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Qq(FF) {
        this.message = FF, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const FF = this.openedFromReachLog;
        return this.openedFromReachLog = !1, FF
      }
      setTranslator(FF, jF, pF) {
        this.translate = FF, void 0 !== pF && (this.itemName = pF), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(FF, jF, pF) {
        return {
          text: this.translate(BH(FF, jF), pF),
          given: "given" === FF
        }
      }
      describeRegular(FF, jF) {
        const pF = this.translate,
          HF = null !== FF.regularKg,
          oF = FF.regularMeetings,
          vF = HF ? 0 === oF ? pF("skyblockGame:regularsNotMet") : 1 === oF ? pF("skyblockGame:regularsMeetingsOne") : pF("skyblockGame:regularsMeetings", {
            count: oF
          }) : "";
        return {
          id: FF.regularId,
          name: pF(FF.regularNameKey),
          line: pF(FF.regularLineKey),
          itemName: FF.regularFishItem,
          fishName: this.itemName(FF.regularFishItem),
          tagged: HF,
          size: null === FF.regularKg ? pF("skyblockGame:regularsNotTagged") : pF("skyblockGame:regularsSize", {
            kg: FF.regularKg.toFixed(1)
          }),
          meetings: vF,
          chance: pF("skyblockGame:regularsChance", {
            count: FF.regularOneInCasts
          }),
          resting: FF.regularRestingToday,
          gifts: [{
            text: pF("skyblockGame:regularsGiftFlare"),
            given: oF >= 3
          }, this.describeGift(FF.regularTintGift, dH, {
            tint: pF(FF.regularTintNameKey)
          })],
          history: [...FF.regularHistory].reverse().map((FF => {
            const HF = FF.regularMeetingKg.toFixed(1),
              oF = jF - FF.regularMeetingDay;
            return oF <= 0 ? pF("skyblockGame:regularsToday", {
              kg: HF
            }) : pF("skyblockGame:regularsDaysAgo", {
              days: oF,
              kg: HF
            })
          }))
        }
      }
      describeIsland(FF, jF) {
        return {
          id: FF.regularsIslandId,
          name: this.translate(FF.regularsIslandNameKey),
          charm: this.describeGift(FF.regularsCharmGift, nH, {
            charm: this.translate(FF.regularsCharmNameKey)
          }),
          regulars: FF.regularsList.map((FF => this.describeRegular(FF, jF)))
        }
      }
      buildSnapshot() {
        var FF, jF, pF, HF;
        const oF = this.message;
        if (null === oF) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const vF = oF.regularsIslands.map((FF => this.describeIsland(FF, oF.regularsToday))),
          WF = null !== (FF = null !== (jF = null === (pF = vF.find((FF => FF.id === this.selected))) || void 0 === pF ? void 0 : pF.id) && void 0 !== jF ? jF : null === (HF = vF[0]) || void 0 === HF ? void 0 : HF.id) && void 0 !== FF ? FF : "";
        return {
          enabled: !0,
          open: this.open,
          selected: WF,
          islands: vF
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const UH = "skyblockHiddenWatersView";
    class eH {
      constructor(FF) {
        this.Hq = FF, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Qq(FF) {
        this.snapshot = function(FF) {
          const [jF, pF] = FF.hiddenWatersMapSize, HF = (FF, HF) => ({
            left: 1 - FF / jF,
            top: HF / pF
          }), oF = new Map;
          for (const [WF, tF] of FF.hiddenWatersGlimpses) {
            var vF;
            const FF = null !== (vF = oF.get(WF)) && void 0 !== vF ? vF : [];
            FF.push(tF), oF.set(WF, FF)
          }
          return {
            found: FF.hiddenWatersFound,
            total: FF.hiddenWatersTotal,
            aspect: pF / jF,
            pins: FF.hiddenWatersPins.map((FF => {
              let [jF, pF] = FF;
              return HF(jF, pF)
            })),
            islands: FF.hiddenWatersIslands.map((FF => {
              let [oF, vF, WF, tF] = FF;
              const {
                left: KF,
                top: zF
              } = HF(WF + 1, vF);
              return {
                left: KF,
                top: zF,
                width: (WF + 1 - oF) / jF,
                height: (tF + 1 - vF) / pF
              }
            })),
            glimpses: oF
          }
        }(FF), this.Hq(this.snapshot)
      }
    }
    const GH = "skyblockDialogueView";
    class SH extends KF {
      constructor(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(FF, pF, HF), this.translate = jF, this.requestDialogue = oF, this.now = vF, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.requestAvailableAt = 0, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.request(), this.show()
        }, this.showQuest = FF => {
          this.selection = {
            kind: "quest",
            questId: FF
          }, this.request(), this.show()
        }, this.selectCharacter = FF => {
          this.selection = {
            kind: "character",
            npcId: FF
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Qq(FF) {
        this.received = !0, this.scripts = FF.questDialogueScripts, this.speakers = new Map(FF.questDialogueSpeakers.map((FF => [FF.dialogueSpeakerId, FF]))), this.emit()
      }
      setTranslator(FF) {
        this.translate = FF, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      request() {
        const FF = this.now();
        FF >= this.requestAvailableAt && (this.requestAvailableAt = FF + 3e3, this.requestDialogue())
      }
      buildSnapshot() {
        var FF;
        const jF = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...jF,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const pF = this.selection;
        if ("quest" === pF.kind) {
          const FF = this.scripts.find((FF => FF.dialogueQuestId === pF.questId));
          return {
            ...jF,
            characters: [],
            questFocus: pF.questId,
            conversations: FF ? [this.conversation(FF)] : []
          }
        }
        const HF = [];
        for (let vF = this.scripts.length - 1; vF >= 0; vF--) {
          const FF = this.scripts[vF].dialogueLines;
          for (let jF = FF.length - 1; jF >= 0; jF--) HF.includes(FF[jF].dialogueSpeakerId) || HF.push(FF[jF].dialogueSpeakerId)
        }
        const oF = null !== pF.npcId && HF.includes(pF.npcId) ? pF.npcId : null !== (FF = HF[0]) && void 0 !== FF ? FF : null;
        return {
          ...jF,
          characters: HF.map((FF => {
            var jF, pF;
            return {
              id: FF,
              styling: null !== (jF = null === (pF = this.speakers.get(FF)) || void 0 === pF ? void 0 : pF.dialogueSpeakerStyling) && void 0 !== jF ? jF : FF,
              selected: FF === oF
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((FF => FF.dialogueLines.some((FF => FF.dialogueSpeakerId === oF)))).map((FF => this.conversation(FF))).reverse()
        }
      }
      conversation(FF) {
        let jF = null;
        return {
          questId: FF.dialogueQuestId,
          questName: this.translate(FF.dialogueQuestNameKey),
          completed: FF.dialogueQuestCompleted,
          lines: FF.dialogueLines.map(((FF, pF) => {
            var HF;
            const oF = FF.dialogueSpeakerId === jF || null === (HF = this.speakers.get(FF.dialogueSpeakerId)) || void 0 === HF ? void 0 : HF.dialogueSpeakerStyling;
            return jF = FF.dialogueSpeakerId, {
              key: pF,
              display: {
                line: {
                  translationKey: FF.dialogueLineKey,
                  params: this.params(FF.dialogueLineParams)
                },
                speakerName: oF,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(FF) {
        if (void 0 !== FF) return Object.fromEntries(Object.entries(FF).map((FF => {
          let [jF, pF] = FF;
          return [jF, "string" === typeof pF ? pF : this.translate(pF.translationKey)]
        })))
      }
    }
    var wH = pF(632),
      cH = pF(1404),
      uH = pF(84);
    const rH = "skyblockAutographsView";

    function kH(FF) {
      const jF = wH.k[FF];
      return {
        label: jF.chatTag.map((FF => FF.str)).join(""),
        icon: jF.icon,
        colour: jF.mainRGB
      }
    }
    class PH extends KF {
      constructor(FF) {
        let jF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = jF, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Qq(FF) {
        this.signatures = FF.autographSignatures, FF.autographOpen ? this.show() : this.emit()
      }
      setTranslator(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = jF, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var FF;
        const jF = null !== (FF = this.signatures) && void 0 !== FF ? FF : [],
          pF = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          HF = [...jF].sort(((FF, jF) => Number(null !== jF.autographRank) - Number(null !== FF.autographRank) || jF.autographSignedAtMs - FF.autographSignedAtMs)).map((FF => ({
            key: `${FF.autographSignedAtMs}|${FF.autographSignerName}`,
            name: (0, cH.b)(FF.autographSignerName, !uH.featureFlags.canSeeRealPlayerNames),
            rank: null === FF.autographRank ? null : kH(FF.autographRank),
            signedOn: pF.format(FF.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: HF,
          total: HF.length,
          rankTotal: HF.filter((FF => null !== FF.rank)).length
        }
      }
    }
    const NH = "skyblockHudView",
      Fo = () => {},
      jo = {
        getItem: () => null,
        setItem: Fo,
        removeItem: Fo
      };
    class po {
      constructor(FF) {
        let {
          translate: jF,
          translateWithIcons: pF,
          setMenuOpen: HF = Fo,
          dismissMenu: oF = () => {
            HF(!1)
          },
          publishSkills: vF = Fo,
          publishQuests: WF = Fo,
          publishQuestNotification: tF = Fo,
          publishDungeons: KF = Fo,
          publishCollections: zF = Fo,
          publishMap: qF = Fo,
          publishHud: gF = Fo,
          publishPortalTransit: iF = Fo,
          publishDailyReward: lF = Fo,
          publishMailbox: sF = Fo,
          publishQuestGraph: ZF = Fo,
          publishForge: yF = Fo,
          publishSmuggler: JF = Fo,
          publishKeepersChair: RF = Fo,
          publishReachLog: DF = Fo,
          publishLampLight: bF = Fo,
          publishMagmaward: OF = Fo,
          publishGlowtide: YF = Fo,
          publishGlowMeter: XF = Fo,
          publishHushWait: QF = Fo,
          publishPassage: mF = Fo,
          publishTideCharts: IF = Fo,
          publishRegulars: MF = Fo,
          publishHiddenWaters: TF = Fo,
          publishDialogue: LF = Fo,
          publishAutographs: xF = Fo,
          isLoadingScreenUp: fF = () => !1,
          onDailyRewardCoinLanded: aF = Fo,
          onDailyRewardStarted: VF = Fo,
          onDailyRewardFinished: EF = Fo,
          onDailyRewardItemLanded: dF = Fo,
          onMailboxStarted: nF = Fo,
          journeyStorage: BF = jo,
          requestTracking: AF = Fo,
          requestTravel: UF = Fo,
          requestDungeonEnter: eF = Fo,
          requestQuestJump: GF = Fo,
          requestQuestArrive: SF = Fo,
          requestForge: wF = Fo,
          requestSmuggle: cF = Fo,
          requestKeepersChairAim: uF = Fo,
          requestReachLogOpen: rF = Fo,
          requestLampLight: kF = Fo,
          requestDialogue: PF = Fo
        } = FF;
        this.navigation = void 0, this.map = void 0, this.compass = new hF, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.commandPacer = new zH.e, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = FF => FF, this.close = () => {
          for (const FF of this.panels) FF.close()
        }, this.setMenuOpen = HF, this.publishHud = gF, this.portalTransit = new hp(iF, BF), this.magmaward = new hH(OF), this.glowtide = new OH(YF), this.glowMeter = new XH(XF), this.hushWait = new mH(QF), this.dailyReward = new Yp(lF, (() => fF() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (FF => {
          this.quests.setNotificationsHeld(FF)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), aF, VF, EF, dF);
        const NF = FF => {
          this.panels.some((FF => FF.isOpen())) || (FF ? oF() : this.setMenuOpen(!1))
        };
        this.skills = new Uj(vF, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), jF, void 0, void 0, NF), this.quests = new cj(WF, AF, jF, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, NF, tF), this.dungeons = new kj(KF, jF, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, NF, eF), this.collections = new Jp(zF, jF, (() => {
          this.beforePanelOpen(this.collections)
        }), NF), this.map = new CF(qF, UF, jF, (() => {
          this.beforePanelOpen(this.map)
        }), NF), this.questGraph = new fp(ZF, jF, (() => {
          this.beforePanelOpen(this.questGraph)
        }), NF, GF, SF, BF), this.forge = new FH(yF, jF, (() => {
          this.beforePanelOpen(this.forge)
        }), NF, wF), this.smuggler = new HH(JF, jF, (() => {
          this.beforePanelOpen(this.smuggler)
        }), NF, cF), this.lampLight = new RH(bF, jF, kF, this.commandPacer), this.keepersChair = new qH(RF, jF, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (FF => {
          this.lampLight.onChairClosed(), NF(FF)
        }), uF, Date.now, this.commandPacer), this.reachLog = new yH(DF, jF, (() => {
          this.beforePanelOpen(this.reachLog)
        }), NF, rF, this.commandPacer), this.passage = new KH(mF, jF, (() => {
          this.beforePanelOpen(this.passage)
        }), NF), this.tideCharts = new VH(IF, jF, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), NF), this.regulars = new AH(MF, jF, (() => {
          this.beforePanelOpen(this.regulars)
        }), (FF => {
          this.regulars.takeReturnToReachLog() && !FF && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), NF(FF)
        })), this.hiddenWaters = new eH(TF), this.dialogue = new SH(LF, jF, (() => {
          this.beforePanelOpen(this.dialogue)
        }), NF, PF), this.autographs = new PH(xF, (() => {
          this.beforePanelOpen(this.autographs)
        }), NF), this.mailbox = new Ip(sF, (() => fF() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), nF), this.quests.translateWithIcons = null !== pF && void 0 !== pF ? pF : null, this.skills.onLevelUp = FF => {
          this.quests.notify(FF)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new Bj(this.map, this.quests, this.compass, jF)
      }
      getHudSnapshot() {
        const FF = this.hudSnapshot,
          jF = this.dailyReward.getHeldCoins();
        return null === FF || jF <= 0 || !("hudPurseCoins" in FF) ? FF : {
          ...FF,
          hudPurseCoins: Math.max(0, FF.hudPurseCoins - jF)
        }
      }
      receiveHud(FF) {
        this.hudSnapshot = FF, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(FF) {
        this.setMenuOpen(!0);
        const jF = FF === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = FF;
        for (const pF of this.panels) pF === FF || jF && pF === this.reachLog || pF.close();
        this.openingPanel = null
      }
      setTranslator(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jF => this.resolveItemName(jF, FF);
        this.quests.translateWithIcons = null !== pF && void 0 !== pF ? pF : null, this.navigation.setTranslator(FF, jF), this.lampLight.setTranslator(FF, jF), this.mailbox.setItemName(HF);
        for (const oF of this.panels) oF.setTranslator(FF, jF, HF)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose(), this.commandPacer.dispose();
        for (const FF of this.panels) FF.dispose()
      }
    }
    var Ho = pF(1233),
      oo = pF.n(Ho),
      vo = pF(20),
      Wo = pF(38984),
      to = pF(4989),
      Ko = pF(2364),
      zo = pF(2211),
      Co = pF(2200),
      qo = pF(36088),
      go = pF(1314),
      io = pF(1659),
      so = pF(1429);

    function Zo(FF) {
      let {
        controller: jF,
        minimap: pF,
        children: HF
      } = FF;
      const oF = (0, io.j)(NH, jF.getHudSnapshot()),
        [vF, WF] = (0, OF.useState)(jF.skills.getSnapshot().overallLevel);
      (0, io.h)(Aj, (FF => {
        WF(FF.overallLevel)
      }));
      const tF = (0, OF.useRef)(null);
      (0, io.h)(Op, (FF => {
        ! function(FF, jF) {
          if (null === FF || "function" !== typeof FF.animate) return;
          const pF = jF ? 1.35 : 1.15;
          FF.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${pF})`
          }, {
            transform: "scale(1)"
          }], {
            duration: jF ? 320 : 160,
            easing: "ease-out"
          }), FF.classList.toggle("Receiving", !jF), jF && (FF.classList.remove("Shine"), FF.offsetWidth, FF.classList.add("Shine"))
        }(tF.current, FF)
      }));
      const {
        t: KF
      } = (0, go.C)(), {
        isTouchScreen: zF
      } = (0, vo.p)(["isTouchScreen"]), [CF, gF] = (0, OF.useState)(null);
      return (0, to.j)(CF, ".SkyblockRightHud"), (0, Ko.h)(Ko.d, CF, {
        placement: Boolean(pF)
      }), (0, Tj.g)(CF, {
        edge: "right",
        placement: Boolean(pF)
      }), null !== oF || pF ? (0, so.jsx)(Wo.h, {
        placement: "topRight",
        children: (0, so.jsxs)("div", {
          className: oo()("SkyblockRightHud", {
            TouchScreen: zF
          }),
          children: [pF, null !== oF && (0, so.jsxs)("div", {
            ref: gF,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in oF ? (0, so.jsx)("div", {
              className: "SkyblockHudHelp",
              children: oF.hudHelpText
            }) : (0, so.jsxs)(so.Fragment, {
              children: [(0, so.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, so.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, so.jsx)("strong", {
                    style: {
                      color: qF.H.cyanUiText
                    },
                    children: KF(oF.hudZoneNameKey)
                  }), null !== vF && (0, so.jsx)("span", {
                    style: {
                      color: qF.H.goldUiText
                    },
                    children: KF("skyblockGame:level", {
                      level: (0, qo.h)(vF)
                    })
                  })]
                }), (0, so.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: tF,
                  children: [(0, so.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, so.jsx)(zo.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, qo.h)(oF.hudPurseCoins)]
                })]
              }), oF.hudClockText.length > 0 && (0, so.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, so.jsx)(Co.d, {
                  text: oF.hudClockText
                })
              })]
            }), HF, "hudZoneNameKey" in oF && (0, so.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var yo = pF(40928);

    function Jo(FF) {
      let {
        controller: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)();
      return (0, so.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: jF.display.mountPlayer,
        title: pF("skyblockGame:mapYouAreHere"),
        children: (0, so.jsx)(yo.d, {
          icon: "player"
        })
      })
    }
    const Ro = pF(40937),
      Do = Object.fromEntries(Ro.keys().map((FF => [FF.replace(/^\.\/(.*)\.png$/, "$1"), Ro(FF)])));

    function ho(FF, jF) {
      var pF;
      return null !== (pF = Do[FF]) && void 0 !== pF ? pF : Do[jF]
    }

    function bo(FF) {
      let {
        imageKey: jF,
        fallbackImageKey: pF,
        geometryKey: HF,
        alt: oF,
        className: vF
      } = FF;
      const [WF, tF] = (0, OF.useState)((() => function(FF, jF) {
        return [{
          id: 0,
          imageKey: FF,
          geometryKey: jF,
          phase: "shown"
        }]
      }(jF, HF))), KF = function(FF, jF, pF) {
        const HF = FF[FF.length - 1];
        if (HF.imageKey === jF && HF.geometryKey === pF) return FF;
        const oF = {
          id: HF.id + 1,
          imageKey: jF,
          geometryKey: pF,
          phase: "entering"
        };
        return HF.geometryKey === pF ? [{
          ...HF,
          phase: "leaving"
        }, oF] : [oF]
      }(WF, jF, HF);
      return KF !== WF && tF(KF), (0, so.jsx)(so.Fragment, {
        children: KF.map((FF => (0, so.jsx)("img", {
          className: oo()("SkyblockMapTerrainImage", vF, {
            Entering: "entering" === FF.phase,
            Leaving: "leaving" === FF.phase
          }),
          src: ho(FF.imageKey, pF),
          alt: "leaving" === FF.phase ? "" : oF,
          onAnimationEnd: () => {
            tF((jF => function(FF, jF) {
              return FF.flatMap((FF => FF.id !== jF ? [FF] : "leaving" === FF.phase ? [] : [{
                ...FF,
                phase: "shown"
              }]))
            }(jF, FF.id)))
          }
        }, FF.id)))
      })
    }
    var Oo = pF(5687),
      Yo = pF(1665);

    function Xo(FF) {
      if ("Tab" !== FF.key) return;
      const jF = Array.from(FF.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        pF = jF.indexOf(document.activeElement);
      var HF;
      if (FF.shiftKey && pF <= 0) FF.preventDefault(), null === (HF = jF.at(-1)) || void 0 === HF || HF.focus();
      else if (!FF.shiftKey && (-1 === pF || pF === jF.length - 1)) {
        var oF;
        FF.preventDefault(), null === (oF = jF[0]) || void 0 === oF || oF.focus()
      }
    }

    function Qo() {
      const FF = (0, OF.useRef)(null);
      return (0, OF.useCallback)((jF => {
        var pF;
        jF ? (FF.current = document.activeElement, jF.focus()) : null === (pF = FF.current) || void 0 === pF || pF.focus()
      }), [])
    }

    function mo(FF) {
      let {
        percent: jF,
        label: pF,
        levelUpToken: HF,
        colour: oF
      } = FF;
      return (0, so.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": pF,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": jF,
        "aria-valuetext": pF,
        children: [(0, so.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${jF/100})`
          }
        }), null !== HF && void 0 !== HF && (0, so.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": oF
          }
        }, HF)]
      })
    }

    function Io(FF) {
      let {
        mount: jF
      } = FF;
      return (0, so.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: jF,
        hidden: !0,
        children: (0, so.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, so.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, so.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Mo(FF, jF, pF, HF) {
      (0, OF.useLayoutEffect)((() => {
        const oF = FF.current;
        if (!pF || null === jF || void 0 === jF || !jF.local || !oF) return;
        const vF = Array.from(oF.querySelectorAll(".SkyblockMapNode")),
          WF = [...jF.points, ...jF.portals],
          tF = () => {
            const FF = oF.clientWidth,
              pF = oF.clientHeight,
              tF = vF.map(((oF, vF) => {
                const tF = WF[vF];
                return {
                  id: tF.id,
                  portal: vF >= jF.points.length,
                  x: tF.position[0] * FF / 100,
                  y: tF.position[1] * pF / 100,
                  width: oF.offsetWidth / HF,
                  height: oF.offsetHeight / HF
                }
              })),
              KF = new Map(WF.map(((FF, jF) => [FF.id, vF[jF]])));
            for (const jF of function(FF, jF, pF) {
                const HF = [],
                  oF = [...FF].sort(((FF, jF) => Number(jF.portal) - Number(FF.portal) || FF.id.localeCompare(jF.id)));
                for (const vF of oF) {
                  const FF = FF => Math.max(vF.width / 2, Math.min(jF - vF.width / 2, FF)),
                    oF = FF => Math.max(vF.height / 2, Math.min(pF - vF.height / 2, FF)),
                    WF = [FF(vF.x)],
                    tF = [oF(vF.y)];
                  for (const jF of HF) WF.push(FF(jF.x - (jF.width + vF.width) / 2 - 4), FF(jF.x + (jF.width + vF.width) / 2 + 4)), tF.push(oF(jF.y - (jF.height + vF.height) / 2 - 4), oF(jF.y + (jF.height + vF.height) / 2 + 4));
                  let KF = {
                      ...vF,
                      x: WF[0],
                      y: tF[0]
                    },
                    zF = 1 / 0,
                    CF = 1 / 0;
                  for (const jF of new Set(WF))
                    for (const FF of new Set(tF)) {
                      let pF = 0;
                      for (const WF of HF) pF += Math.max(0, (vF.width + WF.width) / 2 + 4 - Math.abs(jF - WF.x)) * Math.max(0, (vF.height + WF.height) / 2 + 4 - Math.abs(FF - WF.y));
                      const oF = (jF - vF.x) ** 2 + (FF - vF.y) ** 2;
                      (pF < zF || pF === zF && oF < CF) && (KF = {
                        ...vF,
                        x: jF,
                        y: FF
                      }, zF = pF, CF = oF)
                    }
                  HF.push(KF)
                }
                return HF
              }(tF, FF, pF)) {
              const FF = KF.get(jF.id);
              FF.style.left = `${jF.x}px`, FF.style.top = `${jF.y}px`
            }
          };
        tF();
        const KF = new ResizeObserver(tF);
        KF.observe(oF);
        for (const FF of vF) KF.observe(FF);
        return () => {
          KF.disconnect()
        }
      }), [FF, jF, pF, HF])
    }
    var To = pF(41029),
      Lo = pF(41037);

    function xo(FF) {
      var jF, pF, HF, oF;
      let {
        controller: vF,
        navigation: WF
      } = FF;
      const tF = (0, io.j)(zF, vF.getSnapshot()),
        {
          t: KF
        } = (0, go.C)(),
        CF = Qo(),
        qF = tF.presentation,
        gF = (0, OF.useRef)(null),
        iF = (0, OF.useRef)(null),
        lF = Boolean(tF.open && (null === qF || void 0 === qF ? void 0 : qF.local) && qF.background),
        sF = (0, To.c)(gF, lF, `${tF.open}|${tF.tab}|${null===qF||void 0===qF||null===(jF=qF.background)||void 0===jF?void 0:jF.geometryKey}`, null !== (pF = null === qF || void 0 === qF || null === (HF = qF.background) || void 0 === HF ? void 0 : HF.ratio) && void 0 !== pF ? pF : 2);
      if (Mo(iF, qF, tF.open, sF.view.zoom), !qF || !tF.open) return null;
      const ZF = qF.local ? qF.background : null,
        yF = {
          "--map-ratio": String(null !== (oF = null === ZF || void 0 === ZF ? void 0 : ZF.ratio) && void 0 !== oF ? oF : 2),
          backgroundColor: null === ZF || void 0 === ZF ? void 0 : ZF.colour
        },
        JF = {
          "--map-zoom": String(sF.view.zoom),
          transform: `translate(${100*sF.view.x}%, ${100*sF.view.y}%) scale(${sF.view.zoom})`
        };
      return (0, so.jsx)(Oo.b, {
        show: tF.open,
        close: vF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: CF,
          onKeyDown: Xo,
          children: [(0, so.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, so.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, so.jsx)("h2", {
                id: "skyblockMapTitle",
                children: KF("skyblockGame:map")
              }), qF.minimap && (0, so.jsx)("p", {
                children: qF.minimap.caption
              })]
            }), (0, so.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((FF => (0, so.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": FF === tF.tab ? "true" : void 0,
                className: oo()({
                  Selected: FF === tF.tab
                }),
                "aria-pressed": FF === tF.tab,
                onClick: () => {
                  vF.selectTab(FF)
                },
                children: KF("local" === FF ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, FF)))
            }), (0, so.jsx)(Yo.h, {
              padIgnore: !0,
              onClick: vF.dismiss
            })]
          }), (0, so.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, so.jsxs)("div", {
              ref: gF,
              className: oo()("SkyblockMapCanvas", {
                Local: qF.local,
                Overview: !qF.local,
                Zoomed: sF.view.zoom > 1
              }),
              style: yF,
              children: [(0, so.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: lF ? JF : void 0,
                children: (0, so.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: iF,
                  children: [ZF && (0, so.jsx)(bo, {
                    className: "SkyblockMapTerrain",
                    imageKey: ZF.imageKey,
                    fallbackImageKey: ZF.fallbackImageKey,
                    geometryKey: ZF.geometryKey,
                    alt: ZF.label
                  }), qF.local && (0, so.jsx)(Io, {
                    mount: WF.display.mountMapSearchArea
                  }), !qF.local && (0, so.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: qF.connections.map((FF => (0, so.jsx)("line", {
                      className: oo()({
                        Explored: FF.explored
                      }),
                      x1: FF.start[0],
                      y1: FF.start[1],
                      x2: FF.end[0],
                      y2: FF.end[1]
                    }, FF.id)))
                  }), qF.points.map((FF => {
                    const jF = !qF.local && FF.thumbnail ? Do[FF.thumbnail] : void 0;
                    return (0, so.jsxs)("div", {
                      className: oo()("SkyblockMapNode", {
                        Current: FF.current
                      }),
                      style: {
                        left: `${FF.position[0]}%`,
                        top: `${FF.position[1]}%`
                      },
                      children: [(0, so.jsxs)(Yo.f, {
                        className: oo()("SkyblockMapPin", {
                          Unknown: !FF.visited,
                          Current: FF.current
                        }),
                        disabled: tF.pending,
                        onClick: () => {
                          vF.travel(FF.travelKind, FF.travelId)
                        },
                        children: [jF && (0, so.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: jF,
                          alt: ""
                        }), !jF && (0, so.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, so.jsx)(yo.d, {
                            icon: FF.icon
                          })
                        }), (0, so.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: FF.name
                        })]
                      }), FF.current && (0, so.jsx)("span", {
                        className: oo()("SkyblockMapHereBadge", {
                          Above: FF.position[1] > 50
                        }),
                        children: KF("skyblockGame:mapYouAreHere")
                      })]
                    }, FF.id)
                  })), qF.portals.map((FF => (0, so.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${FF.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${FF.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, so.jsxs)(Yo.f, {
                      className: "SkyblockMapPin",
                      disabled: tF.pending,
                      onClick: () => {
                        vF.travel(FF.travelKind, FF.travelId)
                      },
                      children: [(0, so.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: FF.colour
                        },
                        "aria-hidden": "true",
                        children: (0, so.jsx)(yo.d, {
                          icon: FF.icon
                        })
                      }), (0, so.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: FF.name
                      })]
                    })
                  }, FF.id))), qF.local && (0, so.jsx)(Jo, {
                    controller: WF
                  })]
                })
              }), lF && (0, so.jsx)(Lo.e, {
                zoom: sF,
                zoomInLabel: KF("skyblockGame:mapZoomIn"),
                zoomOutLabel: KF("skyblockGame:mapZoomOut")
              }), (0, so.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: tF.feedback
              })]
            })
          }), (0, so.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [qF.progress && (0, so.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, so.jsx)("span", {
                children: qF.progress
              }), (0, so.jsx)(mo, {
                percent: qF.percent,
                label: qF.progress
              })]
            }), qF.noLandmarks && (0, so.jsx)("span", {
              children: KF("skyblockGame:mapNoLandmarks")
            }), qF.canTravel && (0, so.jsx)("span", {
              className: "SkyblockMapHint",
              children: KF("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function fo(FF) {
      let {
        view: jF,
        controller: pF,
        navigation: HF
      } = FF;
      const {
        t: oF
      } = (0, go.C)(), {
        isTouchScreen: vF
      } = (0, vo.p)(["isTouchScreen"]);
      return (0, so.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": oF("skyblockGame:mapLocal"),
        children: [vF && (0, so.jsx)(Yo.f, {
          className: "SkyblockMinimapOpen",
          onClick: pF.showLocal,
          children: oF("skyblockGame:map")
        }), (0, so.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: jF.colour
          },
          children: [(0, so.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: HF.display.mountTerrain,
            style: {
              width: jF.width,
              height: jF.height
            },
            children: [(0, so.jsx)(bo, {
              imageKey: jF.imageKey,
              fallbackImageKey: jF.fallbackImageKey,
              geometryKey: jF.geometryKey,
              alt: jF.label
            }), (0, so.jsx)(Io, {
              mount: HF.display.mountMinimapSearchArea
            }), jF.markers.map((FF => (0, so.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${FF.position[0]}%`,
                top: `${FF.position[1]}%`,
                color: FF.colour
              },
              title: FF.name,
              children: (0, so.jsx)(yo.d, {
                icon: FF.icon
              })
            }, FF.id)))]
          }), (0, so.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: oF("skyblockGame:mapYouAreHere"),
            children: (0, so.jsx)(yo.d, {
              icon: "player"
            })
          })]
        }), (0, so.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: jF.caption
        })]
      })
    }

    function ao(FF) {
      let {
        controller: jF
      } = FF;
      return (0, so.jsxs)("div", {
        className: "SkyblockCompass",
        ref: jF.display.mountCompass,
        children: [(0, so.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, so.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, so.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Vo(FF) {
      let {
        controller: jF,
        surface: pF
      } = FF;
      const {
        t: HF
      } = (0, go.C)(), oF = (0, io.j)(Aj, jF.getSnapshot()), vF = Qo();
      return oF.enabled ? (0, so.jsxs)(so.Fragment, {
        children: ["hud" === pF && (0, so.jsx)(Wo.h, {
          placement: "statBars",
          children: oF.hud && (0, so.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": oF.hud.colour
            },
            children: [(0, so.jsx)(mo, {
              percent: oF.hud.skill.percent,
              label: oF.hud.skill.xp,
              levelUpToken: oF.hud.levelUpToken,
              colour: oF.hud.colour
            }), (0, so.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, so.jsxs)("span", {
                children: [oF.hud.skill.label, " \xb7 ", oF.hud.skill.level]
              }), (0, so.jsx)("span", {
                children: oF.hud.gain
              })]
            })]
          })
        }), "hud" === pF && (0, so.jsx)(Wo.h, {
          children: oF.hud && (0, so.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, so.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, so.jsx)("strong", {
                children: oF.hud.skill.label
              }), (0, so.jsx)("span", {
                children: oF.hud.gain
              })]
            }), (0, so.jsx)(mo, {
              percent: oF.hud.skill.percent,
              label: oF.hud.skill.xp,
              levelUpToken: oF.hud.levelUpToken,
              colour: oF.hud.colour
            }), (0, so.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, so.jsx)("span", {
                children: oF.hud.skill.level
              }), (0, so.jsx)("span", {
                children: oF.hud.skill.xp
              })]
            })]
          })
        }), "menu" === pF && (0, so.jsx)(Oo.b, {
          show: oF.open,
          close: jF.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, so.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: vF,
            onKeyDown: Xo,
            children: [(0, so.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, so.jsxs)("div", {
                children: [(0, so.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: HF("skyblockGame:skills")
                }), (0, so.jsx)("p", {
                  children: HF("skyblockGame:skillsIntro")
                })]
              }), (0, so.jsx)(Yo.h, {
                padIgnore: !0,
                onClick: jF.dismiss
              })]
            }), (0, so.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, so.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: oF.skills.map((FF => (0, so.jsxs)(Yo.f, {
                  className: oo()("SkyblockSkillCard", {
                    Selected: FF.selected
                  }),
                  ariaPressed: FF.selected,
                  onClick: () => {
                    jF.select(FF.id)
                  },
                  children: [(0, so.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, so.jsx)(zo.c, {
                      itemName: FF.icon,
                      amount: 0
                    })
                  }), (0, so.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, so.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, so.jsx)("strong", {
                        children: FF.label
                      }), (0, so.jsx)("span", {
                        children: FF.level
                      })]
                    }), (0, so.jsx)(mo, {
                      percent: FF.percent,
                      label: `${FF.label}: ${FF.xp}`
                    }), (0, so.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: FF.xp
                    })]
                  })]
                }, FF.id)))
              }), oF.detail && (0, so.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, so.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, so.jsx)(zo.c, {
                    itemName: oF.detail.icon,
                    amount: 0
                  })
                }), (0, so.jsx)("h3", {
                  children: oF.detail.label
                }), (0, so.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: oF.detail.level
                }), (0, so.jsx)("p", {
                  children: oF.detail.description
                }), (0, so.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, so.jsx)("strong", {
                    children: HF("skyblockGame:currentBenefit")
                  }), (0, so.jsx)("span", {
                    children: oF.detail.benefit
                  })]
                }), (0, so.jsx)(mo, {
                  percent: oF.detail.percent,
                  label: oF.detail.xp
                }), (0, so.jsx)("p", {
                  children: oF.detail.xp
                }), (0, so.jsx)("h4", {
                  children: HF("skyblockGame:earnXp")
                }), (0, so.jsx)("ul", {
                  children: oF.detail.sources.map((FF => (0, so.jsx)("li", {
                    children: FF
                  }, FF)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Eo = pF(1587),
      no = pF(6110),
      Bo = pF(344);

    function Ao(FF) {
      let {
        item: jF
      } = FF;
      return (0, so.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, so.jsx)(zo.c, {
          itemName: jF,
          amount: 0
        })
      })
    }

    function Uo(FF) {
      let {
        name: jF,
        percent: pF,
        progress: HF
      } = FF;
      return (0, so.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, so.jsx)(mo, {
          percent: pF,
          label: `${(0,Bo.sb)(jF)}: ${HF}`
        }), (0, so.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: HF
        })]
      })
    }

    function eo(FF) {
      let {
        subquests: jF,
        showDescriptions: pF = !1
      } = FF;
      return (0, so.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: jF.map((FF => {
          const jF = pF && "completed" === FF.status,
            HF = (0, so.jsxs)("li", {
              className: oo()("SkyblockQuestStep", FF.status, {
                JustFinished: FF.justFinished,
                JustUnlocked: FF.justUnlocked
              }),
              tabIndex: jF ? 0 : void 0,
              children: [null !== FF.iconItem && (0, so.jsx)(Ao, {
                item: FF.iconItem
              }), null === FF.iconItem && (0, so.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === FF.status ? "\u2713" : "skipped" === FF.status ? "\u2212" : "\u25cb"
              }), (0, so.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, so.jsx)("strong", {
                  children: (0, so.jsx)(no.e, {
                    text: FF.name
                  })
                }), pF && !jF && (0, so.jsx)("span", {
                  children: (0, so.jsx)(no.e, {
                    text: FF.description
                  })
                }), null !== FF.barPercent && (0, so.jsx)(Uo, {
                  name: FF.name,
                  percent: FF.barPercent,
                  progress: FF.progress
                }), null === FF.barPercent && !jF && (0, so.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: FF.statusLabel
                })]
              })]
            }, FF.id);
          return jF ? (0, so.jsx)(Eo.f, {
            delayShow: 200,
            tooltipInner: (0, so.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, so.jsx)("span", {
                children: (0, so.jsx)(no.e, {
                  text: FF.description
                })
              }), (0, so.jsx)("strong", {
                children: FF.statusLabel
              })]
            }),
            children: HF
          }, FF.id) : HF
        }))
      })
    }

    function Go(FF) {
      let {
        quest: jF,
        select: pF
      } = FF;
      const {
        t: HF
      } = (0, go.C)(), oF = jF.focusStep;
      return (0, so.jsxs)(Yo.f, {
        className: oo()("SkyblockQuestCard", {
          Selected: jF.selected,
          Tracked: jF.tracked
        }),
        onClick: () => {
          pF(jF.id)
        },
        children: [(0, so.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, so.jsx)("strong", {
            children: (0, so.jsx)(no.e, {
              text: jF.name
            })
          }), jF.tracked && (0, so.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: HF("skyblockGame:currentQuest")
          })]
        }), oF && (0, so.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== oF.iconItem && (0, so.jsx)(Ao, {
            item: oF.iconItem
          }), (0, so.jsx)(Uo, {
            name: oF.name,
            percent: oF.barPercent,
            progress: oF.progress
          })]
        }), (0, so.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: jF.progress
        })]
      })
    }

    function So(FF) {
      let {
        controller: jF,
        surface: pF
      } = FF;
      const HF = (0, io.j)(Sj, jF.getSnapshot()),
        {
          t: oF
        } = (0, go.C)(),
        vF = Qo();
      return HF.enabled ? (0, so.jsxs)(so.Fragment, {
        children: ["hud" === pF && (0, so.jsx)(so.Fragment, {
          children: HF.tracked && (0, so.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: Gj,
            children: (0, so.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [HF.trackedStepPulse > 0 && (0, so.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, HF.trackedStepPulse), (0, so.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: oF("skyblockGame:currentQuest")
              }), (0, so.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, so.jsx)("strong", {
                  children: (0, so.jsx)(no.e, {
                    text: HF.tracked.name
                  })
                }), null !== HF.tracked.clock && (0, so.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: HF.tracked.clock
                })]
              }), (0, so.jsx)(eo, {
                subquests: HF.tracked.subquests
              })]
            })
          })
        }), "menu" === pF && (0, so.jsx)(Oo.b, {
          show: HF.open,
          close: jF.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, so.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: vF,
            onKeyDown: Xo,
            children: [(0, so.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, so.jsx)("div", {
                children: (0, so.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: oF("skyblockGame:quests")
                })
              }), (0, so.jsx)(Yo.h, {
                padIgnore: !0,
                onClick: jF.dismiss
              })]
            }), (0, so.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, so.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, so.jsx)("h3", {
                  children: oF("skyblockGame:current")
                }), 0 === HF.active.length && (0, so.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: oF("skyblockGame:noActiveQuests")
                }), HF.active.map((FF => (0, so.jsx)(Go, {
                  quest: FF,
                  select: jF.select
                }, FF.id))), (0, so.jsx)("h3", {
                  children: (0, so.jsxs)("button", {
                    type: "button",
                    className: oo()("SkyblockQuestSectionToggle", {
                      Expanded: HF.completedExpanded
                    }),
                    "aria-expanded": HF.completedExpanded,
                    onClick: jF.toggleCompleted,
                    children: [(0, so.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), oF("skyblockGame:completed"), (0, so.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: HF.completed.length
                    })]
                  })
                }), HF.completedExpanded && 0 === HF.completed.length && (0, so.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: oF("skyblockGame:noCompletedQuests")
                }), HF.completedExpanded && HF.completed.map((FF => (0, so.jsx)(Go, {
                  quest: FF,
                  select: jF.select
                }, FF.id)))]
              }), HF.detail && (0, so.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [HF.detail.completed && (0, so.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: oF("skyblockGame:completedQuest")
                }), (0, so.jsx)("h3", {
                  children: (0, so.jsx)(no.e, {
                    text: HF.detail.name
                  })
                }), (0, so.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, so.jsx)(no.e, {
                    text: HF.detail.description
                  })
                }), (0, so.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [HF.detail.progress, null !== HF.detail.clock && (0, so.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: HF.detail.clock
                  })]
                }), (0, so.jsx)(eo, {
                  subquests: HF.detail.subquests,
                  showDescriptions: !0
                }), HF.detail.tracked && (0, so.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: HF.detail.trackLabel
                }), !HF.detail.completed && !HF.detail.tracked && (0, so.jsx)(Yo.l, {
                  onClick: jF.trackSelected,
                  disabled: !HF.detail.canTrack,
                  children: HF.detail.trackLabel
                }), HF.detail.canViewDialogue && (0, so.jsx)(Yo.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: jF.viewDialogue,
                  children: oF("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var wo = pF(1550),
      co = pF(3873);

    function uo(FF, jF, pF, HF, oF) {
      const vF = FF => "linear" === oF ? FF : {
          jW: oF,
          point: FF
        },
        WF = {};
      for (const [tF, KF] of HF)
        for (const [jF, pF] of Object.entries(FF(tF, KF, vF))) WF[jF] ??= {
          timeline: []
        }, WF[jF].timeline.push(pF);
      return {
        rv: jF,
        loop: pF,
        Pv: WF
      }
    }
    const ro = .547,
      ko = .022,
      Po = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      No = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function Fv(FF, jF, pF) {
      const {
        drop: HF = 0,
        shift: oF = 0,
        torso: vF = 0,
        nod: WF = 0,
        tilt: tF = 0,
        legs: KF = [0, 0],
        arms: zF = 0,
        spread: CF = 0
      } = jF, qF = ro * Math.cos(vF) - ko * Math.sin(vF), gF = ro * Math.sin(vF) + ko * Math.cos(vF), iF = pF([0, -HF, oF]);
      return {
        LowerBody: {
          timeFraction: FF,
          position: iF,
          rotation: pF([0, 0, 0])
        },
        UpperBody: {
          timeFraction: FF,
          position: iF,
          rotation: pF([vF, 0, tF])
        },
        HeadMesh: {
          timeFraction: FF,
          position: pF([0, qF - ro - HF, gF - ko + oF]),
          rotation: pF([vF + WF, 0, tF])
        },
        LegLeftMesh: {
          timeFraction: FF,
          rotation: pF([KF[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: FF,
          rotation: pF([KF[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: FF,
          rotation: pF([zF, 0, CF])
        },
        ArmRightMesh: {
          timeFraction: FF,
          rotation: pF([zF, 0, -CF])
        }
      }
    }

    function jv(FF, jF, pF) {
      return uo(Fv, FF, jF, pF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function pv(FF) {
      return "number" === typeof FF ? [FF, FF] : FF
    }

    function Hv(FF, jF, pF) {
      const {
        rise: HF = 0,
        shift: oF = 0,
        torso: vF = 0,
        twist: WF = 0,
        tilt: tF = 0,
        nod: KF = 0,
        cock: zF = 0,
        arms: CF = 0,
        spread: qF = 0
      } = jF, [gF, iF] = pv(CF), [lF, sF] = pv(qF);
      return {
        TorsoNode: {
          timeFraction: FF,
          position: pF([0, HF, oF]),
          rotation: pF([vF, WF, tF])
        },
        HeadMesh: {
          timeFraction: FF,
          rotation: pF([KF, 0, zF])
        },
        ArmLeftMesh: {
          timeFraction: FF,
          rotation: pF([gF, 0, lF])
        },
        ArmRightMesh: {
          timeFraction: FF,
          rotation: pF([iF, 0, -sF])
        }
      }
    }
    const ov = [1.0625, -1, 0];

    function vv(FF) {
      return "number" === typeof FF ? [FF, FF] : FF
    }

    function Wv(FF, jF, pF) {
      const {
        drop: HF = 0,
        shift: oF = 0,
        torso: vF = 0,
        tilt: WF = 0,
        nod: tF = 0,
        cock: KF = 0,
        legs: zF = [0, 0],
        arms: CF = 0,
        spread: qF = 0
      } = jF, [gF, iF] = vv(CF), [lF, sF] = vv(qF), ZF = -vF, yF = -WF, [JF, RF, DF] = function(FF, jF) {
        const [pF, HF, oF] = [-ov[0], ov[1], -ov[2]], vF = pF * Math.cos(jF) - HF * Math.sin(jF), WF = pF * Math.sin(jF) + HF * Math.cos(jF);
        return [vF - pF, -(WF * Math.cos(FF) - oF * Math.sin(FF) - HF), WF * Math.sin(FF) + oF * Math.cos(FF) - oF]
      }(ZF, yF), hF = pF([0, -HF, oF]);
      return {
        TorsoNode: {
          timeFraction: FF,
          position: pF([JF, RF - HF, DF + oF]),
          rotation: pF([ZF, 0, yF])
        },
        HeadMesh: {
          timeFraction: FF,
          rotation: pF([-tF, 0, -KF])
        },
        ArmLeftMesh: {
          timeFraction: FF,
          rotation: pF([-gF, 0, -lF])
        },
        ArmRightMesh: {
          timeFraction: FF,
          rotation: pF([-iF, 0, sF])
        },
        LegLeftMesh: {
          timeFraction: FF,
          position: hF,
          rotation: pF([-zF[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: FF,
          position: hF,
          rotation: pF([-zF[1], 0, 0])
        }
      }
    }
    var tv = pF(39464),
      Kv = pF(40787),
      zv = pF(41045);

    function Cv(FF, jF, pF) {
      var HF, oF;
      const vF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return FF + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - FF) * pF
        },
        [WF, tF] = null !== (HF = FF.legs) && void 0 !== HF ? HF : [0, 0],
        [KF, zF] = null !== (oF = jF.legs) && void 0 !== oF ? oF : [0, 0];
      return {
        drop: vF(FF.drop, jF.drop),
        shift: vF(FF.shift, jF.shift),
        torso: vF(FF.torso, jF.torso),
        nod: vF(FF.nod, jF.nod),
        tilt: vF(FF.tilt, jF.tilt),
        legs: [vF(WF, KF), vF(tF, zF)],
        arms: vF(FF.arms, jF.arms),
        spread: vF(FF.spread, jF.spread)
      }
    }
    const qv = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      gv = jv(4400, !0, [
        [0, qv],
        [.16, {
          ...qv,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, qv],
        [.44, {
          ...qv,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Cv(qv, Po, .7)],
        [.66, Cv(qv, Po, .78)],
        [.74, Cv(qv, No, .65)],
        [.86, {
          ...qv,
          drop: .14
        }],
        [1, qv]
      ], "catmull-rom-spline"),
      iv = {
        ...qv,
        drop: .14,
        torso: .3,
        spread: .4
      },
      lv = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      sv = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Zv = {
        caveGolem: gv,
        magmaGolem: jv(3600, !0, [
          [0, iv],
          [.12, {
            ...iv,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...iv,
            tilt: -.08
          }],
          [.4, {
            ...iv,
            tilt: .06,
            drop: .11
          }],
          [.52, Cv(iv, Po, .9)],
          [.62, Cv(iv, No, .8)],
          [.7, Cv(iv, No, .45)],
          [.78, Cv(iv, No, .85)],
          [.9, {
            ...iv,
            drop: .17
          }],
          [1, iv]
        ], "catmull-rom-spline"),
        frostWraith: function(FF, jF, pF) {
          return uo(Hv, FF, jF, pF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, lv],
          [.14, {
            ...lv,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...lv,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...lv,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...lv,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...lv,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...lv,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...lv,
            rise: .16,
            tilt: -.04
          }],
          [1, lv]
        ], "catmull-rom-spline"),
        tikiTerror: function(FF, jF, pF) {
          return uo(Wv, FF, jF, pF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, sv],
          [.16, {
            ...sv,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, sv],
          [.44, {
            ...sv,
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
            ...sv,
            drop: .1
          }],
          [1, sv]
        ], "catmull-rom-spline")
      },
      yv = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      Jv = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Rv = Object.fromEntries(Object.entries(Zv).map((FF => {
        let [jF, pF] = FF;
        return [jF, (0, zv.e)((0, tv.e)(pF), jF)]
      })));

    function Dv(FF) {
      const jF = function(FF) {
        var jF;
        const pF = (0, Kv.b)(FF).poseRig;
        return null !== (jF = Jv[FF]) && void 0 !== jF ? jF : void 0 === pF ? null : yv[pF]
      }(FF);
      return null === jF ? null : Rv[jF]
    }

    function hv(FF) {
      return {
        "--difficulty-colour": FF
      }
    }
    const bv = (0, OF.lazy)((() => (0, co.c)(pF.e(242).then((() => pF(54947))), (FF => FF.MobPreview))));

    function Ov(FF) {
      var jF, pF, HF;
      let {
        picker: oF,
        controller: vF
      } = FF;
      const {
        t: WF
      } = (0, go.C)(), tF = Qo(), {
        page: KF
      } = oF;
      return (0, so.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: tF,
        onKeyDown: FF => {
          "ArrowLeft" === FF.key ? (FF.preventDefault(), FF.stopPropagation(), vF.previous()) : "ArrowRight" === FF.key ? (FF.preventDefault(), FF.stopPropagation(), vF.next()) : Xo(FF)
        },
        style: hv(KF.colour),
        children: [(0, so.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, so.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: oF.dungeonName
          }), (0, so.jsx)(Yo.h, {
            padIgnore: !0,
            onClick: vF.dismiss
          })]
        }), (0, so.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, so.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, so.jsx)(Yo.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !oF.canPrevious,
              onClick: vF.previous,
              children: (0, so.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, so.jsx)(wo.e, {
                  name: "angle-up"
                })
              })
            }), (0, so.jsxs)("div", {
              className: oo()("SkyblockBossPickerBoss", {
                Locked: !KF.unlocked
              }),
              children: [null !== KF.bossMobType && (0, so.jsx)(OF.Suspense, {
                fallback: (0, so.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, so.jsx)(bv, {
                  className: "SkyblockBossPickerModel",
                  mobType: KF.bossMobType,
                  variation: KF.bossMobVariation,
                  animation: null !== (jF = Dv(KF.bossMobType)) && void 0 !== jF ? jF : void 0
                })
              }), null === KF.bossMobType && (0, so.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, so.jsx)(Yo.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !oF.canNext,
              onClick: vF.next,
              children: (0, so.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, so.jsx)(wo.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, so.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, so.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [KF.beaten && (0, so.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), KF.label]
            }), (0, so.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (pF = KF.bossName) && void 0 !== pF ? pF : "???"
            }), (0, so.jsxs)("span", {
              className: oo()("SkyblockBossPickerRecord", {
                Locked: null !== KF.lockedHint
              }),
              children: [null !== KF.lockedHintHighlight && (0, so.jsxs)(so.Fragment, {
                children: [KF.lockedHintHighlight.before, (0, so.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: hv(KF.lockedHintHighlight.colour),
                  children: [null !== KF.lockedHintHighlight.icon && (0, so.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, so.jsx)(zo.c, {
                      itemName: KF.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), KF.lockedHintHighlight.name]
                }), KF.lockedHintHighlight.after]
              }), null === KF.lockedHintHighlight && (null !== (HF = KF.lockedHint) && void 0 !== HF ? HF : KF.summary)]
            })]
          }), (0, so.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: oF.pages.map((FF => (0, so.jsx)("span", {
              className: oo()("SkyblockBossPickerDot", {
                Current: FF.current,
                Locked: !FF.unlocked
              }),
              style: hv(FF.colour)
            }, FF.difficulty)))
          }), (0, so.jsx)(Yo.o, {
            className: "SkyblockBossPickerFight",
            disabled: !KF.unlocked,
            onClick: vF.enter,
            children: WF("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function Yv(FF) {
      let {
        dungeon: jF,
        select: pF
      } = FF;
      return (0, so.jsxs)(Yo.f, {
        className: oo()("SkyblockDungeonCard", {
          Selected: jF.selected
        }),
        onClick: () => {
          pF(jF.id)
        },
        children: [(0, so.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, so.jsx)("strong", {
            children: jF.name
          }), (0, so.jsx)("span", {
            children: jF.beatenSummary
          })]
        }), (0, so.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: jF.difficulties.map((FF => (0, so.jsxs)("span", {
            className: oo()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: FF.beaten
            }),
            style: hv(FF.colour),
            title: FF.summary,
            children: [FF.beaten && (0, so.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), FF.label]
          }, FF.difficulty)))
        })]
      })
    }

    function Xv(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(rj, jF.getSnapshot()),
        {
          t: HF
        } = (0, go.C)(),
        oF = Qo();
      return pF.enabled ? (0, so.jsxs)(Oo.b, {
        show: pF.open,
        close: jF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [pF.picker && (0, so.jsx)(Ov, {
          picker: pF.picker,
          controller: jF
        }), !pF.picker && (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: oF,
          onKeyDown: Xo,
          children: [(0, so.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: HF("skyblockGame:dungeons")
              }), (0, so.jsx)("p", {
                children: HF("skyblockGame:dungeonsIntro")
              })]
            }), (0, so.jsx)(Yo.h, {
              padIgnore: !0,
              onClick: jF.dismiss
            })]
          }), (0, so.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, so.jsx)("div", {
              className: "SkyblockDungeonList",
              children: pF.dungeons.map((FF => (0, so.jsx)(Yv, {
                dungeon: FF,
                select: jF.select
              }, FF.id)))
            }), pF.detail && (0, so.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, so.jsx)("h3", {
                children: pF.detail.name
              }), (0, so.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: pF.detail.difficulties.map((FF => (0, so.jsxs)("li", {
                  className: oo()("SkyblockDungeonRecord", {
                    Beaten: FF.beaten
                  }),
                  children: [(0, so.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: hv(FF.colour),
                    children: [FF.beaten && (0, so.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), FF.label]
                  }), (0, so.jsx)("span", {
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

    function Qv(FF) {
      let {
        collection: jF,
        select: pF
      } = FF;
      return (0, so.jsxs)(Yo.f, {
        className: oo()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: jF.selected,
          Locked: jF.locked
        }),
        ariaPressed: jF.selected,
        onClick: () => {
          pF(jF.id)
        },
        children: [(0, so.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, so.jsx)(zo.c, {
            itemName: jF.icon,
            amount: 0
          })
        }), (0, so.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, so.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, so.jsx)("strong", {
              children: jF.name
            }), (0, so.jsx)("span", {
              children: jF.tier
            })]
          }), (0, so.jsx)(mo, {
            percent: jF.percent,
            label: `${jF.name}: ${jF.progress}`
          }), (0, so.jsx)("span", {
            className: "SkyblockSkillXp",
            children: jF.progress
          })]
        })]
      })
    }

    function mv(FF) {
      let {
        collection: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)();
      return (0, so.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, so.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, so.jsx)(zo.c, {
            itemName: jF.icon,
            amount: 0
          })
        }), (0, so.jsx)("h3", {
          children: jF.name
        }), (0, so.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: jF.tier
        }), (0, so.jsx)("p", {
          children: jF.locked ? pF("skyblockGame:collectionLocked") : jF.count
        }), null !== jF.nextReward && (0, so.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, so.jsx)("strong", {
            children: pF("skyblockGame:collectionNextReward")
          }), (0, so.jsx)("span", {
            children: jF.nextReward
          })]
        }), (0, so.jsx)(mo, {
          percent: jF.percent,
          label: jF.progress
        }), (0, so.jsx)("p", {
          children: jF.progress
        })]
      })
    }

    function Iv(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(yp, jF.getSnapshot()),
        {
          t: HF
        } = (0, go.C)(),
        oF = Qo();
      return pF.enabled ? (0, so.jsx)(Oo.b, {
        show: pF.open,
        close: jF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: oF,
          onKeyDown: Xo,
          children: [(0, so.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: HF("skyblockGame:collections")
              }), (0, so.jsxs)("p", {
                children: [HF("skyblockGame:collectionsIntro"), " ", pF.tiersUnlocked]
              })]
            }), (0, so.jsx)(Yo.h, {
              padIgnore: !0,
              onClick: jF.dismiss
            })]
          }), (0, so.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: pF.categories.map((FF => (0, so.jsxs)(Yo.f, {
              className: oo()("SkyblockCollectionCategory", {
                Selected: FF.selected
              }),
              ariaPressed: FF.selected,
              padTabSelected: FF.selected,
              onClick: () => {
                jF.selectCategory(FF.id)
              },
              children: [(0, so.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, so.jsx)(zo.c, {
                  itemName: FF.icon,
                  amount: 0
                })
              }), (0, so.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, so.jsx)("strong", {
                  children: FF.label
                }), (0, so.jsx)("span", {
                  children: FF.tiers
                })]
              })]
            }, FF.id)))
          }), (0, so.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, so.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: pF.collections.map((FF => (0, so.jsx)(Qv, {
                collection: FF,
                select: jF.select
              }, FF.id)))
            }), pF.detail && (0, so.jsx)(mv, {
              collection: pF.detail
            })]
          })]
        })
      }) : null
    }
    const Mv = ["completed", "active", "available", "locked"],
      Tv = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function Lv(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(Mp, jF.getSnapshot()),
        {
          t: HF
        } = (0, go.C)(),
        oF = Qo();
      return pF.enabled ? (0, so.jsx)(Oo.b, {
        show: pF.open,
        close: jF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: oF,
          onKeyDown: Xo,
          children: [(0, so.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: HF("skyblockDevQuests:title")
              }), (0, so.jsx)("p", {
                children: HF("skyblockDevQuests:intro")
              })]
            }), (0, so.jsx)(Yo.h, {
              onClick: jF.dismiss
            })]
          }), (0, so.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Mv.map((FF => (0, so.jsx)("span", {
              className: oo()("SkyblockQuestGraphLegendState", FF),
              children: HF(`skyblockDevQuests:state_${FF}`)
            }, FF))), Tv.map((FF => (0, so.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, so.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, so.jsx)("line", {
                  className: oo()("SkyblockQuestGraphEdge", FF),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), HF(`skyblockDevQuests:edge_${FF}`)]
            }, FF)))]
          }), (0, so.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, so.jsxs)("div", {
              className: oo()("SkyblockQuestGraphCanvas", {
                Planning: pF.planning
              }),
              style: {
                width: pF.width,
                height: pF.height
              },
              children: [(0, so.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: pF.width,
                height: pF.height,
                "aria-hidden": "true",
                children: [(0, so.jsx)("defs", {
                  children: (0, so.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, so.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), pF.edges.map((FF => (0, so.jsx)("path", {
                  className: oo()("SkyblockQuestGraphEdge", FF.kind, {
                    InPlan: FF.inPlan
                  }),
                  d: FF.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, FF.key)))]
              }), pF.nodes.map((FF => (0, so.jsxs)("button", {
                type: "button",
                className: oo()("SkyblockQuestGraphNode", FF.state, {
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
                  jF.hover(FF.id)
                },
                onMouseLeave: () => {
                  jF.hover(null)
                },
                onFocus: () => {
                  jF.hover(FF.id)
                },
                onBlur: () => {
                  jF.hover(null)
                },
                onClick: () => {
                  jF.jump(FF.id)
                },
                children: [(0, so.jsx)("strong", {
                  children: FF.name
                }), (0, so.jsx)("span", {
                  children: FF.detail
                })]
              }, FF.id)))]
            })
          })]
        })
      }) : null
    }
    const xv = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      fv = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${ep}ms`,
        "--forge-duration": "2150ms"
      },
      av = Array.from({
        length: 18
      }, ((FF, jF) => ({
        "--ember-left": `${(4+92*(.618034*jF%1)).toFixed(1)}%`,
        "--ember-size": 3 + jF % 3 * 2 + "px",
        "--ember-drift": 14 * (jF % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*jF%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*jF%8).toFixed(2)}s`
      })));

    function Vv(FF) {
      if (FF.style.removeProperty("--part-size"), null === FF.parentElement || "wrap" === getComputedStyle(FF.parentElement).flexWrap) return;
      const jF = [...FF.children],
        pF = getComputedStyle(FF),
        HF = parseFloat(pF.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        oF = (FF.clientHeight - parseFloat(pF.rowGap) * (jF.length - 1)) / jF.length,
        vF = jF.map((FF => {
          const jF = getComputedStyle(FF),
            pF = FF.querySelector("h3"),
            vF = FF.querySelector(".SkyblockForgeParts");
          if (null === pF || null === vF) return HF;
          const WF = oF - parseFloat(jF.paddingTop) - parseFloat(jF.paddingBottom) - pF.offsetHeight - parseFloat(getComputedStyle(pF).marginBottom),
            tF = parseFloat(getComputedStyle(vF).columnGap),
            KF = vF.children.length;
          let zF = 0;
          for (let HF = 1; HF <= KF; HF++) {
            const FF = Math.ceil(KF / HF);
            zF = Math.max(zF, Math.min((vF.clientWidth - tF * (HF - 1)) / HF, (WF - tF * (FF - 1)) / FF))
          }
          return zF
        }));
      FF.style.setProperty("--part-size", `${Math.floor(Math.max(HF,Math.min(...vF)))}px`)
    }

    function Ev(FF) {
      var jF, pF, HF, oF, vF;
      let {
        controller: WF
      } = FF;
      const tF = (0, io.j)(Pp, WF.getSnapshot()),
        {
          t: KF
        } = (0, go.C)(),
        zF = Qo(),
        CF = function() {
          const FF = (0, OF.useRef)(null),
            jF = (0, OF.useRef)(null);
          return (0, OF.useLayoutEffect)((() => {
            null !== FF.current && Vv(FF.current)
          })), (0, OF.useCallback)((pF => {
            var HF;
            null === (HF = jF.current) || void 0 === HF || HF.disconnect(), jF.current = null, FF.current = pF, null !== pF && (jF.current = new ResizeObserver((() => {
              Vv(pF)
            })), jF.current.observe(pF))
          }), [])
        }(),
        gF = function(FF) {
          const jF = (0, OF.useRef)(null);
          return (0, OF.useLayoutEffect)((() => {
            const FF = jF.current;
            if (null !== FF) {
              FF.style.removeProperty("font-size");
              for (let jF = 1.7; jF > 1.1 && FF.scrollWidth > FF.clientWidth; jF -= .1) FF.style.fontSize = jF - .1 + "rem"
            }
          }), [FF]), (0, OF.useCallback)((FF => {
            jF.current = FF
          }), [])
        }(null === (jF = tF.preview) || void 0 === jF ? void 0 : jF.name),
        iF = (0, OF.useRef)(null),
        lF = (0, OF.useRef)({}),
        sF = tF.forging,
        ZF = null !== (pF = null === sF || void 0 === sF ? void 0 : sF.preview.tier) && void 0 !== pF ? pF : 0,
        yF = null !== (HF = null === sF || void 0 === sF ? void 0 : sF.preview.named) && void 0 !== HF && HF,
        JF = (0, OF.useMemo)((() => {
          return null === sF ? null : {
            flames: (FF = ZF, jF = yF, Array.from({
              length: 26 + 6 * FF + (jF ? 20 : 0)
            }, ((FF, jF) => {
              const pF = jF < 6,
                HF = Math.random() * Math.PI * 2,
                oF = pF ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                vF = Math.cos(HF) * oF,
                WF = Math.sin(HF) * oF - 2 - 3 * Math.random(),
                tF = Math.random(),
                [KF, zF, CF] = pF ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : tF < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : tF < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [tF < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": KF,
                "--x0": `${(.15*vF).toFixed(2)}rem`,
                "--y0": `${(.15*WF).toFixed(2)}rem`,
                "--x": `${vF.toFixed(2)}rem`,
                "--y": `${WF.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${zF.toFixed(2)}rem`,
                "--duration": `${Math.round(CF)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: wp(ZF, yF)
          };
          var FF, jF
        }), [null === sF || void 0 === sF ? void 0 : sF.id]);
      if (!tF.enabled) return null;
      const RF = tF.preview,
        DF = tF.arriving,
        hF = null !== DF && !DF.sameSword,
        bF = null !== RF && (0, so.jsx)(zo.c, {
          itemName: RF.baseSword,
          amount: 0,
          enchantmentTier: RF.enchantmentTier
        });
      return (0, so.jsx)(Oo.b, {
        show: tF.open,
        close: WF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: zF,
          onKeyDown: Xo,
          children: [(0, so.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: av.map(((FF, jF) => (0, so.jsx)("span", {
              style: FF
            }, jF)))
          }), (0, so.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: KF("skyblockGame:forgeTitle")
              }), (0, so.jsx)("p", {
                children: KF("skyblockGame:forgeIntro")
              })]
            }), (0, so.jsx)(Yo.h, {
              onClick: WF.dismiss
            })]
          }), (0, so.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, so.jsx)("div", {
              ref: CF,
              className: oo()("SkyblockForgeSlots", {
                Locked: null !== sF
              }),
              children: tF.slots.map((FF => (0, so.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, so.jsx)("h3", {
                  children: FF.label
                }), (0, so.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: FF.parts.map((jF => (0, so.jsx)("button", {
                    type: "button",
                    className: oo()("SkyblockForgePart", {
                      Selected: jF.selected,
                      Missing: jF.placeholder
                    }),
                    disabled: jF.placeholder,
                    title: jF.placeholder ? KF("skyblockGame:forgePickParts") : jF.itemName,
                    "aria-pressed": jF.selected,
                    onClick: () => {
                      WF.select(FF.kind, jF.material)
                    },
                    children: (0, so.jsx)(zo.c, {
                      itemName: jF.itemName,
                      amount: jF.owned
                    })
                  }, jF.material)))
                })]
              }, FF.kind)))
            }), (0, so.jsxs)("div", {
              className: oo()("SkyblockForgeAnvil", {
                Named: null === RF || void 0 === RF ? void 0 : RF.named
              }),
              style: {
                "--tier": null === RF ? "transparent" : qF.sb[RF.enchantmentTier]
              },
              children: [(0, so.jsxs)("div", {
                className: oo()("SkyblockForgeAltar", {
                  Forging: null !== sF
                }),
                style: null === sF ? void 0 : fv,
                children: [(0, so.jsxs)("div", {
                  className: oo()("SkyblockForgeMount", {
                    Arrive: null !== DF
                  }),
                  children: [null === RF && (0, so.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, so.jsx)(zo.c, {
                      itemName: tF.unformedSword,
                      amount: 0
                    })
                  }), null !== RF && (0, so.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== RF && null === sF && (0, so.jsx)("div", {
                    ref: iF,
                    className: "SkyblockForgeFloat",
                    children: (0, so.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: bF
                    })
                  }), null !== RF && (0, so.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Sp.map(((FF, jF) => (0, so.jsx)("span", {
                      className: oo()({
                        Rune: "" !== FF.rune
                      }),
                      style: FF.style,
                      children: FF.rune
                    }, jF)))
                  }), null !== sF && null !== JF && (0, so.jsxs)(so.Fragment, {
                    children: [(0, so.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, so.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: JF.flames.map(((FF, jF) => (0, so.jsx)("span", {
                        style: FF
                      }, jF)))
                    }), (0, so.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: lF.current,
                      children: (0, so.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: bF
                      })
                    }), (0, so.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, so.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (ZF >= 4 || yF) && (0, so.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, so.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: JF.sparks.map(((FF, jF) => (0, so.jsx)("span", {
                        style: FF
                      }, jF)))
                    }), (0, so.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, so.jsx)("p", {
                  className: oo()("SkyblockForgeStatus", null === (oF = tF.status) || void 0 === oF ? void 0 : oF.tone),
                  children: null === (vF = tF.status) || void 0 === vF ? void 0 : vF.text
                })]
              }), null === RF && (0, so.jsx)("p", {
                className: oo()("SkyblockForgeName Waiting", {
                  ArriveText: hF
                }),
                children: KF(tF.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== RF && (0, so.jsx)("h3", {
                ref: gF,
                className: oo()("SkyblockForgeName", {
                  ArriveText: hF
                }),
                title: RF.name,
                children: RF.name
              }), (null === RF || void 0 === RF ? void 0 : RF.named) && (0, so.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: KF("skyblockGame:forgeSecret")
              }), (0, so.jsxs)(Yo.o, {
                className: "SkyblockForgeButton",
                disabled: !tF.canForge,
                title: null === RF ? void 0 : KF("skyblockGame:forgeCoalOwned", {
                  owned: String(tF.coalOwned)
                }),
                onClick: () => {
                  lF.current = function(FF) {
                    const jF = null === FF ? "none" : getComputedStyle(FF).transform,
                      pF = new DOMMatrixReadOnly("none" === jF ? void 0 : jF);
                    return {
                      "--settle-y": `${pF.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(pF.b,pF.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(iF.current), kp(), WF.forge(!(0, Lj.b)())
                },
                children: [KF("skyblockGame:forgeButton"), null !== RF && (0, so.jsxs)("span", {
                  className: oo()("SkyblockForgeCost", {
                    Short: RF.coalShort
                  }),
                  children: [(0, so.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, so.jsx)(zo.c, {
                      itemName: ap.c,
                      amount: 0
                    })
                  }), RF.coalCost]
                })]
              })]
            }), (0, so.jsxs)("div", {
              className: oo()("SkyblockForgeDetails", {
                Named: null === RF || void 0 === RF ? void 0 : RF.named
              }),
              children: [(0, so.jsx)("p", {
                className: oo()("SkyblockForgeLore", {
                  ArriveText: hF
                }),
                title: null === RF || void 0 === RF ? void 0 : RF.lore,
                children: null === RF || void 0 === RF ? void 0 : RF.lore
              }), (0, so.jsxs)("dl", {
                className: oo()("SkyblockForgeStats", {
                  ArriveText: hF
                }),
                children: [null === RF && xv.map((FF => (0, so.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, so.jsx)("dt", {
                    children: KF(FF)
                  }), (0, so.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, FF))), null === RF || void 0 === RF ? void 0 : RF.stats.map((FF => (0, so.jsxs)("div", {
                  className: oo()("SkyblockForgeStat", {
                    Better: FF.better
                  }),
                  children: [(0, so.jsx)("dt", {
                    children: FF.label
                  }), (0, so.jsx)("dd", {
                    children: FF.value
                  })]
                }, FF.label)))]
              }), (0, so.jsx)("ul", {
                className: oo()("SkyblockForgeEffects", {
                  ArriveText: hF
                }),
                children: null === RF || void 0 === RF ? void 0 : RF.effects.map((FF => (0, so.jsx)("li", {
                  children: FF
                }, FF)))
              })]
            })]
          })]
        })
      })
    }
    var dv = pF(41048);

    function nv(FF) {
      let {
        itemName: jF,
        amount: pF,
        owned: HF
      } = FF;
      return (0, so.jsxs)("span", {
        className: oo()("SmugglerPackPrice", {
          Short: pF > HF
        }),
        children: [(0, so.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, so.jsx)(zo.c, {
            itemName: jF,
            amount: 0
          })
        }), (0, so.jsx)("span", {
          children: (0, qo.h)(pF)
        })]
      })
    }

    function Bv(FF, jF) {
      return jF.justBought ? FF.justBought : jF.soldOut ? FF.soldOut : FF.buy
    }

    function Av(FF) {
      let {
        keys: jF,
        deal: pF,
        pending: HF,
        boughtCount: oF,
        onBuy: vF
      } = FF;
      const {
        t: WF
      } = (0, go.C)(), tF = function(FF) {
        return FF.prices.every((FF => {
          let {
            amount: jF,
            owned: pF
          } = FF;
          return jF <= pF
        }))
      }(pF);
      return (0, so.jsxs)("div", {
        className: oo()("SmugglerPackPocket", {
          Bought: pF.justBought,
          Unaffordable: !tF,
          SoldOut: pF.soldOut && !pF.justBought
        }),
        children: [(0, so.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, so.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, so.jsx)(zo.c, {
            itemName: pF.itemName,
            amount: 0,
            enchantmentTier: pF.enchantmentTier
          }), pF.amount > 1 && (0, so.jsx)("span", {
            className: "SmugglerPackAmount",
            children: WF(jF.amount, {
              amount: pF.amount
            })
          })]
        }), (0, so.jsx)("h3", {
          children: pF.displayName
        }), (0, so.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, so.jsx)("div", {
            className: "SmugglerPackPrices",
            children: pF.prices.map((FF => (0, so.jsx)(nv, {
              ...FF
            }, FF.itemName)))
          }), (0, so.jsx)(Yo.f, {
            className: "SmugglerPackBuy",
            disabled: pF.soldOut || !tF || HF,
            onClick: () => {
              vF(pF.slot)
            },
            children: WF(Bv(jF, pF))
          })]
        })]
      }, pF.justBought ? oF : 0)
    }

    function Uv(FF) {
      let {
        keys: jF,
        open: pF,
        onDismiss: HF,
        wallet: oF,
        deals: vF,
        rotatesAtMs: WF,
        status: tF,
        pending: KF,
        boughtCount: zF,
        onBuy: CF,
        panelRef: qF,
        onKeyDown: gF
      } = FF;
      const {
        t: iF
      } = (0, go.C)(), lF = (0, dv.d)(jF, WF, pF);
      return (0, so.jsx)(Oo.b, {
        show: pF,
        close: HF,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, so.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: qF,
          onKeyDown: gF,
          children: [(0, so.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, so.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, so.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "smugglerPackTitle",
                children: iF(jF.title)
              }), (0, so.jsx)("p", {
                children: iF(jF.intro)
              })]
            }), (0, so.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, so.jsx)("div", {
                className: "SmugglerPackWallet",
                children: oF.map((FF => {
                  let {
                    itemName: jF,
                    amount: pF
                  } = FF;
                  return (0, so.jsx)(nv, {
                    itemName: jF,
                    amount: pF,
                    owned: pF
                  }, jF)
                }))
              }), (0, so.jsx)(Yo.h, {
                onClick: HF
              })]
            })]
          }), (0, so.jsx)("div", {
            className: "SmugglerPackPockets",
            children: vF.map((FF => (0, so.jsx)(Av, {
              keys: jF,
              deal: FF,
              pending: KF,
              boughtCount: zF,
              onBuy: CF
            }, FF.slot)))
          }), (0, so.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, so.jsx)("span", {
              className: "SmugglerPackRotates",
              children: lF
            }), null !== tF && (0, so.jsx)("span", {
              className: oo()("SmugglerPackStatus", tF.tone),
              children: tF.text
            })]
          })]
        })
      })
    }
    const ev = "Doom Rivet",
      Gv = "Doom Crest",
      Sv = {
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

    function wv(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(jH, jF.getSnapshot()),
        HF = Qo();
      return pF.enabled ? (0, so.jsx)(Uv, {
        keys: Sv,
        open: pF.open,
        onDismiss: jF.dismiss,
        wallet: [{
          itemName: ev,
          amount: pF.rivetsOwned
        }, {
          itemName: Gv,
          amount: pF.crestsOwned
        }],
        deals: pF.deals.map((FF => ({
          ...FF,
          prices: [{
            itemName: ev,
            amount: FF.rivets,
            owned: pF.rivetsOwned
          }, {
            itemName: Gv,
            amount: FF.crests,
            owned: pF.crestsOwned
          }].filter((FF => {
            let {
              amount: jF
            } = FF;
            return jF > 0
          }))
        }))),
        rotatesAtMs: pF.rotatesAtMs,
        status: pF.status,
        pending: pF.pending,
        boughtCount: pF.boughtCount,
        onBuy: jF.buy,
        panelRef: HF,
        onKeyDown: Xo
      }) : null
    }

    function cv(FF) {
      let {
        phase: jF,
        className: pF
      } = FF;
      return (0, so.jsx)("span", {
        className: oo()("SkyblockMoon", `Moon-${jF}`, pF),
        "aria-hidden": "true"
      })
    }

    function uv(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(oH, jF.getSnapshot()),
        {
          t: HF
        } = (0, go.C)();
      return pF.enabled ? (0, so.jsx)(Wo.h, {
        placement: "statBars",
        children: (0, so.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: oo()("SkyblockPassageChip", pF.open && "Open"),
          "aria-label": HF("skyblockGame:passageChipLabel", {
            phase: pF.phaseName
          }),
          title: HF("skyblockGame:passageChipLabel", {
            phase: pF.phaseName
          }),
          onMouseDown: FF => {
            FF.preventDefault()
          },
          onClick: jF.toggle,
          children: (0, so.jsx)(cv, {
            phase: pF.phase
          }, pF.phase)
        })
      }) : null
    }

    function rv(FF) {
      let {
        fish: jF
      } = FF;
      return (0, so.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, so.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, so.jsx)(zo.c, {
            itemName: jF.itemName,
            amount: 0
          })
        }), (0, so.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, so.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: jF.displayName
          }), (0, so.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: jF.where
          })]
        })]
      })
    }

    function kv(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(oH, jF.getSnapshot()),
        {
          t: HF
        } = (0, go.C)(),
        oF = Qo();
      return pF.enabled ? (0, so.jsx)(Oo.b, {
        show: pF.open,
        close: jF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: oF,
          onKeyDown: Xo,
          children: [(0, so.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, so.jsx)(cv, {
              phase: pF.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: HF("skyblockGame:passageTitle")
              }), (0, so.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: pF.phaseName
              })]
            }), (0, so.jsx)(Yo.h, {
              padIgnore: !0,
              onClick: jF.dismiss
            })]
          }), (0, so.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: HF("skyblockGame:passageIntro")
          }), (0, so.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, so.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, so.jsx)("h3", {
                children: HF("skyblockGame:passageVisiting")
              }), (0, so.jsx)("ul", {
                className: "SkyblockPassageList",
                children: pF.visitors.map((FF => (0, so.jsx)(rv, {
                  fish: FF
                }, FF.itemName)))
              })]
            }), (0, so.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== pF.resting && (0, so.jsxs)(so.Fragment, {
                children: [(0, so.jsx)("h3", {
                  children: HF("skyblockGame:passageResting")
                }), (0, so.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, so.jsx)(rv, {
                    fish: pF.resting
                  })
                })]
              }), (0, so.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, so.jsx)(cv, {
                  phase: pF.nextPhase
                }), (0, so.jsx)("span", {
                  children: pF.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Pv() {
      return (0, so.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((FF => (0, so.jsx)("i", {
          style: {
            "--sparkle-index": FF
          }
        }, FF)))
      })
    }

    function Nv(FF) {
      var jF;
      let {
        charm: pF,
        view: HF,
        controller: oF
      } = FF;
      const {
        t: vF
      } = (0, go.C)(), WF = HF.shop, tF = (null === (jF = HF.sparkle) || void 0 === jF ? void 0 : jF.id) === pF.id;
      return (0, so.jsxs)("li", {
        className: oo()("SkyblockLampLightCharm", pF.owned && "Owned", pF.socketed && "Socketed"),
        children: [tF && (0, so.jsx)(Pv, {}, HF.sparkle.count), (0, so.jsx)("h4", {
          children: pF.name
        }), (0, so.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: pF.effect
        }), (0, so.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: pF.lines.map((FF => (0, so.jsxs)("li", {
            className: oo()("SkyblockLampLightOddsLine", "better" === FF.tone ? "Better" : "worse" === FF.tone ? "Worse" : "Same"),
            children: [(0, so.jsx)("span", {
              className: "Before",
              children: FF.before
            }), (0, so.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, so.jsx)("span", {
              className: "After",
              children: FF.after
            })]
          }, FF.label)))
        }), (0, so.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: pF.owned ? pF.socketed ? (0, so.jsxs)(so.Fragment, {
            children: [(0, so.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: vF("skyblockGame:lampLightSocketed")
            }), (0, so.jsx)(Yo.O, {
              disabled: !HF.canCommand,
              ariaLabel: vF("skyblockGame:lampLightRemoveLabel", {
                charm: pF.name
              }),
              onClick: () => {
                oF.socket(null)
              },
              children: vF("skyblockGame:lampLightRemove")
            })]
          }) : (0, so.jsx)(Yo.f, {
            disabled: !HF.canCommand || !WF.heldRod,
            ariaLabel: vF("skyblockGame:lampLightSocketLabel", {
              charm: pF.name
            }),
            onClick: () => {
              oF.socket(pF.id)
            },
            children: vF("skyblockGame:lampLightSocket")
          }) : (0, so.jsx)(Yo.f, {
            disabled: !HF.canCommand || !pF.affordable,
            ariaLabel: vF("skyblockGame:lampLightBuyLabel", {
              item: pF.name,
              cost: pF.cost
            }),
            onClick: () => {
              oF.buy(pF.id)
            },
            children: pF.cost
          })
        })]
      })
    }

    function FW(FF) {
      var jF;
      let {
        tint: pF,
        view: HF,
        controller: oF
      } = FF;
      const {
        t: vF
      } = (0, go.C)();
      return (0, so.jsxs)("li", {
        className: oo()("SkyblockLampLightTint", pF.wearing && "Wearing"),
        style: {
          "--tint-colour": pF.colour
        },
        children: [(null === (jF = HF.sparkle) || void 0 === jF ? void 0 : jF.id) === pF.id && (0, so.jsx)(Pv, {}, HF.sparkle.count), (0, so.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, so.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: pF.name
        }), pF.wearing ? (0, so.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: vF("skyblockGame:lampLightWearing")
        }) : (0, so.jsx)(Yo.f, {
          disabled: !HF.canCommand || !pF.owned && !pF.affordable,
          ariaLabel: pF.owned ? vF("skyblockGame:lampLightWearLabel", {
            tint: pF.name
          }) : vF("skyblockGame:lampLightBuyLabel", {
            item: pF.name,
            cost: pF.cost
          }),
          onClick: () => {
            pF.owned ? oF.wearTint(pF.id) : oF.buy(pF.id)
          },
          children: pF.owned ? vF("skyblockGame:lampLightWear") : pF.cost
        })]
      })
    }

    function jW(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(JH, jF.getSnapshot()),
        {
          t: HF
        } = (0, go.C)(),
        oF = pF.shop;
      return (0, so.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, so.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, so.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: pF.balance
          }), (0, so.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": pF.releasing,
            className: oo()("SkyblockLampLightSwitch", pF.releasing && "On"),
            disabled: pF.releasing ? "ready" !== pF.status : !pF.canCommand,
            onClick: () => {
              jF.setRelease(!pF.releasing)
            },
            children: [(0, so.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, so.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), HF("skyblockGame:lampLightRelease")]
          }), (0, so.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: HF("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== pF.notice && (0, so.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: pF.notice
        }), null !== oF && (0, so.jsxs)(so.Fragment, {
          children: [(0, so.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, so.jsx)("h3", {
              children: HF("skyblockGame:lampLightCharms")
            }), (0, so.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: oF.oddsFor
            }), (0, so.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((FF => (0, so.jsx)("button", {
                type: "button",
                "aria-pressed": pF.situation === FF,
                className: oo()("SkyblockLampLightSituation", pF.situation === FF && "Selected"),
                onClick: () => {
                  jF.setSituation(FF)
                },
                children: HF("open" === FF ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, FF)))
            })]
          }), !oF.heldRod && (0, so.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: HF("skyblockGame:lampLightHoldRod")
          }), (0, so.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: oF.charms.map((FF => (0, so.jsx)(Nv, {
              charm: FF,
              view: pF,
              controller: jF
            }, FF.id)))
          }), (0, so.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, so.jsx)("h3", {
              children: HF("skyblockGame:lampLightTints")
            })
          }), (0, so.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, so.jsxs)("li", {
              className: oo()("SkyblockLampLightTint", "Islands", oF.wearingIslandColours && "Wearing"),
              children: [(0, so.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, so.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: HF("skyblockGame:lampLightIslandColours")
              }), oF.wearingIslandColours ? (0, so.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: HF("skyblockGame:lampLightWearing")
              }) : (0, so.jsx)(Yo.f, {
                disabled: !pF.canCommand,
                ariaLabel: HF("skyblockGame:lampLightWearLabel", {
                  tint: HF("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  jF.wearTint(null)
                },
                children: HF("skyblockGame:lampLightWear")
              })]
            }), oF.tints.map((FF => (0, so.jsx)(FW, {
              tint: FF,
              view: pF,
              controller: jF
            }, FF.id)))]
          })]
        })]
      })
    }

    function pW(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(JH, jF.getSnapshot()),
        {
          t: HF
        } = (0, go.C)();
      return pF.releasing ? (0, so.jsx)(Wo.h, {
        children: (0, so.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            jF.setRelease(!1)
          },
          children: [(0, so.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, so.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [HF("skyblockGame:lampLightReleasing"), " \xb7 ", pF.balance]
          }), (0, so.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: HF("skyblockGame:lampLightKeepCatches")
          }), null !== pF.gained && (0, so.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: pF.gained.text
          }, pF.gained.count)]
        })
      }) : null
    }

    function HW(FF) {
      let {
        island: jF,
        view: pF,
        aim: HF
      } = FF;
      const {
        t: oF
      } = (0, go.C)(), vF = jF.featuredFish;
      return (0, so.jsxs)("li", {
        className: oo()("SkyblockKeepersChairIsland", `Island-${jF.id}`, jF.favoured && "Aimed", !jF.relit && "Dark"),
        children: [(0, so.jsx)("h3", {
          children: jF.name
        }), jF.relit && null !== vF ? (0, so.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, so.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: oF("skyblockGame:keepersChairTideNotice")
          }), (0, so.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, so.jsx)(zo.c, {
              itemName: vF.itemName,
              amount: 0
            })
          }), (0, so.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: vF.displayName
          })]
        }) : (0, so.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, so.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: oF("skyblockGame:keepersChairDark")
          })
        }), jF.relit && (jF.favoured ? (0, so.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: oF("skyblockGame:keepersChairAimed")
        }) : (0, so.jsx)(Yo.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !pF.canAim,
          ariaLabel: oF("skyblockGame:keepersChairAimLabel", {
            island: jF.name
          }),
          onClick: () => {
            HF(jF.id)
          },
          children: oF("skyblockGame:keepersChairAim")
        }))]
      }, jF.favoured ? pF.aimedCount : 0)
    }

    function oW(FF) {
      let {
        controller: jF,
        lampLight: pF
      } = FF;
      const HF = (0, io.j)(CH, jF.getSnapshot()),
        oF = (0, io.j)(JH, pF.getSnapshot()),
        [vF, WF] = (0, OF.useState)("lamp"),
        {
          t: tF
        } = (0, go.C)(),
        KF = Qo();
      if (!HF.enabled) return null;
      const zF = "light" === vF && oF.enabled;
      return (0, so.jsx)(Oo.b, {
        show: HF.open,
        close: jF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, so.jsxs)("section", {
          className: oo()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", zF && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: KF,
          onKeyDown: Xo,
          children: [(0, so.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: tF("skyblockGame:keepersChairTitle")
              }), (0, so.jsx)("p", {
                children: tF(zF ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, so.jsx)(Yo.h, {
              padIgnore: !0,
              ariaLabel: tF("skyblockGame:keepersChairClose"),
              onClick: jF.dismiss
            })]
          }), oF.enabled && (0, so.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((FF => (0, so.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === FF === zF,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === FF === zF ? "true" : void 0,
              className: oo()("SkyblockKeepersChairTab", "light" === FF === zF && "Selected"),
              onClick: () => {
                WF(FF)
              },
              children: [tF("lamp" === FF ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === FF && (0, so.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: oF.balance
              })]
            }, FF)))
          }), zF ? (0, so.jsx)(jW, {
            controller: pF
          }) : (0, so.jsx)(vW, {
            view: HF,
            controller: jF
          })]
        })
      })
    }

    function vW(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, go.C)();
      return (0, so.jsxs)(so.Fragment, {
        children: [(0, so.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: jF.islands.map((FF => (0, so.jsx)(HW, {
            island: FF,
            view: jF,
            aim: pF.aim
          }, FF.id)))
        }), null !== jF.almanac && (0, so.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, so.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: HF("skyblockGame:passageTitle")
          }), (0, so.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, so.jsx)(cv, {
              phase: jF.almanac.phase
            }), jF.almanac.phaseName]
          }), (0, so.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, so.jsx)(cv, {
              phase: jF.almanac.nextPhase
            }), jF.almanac.next]
          })]
        }), (0, so.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, so.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: HF("skyblockGame:keepersChairFavour")
          }), jF.aimed && (0, so.jsx)(Yo.O, {
            className: "SkyblockKeepersChairRest",
            disabled: !jF.canAim,
            onClick: () => {
              pF.aim(null)
            },
            children: HF("skyblockGame:keepersChairRest")
          })]
        }), null !== jF.status && (0, so.jsx)("p", {
          className: oo()("SkyblockKeepersChairStatus", "refused" === jF.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: jF.status.text
        })]
      })
    }

    function WW(FF) {
      let {
        controller: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)(), HF = (0, io.j)(gH, jF.getSnapshot());
      if (!HF.enabled) return null;
      const oF = HF.freshCount > 0 ? pF("skyblockGame:reachLogOpenNews", {
        count: HF.freshCount
      }) : pF("skyblockGame:reachLogOpen");
      return (0, so.jsx)(Wo.h, {
        placement: "statBars",
        children: (0, so.jsxs)("button", {
          type: "button",
          className: oo()("SkyblockReachLogButton", HF.freshCount > 0 && "HasNews", HF.pending && "Pending"),
          "aria-label": oF,
          title: oF,
          onClick: jF.ask,
          children: [HF.news && (0, so.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${HF.newsToken}`), (0, so.jsx)("span", {
            className: oo()("SkyblockReachLogIcon", HF.news && "Jump"),
            "aria-hidden": "true",
            children: (0, so.jsx)(zo.c, {
              itemName: lH,
              amount: 0
            })
          }, `icon:${HF.newsToken}`), HF.freshCount > 0 && (0, so.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: HF.freshCount
          })]
        })
      })
    }

    function tW(FF) {
      let {
        gift: jF
      } = FF;
      return (0, so.jsx)("li", {
        className: oo()("SkyblockRegularsGift", jF.given && "Given"),
        children: jF.text
      })
    }

    function KW(FF) {
      let {
        regular: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)();
      return (0, so.jsxs)("li", {
        className: oo()("SkyblockRegularsCard", jF.tagged ? "Tagged" : "Untagged", jF.resting && "Resting"),
        children: [(0, so.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, so.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: jF.fishName,
            children: (0, so.jsx)(zo.c, {
              itemName: jF.itemName,
              amount: 0
            })
          }), (0, so.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, so.jsx)("h3", {
              children: jF.name
            }), (0, so.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: jF.fishName
            })]
          })]
        }), (0, so.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: jF.line
        }), (0, so.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, so.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: jF.size
          }), jF.tagged && (0, so.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: jF.resting ? pF("skyblockGame:regularsResting") : jF.meetings
          })]
        }), (0, so.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: jF.chance
        }), (0, so.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: jF.gifts.map((FF => (0, so.jsx)(tW, {
            gift: FF
          }, FF.text)))
        }), jF.history.length > 0 && (0, so.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: jF.history.map(((FF, jF) => (0, so.jsx)("li", {
            children: FF
          }, jF)))
        })]
      })
    }

    function zW(FF) {
      let {
        controller: jF,
        island: pF
      } = FF;
      const {
        t: HF
      } = (0, go.C)(), oF = (0, io.j)(EH, jF.getSnapshot()), vF = oF.islands.find((FF => FF.id === pF));
      if (!oF.enabled || void 0 === vF) return null;
      const WF = HF("skyblockGame:regularsOpen");
      return (0, so.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": WF,
        title: WF,
        onClick: () => {
          jF.openIsland(pF)
        },
        children: [(0, so.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: HF("skyblockGame:regularsTitle")
        }), vF.regulars.map((FF => (0, so.jsx)("span", {
          className: oo()("SkyblockRegularsStripIcon", FF.tagged && "Tagged"),
          title: FF.name,
          children: (0, so.jsx)(zo.c, {
            itemName: FF.itemName,
            amount: 0
          })
        }, FF.id)))]
      })
    }

    function CW(FF) {
      var jF;
      let {
        controller: pF
      } = FF;
      const HF = (0, io.j)(EH, pF.getSnapshot()),
        {
          t: oF
        } = (0, go.C)(),
        vF = Qo();
      if (!HF.enabled) return null;
      const WF = null !== (jF = HF.islands.find((FF => FF.id === HF.selected))) && void 0 !== jF ? jF : null;
      return (0, so.jsx)(Oo.b, {
        show: HF.open,
        close: pF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: vF,
          onKeyDown: Xo,
          children: [(0, so.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: oF("skyblockGame:regularsTitle")
              }), (0, so.jsx)("p", {
                children: oF("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, so.jsx)(Yo.h, {
              padIgnore: !0,
              onClick: pF.dismiss
            })]
          }), (0, so.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: HF.islands.map((FF => {
              const jF = FF.id === HF.selected;
              return (0, so.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": jF,
                "data-pad-tab": !0,
                "data-pad-selected": jF ? "true" : void 0,
                className: oo()("SkyblockReachLogTab", `Island-${FF.id}`, jF && "Selected", FF.charm.given && "GoldPage"),
                onClick: () => {
                  pF.selectIsland(FF.id)
                },
                children: (0, so.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: FF.name
                })
              }, FF.id)
            }))
          }), (0, so.jsxs)("div", {
            className: oo()("SkyblockRegularsPage", null !== WF && `Island-${WF.id}`),
            role: "tabpanel",
            children: [(0, so.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: oF("skyblockGame:regularsHow")
            }), null !== WF && (0, so.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: WF.regulars.map((FF => (0, so.jsx)(KW, {
                regular: FF
              }, FF.id)))
            })]
          }), null !== WF && (0, so.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, so.jsx)("span", {
              className: oo()("SkyblockRegularsCharm", WF.charm.given && "Given"),
              children: WF.charm.text
            })
          })]
        })
      })
    }
    const qW = [{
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
      gW = Array.from({
        length: 6
      }, ((FF, jF) => ({
        "--x": `${(88*(.618034*jF%1)).toFixed(1)}%`,
        "--y": `${(10+37*jF%70).toFixed(1)}%`,
        "--size": 7 + jF % 3 * 3 + "rem",
        "--drift-x": 3 * (jF % 3 - 1) + "rem",
        "--drift-y": 2 * (jF % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + jF % 4 * 3 + "s",
        "--delay": 2.5 * -jF + "s"
      }))),
      iW = Array.from({
        length: 14
      }, ((FF, jF) => ({
        "--left": `${(3+94*((.618034*jF+.3)%1)).toFixed(1)}%`,
        "--size": 4 + jF % 4 * 2 + "px",
        "--sway": jF % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*jF%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*jF%12).toFixed(2)}s`
      }))),
      lW = (0, OF.memo)((function(FF) {
        let {
          island: jF
        } = FF;
        return (0, so.jsxs)("div", {
          className: oo()("SkyblockReachLogDepths", null !== jF && `Island-${jF}`),
          "aria-hidden": "true",
          children: [qW.map(((FF, jF) => (0, so.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: FF
          }, `shaft${jF}`))), gW.map(((FF, jF) => (0, so.jsx)("span", {
            className: oo()("SkyblockReachLogMote", jF % 2 === 1 && "Violet"),
            style: FF
          }, `mote${jF}`))), iW.map(((FF, jF) => (0, so.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: FF
          }, `bubble${jF}`)))]
        })
      })),
      sW = 100;

    function ZW(FF) {
      let {
        view: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)();
      if (null === jF || 0 === jF.total) return null;
      const HF = sW * jF.aspect,
        oF = pF("skyblockGame:hiddenWatersCount", {
          found: jF.found,
          total: jF.total
        });
      return (0, so.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${pF("skyblockGame:hiddenWatersTitle")}: ${oF}`,
        children: [(0, so.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${HF}`,
          "aria-hidden": "true",
          children: [jF.islands.map(((FF, jF) => (0, so.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (FF.left + FF.width / 2) * sW,
            cy: (FF.top + FF.height / 2) * HF,
            rx: FF.width / 2 * sW,
            ry: FF.height / 2 * HF
          }, jF))), jF.pins.map(((FF, jF) => (0, so.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: FF.left * sW,
            cy: FF.top * HF,
            r: 13
          }, jF)))]
        }), (0, so.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, so.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: pF("skyblockGame:hiddenWatersTitle")
          }), (0, so.jsx)("span", {
            className: jF.found === jF.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: oF
          })]
        })]
      })
    }

    function yW(FF) {
      let {
        view: jF,
        island: pF
      } = FF;
      const {
        t: HF
      } = (0, go.C)(), oF = null === jF || void 0 === jF ? void 0 : jF.glimpses.get(pF);
      return void 0 === oF || 0 === oF.length ? null : (0, so.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, so.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: HF("skyblockGame:hiddenWatersGlimpsed")
        }), (0, so.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: oF.map((FF => (0, so.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, so.jsx)(zo.c, {
              itemName: FF,
              amount: 0
            })
          }, FF)))
        })]
      })
    }
    const JW = ["Bronze", "Silver", "Gold"],
      RW = [{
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
      DW = RW.slice(0, 2);

    function hW(FF) {
      return FF ? RW : DW
    }

    function bW(FF) {
      let {
        fish: jF,
        letGoShown: pF
      } = FF;
      const {
        t: HF
      } = (0, go.C)();
      return (0, so.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [JW.map(((FF, pF) => {
          const oF = pF < jF.marks;
          return (0, so.jsx)("span", {
            className: oo()("SkyblockReachLogPip", FF, oF && "Earned", oF && jF.fresh && pF === jF.marks - 1 && "Newest"),
            title: HF(iH[pF])
          }, FF)
        })), (0, so.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), hW(pF).map(((FF, pF) => (0, so.jsx)("span", {
          className: oo()("SkyblockReachLogRibbon", FF.className, !0 === jF.ribbons[pF] && "Earned"),
          title: HF(FF.titleKey)
        }, FF.className)))]
      })
    }

    function OW(FF) {
      let {
        letGoShown: jF,
        haloShown: pF
      } = FF;
      const {
        t: HF
      } = (0, go.C)();
      return (0, so.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, so.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: HF("skyblockGame:reachLogMarks"),
          children: [(0, so.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), HF("skyblockGame:reachLogLegendMarks")]
        }), hW(jF).map((FF => (0, so.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: HF(FF.titleKey),
          children: [(0, so.jsx)("span", {
            className: oo()("SkyblockReachLogRibbon", FF.className, "Earned")
          }), HF(FF.legendKey)]
        }, FF.className))), (0, so.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: HF("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, so.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), HF("skyblockGame:reachLogLegendGlimmer")]
        }), pF && (0, so.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: HF("skyblockGame:reachLogHaloTitle"),
          children: [(0, so.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), HF("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function YW(FF) {
      let {
        returner: jF
      } = FF;
      return (0, so.jsxs)("div", {
        className: oo()("SkyblockReachLogReturner", jF.back && "Back"),
        children: [(0, so.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, so.jsx)(zo.c, {
            itemName: jF.itemName,
            amount: 0
          })
        }), (0, so.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: jF.line
        })]
      })
    }

    function XW(FF) {
      let {
        fish: jF,
        letGoShown: pF
      } = FF;
      const {
        t: HF
      } = (0, go.C)();
      return (0, so.jsxs)("li", {
        className: oo()("SkyblockReachLogCard", jF.caught ? "Caught" : "Unknown", jF.marks >= 3 && "GoldCard", jF.fresh && "Fresh", jF.visitor && "Visitor"),
        children: [jF.visitor && (0, so.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: HF("skyblockGame:reachLogVisitor")
        }), jF.fresh && Array.from({
          length: 4
        }, ((FF, jF) => (0, so.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, jF))), (0, so.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [jF.halo && (0, so.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: HF("skyblockGame:reachLogHaloTitle")
          }), (0, so.jsx)(zo.c, {
            itemName: jF.itemName,
            amount: 0
          }), jF.glimmer && (0, so.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: HF("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, so.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: jF.name
        }), (0, so.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: jF.chance
        }), (0, so.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: jF.best
        }), (0, so.jsx)(bW, {
          fish: jF,
          letGoShown: pF
        })]
      })
    }

    function QW(FF) {
      let {
        page: jF,
        letGoShown: pF,
        hiddenWaters: HF
      } = FF;
      const {
        t: oF
      } = (0, go.C)();
      return jF.awake ? (0, so.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: jF.fish.map((FF => (0, so.jsx)(XW, {
          fish: FF,
          letGoShown: pF
        }, FF.itemName)))
      }) : (0, so.jsxs)(so.Fragment, {
        children: [(0, so.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: oF("skyblockGame:reachLogAsleep")
        }), (0, so.jsx)(yW, {
          view: HF,
          island: jF.id
        })]
      })
    }

    function mW(FF) {
      var jF, pF;
      let {
        controller: HF,
        regulars: oF,
        hiddenWaters: vF
      } = FF;
      const WF = (0, io.j)(gH, HF.getSnapshot()),
        tF = function(FF) {
          return (0, io.j)(UH, FF.getSnapshot())
        }(vF),
        KF = (0, io.j)(EH, oF.getSnapshot()),
        {
          t: zF
        } = (0, go.C)(),
        CF = Qo();
      if (!WF.enabled) return null;
      const qF = null !== (jF = WF.pages.find((FF => FF.id === WF.selected))) && void 0 !== jF ? jF : null;
      return (0, so.jsx)(Oo.b, {
        show: WF.open,
        close: HF.dismiss,
        togglePointerLock: !1,
        className: oo()("SkyblockSkillsOverlay", KF.open && "SkyblockReachLogUnderLedger"),
        children: (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: CF,
          onKeyDown: Xo,
          children: [(0, so.jsx)(lW, {
            island: null !== (pF = null === qF || void 0 === qF ? void 0 : qF.id) && void 0 !== pF ? pF : null
          }), (0, so.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: zF("skyblockGame:reachLogTitle")
              }), (0, so.jsx)("p", {
                children: zF("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, so.jsx)(ZW, {
              view: tF
            }), (0, so.jsx)(Yo.h, {
              padIgnore: !0,
              onClick: HF.dismiss
            })]
          }), (0, so.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: WF.pages.map((FF => {
              const jF = FF.id === WF.selected,
                pF = FF.fish.some((FF => FF.fresh));
              return (0, so.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": jF,
                "data-pad-tab": !0,
                "data-pad-selected": jF ? "true" : void 0,
                className: oo()("SkyblockReachLogTab", `Island-${FF.id}`, jF && "Selected", !FF.awake && "Asleep", FF.gold && "GoldPage", pF && "HasNews"),
                onClick: () => {
                  HF.selectPage(FF.id)
                },
                children: [(0, so.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: FF.name
                }), FF.awake && (0, so.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: zF("skyblockGame:reachLogCaughtCount", {
                    caught: FF.caught,
                    total: FF.total
                  })
                })]
              }, FF.id)
            }))
          }), (0, so.jsxs)("div", {
            className: oo()("SkyblockReachLogPage", null !== qF && `Island-${qF.id}`),
            role: "tabpanel",
            children: [null !== qF && (0, so.jsx)(QW, {
              page: qF,
              letGoShown: WF.letGoShown,
              hiddenWaters: tF
            }), !0 === (null === qF || void 0 === qF ? void 0 : qF.awake) && null !== qF.returner && (0, so.jsx)(YW, {
              returner: qF.returner
            }), !0 === (null === qF || void 0 === qF ? void 0 : qF.awake) && (0, so.jsx)(zW, {
              controller: oF,
              island: qF.id
            })]
          }), (0, so.jsx)("footer", {
            className: oo()("SkyblockReachLogFooter", null !== qF && `Island-${qF.id}`, !0 === (null === qF || void 0 === qF ? void 0 : qF.gold) && "GoldPage"),
            children: !0 === (null === qF || void 0 === qF ? void 0 : qF.gold) ? (0, so.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: zF("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, so.jsxs)(so.Fragment, {
              children: [(0, so.jsx)(OW, {
                letGoShown: WF.letGoShown,
                haloShown: !0 === (null === qF || void 0 === qF ? void 0 : qF.fish.some((FF => FF.halo)))
              }), (0, so.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: zF("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var IW = pF(6104);

    function MW(FF) {
      let {
        conversation: jF,
        completedLabel: pF
      } = FF;
      return (0, so.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, so.jsxs)("header", {
          children: [(0, so.jsx)("h3", {
            children: jF.questName
          }), jF.completed && (0, so.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: pF
          })]
        }), jF.lines.map((FF => (0, so.jsx)(IW.c, {
          display: FF.display
        }, FF.key)))]
      })
    }

    function TW(FF) {
      let {
        controller: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)(), HF = (0, io.j)(GH, jF.getSnapshot()), oF = Qo();
      if (!HF.enabled) return null;
      const vF = !HF.loading && 0 === HF.conversations.length;
      return (0, so.jsx)(Oo.b, {
        show: HF.open,
        close: jF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: oF,
          onKeyDown: Xo,
          children: [(0, so.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: pF("skyblockDialogue:title")
              }), (0, so.jsx)("p", {
                children: pF("skyblockDialogue:intro")
              })]
            }), (0, so.jsx)(Yo.h, {
              padIgnore: !0,
              onClick: jF.dismiss
            })]
          }), (0, so.jsxs)("div", {
            className: oo()("SkyblockDialogueBody", {
              SingleColumn: null !== HF.questFocus || 0 === HF.characters.length
            }),
            children: [null === HF.questFocus && HF.characters.length > 0 && (0, so.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: HF.characters.map((FF => (0, so.jsx)(Yo.f, {
                className: oo()("SkyblockDialogueCharacter", {
                  Selected: FF.selected
                }),
                onClick: () => {
                  jF.selectCharacter(FF.id)
                },
                children: (0, so.jsx)(Co.d, {
                  text: FF.styling
                })
              }, FF.id)))
            }), (0, so.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== HF.questFocus && (0, so.jsx)(Yo.f, {
                className: "SkyblockDialogueBack",
                onClick: jF.showCharacters,
                children: pF("skyblockDialogue:allCharacters")
              }), HF.loading && (0, so.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: pF("skyblockDialogue:loading")
              }), vF && (0, so.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: pF(null === HF.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), HF.conversations.map((FF => (0, so.jsx)(MW, {
                conversation: FF,
                completedLabel: HF.completedLabel
              }, FF.questId)))]
            })]
          })]
        })
      })
    }

    function LW(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(rH, jF.getSnapshot()),
        {
          t: HF
        } = (0, go.C)(),
        oF = Qo();
      return pF.enabled ? (0, so.jsx)(Oo.b, {
        show: pF.open,
        close: jF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: oF,
          onKeyDown: Xo,
          children: [(0, so.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: HF("skyblockGame:autographBook")
              }), (0, so.jsx)("p", {
                children: HF("skyblockGame:autographBookIntro")
              })]
            }), (0, so.jsx)(Yo.h, {
              padIgnore: !0,
              onClick: jF.dismiss
            })]
          }), (0, so.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, so.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, so.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, so.jsx)("strong", {
                  children: pF.total
                }), (0, so.jsx)("span", {
                  children: HF("skyblockGame:autographTotal")
                })]
              }), (0, so.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, so.jsx)("strong", {
                  children: pF.rankTotal
                }), (0, so.jsx)("span", {
                  children: HF("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === pF.entries.length ? (0, so.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: HF("skyblockGame:autographBookEmpty")
            }) : (0, so.jsx)("ul", {
              className: "SkyblockAutographList",
              children: pF.entries.map((FF => (0, so.jsxs)("li", {
                className: oo()("SkyblockAutograph", {
                  Ranked: null !== FF.rank
                }),
                style: null === FF.rank ? void 0 : {
                  color: FF.rank.colour
                },
                children: [null !== FF.rank && (0, so.jsx)(wo.e, {
                  className: "SkyblockAutographRankIcon",
                  name: FF.rank.icon,
                  kit: (0, wo.f)(FF.rank.icon)
                }), (0, so.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, so.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: FF.name
                  }), (0, so.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== FF.rank && (0, so.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: FF.rank.label
                    }), (0, so.jsx)("span", {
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
    const xW = (0, OF.memo)((function(FF) {
      let {
        controller: jF
      } = FF;
      return (0, so.jsxs)("div", {
        className: "SkyblockQuestWaypoint",
        ref: jF.display.mountWaypoint,
        children: [(0, so.jsx)("div", {
          className: "SkyblockQuestWaypointMarker"
        }), (0, so.jsx)("div", {
          className: "SkyblockQuestWaypointTextClip",
          children: (0, so.jsxs)("div", {
            className: "SkyblockQuestWaypointText",
            children: [(0, so.jsx)("span", {
              className: "SkyblockQuestWaypointLabel"
            }), (0, so.jsx)("span", {
              className: "SkyblockQuestWaypointDistance"
            }), (0, so.jsx)("span", {
              className: "SkyblockQuestWaypointHint",
              hidden: !0
            })]
          })
        })]
      })
    }));
    var fW = pF(6045);
    const aW = {
      started: "!",
      quest: "\u2605",
      step: "\u2713",
      skillLevel: "\u25b2",
      landmark: "\u25c6",
      npcNote: "\u2709\ufe0e"
    };

    function VW(FF) {
      return "next" === FF.phase ? "\u2192" : aW[FF.kind]
    }
    const EW = (0, OF.memo)((function(FF) {
      let {
        controller: jF,
        display: pF
      } = FF;
      const HF = (0, io.j)(wj, jF.getNotificationSnapshot());
      (0, fW.d)(null !== HF, {
        interrupts: !0
      });
      const [oF, vF] = (0, OF.useState)(!1);
      return (0, io.h)("qteStateUpdated", (FF => {
        vF(FF.isActive)
      })), (0, so.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (oF ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [HF && (0, so.jsxs)("div", {
          className: `SkyblockQuestNotification ${HF.kind} ${HF.phase}`,
          style: {
            "--quest-notification-duration": `${HF.durationMs}ms`,
            ...HF.accent && {
              "--quest-notification-accent": HF.accent
            }
          },
          children: [(0, so.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (HF.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, so.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: VW(HF)
            }), HF.iconItem && (0, so.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, so.jsx)(zo.c, {
                itemName: HF.iconItem,
                amount: 0
              })
            })]
          }), (0, so.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, so.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: HF.title
            }), (0, so.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, so.jsx)(no.e, {
                text: HF.name
              })
            }), HF.description && (0, so.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, so.jsx)(no.e, {
                text: HF.description
              })
            }), HF.reward && (0, so.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, so.jsx)(no.e, {
                text: HF.reward
              })
            })]
          })]
        }, HF.token), (null === HF || void 0 === HF ? void 0 : HF.waypointNameKey) && (0, so.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": HF.waypointNameKey,
          "data-notification-token": HF.token,
          ref: pF.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${HF.token}`)]
      })
    }));

    function dW(FF) {
      const jF = parseInt(FF.replace("#", ""), 16);
      return `${jF>>16&255}, ${jF>>8&255}, ${255&jF}`
    }
    const nW = (0, OF.memo)((function(FF) {
      let {
        controller: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)(), HF = (0, io.j)(Rp, jF.getSnapshot());
      if (!HF) return null;
      const oF = "arrival" === HF.phase;
      return (0, so.jsxs)("div", {
        className: oo()("SkyblockPortalTransit", {
          Departure: !oF,
          Arrival: oF
        }),
        style: {
          "--portal-rgb": dW(HF.colour),
          "--portal-duration": `${HF.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, so.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, so.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            jF.finishArrival(HF.token)
          }
        }), (0, so.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, so.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !oF && (0, so.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: pF("skyblockGame:portalTransitHeading")
          }), (0, so.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: pF(HF.zoneNameKey)
          })]
        })]
      }, HF.token)
    }));

    function BW() {
      const FF = document.querySelector(".SkyblockHudCoins"),
        jF = null === FF || void 0 === FF ? void 0 : FF.getBoundingClientRect();
      return jF && jF.width > 0 ? {
        x: jF.left + Math.min(jF.width, 24) / 2,
        y: jF.top + jF.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function AW(FF) {
      return {
        x: FF.left + FF.width / 2,
        y: FF.top + FF.height / 2
      }
    }

    function UW() {
      var FF;
      const jF = null === (FF = document.querySelector(".HotBar")) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
      return jF && jF.width > 0 ? AW(jF) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function eW(FF) {
      let {
        items: jF,
        origins: pF,
        target: HF
      } = FF;
      return (0, so.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: jF.map(((FF, jF) => {
          const oF = pF[jF];
          return (0, so.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${oF.x}px`,
              top: `${oF.y}px`,
              "--item-dx": HF.x - oF.x + "px",
              "--item-dy": HF.y - oF.y + "px",
              "--item-delay": 2e3 + 160 * jF + "ms",
              "--item-flight": "700ms"
            },
            children: (0, so.jsx)(zo.c, {
              itemName: FF.dailyRewardItemName,
              amount: 0
            })
          }, FF.dailyRewardItemName)
        }))
      })
    }

    function GW(FF, jF) {
      const pF = -Math.PI / 2 + 1.25 * (FF / (jF - 1) * 2 - 1),
        HF = 70 + FF % 3 * 22;
      return {
        x: Math.cos(pF) * HF,
        y: Math.sin(pF) * HF * .7
      }
    }

    function SW(FF) {
      let {
        origin: jF,
        target: pF,
        count: HF
      } = FF;
      const oF = [];
      for (let vF = 0; vF < HF; vF++) {
        const FF = GW(vF, HF);
        oF.push((0, so.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${jF.x}px`,
            top: `${jF.y}px`,
            "--coin-bx": `${FF.x}px`,
            "--coin-by": `${FF.y}px`,
            "--coin-dx": pF.x - jF.x + "px",
            "--coin-dy": pF.y - jF.y + "px",
            "--coin-delay": `${Xp(vF,HF)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, so.jsx)(zo.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, vF))
      }
      return (0, so.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: oF
      })
    }

    function wW(FF) {
      let {
        day: jF
      } = FF;
      const pF = YF[jF - 1];
      return (0, so.jsxs)(so.Fragment, {
        children: [(0, so.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, so.jsx)(zo.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, qo.h)(pF.dailyRewardCoins)]
        }), pF.dailyRewardItems.map((FF => (0, so.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, so.jsx)(zo.c, {
            itemName: FF.dailyRewardItemName,
            amount: 0
          }), "\xd7", FF.dailyRewardItemAmount]
        }, FF.dailyRewardItemName)))]
      })
    }

    function cW(FF) {
      let {
        day: jF
      } = FF;
      const pF = QF(jF);
      return (0, so.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: YF.map(((FF, HF) => {
          const oF = HF + 1;
          return (0, so.jsxs)("li", {
            className: oo()("SkyblockDailyRewardTile", {
              Claimed: oF < jF && oF !== pF,
              Today: oF === jF,
              Tomorrow: oF === pF,
              Jackpot: oF === XF
            }),
            children: [(0, so.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: oF
            }), (0, so.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, so.jsx)(zo.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, qo.h)(FF.dailyRewardCoins)]
            }), FF.dailyRewardItems.map((FF => (0, so.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, so.jsx)(zo.c, {
                itemName: FF.dailyRewardItemName,
                amount: 0
              }), "\xd7", FF.dailyRewardItemAmount]
            }, FF.dailyRewardItemName)))]
          }, oF)
        }))
      })
    }

    function uW(FF) {
      let {
        view: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)(), HF = (0, OF.useRef)(null), oF = (0, OF.useRef)(null), [vF, WF] = (0, OF.useState)(null);
      (0, OF.useLayoutEffect)((() => {
        var FF;
        const jF = null === (FF = HF.current) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
        if (jF) {
          var pF, vF;
          const FF = Array.from(null !== (pF = null === (vF = oF.current) || void 0 === vF ? void 0 : vF.children) && void 0 !== pF ? pF : [], (FF => AW(FF.getBoundingClientRect())));
          WF({
            origin: AW(jF),
            target: BW(),
            itemOrigins: FF,
            itemTarget: UW()
          })
        }
      }), []);
      const tF = QF(jF.day),
        KF = function(FF, jF) {
          const [pF, HF] = (0, OF.useState)((() => (0, Lj.b)() ? FF : 0));
          return (0, OF.useEffect)((() => {
            if ((0, Lj.b)()) return;
            const pF = performance.now();
            let oF = 0;
            const vF = WF => {
              const tF = Math.min(Math.max((WF - pF) / jF, 0), 1);
              HF(Math.round(FF * (1 - (1 - tF) ** 3))), tF < 1 && (oF = requestAnimationFrame(vF))
            };
            return oF = requestAnimationFrame(vF), () => {
              cancelAnimationFrame(oF)
            }
          }), [FF, jF]), pF
        }(jF.coins, 450);
      return (0, so.jsxs)("div", {
        className: oo()("SkyblockDailyReward", {
          Jackpot: jF.day === XF
        }),
        style: {
          "--daily-duration": `${jF.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, so.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, so.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, so.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, so.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: pF("skyblockGame:dailyRewardTitle")
            }), (0, so.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: pF("skyblockGame:dailyRewardDay", {
                day: String(jF.day)
              })
            })]
          }), (0, so.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: HF,
            children: [(0, so.jsx)(zo.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, so.jsxs)("span", {
              children: ["+", (0, qo.h)(KF)]
            })]
          }), jF.items.length > 0 && (0, so.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: oF,
            children: jF.items.map((FF => (0, so.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, so.jsx)(zo.c, {
                itemName: FF.dailyRewardItemName,
                amount: 0
              }), "\xd7", FF.dailyRewardItemAmount]
            }, FF.dailyRewardItemName)))
          }), (0, so.jsx)(cW, {
            day: jF.day
          }), (0, so.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [pF("skyblockGame:dailyRewardComeBack"), (0, so.jsx)(wW, {
              day: tF
            })]
          })]
        }), null !== vF && (0, so.jsx)(SW, {
          origin: vF.origin,
          target: vF.target,
          count: jF.flyingCoins
        }), null !== vF && vF.itemOrigins.length === jF.items.length && (0, so.jsx)(eW, {
          items: jF.items,
          origins: vF.itemOrigins,
          target: vF.itemTarget
        })]
      })
    }
    const rW = (0, OF.memo)((function(FF) {
        let {
          controller: jF
        } = FF;
        const pF = (0, io.j)(bp, jF.getSnapshot());
        return (0, fW.d)(null !== pF, {
          interrupts: !0
        }), pF ? (0, so.jsx)(uW, {
          view: pF
        }, pF.token) : null
      })),
      kW = "Gold Coin";

    function PW(FF) {
      return 650 + 220 * FF
    }

    function NW(FF) {
      return {
        "--letter-delay": `${PW(FF)}ms`,
        "--letter-land": `${PW(FF)+300}ms`
      }
    }

    function Ft(FF) {
      let {
        letterCount: jF
      } = FF;
      return (0, so.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, so.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, so.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, so.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: jF
        }, ((FF, jF) => (0, so.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: NW(jF),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, jF)))]
      })
    }

    function jt(FF) {
      var jF, pF, HF;
      let {
        letter: oF,
        index: vF
      } = FF;
      const {
        t: WF
      } = (0, go.C)(), tF = null !== (jF = null === (pF = oF.items[0]) || void 0 === pF ? void 0 : pF.itemName) && void 0 !== jF ? jF : kW;
      return (0, so.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: NW(vF),
        children: [(0, so.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, so.jsx)(zo.c, {
            itemName: tF,
            amount: 0
          })
        }), (0, so.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: WF(oF.reasonKey, null !== (HF = oF.reasonParams) && void 0 !== HF ? HF : void 0)
        }), (0, so.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [oF.coins > 0 && (0, so.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, so.jsx)(zo.c, {
              itemName: kW,
              amount: 0
            }), "+", (0, qo.h)(oF.coins)]
          }), oF.items.map(((FF, jF) => (0, so.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, so.jsx)(zo.c, {
              itemName: FF.itemName,
              amount: 0
            }), FF.label, " \xd7", FF.amount]
          }, jF)))]
        })]
      })
    }

    function pt(FF) {
      let {
        view: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)();
      return (0, so.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${jF.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${PW(jF.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, so.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, so.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, so.jsx)(Ft, {
              letterCount: jF.letters.length
            }), (0, so.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: pF("skyblockGame:mailboxTitle")
            })]
          }), (0, so.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: jF.letters.map(((FF, jF) => (0, so.jsx)(jt, {
              letter: FF,
              index: jF
            }, jF)))
          }), jF.more > 0 && (0, so.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: pF("skyblockGame:mailboxMore", {
              count: String(jF.more)
            })
          })]
        })
      })
    }
    const Ht = (0, OF.memo)((function(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(mp, jF.getSnapshot());
      return pF ? (0, so.jsx)(pt, {
        view: pF
      }, pF.token) : null
    }));

    function ot(FF) {
      let {
        controller: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)(), HF = (0, io.j)(DH, jF.getSnapshot());
      if (null === HF) return null;
      const oF = HF.fullSet ? "empty" === HF.fuelState ? {
        text: pF("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: pF("skyblockGame:magmawardHudFullSet", {
          worn: String(HF.wornCount)
        }),
        tone: "partial"
      };
      return (0, so.jsx)(Wo.h, {
        placement: "statBars",
        children: (0, so.jsxs)("div", {
          className: oo()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${HF.fuelState}`, {
            "SkyblockMagmawardHud-partial": !HF.fullSet,
            "SkyblockMagmawardHud-armed": HF.fullSet && "empty" !== HF.fuelState
          }),
          children: [null !== HF.flare && (0, so.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${HF.flare}`
          }, `flare:${HF.flareToken}`), (0, so.jsx)("div", {
            className: oo()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: HF.setLit
            }),
            children: HF.pieces.map(((FF, jF) => (0, so.jsx)("div", {
              className: oo()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: FF.worn,
                SkyblockMagmawardPieceJustWorn: FF.justWorn
              }),
              children: (0, so.jsx)(zo.c, {
                itemName: FF.itemName,
                amount: 0
              })
            }, `${jF}:${FF.wornToken}`)))
          }, `pieces:${HF.setLitToken}`), (0, so.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, so.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, so.jsxs)("div", {
              className: oo()("SkyblockMagmawardFuelCounter", HF.pulse && `SkyblockMagmawardFuelCounter-${HF.pulse}`),
              children: [(0, so.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, so.jsx)(zo.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, so.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: HF.fuel
              })]
            }, `counter:${HF.pulseToken}`), "burn" === HF.pulse && (0, so.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${HF.pulseToken}`)]
          }), oF && (0, so.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${oF.tone} SmallTextBold`,
            children: oF.text
          })]
        })
      })
    }

    function vt(FF) {
      let {
        controller: jF
      } = FF;
      const {
        t: pF,
        selectedLanguage: HF
      } = (0, go.C)(), oF = (0, io.j)(bH, jF.getSnapshot());
      return null === oF ? null : (0, so.jsx)(Wo.h, {
        placement: "statBars",
        children: (0, so.jsxs)("div", {
          className: oo()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: oF.inRange
          }),
          style: {
            "--glowtide-colour": oF.colour
          },
          "aria-label": pF("skyblockGame:glowtideChipLabel"),
          children: [(0, so.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), oF.inRange ? (0, so.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: pF("skyblockGame:glowtideChipInRange")
          }, `call:${oF.inRangeToken}`) : (0, so.jsxs)(so.Fragment, {
            children: [(0, so.jsx)("div", {
              ref: jF.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, so.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: pF("skyblockGame:waypointDistance", {
                distance: DF(oF.distance, HF.code)
              })
            })]
          })]
        })
      })
    }

    function Wt(FF) {
      let {
        controller: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)(), HF = (0, io.j)(YH, jF.getSnapshot());
      return null === HF ? null : (0, so.jsx)(Wo.h, {
        placement: "statBars",
        children: (0, so.jsxs)("div", {
          className: oo()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: HF.full
          }),
          "aria-label": pF("skyblockGame:glowMeterLabel", {
            fill: String(HF.fill),
            Nq: String(HF.Nq)
          }),
          children: [HF.burst && (0, so.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${HF.burstToken}`), (0, so.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, so.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${HF.ratio})`
              }
            }), HF.gained && (0, so.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${HF.gainToken}`), HF.full && Array.from({
              length: 5
            }, ((FF, jF) => (0, so.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, jF)))]
          }), HF.full && HF.rares.map((FF => (0, so.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, so.jsx)(zo.c, {
              itemName: FF,
              amount: 0
            })
          }, FF))), HF.ready && (0, so.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, so.jsx)("span", {
              children: pF("skyblockGame:glowMeterReady")
            })
          }, `ready:${HF.fullToken}`)]
        })
      })
    }

    function tt(FF) {
      let {
        controller: jF
      } = FF;
      const {
        t: pF
      } = (0, go.C)(), HF = (0, io.j)(QH, jF.getSnapshot());
      if (null === HF) return null;
      const oF = "waiting" === HF.phase,
        vF = {
          animationDuration: `${HF.waitMs}ms`,
          animationDelay: -HF.elapsedMs + "ms"
        },
        WF = oF ? void 0 : {
          animationDuration: `${HF.waitMs}ms`
        };
      return (0, so.jsxs)("div", {
        className: oF ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [oF && (0, so.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((FF, jF) => (0, so.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, jF))), (0, so.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: vF
          }), (0, so.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, so.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, so.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: vF
            })]
          }), (0, so.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, so.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: WF,
          children: pF(HF.line)
        }, HF.lineIndex)]
      }, HF.token)
    }

    function Kt(FF) {
      let {
        chart: jF,
        showHere: pF,
        className: HF
      } = FF;
      return (0, so.jsx)("div", {
        className: oo()("SkyblockTideChartGrid", HF, null !== jF.pictureName && "Complete"),
        "aria-hidden": "true",
        children: jF.cells.map(((FF, HF) => {
          const oF = 0 !== (jF.pulseCells & 1 << HF),
            vF = jF.castCell === HF;
          return (0, so.jsx)("span", {
            className: oo()("SkyblockTideChartCell", `Cell-${FF}`, oF && "Pulse", vF && "Cast", pF && jF.hereCell === HF && "Here")
          }, `${HF}:${oF?`p${jF.pulseToken}`:""}:${vF?`c${jF.castToken}`:""}`)
        }))
      })
    }

    function zt(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(IH, jF.getSnapshot()),
        {
          t: HF
        } = (0, go.C)(),
        oF = pF.chip;
      if (!pF.enabled || null === oF) return null;
      const vF = HF("skyblockGame:tideChartsChipLabel", {
        island: oF.islandName,
        lit: String(oF.lit),
        ink: String(oF.ink)
      });
      return (0, so.jsx)(Wo.h, {
        placement: "statBars",
        children: (0, so.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: oo()("SkyblockTideChartsChip", pF.open && "Open", null !== oF.pictureName && "Complete"),
          "aria-label": vF,
          title: vF,
          onMouseDown: FF => {
            FF.preventDefault()
          },
          onClick: jF.toggle,
          children: [(0, so.jsx)(Kt, {
            chart: oF,
            showHere: !1,
            className: "Mini"
          }), (0, so.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [oF.lit, "/", oF.ink]
          })]
        })
      })
    }

    function Ct(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, io.j)(IH, jF.getSnapshot()),
        {
          t: HF
        } = (0, go.C)(),
        oF = Qo(),
        vF = pF.card;
      return pF.enabled && null !== vF ? (0, so.jsx)(Oo.b, {
        show: pF.open,
        close: jF.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, so.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: oF,
          onKeyDown: Xo,
          children: [(0, so.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, so.jsxs)("div", {
              children: [(0, so.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: HF("skyblockGame:tideChartsTitle")
              }), (0, so.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: HF("skyblockGame:tideChartsIntro")
              })]
            }), (0, so.jsx)(Yo.h, {
              padIgnore: !0,
              ariaLabel: HF("skyblockGame:tideChartsClose"),
              onClick: jF.dismiss
            })]
          }), pF.tabs.length > 1 && (0, so.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": HF("skyblockGame:tideChartsIslands"),
            children: pF.tabs.map((FF => (0, so.jsx)("button", {
              type: "button",
              className: oo()("SkyblockTideChartsTab", FF.selected && "Selected"),
              "aria-pressed": FF.selected,
              onClick: () => {
                jF.Di(FF.island)
              },
              children: FF.name
            }, FF.island)))
          }), (0, so.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, so.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": vF.gridLabel,
              children: (0, so.jsx)(Kt, {
                chart: vF,
                showHere: !0,
                className: "Large"
              })
            }), (0, so.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, so.jsx)("h3", {
                children: vF.islandName
              }), (0, so.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: vF.litText
              }), null === vF.pictureName ? (0, so.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: HF("skyblockGame:tideChartsPictureHidden")
              }) : (0, so.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: HF("skyblockGame:tideChartsPictureRevealed", {
                  picture: vF.pictureName
                })
              }, vF.pictureName), (0, so.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, so.jsxs)("li", {
                  children: [(0, so.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), HF("skyblockGame:tideChartsLegendLit")]
                }), (0, so.jsxs)("li", {
                  children: [(0, so.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), HF("skyblockGame:tideChartsLegendClear")]
                }), null !== vF.hereCell && (0, so.jsxs)("li", {
                  children: [(0, so.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), HF("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, so.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, so.jsx)("span", {
                  children: pF.turnsText
                }), (0, so.jsx)("span", {
                  children: pF.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function qt(FF) {
      var jF;
      let {
        controller: pF
      } = FF;
      const {
        selectedLanguage: HF
      } = (0, go.C)(), oF = HF.code;
      (0, OF.useEffect)((() => {
        pF.setTranslator(((FF, jF) => (0, go.v)(oF, FF, jF)), oF, ((FF, jF) => (0, go.t)(oF, FF, jF)))
      }), [pF, oF]);
      const vF = (0, io.j)(zF, pF.map.getSnapshot()),
        {
          openInGameMenuName: WF
        } = (0, vo.p)(["openInGameMenuName"]);
      return (0, so.jsxs)(so.Fragment, {
        children: [(0, so.jsx)(EW, {
          controller: pF.quests,
          display: pF.navigation.display
        }), vF.enabled && !WF && (0, so.jsx)(ao, {
          controller: pF.navigation
        }), (0, so.jsx)(Zo, {
          controller: pF,
          minimap: vF.enabled && (null === (jF = vF.presentation) || void 0 === jF ? void 0 : jF.minimap) && (0, so.jsx)(fo, {
            view: vF.presentation.minimap,
            navigation: pF.navigation,
            controller: pF.map
          }),
          children: (0, so.jsx)(So, {
            controller: pF.quests,
            surface: "hud"
          })
        }), (0, so.jsx)(xW, {
          controller: pF.navigation
        }), (0, so.jsx)(nW, {
          controller: pF.portalTransit
        }), (0, so.jsx)(rW, {
          controller: pF.dailyReward
        }), (0, so.jsx)(Ht, {
          controller: pF.mailbox
        }), (0, so.jsx)(ot, {
          controller: pF.magmaward
        }), (0, so.jsx)(vt, {
          controller: pF.glowtide
        }), (0, so.jsx)(uv, {
          controller: pF.passage
        }), (0, so.jsx)(zt, {
          controller: pF.tideCharts
        }), (0, so.jsx)(Wt, {
          controller: pF.glowMeter
        }), (0, so.jsx)(WW, {
          controller: pF.reachLog
        }), (0, so.jsx)(tt, {
          controller: pF.hushWait
        }), (0, so.jsx)(pW, {
          controller: pF.lampLight
        }), (0, so.jsx)(Vo, {
          controller: pF.skills,
          surface: "hud"
        })]
      })
    }

    function gt(FF) {
      let {
        controller: jF
      } = FF;
      return (0, so.jsxs)(so.Fragment, {
        children: [(0, so.jsx)(xo, {
          controller: jF.map,
          navigation: jF.navigation
        }), (0, so.jsx)(Vo, {
          controller: jF.skills,
          surface: "menu"
        }), (0, so.jsx)(So, {
          controller: jF.quests,
          surface: "menu"
        }), (0, so.jsx)(Xv, {
          controller: jF.dungeons
        }), (0, so.jsx)(Iv, {
          controller: jF.collections
        }), (0, so.jsx)(Lv, {
          controller: jF.questGraph
        }), (0, so.jsx)(Ev, {
          controller: jF.forge
        }), (0, so.jsx)(wv, {
          controller: jF.smuggler
        }), (0, so.jsx)(oW, {
          controller: jF.keepersChair,
          lampLight: jF.lampLight
        }), (0, so.jsx)(mW, {
          controller: jF.reachLog,
          regulars: jF.regulars,
          hiddenWaters: jF.hiddenWaters
        }), (0, so.jsx)(CW, {
          controller: jF.regulars
        }), (0, so.jsx)(kv, {
          controller: jF.passage
        }), (0, so.jsx)(Ct, {
          controller: jF.tideCharts
        }), (0, so.jsx)(TW, {
          controller: jF.dialogue
        }), (0, so.jsx)(LW, {
          controller: jF.autographs
        })]
      })
    }
    var it = pF(38723);
    const lt = Vp + ep;

    function st(FF, jF) {
      const pF = [{
        sound: "rpgKnifeSlice1",
        beat: Vp,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: Vp,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: Vp,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: Vp,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: Vp,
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
        Di: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: lt + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Di: !0,
        beat: lt + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: lt + 60,
        lead: 180,
        volume: .5 + .06 * FF,
        rate: .82 + .07 * FF
      }];
      return FF >= 4 && pF.push({
        sound: "exp_levelup",
        beat: lt + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), jF && pF.push({
        sound: "trumpetFlare",
        beat: lt + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), pF.push({
        sound: "harp_pling",
        beat: Ep,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), pF
    }
    class Zt {
      constructor(FF) {
        this.deps = FF, this.pending = new Map, this.localHook = null
      }
      hookWaiting(FF, jF) {
        this.pending.delete(FF);
        const pF = this.deps.now();
        if (null === jF) {
          var HF;
          if ((null === (HF = this.localHook) || void 0 === HF ? void 0 : HF.hookId) === FF) {
            const FF = pF >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(FF)
          }
          return
        }
        const oF = pF + jF;
        this.settle(FF, oF) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(FF, {
          untilMs: pF + 1e3,
          biteAtMs: oF
        }))
      }
      getLocalHook() {
        var FF, jF;
        return null !== (FF = null === (jF = this.localHook) || void 0 === jF ? void 0 : jF.hookId) && void 0 !== FF ? FF : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const FF = this.deps.now();
        for (const [jF, {
            untilMs: pF,
            biteAtMs: HF
          }] of this.pending)(this.settle(jF, HF) || FF > pF) && this.pending.delete(jF)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(FF, jF) {
        const pF = this.deps.getLineOwner(FF);
        if (null === pF) return !1;
        if (!this.deps.isLocalPlayer(pF)) return !0;
        if (this.localHook = {
            hookId: FF,
            biteAtMs: jF
          }, !this.deps.isHushWaiting()) {
          const [jF, pF] = this.deps.getHookPosition(FF);
          this.deps.onCastLanded(jF, pF)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var yt = pF(3120);
    const Jt = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Rt = {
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
    class Dt {
      constructor(FF) {
        this.deps = FF, this.tell = null
      }
      receiveTell(FF) {
        let {
          biteTellTier: jF
        } = FF;
        this.tell = {
          tier: jF,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(FF) {
        const jF = this.tell;
        if (this.tell = null, !FF) return;
        const pF = null !== jF && this.deps.now() - jF.atMs <= 3e3 ? jF.tier : 0;
        this.deps.vibrate(Jt[pF])
      }
      burstAtHook() {
        const FF = this.tell,
          jF = this.deps.getLocalHookPosition();
        null === FF || FF.burst || null === jF || (FF.burst = !0, this.deps.playParticles(function(FF, jF) {
          let [pF, HF, oF] = jF;
          const {
            count: vF,
            rise: WF,
            colour: tF
          } = Rt[FF], [KF, zF, CF] = tF;
          return {
            texture: "glint",
            pos1: [pF - .3, HF, oF - .3],
            pos2: [pF + .3, HF + .2, oF + .3],
            dir1: [-.6, WF, -.6],
            dir2: [.6, 1.4 * WF, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: vF,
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
              minColor: [KF, zF, CF, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [KF, zF, CF, 0],
              maxColor: [KF, zF, CF, 0]
            }],
            blendMode: yt.g.Add,
            hideDist: 48
          }
        }(FF.tier, jF)))
      }
    }
    var ht = pF(1389),
      bt = pF(2226),
      Ot = pF(29),
      Yt = pF(41055),
      Xt = pF(182);
    const Qt = Xt.i.Jy * Xt.i.playerEyeToHeightRatio;
    class mt {
      constructor(FF) {
        this.host = FF, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      Qq(FF) {
        this.lava = FF, this.nextUpdateAt = 0
      }
      Mq() {
        var FF;
        const jF = this.host.now();
        if (jF < this.nextUpdateAt) return;
        this.nextUpdateAt = jF + 250;
        const pF = this.host.playerPosition(),
          HF = pF && this.findNearest([pF[0], pF[1] + Qt, pF[2]]);
        if (!HF || HF.distance >= 40) return void this.stop();
        const oF = .5 * Math.min(1, (40 - HF.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(oF) : this.loop = this.host.play("lavaFlow", oF, HF.position, 40 + Qt, 9, !0), null === (FF = this.loop) || void 0 === FF || FF.setPosition(HF.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var FF;
        null === (FF = this.loop) || void 0 === FF || FF.stop(), this.loop = null
      }
      findNearest(FF) {
        let jF = -1,
          pF = 1 / 0;
        for (let HF = 0; HF < this.lava.length; HF += 3) {
          const oF = this.lava[HF] - FF[0],
            vF = this.lava[HF + 1] - FF[1],
            WF = this.lava[HF + 2] - FF[2],
            tF = oF * oF + vF * vF + WF * WF;
          tF < pF && (pF = tF, jF = HF)
        }
        return jF < 0 ? null : {
          position: [this.lava[jF], this.lava[jF + 1], this.lava[jF + 2]],
          distance: Math.sqrt(pF)
        }
      }
    }
    var It = pF(2208),
      Mt = pF(41064);
    const Tt = {
      "Grey Portal": "Gray"
    };
    for (const nt of qF.Uc) Tt[`${nt} Portal`] = nt;
    const Lt = Object.keys(Tt),
      xt = Object.fromEntries(Lt.map((FF => [FF, (0, qF.W)(qF.H[`${(0,qF.De)(Tt[FF])}Team`])])));
    Object.fromEntries(Lt.map((FF => [FF, qF.H[`${(0,qF.De)(Tt[FF])}UiText`]])));
    class ft {
      constructor(FF, jF) {
        this.presentation = FF, this.portal = jF, this.unlocked = void 0
      }
      Qq(FF) {
        const jF = !1 === this.unlocked && FF;
        this.unlocked = FF, this.Mq();
        const {
          min: pF,
          max: HF,
          unlockedBlock: oF
        } = this.portal;
        if (jF && this.presentation.hasChunk(...pF)) {
          const [FF, jF, vF] = xt[oF];
          this.presentation.playParticles({
            pos1: [...pF],
            pos2: HF.map((FF => FF + 1)),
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
              minColor: [FF, jF, vF, 1],
              maxColor: [Math.min(255, FF + 55), Math.min(255, jF + 55), Math.min(255, vF + 90), 1]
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
      Mq() {
        var FF;
        const jF = this.unlocked ? this.portal.unlockedBlock : null !== (FF = this.portal.lockedBlock) && void 0 !== FF ? FF : "Light Gray Portal",
          {
            min: pF,
            max: HF
          } = this.portal;
        for (let oF = pF[0]; oF <= HF[0]; oF++)
          for (let FF = pF[1]; FF <= HF[1]; FF++)
            for (let vF = pF[2]; vF <= HF[2]; vF++) this.presentation.hasChunk(oF, FF, vF) && this.presentation.QJ(oF, FF, vF) !== jF && this.presentation.PZ(oF, FF, vF, jF)
      }
    }
    var Vt = pF(40914);
    pF(40897);
    const Et = {
        farming_1: {
          raises: FF => "NPC" === FF.type && "chef" === FF.variation,
          rise: .4
        },
        fishing_1: {
          raises: FF => "Draugr Warper" === FF.type,
          rise: .4
        }
      },
      dt = (FF, jF, pF, oF) => {
        let {
          localPlayerId: vF
        } = oF;
        const WF = new po({
          translate: (FF, jF) => (0, go.v)(ht.h.get().getCurrentLanguageCode(), FF, jF),
          translateWithIcons: (FF, jF) => (0, go.t)(ht.h.get().getCurrentLanguageCode(), FF, jF),
          setMenuOpen: FF => {
            FF ? (0, GF.E)() : (0, GF.k)()
          },
          dismissMenu: GF.n,
          publishSkills: FF => {
            SF.l.Hq(Aj, FF, !0)
          },
          publishQuests: FF => {
            SF.l.Hq(Sj, FF, !0)
          },
          publishQuestNotification: FF => {
            SF.l.Hq(wj, FF, !0)
          },
          publishDungeons: FF => {
            SF.l.Hq(rj, FF, !0)
          },
          publishCollections: FF => {
            SF.l.Hq(yp, FF, !0)
          },
          publishMap: FF => {
            SF.l.Hq(zF, FF, !0)
          },
          publishHud: FF => {
            SF.l.Hq(NH, FF, !0)
          },
          publishPortalTransit: FF => {
            SF.l.Hq(Rp, FF, !0)
          },
          isLoadingScreenUp: () => vo.e.get("loadingOverlayVisible"),
          publishDailyReward: FF => {
            SF.l.Hq(bp, FF, !0)
          },
          publishMailbox: FF => {
            SF.l.Hq(mp, FF, !0)
          },
          publishQuestGraph: FF => {
            SF.l.Hq(Mp, FF, !0)
          },
          publishForge: FF => {
            SF.l.Hq(Pp, FF, !0)
          },
          publishSmuggler: FF => {
            SF.l.Hq(jH, FF, !0)
          },
          publishKeepersChair: FF => {
            SF.l.Hq(CH, FF, !0)
          },
          publishReachLog: FF => {
            SF.l.Hq(gH, FF, !0)
          },
          publishLampLight: FF => {
            SF.l.Hq(JH, FF, !0)
          },
          publishMagmaward: FF => {
            SF.l.Hq(DH, FF, !0)
          },
          publishGlowtide: FF => {
            SF.l.Hq(bH, FF, !0)
          },
          publishGlowMeter: FF => {
            SF.l.Hq(YH, FF, !0)
          },
          publishHushWait: FF => {
            SF.l.Hq(QH, FF, !0)
          },
          publishPassage: FF => {
            SF.l.Hq(oH, FF, !0)
          },
          publishTideCharts: FF => {
            SF.l.Hq(IH, FF, !0)
          },
          publishRegulars: FF => {
            SF.l.Hq(EH, FF, !0)
          },
          publishHiddenWaters: FF => {
            SF.l.Hq(UH, FF, !0)
          },
          publishDialogue: FF => {
            SF.l.Hq(GH, FF, !0)
          },
          publishAutographs: FF => {
            SF.l.Hq(rH, FF, !0)
          },
          onDailyRewardStarted: FF => {
            TF.playSound(vF, FF.day === XF ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (FF, jF) => {
            TF.playSound(vF, "exp_collect", .35, 1 + .6 * FF / (jF - 1)), SF.l.Hq(Op, FF === jF - 1)
          },
          onDailyRewardItemLanded: FF => {
            TF.playSound(vF, "pickUp", .6, 1 + .15 * FF)
          },
          onMailboxStarted: () => {
            TF.playSound(vF, "rpgMetalClick", .6, 1), TF.playSound(vF, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            TF.sendCommand("skyblockDailyRewardDone")
          },
          journeyStorage: Ot.l,
          requestTracking: FF => {
            TF.sendCommand(`quests track ${FF}`)
          },
          requestDungeonEnter: (FF, jF) => {
            TF.sendCommand(`dungeonEnter ${FF} ${jF}`)
          },
          requestQuestJump: FF => {
            TF.sendCommand(`${LF} jump ${FF}`)
          },
          requestQuestArrive: (FF, jF) => {
            const pF = `${LF} arrive ${FF}`;
            TF.sendCommand(jF ? `${pF} complete` : pF)
          },
          requestForge: FF => {
            let {
              blade: jF,
              guard: pF,
              handle: HF
            } = FF;
            TF.sendCommand(`forge ${jF} ${pF} ${HF}`)
          },
          requestDialogue: () => {
            TF.sendCommand("quests dialogue")
          },
          requestSmuggle: (FF, jF) => {
            TF.sendCommand(`smuggle ${FF} ${jF}`)
          },
          requestKeepersChairAim: FF => {
            TF.sendCommand(`keeperschair-aim ${FF}`)
          },
          requestReachLogOpen: () => {
            TF.sendCommand("reachlog-open")
          },
          requestLampLight: FF => {
            TF.sendCommand(`${FF}`)
          },
          requestTravel: FF => {
            TF.sendCommand(`map travel ${FF.kind} ${FF.id} ${FF.requestId}`)
          }
        });
        let tF, KF, CF, gF, iF, JF, RF, DF, hF, YF, QF, IF, MF, TF, xF = null;
        const EF = Et[null !== pF && void 0 !== pF ? pF : ""],
          BF = (FF, jF) => {
            null !== EF && void 0 !== EF && EF.raises(jF) && TF.setNametagOffset(FF, EF.rise)
          },
          AF = new Dt({
            getLocalHookPosition: () => {
              const FF = cF.getLocalHook();
              return null !== FF && TF.checkValid(FF) ? TF.LJ(FF) : null
            },
            playParticles: FF => {
              TF.playParticleEffect(FF)
            },
            vibrate: FF => {
              wF.e.play("fishBite", FF)
            },
            now: () => performance.now()
          }),
          cF = new Zt({
            getLineOwner: FF => TF.checkValid(FF) ? TF.getLineOwner(FF) : null,
            isLocalPlayer: FF => TF.isLocalPlayer(FF),
            getHookPosition: FF => {
              const [jF, , pF] = TF.LJ(FF);
              return [jF, pF]
            },
            isHushWaiting: () => {
              var FF;
              return "waiting" === (null === (FF = WF.hushWait.getSnapshot()) || void 0 === FF ? void 0 : FF.phase)
            },
            onCastLanded: (FF, jF) => {
              WF.tideCharts.castLanded(FF, jF)
            },
            onLocalHookSettled: () => {
              AF.onLocalHookSettled()
            },
            onLocalWaitEnded: FF => {
              AF.onLocalWaitEnded(FF)
            },
            now: () => performance.now()
          }),
          uF = new mt({
            now: () => performance.now(),
            playerPosition: () => TF.checkValid(vF) ? TF.LJ(vF) : null,
            play: (FF, jF, pF, HF, oF, WF) => TF.playSound(vF, FF, jF, 1, {
              Qv: pF,
              maxHearDist: HF,
              refDistance: oF
            }, WF)
          }),
          rF = new Map;
        let kF;
        return {
          onCreate: FF => {
            if (TF = FF, xF = new Mt.SkyblockEntityFacing(FF, EF ? BF : null), WF.portalTransit.resumeArrival(null !== pF && void 0 !== pF ? pF : null), (null !== pF && void 0 !== pF ? pF : HF) === HF) {
              let FF = -1 / 0;
              kF = SF.l.subscribe("toggleMenu", (jF => {
                const pF = performance.now();
                "inventory|Workbench" !== jF || "cross_to_hub" !== WF.quests.getTrackedQuestId() || pF - FF < 1e4 || (FF = pF, TF.sendCommand("skyblockWorkbenchOpened"))
              }))
            }
            for (const [HF, oF] of Object.entries(null !== (jF = fF[null !== pF && void 0 !== pF ? pF : ""]) && void 0 !== jF ? jF : {})) {
              var jF;
              rF.set(HF, new ft({
                hasChunk: (jF, pF, HF) => FF.isBlockInLoadedChunk(jF, pF, HF),
                QJ: (jF, pF, HF) => FF.blockIdToBlockName(FF.getBlockId(jF, pF, HF)),
                PZ: (jF, pF, HF, oF) => {
                  FF.PZ(jF, pF, HF, oF)
                },
                playParticles: jF => {
                  FF.playParticleEffect(jF)
                }
              }, oF))
            }
            MF = (0, It.g)((FF => (0, Yj.f)(FF) ? (0, Yj.d)(FF) : null)), WF.resolveItemName = (jF, pF) => {
              const HF = FF.getItemStat(vF, jF, "displayName");
              return HF && "object" === typeof HF && "translationKey" in HF ? pF(HF.translationKey, (0, go.r)(HF.params, bt.e.shown)) : "string" === typeof HF ? pF(HF) : jF
            }, WF.quests.notifications.onShown = FF => {
              "quest" === FF ? TF.playSound(vF, "magicAccent1", 1, 1) : "skillLevel" === FF ? TF.playSound(vF, "magicAccent1", 1, .6) : "landmark" === FF ? TF.playSound(vF, "trumpetFlare", 1, .6) : "npcNote" === FF ? TF.playSound(vF, "magicAccent2", .8, 1.1) : "started" === FF ? TF.playSound(vF, (0, it.f)("bigDrumSwish"), 1, 1) : TF.playSound(vF, (0, it.f)("rpgHandleSmallLeather"), 1, 1)
            }, WF.forge.onPartSelected = () => {
              TF.playSound(vF, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, WF.forge.onOpened = () => {
              ! function(FF) {
                FF.preloadSounds(st(4, !0).map((FF => FF.sound)))
              }(FF)
            }, WF.forge.onForgeStarted = (jF, pF, HF) => function(FF, jF, pF, HF, oF) {
              const vF = [],
                WF = [],
                tF = pF => {
                  const HF = FF.playSound(jF, pF.Di ? (0, it.f)(pF.sound) : pF.sound, pF.volume, pF.rate);
                  HF && (WF.push(HF), void 0 !== pF.cutAfter && vF.push(setTimeout((() => {
                    HF.fade(HF.getVolume(), 0, 300)
                  }), pF.cutAfter)))
                };
              for (const KF of st(pF, HF)) oF ? vF.push(setTimeout((() => {
                tF(KF)
              }), Math.max(0, KF.beat - KF.lead / KF.rate))) : KF.beat !== Vp && "magicAccent2" !== KF.sound && "trumpetFlare" !== KF.sound || tF(KF);
              return () => {
                for (const FF of vF) clearTimeout(FF);
                for (const FF of WF) FF.fade(FF.getVolume(), 0, 120)
              }
            }(FF, vF, jF, pF, HF), WF.smuggler.onBought = () => {
              (0, Yt.e)(TF, vF)
            }, WF.compass.register(new lF(WF.map, !0)), WF.compass.register(new lF(WF.map, !1)), WF.compass.register(new ZF(WF.map)), WF.compass.register(new yF((() => WF.quests.getSnapshot().compassTarget)));
            for (const pF of ["enemy", "npc"]) WF.compass.register(new sF(WF.map, pF, (jF => FF.checkValid(jF) ? FF.LJ(jF) : void 0), (jF => FF.isAlive(jF))))
          },
          onAfterRender: (FF, jF) => {
            const pF = TF.checkValid(vF) ? TF.LJ(vF) : null;
            WF.navigation.afterRender(pF, performance.now(), jF), WF.glowtide.afterRender(pF, jF.cameraHeading), WF.tideCharts.afterRender(pF), cF.afterRender()
          },
          onClose: () => {
            var FF, jF, pF, HF, oF, vF, zF, qF, lF, sF, ZF, yF, JF, bF, OF;
            kF && SF.l.unsubscribe(kF), null === (FF = MF) || void 0 === FF || FF(), uF.dispose(), null === (jF = xF) || void 0 === jF || jF.dispose(), cF.dispose(), WF.dispose(), null === (pF = tF) || void 0 === pF || pF(), null === (HF = KF) || void 0 === HF || HF(), null === (oF = CF) || void 0 === oF || oF(), null === (vF = gF) || void 0 === vF || vF(), null === (zF = iF) || void 0 === zF || zF(), null === (qF = RF) || void 0 === qF || qF(), null === (lF = undefined) || void 0 === lF || lF(), null === (sF = DF) || void 0 === sF || sF(), null === (ZF = hF) || void 0 === ZF || ZF(), null === (yF = YF) || void 0 === yF || yF(), null === (JF = QF) || void 0 === JF || JF(), null === (bF = undefined) || void 0 === bF || bF(), null === (OF = IF) || void 0 === OF || OF()
          },
          onPlayerChangeBlock: (FF, jF, HF, oF, tF, KF) => {
            if (FF === vF && "Air" === KF) {
              const FF = TF.getClientOption(vF, "creative");
              WF.skills.predictBlock([jF, HF, oF], tF, FF);
              const KF = function(FF, jF) {
                  if ("hub" === jF || "farming_1" === jF || "mining_1" === jF) return !dF.has(FF) || "hub" !== jF && "mining_1" !== jF ? Object.hasOwn(VF, FF) ? VF[FF] : void 0 : aF
                }(tF, pF),
                zF = ("hub" === pF || "mining_1" === pF) && (qF.Ad.some((FF => FF === tF)) || Object.hasOwn(nF, tF) || "mining_1" === pF && "Block of Coal" === tF);
              FF || void 0 === KF && !zF || TF.PZ(jF, HF, oF, null !== KF && void 0 !== KF ? KF : aF)
            }
          },
          onPlayerAttackEntity: (FF, jF) => {
            if (FF !== vF || "Player" !== TF.getEntityType(jF)) return;
            const [pF, HF, oF] = TF.LJ(jF);
            TF.burstParticlePreset("critical", [pF, HF + 1, oF], 10)
          },
          onChangeBlockFail: FF => {
            for (const {
                mp: jF
              }
              of FF) WF.skills.rejectBlock(jF)
          },
          onReceivedMessageFromServer: (FF, jF) => {
            if ("skyblockGatedPortal" === FF) {
              var pF;
              const [FF, HF] = jF;
              return void(null === (pF = rF.get(FF)) || void 0 === pF || pF.Qq(HF))
            }
            if ("skyblockDailyReward" === FF) return void WF.dailyReward.Qq(jF);
            if ("skyblockMailbox" === FF) return void WF.mailbox.Qq(jF);
            if ("skyblockPortalTransit" === FF) return void WF.portalTransit.Qq(jF);
            if ("skyblockLava" === FF) return void uF.Qq(jF);
            if ("skyblockForge" === FF) return void WF.forge.Qq(jF);
            if ("skyblockMagmaward" === FF) return void WF.magmaward.Qq(jF);
            if ("skyblockGlowtide" === FF) return void WF.glowtide.Qq(jF);
            if ("skyblockGlowMeter" === FF) return void WF.glowMeter.Qq(jF);
            if ("skyblockHushWait" === FF) return void WF.hushWait.Qq(jF);
            if ("skyblockPassage" === FF) {
              const FF = jF;
              return WF.passage.Qq(FF), WF.reachLog.receivePassagePhase(FF.passagePhase), YF ??= (0, bF.s)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: WF.passage.show
              }), void WF.keepersChair.receivePassage({
                keepersChairPassagePhase: FF.passagePhase,
                keepersChairPassageNextPhase: FF.passageNextPhase,
                keepersChairPassageTurnsInMs: FF.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === FF) {
              const FF = jF;
              return WF.tideCharts.Qq(FF), void(FF.tideCharts.length > 0 && (QF ??= (0, bF.s)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: WF.tideCharts.show
              })))
            }
            if (FF === UF.v) {
              var HF;
              const {
                hookId: FF,
                waiting: pF
              } = jF;
              return void cF.hookWaiting(FF, null !== (HF = null === pF || void 0 === pF ? void 0 : pF.remainingMs) && void 0 !== HF ? HF : null)
            }
            if ("skyblockBiteTell" === FF) return void AF.receiveTell(jF);
            if ("skyblockSmuggler" === FF) return void WF.smuggler.Qq(jF);
            if ("skyblockKeepersChair" === FF) return WF.keepersChair.Qq(jF), void WF.lampLight.setAtChair(WF.keepersChair.isAtChair());
            if ("skyblockLampLight" === FF) {
              const FF = jF;
              var oF;
              if (WF.lampLight.Qq(FF), FF.lampLightReleasing) hF ??= (0, bF.s)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  WF.lampLight.setRelease(!1)
                }
              });
              else null === (oF = hF) || void 0 === oF || oF(), hF = void 0;
              return
            }
            if ("skyblockRegulars" === FF) return void WF.regulars.Qq(jF);
            if ("skyblockHiddenWaters" === FF) return void WF.hiddenWaters.Qq(jF);
            if ("skyblockReachLog" === FF) return WF.reachLog.Qq(jF), void(DF ??= (0, bF.s)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: lH
              },
              onClick: WF.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === FF) {
              for (const [FF, pF, HF, oF] of jF) TF.PZ(FF, pF, HF, oF);
              return
            }
            if ("skyblockHud" === FF) WF.receiveHud(jF);
            else if ("skyblockMap" === FF) WF.map.Qq(jF);
            else if (FF === eF.f) WF.skills.Qq(jF);
            else if (FF === mF && "dialogue" === jF.kind) WF.dialogue.Qq(jF);
            else if (FF === mF) WF.quests.Qq(jF);
            else if ("skyblockDungeons" === FF) WF.dungeons.Qq(jF);
            else if ("sbCollections" === FF) WF.collections.Qq(jF);
            else if ("skyblockQuestGraph" === FF) WF.questGraph.Qq(jF);
            else {
              if ("skyblockAutographs" !== FF) return;
              WF.autographs.Qq(jF)
            }
            if (!KF && WF.map.getSnapshot().enabled) {
              const FF = (0, bF.s)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: WF.map.show
                }),
                jF = (0, GF.K)(WF.map.show);
              KF = () => {
                FF(), jF()
              }
            }!CF && WF.skills.getSnapshot().enabled && (CF = (0, bF.s)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: WF.skills.show
            })), !RF && WF.collections.getSnapshot().enabled && (RF = (0, bF.s)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: WF.collections.show
            })), !gF && WF.quests.getSnapshot().enabled && (gF = (0, bF.s)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: WF.quests.show
            })), !IF && WF.autographs.getSnapshot().enabled && (IF = (0, bF.s)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: WF.autographs.show
            }));
            const vF = WF.dungeons.getSnapshot().enabled;
            var zF;
            (CF || gF || vF) && JF !== vF && (JF = vF, null === (zF = iF) || void 0 === zF || zF(), iF = (0, bF.s)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Vt
              },
              disabled: !vF,
              panel: !0,
              onClick: WF.dungeons.show
            }));
            tF || (tF = (0, GF.P)((0, OF.createElement)(qt, {
              controller: WF
            }), {
              content: (0, OF.createElement)(gt, {
                controller: WF
              }),
              onClose: WF.close
            }))
          },
          Mq: () => {
            var FF;
            for (const jF of rF.values()) jF.Mq();
            uF.Mq(), null === (FF = xF) || void 0 === FF || FF.Mq(), WF.skills.Mq(), WF.quests.Mq(), WF.dailyReward.Mq(), WF.mailbox.Mq(), WF.map.Mq()
          }
        }
      }
  },
  40879: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      c: () => oF
    });
    var HF = pF(362);
    const oF = (0, HF.Hb)([0, 0, -1]),
      vF = [{
        name: "S",
        bearing: (0, HF.Hb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, HF.Hb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: oF
      }, {
        name: "W",
        bearing: (0, HF.Hb)([1, 0, 0])
      }]
  },
  40870: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      i: () => vF
    });
    var HF = pF(40879);

    function oF(FF, jF, pF) {
      return [100 * (pF.mapMaxX - FF) / (pF.mapMaxX - pF.mapMinX), 100 * (jF - pF.mapMinZ) / (pF.mapMaxZ - pF.mapMinZ)]
    }

    function vF(FF, jF, pF, vF) {
      const [WF, tF] = oF(FF, jF, vF), KF = HF.c - pF;
      return {
        rotation: KF,
        transform: `rotate(${KF}rad) translate(-${WF}%, -${tF}%)`
      }
    }
  },
  38681: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      f: () => HF
    });
    const HF = "skyblockSkills",
      oF = "skills_test_gym"
  },
  40943: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  40948: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  40954: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  40963: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  40967: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  40971: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  40978: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  40981: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  40989: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  40998: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  41006: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  41015: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  41017: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41022: (FF, jF, pF) => {
    FF.exports = pF.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);