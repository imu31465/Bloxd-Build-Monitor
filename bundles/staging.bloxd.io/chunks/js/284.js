export const id = 284;
export const ids = [66, 284];
export const modules = {
  42843: (NN, nN, eN) => {
    var tN = {
      "./combat_1.png": 42846,
      "./dungeon_crumbling_crypt.png": 42852,
      "./dungeon_frozen_hollow.png": 42859,
      "./dungeon_wildwood_grove.png": 42866,
      "./dungeons.png": 42870,
      "./farming_1.png": 42874,
      "./fishing_1.png": 42882,
      "./hub.png": 42890,
      "./island.png": 42898,
      "./mining_1.png": 42907,
      "./mining_1_bridge.png": 42915,
      "./mining_1_gallery.png": 42918,
      "./mining_1_hollow.png": 42925,
      "./mining_1_village.png": 42932
    };

    function ON(NN) {
      var nN = VN(NN);
      return eN(nN)
    }

    function VN(NN) {
      if (!eN.o(tN, NN)) {
        var nN = new Error("Cannot find module '" + NN + "'");
        throw nN.code = "MODULE_NOT_FOUND", nN
      }
      return tN[NN]
    }
    ON.keys = function() {
      return Object.keys(tN)
    }, ON.resolve = VN, NN.exports = ON, ON.id = 42843
  },
  40467: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => ON,
      h: () => VN
    });
    const tN = new WeakMap;

    function ON(NN, nN) {
      return tN.set(NN, nN), NN
    }

    function VN(NN) {
      var nN;
      return null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : null
    }
  },
  42771: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => tN
    });
    class tN {
      constructor(NN, nN, eN) {
        this.dr = NN, this.beforeOpen = nN, this.afterClose = eN, this.open = !1, this.SB = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.SB && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(NN) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(NN)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.SB = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.SB || (this.snapshot = this.buildSnapshot(), this.dr(this.snapshot))
      }
    }
  },
  42968: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      SkyblockEntityFacing: () => KN,
      needsSkyblockEntityFacing: () => uN
    });
    var tN = eN(740),
      ON = eN(3723),
      VN = eN(42972);

    function uN(NN, nN) {
      if (NN.metaInfo === tN.d || "Iron Guardian" === NN.type || "Gold Guardian" === NN.type) return !0;
      if ("Pig" === NN.type) return "sitting" === NN.pose;
      if ("Person" !== NN.meshKind || void 0 === NN.meshOpts) return !1;
      let eN = null === nN || void 0 === nN ? void 0 : nN.get(NN.meshOpts);
      if (void 0 === eN) {
        var VN, uN;
        const tN = (0, ON.i)(NN);
        eN = !1, "pig_napoleon" === (null === tN || void 0 === tN || null === (VN = tN.opts.textures) || void 0 === VN ? void 0 : VN.head) ? eN = !0 : "npc_pig_head" === (null === tN || void 0 === tN || null === (uN = tN.opts.textures) || void 0 === uN ? void 0 : uN.head) && (eN = "sitting" === tN.opts.pose || "sitting"), nN && (nN.size >= 256 && nN.clear(), nN.set(NN.meshOpts, eN))
      }
      return "sitting" === eN ? "sitting" === NN.pose : eN
    }(0, VN.e)("skyblock", ((NN, nN) => {
      nN.setFacingTolerance(uN(NN) ? 0 : null)
    }));
    class KN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = NN, this.alsoVisit = nN, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = NN => {
          var nN;
          const eN = this.api.getEntityInfo(NN);
          eN && (uN(eN, this.meshFacingCache) && (this.api.setFacingTolerance(NN, 0), this.nextFacing.add(NN)), null === (nN = this.alsoVisit) || void 0 === nN || nN.call(this, NN, eN))
        }
      }
      kr() {
        const {
          api: NN
        } = this, nN = this.nextFacing;
        NN.forEachEntity(this.visit);
        for (const eN of this.facing) nN.has(eN) || NN.setFacingTolerance(eN, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = nN
      }
      dispose() {
        for (const NN of this.facing) this.api.setFacingTolerance(NN, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  42758: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => pK
    });
    var tN = eN(42712);
    const ON = "island";
    var VN = eN(42760);

    function uN(NN, nN, eN) {
      const tN = "local" === nN,
        uN = NN.background,
        HN = nN => uN ? (0, VN.e)(nN[0] - NN.mapOrigin[0], nN[2] - NN.mapOrigin[2], uN.bounds) : [50, 50],
        FN = (NN.insideDungeon ? [] : NN.landmarks).map((NN => {
          var nN, tN;
          return {
            id: NN.id,
            name: eN(NN.visited && NN.nameKey ? null !== (nN = NN.mapLabelKey) && void 0 !== nN ? nN : NN.nameKey : "skyblockGame:mapUnknown"),
            icon: NN.visited && null !== (tN = NN.icon) && void 0 !== tN ? tN : "unknown",
            visited: NN.visited,
            current: !1,
            position: HN(NN.position),
            travelKind: "landmark",
            travelId: NN.id
          }
        })),
        fN = NN.zones.map((nN => {
          var tN;
          return {
            id: nN.id,
            name: eN(nN.visited && nN.nameKey ? nN.nameKey : "skyblockGame:mapUnknown"),
            icon: nN.visited && null !== (tN = nN.icon) && void 0 !== tN ? tN : "unknown",
            visited: nN.visited,
            current: nN.id === NN.zoneId,
            position: nN.position,
            thumbnail: nN.visited ? nN.id : void 0,
            travelKind: "zone",
            travelId: nN.id
          }
        })),
        rN = NN.insideDungeon || !uN ? [] : NN.portals.map((NN => {
          var nN;
          return {
            id: NN.id,
            name: eN(null !== (nN = NN.nameKey) && void 0 !== nN ? nN : "skyblockGame:mapUnknown"),
            icon: NN.visited ? "dungeons" === NN.destination ? "portal_orange" : "portal" : "unknown",
            visited: NN.visited,
            current: !1,
            position: HN(NN.position),
            colour: NN.colour,
            travelKind: "zone",
            travelId: NN.destination
          }
        })),
        dN = tN ? FN : fN,
        LN = dN.filter((NN => NN.visited)).length,
        BN = uN ? (uN.bounds.mapMaxX - uN.bounds.mapMinX) / (uN.bounds.mapMaxZ - uN.bounds.mapMinZ) : 2,
        jN = uN ? JSON.stringify([uN.bounds, NN.mapOrigin]) : "";
      return {
        local: tN,
        points: dN,
        portals: tN ? rN : [],
        progress: dN.length ? eN("skyblockGame:mapDiscovered", {
          current: String(LN),
          total: String(dN.length)
        }) : null,
        percent: dN.length ? 100 * LN / dN.length : 0,
        canTravel: [...dN, ...tN ? rN : []].some((NN => NN.visited && !NN.current)),
        noLandmarks: tN && !NN.insideDungeon && 0 === FN.length,
        background: uN ? {
          imageKey: uN.imageKey,
          fallbackImageKey: NN.zoneId,
          geometryKey: jN,
          label: eN(uN.labelKey),
          colour: uN.backgroundColour,
          ratio: BN
        } : null,
        connections: KN(NN.zones),
        minimap: uN ? {
          imageKey: uN.imageKey,
          fallbackImageKey: NN.zoneId,
          geometryKey: jN,
          label: eN(uN.labelKey),
          colour: uN.backgroundColour,
          caption: eN(NN.zoneId === ON ? "skyblockGame:zoneIsland" : uN.labelKey),
          width: (uN.bounds.mapMaxX - uN.bounds.mapMinX) / uN.minimapSpan * 100 + "%",
          height: (uN.bounds.mapMaxZ - uN.bounds.mapMinZ) / uN.minimapSpan * 100 + "%",
          markers: [...FN, ...rN]
        } : null
      }
    }

    function KN(NN) {
      const nN = new Set;
      return NN.flatMap((eN => eN.connections.flatMap((tN => {
        const ON = NN.find((NN => NN.id === tN)),
          VN = [eN.id, tN].sort().join("|");
        return !ON || nN.has(VN) ? [] : (nN.add(VN), [{
          id: `${eN.id}-${tN}`,
          start: eN.position,
          end: ON.position,
          explored: eN.visited && ON.visited
        }])
      }))))
    }
    var HN = eN(42771);
    class FN extends HN.b {}
    const fN = "skyblockMapView";
    class rN extends FN {
      constructor(NN, nN, eN) {
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(NN, ON, VN), this.requestTravel = nN, this.translate = eN, this.now = uN, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = NN => {
          this.tab = NN, this.feedbackKey = "", this.emit()
        }, this.travel = (NN, nN) => {
          if (!this.map || this.pending || this.SB) return;
          const eN = ("zone" === NN ? this.map.zones : this.map.landmarks).find((NN => NN.id === nN));
          if (eN) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in eN && !eN.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (eN.visited)
              if ("zone" === NN && nN === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const eN = ++this.nextRequestId;
                this.pending = {
                  requestId: eN,
                  expiresAt: this.now() + tN.c
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: NN,
                  mapTravelTargetId: nN,
                  mapTravelRequestId: eN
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
      setTranslator(NN) {
        this.translate = NN, this.emit()
      }
      vr(NN) {
        var nN;
        if (!this.SB)
          if ("entities" !== NN.kind)
            if ("open" !== NN.kind) {
              var eN, tN;
              if ("snapshot" === NN.kind)(null === (eN = NN.snapshot) || void 0 === eN ? void 0 : eN.zoneId) !== (null === (tN = this.map) || void 0 === tN ? void 0 : tN.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = NN.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === NN.kind) {
                var ON;
                NN.requestId === (null === (ON = this.pending) || void 0 === ON ? void 0 : ON.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (NN.requestId === (null === (nN = this.pending) || void 0 === nN ? void 0 : nN.requestId)) {
                var VN;
                this.pending = null, this.feedbackKey = null !== (VN = NN.errorKey) && void 0 !== VN ? VN : "", null === NN.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = NN.entities
      }
      kr() {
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
          presentation: this.map ? uN(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var dN = eN(448);
    const LN = 67.5 * Math.PI / 180;

    function BN(NN, nN) {
      const eN = Math.abs(NN);
      if (eN > LN || nN.trackHalfWidth <= 0) return null;
      const tN = nN.trackHalfWidth,
        ON = nN.screenHalfWidth / (nN.tanHalfFovX * Math.max(.5, Math.cos(nN.pitch))),
        VN = Math.min(Math.atan(.6 * tN / ON), .75 * LN),
        uN = ON * Math.tan(VN);
      let KN;
      if (eN <= VN) KN = ON * Math.tan(eN);
      else {
        const NN = LN - VN,
          nN = Math.max(0, ON * NN / (Math.cos(VN) ** 2 * (tN - uN)) - 1),
          HN = (eN - VN) / NN;
        KN = uN + (tN - uN) * (1 + nN) * HN / (1 + nN * HN)
      }
      return 50 + Math.sign(NN) * KN * 50 / tN
    }
    class jN {
      constructor(NN, nN) {
        this.map = NN, this.visited = nN, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = nN ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const NN = this.map.getSnapshot().map;
        return !NN || NN.insideDungeon ? [] : NN.landmarks.filter((NN => NN.visited === this.visited)).map((NN => {
          var nN, eN;
          return {
            id: `landmark:${NN.id}`,
            position: NN.position,
            icon: null !== (nN = NN.icon) && void 0 !== nN ? nN : "unknown",
            nameKey: null !== (eN = NN.nameKey) && void 0 !== eN ? eN : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class TN {
      constructor(NN, nN, eN, tN) {
        this.map = NN, this.kind = nN, this.position = eN, this.alive = tN, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = nN, this.range = "enemy" === nN ? 48 : 64, this.limit = 12
      }
      EY(NN) {
        if ("enemy" !== this.kind || this.alive(NN.xe)) return this.position(NN.xe)
      }
      getPoints() {
        const NN = [];
        for (const tN of this.map.getEntities()) {
          if (tN.kind !== this.kind || "enemy" === this.kind && !this.alive(tN.compassEntityId)) continue;
          const ON = this.position(tN.compassEntityId);
          var nN, eN;
          if (ON) NN.push({
            id: `${this.kind}:${tN.compassEntityId}`,
            xe: tN.compassEntityId,
            kind: this.kind,
            icon: null !== (nN = tN.icon) && void 0 !== nN ? nN : tN.npcSkin ? `npc_${tN.npcSkin}` : this.kind,
            displayName: tN.displayName,
            position: ON,
            nameKey: null !== (eN = tN.nameKey) && void 0 !== eN ? eN : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return NN
      }
    }
    class hN {
      constructor(NN) {
        this.map = NN, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const NN = this.map.getSnapshot().map;
        return !NN || NN.insideDungeon ? [] : NN.portals.map((NN => {
          var nN;
          return {
            id: "portal:" + NN.id,
            kind: "portal",
            position: NN.position,
            nameKey: null !== (nN = NN.nameKey) && void 0 !== nN ? nN : "skyblockGame:compassUnvisitedZone",
            icon: NN.visited ? "dungeons" === NN.destination ? "portal_orange" : "portal" : "unknown",
            colour: NN.colour
          }
        }))
      }
    }
    class RN {
      constructor(NN) {
        this.target = NN, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const NN = this.target();
        return NN ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: NN.position,
          nameKey: NN.nameKey
        }] : []
      }
    }

    function XN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN.position;
      const ON = tN[0] - nN[0],
        VN = tN[2] - nN[2];
      return {
        ...NN,
        position: tN,
        offset: dN.d.computeShortestRotation(eN, (0, dN.Xb)([ON, 0, VN])),
        fL: Math.hypot(ON, tN[1] - nN[1], VN)
      }
    }
    let YN;

    function gN(NN, nN) {
      var eN;
      return (null === (eN = YN) || void 0 === eN ? void 0 : eN.locale) !== nN && (YN = {
        locale: nN,
        near: new Intl.NumberFormat(nN, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(nN, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (NN < 10 ? YN.near : YN.far).format(NN)
    }
    class JN {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(NN) {
        return this.providers.set(NN.id, NN), this.refreshAt = 0, () => {
          this.providers.get(NN.id) === NN && (this.providers.delete(NN.id), this.refreshAt = 0)
        }
      }
      frame(NN, nN, eN) {
        if (eN >= this.refreshAt) {
          this.refreshAt = eN + 200, this.candidates = [];
          for (const nN of this.providers.values()) {
            if (!nN.enabled) continue;
            const eN = nN.getPoints().map((nN => {
              const eN = nN.position;
              return {
                point: nN,
                fL: Math.hypot(eN[0] - NN[0], eN[1] - NN[1], eN[2] - NN[2])
              }
            })).filter((NN => NN.fL <= nN.range)).sort(((NN, nN) => NN.fL - nN.fL)).slice(0, nN.limit);
            for (const {
                point: NN
              }
              of eN) this.candidates.push({
              provider: nN,
              point: NN
            })
          }
        }
        const tN = [];
        for (const {
            point: ON,
            provider: VN
          }
          of this.candidates) {
          if (!VN.enabled) continue;
          const eN = VN.EY ? VN.EY(ON) : ON.position;
          if (eN) {
            const VN = XN(ON, NN, nN, eN);
            Math.abs(VN.offset) <= LN && tN.push(VN)
          }
        }
        return tN
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var iN = eN(4044),
      wN = eN(77);
    const ZN = [{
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
      bN = ZN.length;

    function GN(NN) {
      return NN >= bN ? 1 : NN + 1
    }
    const sN = "skyblockQuests",
      cN = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      oN = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function yN(NN) {
      let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const eN = Math.max(0, Math.floor(NN)),
        tN = Math.floor(eN % 1e3 / 100),
        ON = Math.floor(eN / 1e3),
        VN = ON % 60,
        uN = Math.floor(ON / 60),
        KN = uN % 60,
        HN = Math.floor(uN / 60),
        FN = NN => NN < 10 ? `0${NN}` : String(NN),
        fN = nN ? `.${tN}` : "";
      return HN > 0 ? `${HN}:${FN(KN)}:${FN(VN)}${fN}` : `${KN}:${FN(VN)}${fN}`
    }
    const CN = "skyblockDevQuests",
      MN = "none",
      DN = {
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
      pN = "Compressed Messy Stone",
      vN = {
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
      IN = ["Stone", "Diorite", "Andesite", "Granite"],
      SN = new Set(IN),
      kN = (Object.keys(vN), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const UN = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function QN(NN, nN) {
      const eN = Math.floor(5 * NN / (2 * nN + 1));
      return Math.min(4, Math.max(0, eN))
    }
    var lN = eN(772);
    var xN = eN(40189);
    var aN = eN(42779),
      PN = eN(4036),
      EN = eN(27),
      mN = eN(11707);
    const WN = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      zN = 1e3;

    function qN(NN) {
      return Math.max(0, NN)
    }

    function AN(NN) {
      return 1 + .01 * qN(NN)
    }

    function Nn(NN) {
      return 1 + .005 * qN(NN)
    }

    function nn(NN) {
      return 1 + .005 * qN(NN)
    }

    function en(NN) {
      return .01 * qN(NN)
    }

    function tn(NN) {
      return 150 / (150 + qN(NN))
    }

    function On(NN) {
      return 1 + .002 * qN(NN)
    }

    function Vn(NN) {
      return Math.round(10 * NN) / 10
    }

    function un(NN, nN) {
      switch (NN) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Vn(100 * (Nn(nN) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Vn(100 * (AN(nN) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Vn(100 * (nn(nN) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Vn(100 * en(nN))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Vn(100 * (1 - tn(nN)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Vn(100 * (On(nN) - 1))
          }
      }
    }

    function Kn(NN) {
      return "farming" === NN ? 200 : 100
    }

    function Hn(NN, nN) {
      if (!Number.isSafeInteger(NN) || NN < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const eN = Kn(nN),
        tN = NN => function(NN, nN) {
          return Kn(NN) * nN * (nN + 1) / 2
        }(nN, NN);
      let ON = Math.min(zN, Math.floor((Math.sqrt(8 * NN / eN + 1) - 1) / 2));
      return ON < zN && tN(ON + 1) <= NN ? ON++ : tN(ON) > NN && ON--, {
        totalXp: NN,
        level: ON,
        xpIntoLevel: NN - tN(ON),
        xpForNextLevel: ON === zN ? null : eN * (ON + 1)
      }
    }
    const Fn = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function fn(NN) {
      return Fn.has(NN)
    }
    const rn = new Set(dN.Hb);

    function dn(NN) {
      return rn.has(NN)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Ln = {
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
      Bn = {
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
      jn = {
        ...Bn,
        ...Object.fromEntries(Object.entries(kN).map((NN => {
          let [nN, eN] = NN;
          return [nN, 9 * Bn[eN]]
        })))
      },
      Tn = {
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
      hn = {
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
    const Rn = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Xn = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Yn(NN) {
      return `rgb(${Xn[NN].join(", ")})`
    }

    function gn(NN, nN, eN) {
      if (!eN) return NN(nN);
      const tN = {};
      for (const [ON, VN] of Object.entries(eN)) tN[ON] = "string" === typeof VN ? VN : NN(VN.translationKey);
      return NN(nN, tN)
    }
    class Jn {
      constructor(NN, nN) {
        this.now = NN, this.getJournal = nN, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(NN) {
        const nN = wn(NN);
        if (nN) this.pending.push(NN);
        else {
          const nN = this.pending.findIndex(wn);
          this.pending.splice(-1 === nN ? this.pending.length : nN, 0, NN)
        }
        return (null === this.current || null !== this.followUp && !nN) && (this.advance(), !0)
      }
      setHeld(NN) {
        return this.held = NN, !NN && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      kr() {
        const NN = this.getJournal(),
          nN = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === nN ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === nN || void 0 === nN ? void 0 : nN.kind) && NN && NN.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === nN || void 0 === nN ? void 0 : nN.kind)) {
          const NN = this.findFollowUp(this.current);
          if ("step" !== (null === NN || void 0 === NN ? void 0 : NN.kind) || NN.questId !== nN.questId || NN.step.id !== nN.step.id) return this.showFollowUp(NN, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(NN, nN, eN) {
        var tN, ON, VN, uN;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, NN, eN);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, NN);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, NN, nN);
        const {
          questCompletionKind: KN,
          questCompletionNameKey: HN
        } = this.current, FN = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, fN = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, rN = "step" === (null === (tN = this.followUp) || void 0 === tN ? void 0 : tN.kind) ? this.followUp : null, dN = "explore" === (null === (ON = this.followUp) || void 0 === ON ? void 0 : ON.kind);
        let LN;
        return LN = dN ? NN("skyblockGame:questExploreTitle") : null !== rN ? "quest" === KN ? NN("skyblockGame:questNextQuestTitle", {
          quest: NN(rN.questNameKey)
        }) : NN("skyblockGame:questNextStepTitle") : NN("started" === KN ? "skyblockGame:questStartedTitle" : "quest" === KN ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? KN : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: LN,
          name: dN ? nN("skyblockGame:questExploreName") : null !== rN ? gn(nN, rN.step.nameKey, rN.step.nameParams) : gn(nN, HN, FN),
          description: dN ? nN("skyblockGame:questExploreDescription") : null === rN ? null : gn(nN, rN.step.descriptionKey, rN.step.descriptionParams),
          reward: null === this.followUp && fN > 0 ? nN("skyblockGame:questCoinRewardSuffix", {
            amount: fN.toLocaleString(eN)
          }) : null,
          iconItem: null !== (VN = null === rN || void 0 === rN ? void 0 : rN.step.questIconItem) && void 0 !== VN ? VN : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== rN && (null === (uN = this.getJournal()) || void 0 === uN ? void 0 : uN.trackedQuestId) === rN.questId ? rN.step.nameKey : null
        }
      }
      getSkillLevelView(NN, nN, eN) {
        let {
          skill: tN,
          beforeLevel: ON,
          level: VN
        } = NN;
        const uN = un(tN, ON),
          KN = un(tN, VN);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: nN(`skyblockGame:${tN}`),
          name: nN("skyblockGame:skillLevelUp", {
            to: VN.toLocaleString(eN)
          }),
          description: uN.percent === KN.percent ? null : nN(`${KN.translationKey}Change`, {
            before: uN.percent.toLocaleString(eN),
            after: KN.percent.toLocaleString(eN)
          }),
          reward: null,
          iconItem: Rn[tN],
          accent: Yn(tN),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(NN, nN) {
        let {
          landmarkNameKey: eN
        } = NN;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: nN("skyblockGame:landmarkDiscovered"),
          name: nN(eN),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(NN, nN, eN) {
        let {
          titleKey: tN,
          textKey: ON,
          params: VN = {},
          nameKeys: uN = {},
          iconItem: KN = null
        } = NN;
        const HN = {
          ...VN
        };
        for (const [FN, fN] of Object.entries(uN)) HN[FN] = nN(fN);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: nN(tN),
          name: eN(ON, HN),
          description: null,
          reward: null,
          iconItem: KN,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var NN;
        if (null !== this.followUp) return 5600;
        switch (null === (NN = this.current) || void 0 === NN ? void 0 : NN.questCompletionKind) {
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
      showFollowUp(NN, nN) {
        null === NN || this.held ? this.advance() : (this.followUp = NN, this.token++, this.shownAt = this.now(), this.expiresAt = null !== nN && void 0 !== nN ? nN : this.shownAt + this.durationMs())
      }
      findFollowUp(NN) {
        var nN;
        const eN = this.getJournal();
        if (!eN || this.hasPendingQuestPopup() || wn(NN)) return null;
        const tN = "started" === NN.questCompletionKind ? eN.active.some((nN => nN.id === NN.questCompletionQuestId)) : "quest" === NN.questCompletionKind ? eN.completed.some((nN => nN.id === NN.questCompletionQuestId)) : [...eN.active, ...eN.completed].some((nN => nN.id === NN.questCompletionQuestId && nN.subquests.some((nN => nN.id === NN.questCompletionStepId && "completed" === nN.status))));
        if (!tN) return null;
        if ("quest" === NN.questCompletionKind && 0 === eN.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const ON = eN.active.find((NN => NN.id === eN.trackedQuestId)),
          VN = null !== (nN = null === ON || void 0 === ON ? void 0 : ON.subquests.find((NN => "ready" === NN.status))) && void 0 !== nN ? nN : null === ON || void 0 === ON ? void 0 : ON.subquests.find((NN => "active" === NN.status));
        return VN ? {
          kind: "step",
          questId: ON.id,
          questNameKey: ON.nameKey,
          step: VN
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((NN => !wn(NN)))
      }
      advance() {
        var NN;
        this.current = this.held ? null : null !== (NN = this.pending.shift()) && void 0 !== NN ? NN : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function wn(NN) {
      return Zn(NN.questCompletionKind)
    }

    function Zn(NN) {
      return "skillLevel" === NN || "landmark" === NN || "npcNote" === NN
    }
    var bn = eN(42796),
      Gn = eN(42805),
      sn = eN(42743),
      cn = eN(3741);
    const yn = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Cn(NN) {
      const nN = new cn.k(NN);
      return {
        radius: 45,
        squareness: 3,
        wobbles: yn.map((NN => {
          let {
            lobes: eN,
            amount: tN
          } = NN;
          return {
            lobes: eN[Math.floor(nN.next() * eN.length)],
            amount: tN[0] + nN.next() * (tN[1] - tN[0]),
            phase: 2 * nN.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Mn(NN) {
      let {
        radius: nN,
        squareness: eN,
        wobbles: tN,
        samples: ON
      } = NN;
      const VN = [];
      for (let uN = 0; uN < ON; uN++) {
        const NN = 2 * Math.PI * uN / ON,
          KN = Math.cos(NN),
          HN = Math.sin(NN),
          FN = nN * (Math.abs(KN) ** eN + Math.abs(HN) ** eN) ** (-1 / eN) * tN.reduce(((nN, eN) => {
            let {
              lobes: tN,
              amount: ON,
              phase: VN
            } = eN;
            return nN + ON * Math.sin(tN * NN + VN)
          }), 1);
        VN.push(`${(50+FN*KN).toFixed(2)} ${(50+FN*HN).toFixed(2)}`)
      }
      return `M${VN.join("L")}Z`
    }
    var Dn = eN(4658);
    const pn = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class vn {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.SB = !1, this.mountCompass = NN => {
          var nN;
          if (null === (nN = this.stopLayout) || void 0 === nN || nN.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !NN || this.SB) return;
          const eN = NN.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: NN,
            track: eN,
            label: NN.querySelector(".SkyblockCompassLabel")
          }, eN.replaceChildren();
          for (let ON = 0; ON < 4; ON++) {
            const NN = document.createElement("span");
            NN.className = "SkyblockCompassCardinal", eN.appendChild(NN), this.cardinals.push(NN)
          }
          const tN = (0, sn.d)(pn, [NN], this.layout);
          this.stopLayout = () => {
            tN(), eN.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = NN => {
          this.terrain = this.SB ? null : NN, this.render(this.frame)
        }, this.mountMinimapSearchArea = NN => {
          this.mountSearchArea("minimap", NN)
        }, this.mountMapSearchArea = NN => {
          this.mountSearchArea("map", NN)
        }, this.mountPlayer = NN => {
          this.player = this.SB ? null : NN, this.render(this.frame)
        }, this.mountWaypoint = NN => {
          var nN, eN;
          if (null === (nN = this.stopWaypoint) || void 0 === nN || nN.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !NN || this.SB) return;
          const tN = NN.querySelector(".SkyblockQuestWaypointMarker");
          tN.replaceChildren((0, Gn.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: NN,
            marker: tN,
            clip: NN.querySelector(".SkyblockQuestWaypointTextClip"),
            text: NN.querySelector(".SkyblockQuestWaypointText"),
            label: NN.querySelector(".SkyblockQuestWaypointLabel"),
            fL: NN.querySelector(".SkyblockQuestWaypointDistance"),
            hint: NN.querySelector(".SkyblockQuestWaypointHint")
          };
          const ON = () => {
              this.waypointMarkerSize = {
                width: tN.offsetWidth,
                height: tN.offsetHeight
              }, this.waypointInset = {
                x: tN.offsetWidth / 2 + 8,
                top: tN.offsetHeight + 8,
                bottom: 8
              }
            },
            VN = new ResizeObserver((() => {
              ON(), this.render(this.frame)
            }));
          VN.observe(tN, {
            box: "border-box"
          });
          const uN = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", uN), null === (eN = window.visualViewport) || void 0 === eN || eN.addEventListener("resize", uN), this.stopWaypoint = () => {
            var NN;
            VN.disconnect(), window.removeEventListener("resize", uN), null === (NN = window.visualViewport) || void 0 === NN || NN.removeEventListener("resize", uN)
          }, uN(), ON(), this.render(this.frame)
        }, this.mountWaypointOrigin = NN => {
          var nN;
          if (null === (nN = this.stopWaypointOrigin) || void 0 === nN || nN.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = NN && !this.SB ? Number(NN.dataset.notificationToken) : null, NN && !this.SB && !(0, Dn.b)()) {
            const nN = {
              nameKey: NN.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = nN;
            const eN = () => {
                const eN = NN.getBoundingClientRect();
                nN.x = (eN.left + eN.width / 2) / window.innerWidth * 100, nN.y = (eN.top + eN.height / 2) / window.innerHeight * 100
              },
              tN = new ResizeObserver(eN);
            tN.observe(NN.parentElement), tN.observe(NN), window.addEventListener("resize", eN), this.stopWaypointOrigin = () => {
              tN.disconnect(), window.removeEventListener("resize", eN)
            }, eN()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const NN = this.compass.root,
            nN = getComputedStyle(NN),
            eN = getComputedStyle(document.documentElement),
            tN = parseFloat(eN.fontSize),
            ON = parseFloat(nN.getPropertyValue("--compass-icon-size")) * tN,
            VN = "1" === nN.getPropertyValue("--compass-fit-top").trim(),
            uN = VN ? 1 : 8,
            KN = Array.from(document.querySelectorAll(pn), (NN => {
              var nN;
              return (null !== (nN = NN.querySelector(".MiddleTextTop")) && void 0 !== nN ? nN : NN).getBoundingClientRect()
            })).filter((NN => NN.width > 0 && NN.height > 0));
          let HN = (parseFloat(eN.getPropertyValue("--notchTop")) || 0) + uN,
            FN = "";
          if (VN) {
            const nN = window.innerWidth / 2,
              eN = NN.getBoundingClientRect().height,
              VN = [HN, ...KN.map((NN => Math.max(HN, NN.bottom + uN)))].sort(((NN, nN) => NN - nN));
            for (const NN of VN) {
              let VN = nN - 8;
              for (const tN of KN) tN.bottom + uN <= NN || tN.top >= NN + eN + uN || (VN = Math.min(VN, tN.right <= nN ? nN - tN.right - 8 : tN.left - nN - 8));
              const fN = 2 * VN - ON;
              if (fN >= 16 * tN) {
                FN = `${fN}px`, HN = NN;
                break
              }
            }
          }
          NN.style.maxWidth !== FN && (NN.style.maxWidth = FN);
          const fN = NN.getBoundingClientRect(),
            rN = this.compassSize.trackHalfWidth;
          if (fN.width > 0) {
            const NN = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: NN.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * ON / NN.width
          }
          if (!FN)
            for (const dN of KN) dN.right > fN.left - 8 && dN.left < fN.right + 8 && (HN = Math.max(HN, dN.bottom + uN));
          NN.style.top = `${HN}px`, this.compassSize.trackHalfWidth !== rN && this.render(this.frame)
        }
      }
      mountSearchArea(NN, nN) {
        this.searchAreas[NN] = this.SB ? null : nN, this.render(this.frame)
      }
      render(NN) {
        if (this.SB) return;
        if (this.frame = NN, this.compass && (In(this.compass.root, !NN), NN)) {
          const nN = this.compassSize.trackHalfWidth / 50;
          NN.compass.cardinals.forEach(((NN, eN) => {
            const tN = this.cardinals[eN];
            tN.textContent !== NN.name && (tN.textContent = NN.name), In(tN, NN.hidden), tN.style.translate = NN.left * nN + "px"
          }));
          const eN = new Set;
          NN.compass.markers.forEach(((tN, ON) => {
            var VN;
            eN.add(tN.id);
            let uN = this.markers.get(tN.id);
            uN || (uN = document.createElement("span"), uN.className = "SkyblockCompassMarker", this.markers.set(tN.id, uN), this.compass.track.appendChild(uN)), uN.dataset.icon !== tN.icon && (uN.dataset.icon = tN.icon, uN.replaceChildren((0, Gn.c)(tN.icon))), uN.style.color = null !== (VN = tN.colour) && void 0 !== VN ? VN : "", uN.style.translate = tN.left * nN + "px", uN.style.zIndex = String(NN.compass.markers.length - ON), uN.title !== tN.name && (uN.title = tN.name)
          }));
          for (const [NN, tN] of this.markers) eN.has(NN) || (tN.remove(), this.markers.delete(NN));
          this.compass.label.textContent !== NN.compass.label && (this.compass.label.textContent = NN.compass.label)
        }
        this.terrain && (In(this.terrain, !(null !== NN && void 0 !== NN && NN.minimap)), null !== NN && void 0 !== NN && NN.minimap && (this.terrain.style.transform = NN.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", NN.minimap.iconRotation)));
        const nN = null === NN || void 0 === NN ? void 0 : NN.searchArea;
        for (const eN of [this.searchAreas.minimap, this.searchAreas.map])
          if (eN && (In(eN, !nN), nN)) {
            if (this.searchAreaPath.seed !== nN.shapeSeed && (this.searchAreaPath = {
                seed: nN.shapeSeed,
                d: Mn(Cn(nN.shapeSeed))
              }), eN.dataset.shapeSeed !== nN.shapeSeed) {
              eN.dataset.shapeSeed = nN.shapeSeed;
              for (const NN of eN.querySelectorAll("path")) NN.setAttribute("d", this.searchAreaPath.d)
            }
            eN.style.left = `${nN.left}%`, eN.style.top = `${nN.top}%`, eN.style.width = `${nN.width}%`, eN.style.height = `${nN.height}%`
          } if (this.player && (In(this.player, !(null !== NN && void 0 !== NN && NN.player) || NN.player.hidden), null !== NN && void 0 !== NN && NN.player && (this.player.style.left = `${NN.player.left}%`, this.player.style.top = `${NN.player.top}%`, this.player.style.setProperty("--map-player-rotation", NN.player.rotation))), this.waypoint) {
          const {
            root: nN,
            marker: eN,
            clip: tN,
            text: ON,
            label: VN,
            fL: uN,
            hint: KN
          } = this.waypoint, HN = !(null !== NN && void 0 !== NN && NN.waypoint) || null !== NN.waypoint.popupToken && NN.waypoint.popupToken !== this.waypointOriginToken;
          In(nN, HN);
          let FN = 1;
          const fN = this.waypointLaunch;
          if (!HN && fN && NN.waypoint.nameKey === fN.nameKey) {
            const NN = performance.now();
            fN.startedAt ??= NN, FN = Math.min(1, Math.max(0, (NN - fN.startedAt - 450) / 1e3)), eN.style.opacity = String(Math.min(1, (NN - fN.startedAt) / 150)), 1 === FN && (this.waypointLaunch = null)
          } else eN.style.opacity = "", fN && null !== fN.startedAt && (this.waypointLaunch = null);
          if (nN.classList.toggle("Launching", FN < 1), null !== NN && void 0 !== NN && NN.waypoint) {
            const nN = this.waypointInset,
              HN = "quest_talk" === NN.waypoint.markerIcon ? function(NN, nN, eN) {
                if (!NN.text || null === NN.blockHeight || 0 === NN.nearness) return NN;
                const tN = NN.blockHeight / 100 * eN.height,
                  ON = -NN.nearness * (Sn * tN + nN.width / 2),
                  VN = NN.nearness * (kn * tN + nN.height / 2);
                return {
                  ...NN,
                  text: {
                    x: NN.text.x + ON / eN.width * 100,
                    y: NN.text.y + VN / eN.height * 100
                  }
                }
              }(NN.waypoint, this.waypointMarkerSize, this.viewport) : NN.waypoint,
              rN = (0, bn.d)(HN, nN, this.viewport),
              dN = FN * FN * (3 - 2 * FN),
              LN = FN < 1 ? fN.x + (rN.x - fN.x) * dN : rN.x,
              BN = FN < 1 ? fN.y + (rN.y - fN.y) * dN : rN.y;
            eN.style.translate = `${LN}vw ${BN}vh`, tN.style.clipPath = `inset(${nN.top}px ${nN.x}px ${nN.bottom}px)`, In(ON, FN < 1 || !NN.waypoint.text), ON.style.opacity = String(1 - NN.waypoint.nearness), NN.waypoint.text && (ON.style.translate = `${NN.waypoint.text.x}vw ${NN.waypoint.text.y}vh`), VN.textContent !== NN.waypoint.name && (VN.textContent = NN.waypoint.name), this.markerIcon !== NN.waypoint.markerIcon && (this.markerIcon = NN.waypoint.markerIcon, eN.replaceChildren((0, Gn.c)(this.markerIcon))), uN.textContent !== NN.waypoint.fL && (uN.textContent = NN.waypoint.fL), In(KN, null === NN.waypoint.hint), null !== NN.waypoint.hint && KN.textContent !== NN.waypoint.hint && (KN.textContent = NN.waypoint.hint)
          }
        }
      }
      dispose() {
        var NN, nN;
        this.mountWaypointOrigin(null), this.render(null), null === (NN = this.stopLayout) || void 0 === NN || NN.call(this), this.stopLayout = null, null === (nN = this.stopWaypoint) || void 0 === nN || nN.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.SB = !0
      }
    }

    function In(NN, nN) {
      NN.hidden !== nN && (NN.hidden = nN)
    }
    const Sn = .55,
      kn = .6;
    var Un = eN(42765);
    const Qn = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class xn {
      constructor(NN, nN, eN, tN) {
        this.map = NN, this.quests = nN, this.compass = eN, this.display = new vn, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.SB = !1, this.snapshot = null, this.texts = new Map, this.translate = tN
      }
      setTranslator(NN, nN) {
        this.translate = NN, this.locale = nN, this.metresFormat = new Intl.NumberFormat(nN), this.texts.clear()
      }
      translateCached(NN, nN) {
        const eN = void 0 === nN ? NN : `${NN} ${nN}`;
        let tN = this.texts.get(eN);
        return void 0 === tN && (this.texts.size >= 500 && this.texts.clear(), tN = this.translate(NN, void 0 === nN ? void 0 : {
          fL: nN
        }), this.texts.set(eN, tN)), tN
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(NN, nN, eN) {
        if (this.SB) return;
        if (!NN) return this.snapshot = null, void this.display.render(null);
        const tN = this.map.getSnapshot().map,
          ON = eN.cameraHeading,
          uN = {
            ...this.display.compassSize,
            tanHalfFovX: eN.tanHalfFovX,
            pitch: eN.cameraPitch
          },
          KN = [];
        if (tN)
          for (const VN of this.compass.frame(NN, ON, nN)) {
            const NN = BN(VN.offset, uN);
            null !== NN && KN.push({
              ...VN,
              left: NN
            })
          }
        const HN = function(NN, nN) {
            const eN = [],
              tN = NN => "quest" === NN.kind ? NN.fL - 1 : NN.fL,
              ON = [...NN].sort(((NN, nN) => tN(NN) - tN(nN) || NN.id.localeCompare(nN.id)));
            for (const VN of ON) {
              let NN = !1;
              if ("quest" !== VN.kind)
                for (const tN of eN)
                  if (Math.abs(tN.left - VN.left) < nN) {
                    NN = !0;
                    break
                  } NN || eN.push(VN)
            }
            return eN
          }(KN, this.display.compassSpacing),
          FN = function(NN) {
            let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              eN = null;
            for (const tN of NN) Math.abs(tN.offset) <= nN && (!eN || tN.fL < eN.fL || tN.fL === eN.fL && Math.abs(tN.offset) < Math.abs(eN.offset)) && (eN = tN);
            return eN
          }(HN),
          fN = NN => {
            var nN;
            return null !== (nN = NN.displayName) && void 0 !== nN ? nN : this.translateCached(NN.nameKey)
          },
          rN = {
            compass: {
              markers: HN.map((NN => ({
                id: NN.id,
                icon: NN.icon,
                colour: NN.colour,
                name: fN(NN),
                left: NN.left
              }))),
              cardinals: Un.c.map((NN => {
                let {
                  name: nN,
                  bearing: eN
                } = NN;
                const tN = BN(dN.d.computeShortestRotation(ON, eN), uN);
                return {
                  name: nN,
                  left: null !== tN && void 0 !== tN ? tN : 0,
                  hidden: null === tN
                }
              })),
              label: FN ? `${fN(FN)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",gN(FN.fL,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== tN && void 0 !== tN && tN.background) {
          const nN = NN[0] - tN.mapOrigin[0],
            eN = NN[2] - tN.mapOrigin[2],
            {
              rotation: uN,
              transform: KN
            } = (0, VN.g)(nN, eN, ON, tN.background.bounds);
          rN.minimap = {
            transform: KN,
            iconRotation: -uN + "rad"
          };
          const [HN, FN] = (0, VN.e)(nN, eN, tN.background.bounds);
          rN.player = {
            left: HN,
            top: FN,
            hidden: HN < 0 || FN < 0 || HN > 100 || FN > 100,
            rotation: -uN + "rad"
          }
        }
        const {
          waypoint: LN
        } = this.quests.getSnapshot();
        if ("search" === (null === LN || void 0 === LN ? void 0 : LN.questMarkerIcon) && null !== tN && void 0 !== tN && tN.background) {
          const {
            bounds: NN
          } = tN.background, [nN, eN] = (0, VN.e)(LN.position[0] - tN.mapOrigin[0], LN.position[2] - tN.mapOrigin[2], NN);
          rN.searchArea = {
            left: nN,
            top: eN,
            width: 6400 / (NN.mapMaxX - NN.mapMinX),
            height: 6400 / (NN.mapMaxZ - NN.mapMinZ),
            shapeSeed: LN.nameKey
          }
        }
        const jN = this.quests.getNotificationSnapshot(),
          TN = "completion" === (null === jN || void 0 === jN ? void 0 : jN.phase) && !Zn(jN.kind);
        if (LN && !TN) {
          const nN = Math.hypot(...LN.position.map(((nN, eN) => nN - NN[eN]))),
            tN = Math.round(nN),
            ON = "talk" === LN.questMarkerIcon ? Math.min(1, Math.max(0, (10 - nN) / 5)) : 0,
            VN = eN.projectWorldPosToViewport(LN.position),
            uN = VN && eN.projectWorldPosToViewport([LN.position[0], LN.position[1] - 1, LN.position[2]]);
          rN.waypoint = {
            ...eN.projectWorldPosToScreenPos(LN.position),
            text: VN,
            nearness: ON * ON * (3 - 2 * ON),
            blockHeight: VN && uN ? uN.y - VN.y : null,
            name: this.translateCached(LN.nameKey),
            nameKey: LN.nameKey,
            markerIcon: LN.questMarkerIcon ? Qn[LN.questMarkerIcon] : "quest",
            popupToken: (null === jN || void 0 === jN ? void 0 : jN.waypointNameKey) === LN.nameKey ? jN.token : null,
            fL: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(tN)),
            hint: "search" === LN.questMarkerIcon && Math.hypot(LN.position[0] - NN[0], LN.position[2] - NN[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = rN, this.display.render(rN)
      }
      dispose() {
        this.SB = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const an = "skyblockSkillsView";
    class Pn extends FN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          eN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : NN => NN,
          tN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          ON = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : NN => NN;
        super(NN, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = nN, this.translate = eN, this.locale = tN, this.itemName = ON, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = NN => {
          this.selected = NN, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(NN, nN, eN) {
        this.translate = NN, nN !== this.locale && (this.numberFormat = new Intl.NumberFormat(nN)), this.locale = nN, this.itemName = eN, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(NN) {
        let nN = this.skillText.get(NN);
        return nN || (nN = {
          label: this.translate(`skyblockGame:${NN}`),
          description: this.translate(`skyblockGame:${NN}Description`)
        }, this.skillText.set(NN, nN)), nN
      }
      sources(NN) {
        if ("mining" === NN || "fishing" === NN) return this.buildSources(NN);
        let nN = this.sourceText.get(NN);
        return nN || (nN = this.buildSources(NN), this.sourceText.set(NN, nN)), nN
      }
      buildSources(NN) {
        const nN = this.translate;
        return "exploration" === NN ? [nN("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), nN("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === NN ? [nN("skyblockGame:logSource", {
          xp: this.number(Ln["Maple Log"])
        })] : "combat" === NN ? [nN("skyblockGame:creatureKillSource"), nN("skyblockGame:noEnvironmentalXp")] : "farming" === NN ? [nN("skyblockGame:cropSource", {
          xp: this.number(Tn["Wheat|FreshlyGrown"])
        }), nN("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), nN("skyblockGame:noYoungCropXp")] : Object.entries("mining" === NN ? jn : hn).map((NN => {
          let [eN, tN] = NN;
          return nN("skyblockGame:itemXpSource", {
            item: this.itemName(eN),
            xp: this.number(tN)
          })
        }))
      }
      number(NN) {
        return this.numberFormat.format(NN)
      }
      benefit(NN, nN) {
        const eN = un(NN, nN);
        return this.translate(eN.translationKey, {
          bonus: this.number(eN.percent)
        })
      }
      vr(NN) {
        if (!this.SB) {
          if ("snapshot" === NN.kind) this.progress = NN.progress, this.pending.clear(), this.recent = null;
          else if ("award" === NN.kind && this.progress) {
            const {
              award: nN
            } = NN;
            this.progress = {
              ...this.progress,
              [nN.skill]: nN.after
            };
            for (const [NN, tN] of this.pending) tN.skill === nN.skill && this.pending.delete(NN);
            const eN = nN.after.level > nN.before.level;
            this.recordGain(nN.skill, nN.amount, eN ? ++this.nextLevelUpToken : null), eN && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: nN.skill,
              beforeLevel: nN.before.level,
              level: nN.after.level
            })
          } else {
            if ("rejectBlock" === NN.kind) return void this.rejectBlock(NN.position);
            if ("open" === NN.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(NN, nN, eN) {
        if (!this.progress || this.SB || eN) return;
        const tN = function(NN, nN) {
          const eN = NN.split("|")[0];
          return "Air" === nN || nN === `Barkless ${NN}` ? Object.hasOwn(Ln, eN) ? {
            skill: "foraging",
            amount: Ln[eN]
          } : "Air" !== nN ? null : Object.hasOwn(jn, NN) ? {
            skill: "mining",
            amount: jn[NN]
          } : fn(NN) ? {
            skill: "farming",
            amount: 10
          } : dn(NN) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Tn, NN) ? {
            skill: "farming",
            amount: Tn[NN]
          } : Object.hasOwn(vN, NN) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(nN, "Air");
        if (!tN) return;
        const ON = NN.join(",");
        if (this.pending.has(ON)) return;
        const VN = this.predictedProgress(tN.skill).totalXp + tN.amount;
        Number.isSafeInteger(VN) && (this.pending.set(ON, {
          ...tN,
          expires: this.now() + 2e3
        }), this.recordGain(tN.skill, 0), this.emit())
      }
      rejectBlock(NN) {
        this.pending.delete(NN.join(",")) && this.emit()
      }
      kr() {
        if (this.SB) return;
        let NN = !1;
        for (const [nN, eN] of this.pending) eN.expires <= this.now() && (this.pending.delete(nN), NN = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, NN = !0), NN && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(NN, nN) {
        var eN, tN;
        let ON = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const VN = (null === (eN = this.recent) || void 0 === eN ? void 0 : eN.skill) === NN && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          uN = (null === (tN = this.recent) || void 0 === tN ? void 0 : tN.skill) === NN && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: NN,
          confirmed: VN + nN,
          expires: this.now() + 3e3,
          levelUpToken: null !== ON && void 0 !== ON ? ON : uN
        }
      }
      pendingXp(NN) {
        let nN = 0;
        for (const eN of this.pending.values()) eN.skill === NN && (nN += eN.amount);
        return nN
      }
      predictedProgress(NN) {
        const nN = this.progress[NN],
          eN = this.pendingXp(NN);
        return eN ? Hn(nN.totalXp + eN, NN) : nN
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var NN, nN, eN;
        const tN = this.progress ? WN.map((NN => {
            const nN = this.predictedProgress(NN);
            return {
              ...this.text(NN),
              icon: Rn[NN],
              benefit: this.benefit(NN, nN.level),
              sources: this.sources(NN),
              id: NN,
              selected: NN === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(nN.level)
              }),
              xp: null === nN.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(nN.xpIntoLevel),
                target: this.number(nN.xpForNextLevel)
              }),
              percent: null === nN.xpForNextLevel ? 100 : Math.min(100, nN.xpIntoLevel / nN.xpForNextLevel * 100)
            }
          })) : [],
          ON = tN.find((NN => {
            var nN;
            return NN.id === (null === (nN = this.recent) || void 0 === nN ? void 0 : nN.skill)
          })),
          VN = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: tN,
          detail: null !== (NN = tN.find((NN => NN.selected))) && void 0 !== NN ? NN : null,
          overallLevel: this.progress ? WN.reduce(((NN, nN) => NN + this.predictedProgress(nN).level), 0) : null,
          hud: ON && VN > 0 ? {
            skill: ON,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(VN)
            }),
            levelUpToken: null !== (nN = null === (eN = this.recent) || void 0 === eN ? void 0 : eN.levelUpToken) && void 0 !== nN ? nN : null,
            colour: Yn(ON.id)
          } : null
        }
      }
    }
    const En = Math.max(1600, 600, 950) + 400,
      mn = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Wn = "skyblockQuestsView",
      zn = "skyblockQuestNotificationView";
    class qn extends FN {
      constructor(NN, nN, eN) {
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          VN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(NN, ON, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = nN, this.translate = eN, this.now = VN, this.locale = uN, this.publishNotification = KN, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var NN, nN;
          this.selected = null !== (NN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.trackedQuestId) && void 0 !== NN ? NN : null, this.show()
        }, this.select = NN => {
          this.selected = NN, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const NN = this.snapshot.detail;
          !this.SB && null !== NN && void 0 !== NN && NN.canTrack && (this.trackReplyDeadline = this.now() + tN.c, this.requestTracking(NN.id), this.emit())
        }, this.viewDialogue = () => {
          const NN = this.snapshot.detail;
          var nN;
          NN && (null === (nN = this.onViewDialogue) || void 0 === nN || nN.call(this, NN.id))
        }, this.notifications = new Jn(VN, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var NN, nN;
        return null !== (NN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.trackedQuestId) && void 0 !== NN ? NN : null
      }
      notify(NN) {
        !this.SB && this.notifications.enqueue(NN) && this.emitNotification()
      }
      setNotificationsHeld(NN) {
        (this.notifications.setHeld(NN) || NN) && this.emitNotification()
      }
      kr() {
        var NN, nN;
        if (this.SB) return;
        this.notifications.kr() && this.emitNotification();
        let eN = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, eN = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, eN = !0);
        const tN = An(this.authoritative);
        null !== tN && void 0 !== tN && null !== (NN = tN.questClock) && void 0 !== NN && NN.running && this.clockText(tN) !== (null === (nN = this.snapshot.tracked) || void 0 === nN ? void 0 : nN.clock) && (eN = !0), eN && this.emit()
      }
      setTranslator(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = NN, this.locale = nN, this.emitNotification(), this.emit()
      }
      vr(NN) {
        if (!this.SB)
          if ("completion" === NN.kind) this.notify(NN.questCompletion);
          else if ("landmark" === NN.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: NN.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === NN.kind) {
          var nN, eN, tN;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: NN.npcNoteTitleKey,
            textKey: NN.npcNoteTextKey,
            params: null !== (nN = NN.npcNoteParams) && void 0 !== nN ? nN : {},
            nameKeys: null !== (eN = NN.npcNoteNameKeys) && void 0 !== eN ? eN : {},
            iconItem: null !== (tN = NN.npcNoteIconItem) && void 0 !== tN ? tN : null
          })
        } else if ("open" === NN.kind) this.show();
        else if ("guidance" === NN.kind) this.waypoint = NN.waypoint, this.compassTarget = NN.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === NN.kind) {
          this.authoritative = NN.snapshot, this.notifications.kr() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const nN = this.trackedStepPulse;
          this.updateTrackedStepPulse(NN.snapshot), this.emit(), this.trackedStepPulse > nN && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.SB || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var NN;
        return null !== (NN = this.translateWithIcons) && void 0 !== NN ? NN : this.translate
      }
      clockText(NN) {
        const nN = NN.questClock;
        if (!nN) return null;
        const eN = nN.elapsedMs + (nN.running ? this.now() - this.receivedAt : 0);
        return void 0 === nN.countdownFromMs ? yN(eN, !1) : yN(1e3 * Math.ceil(Math.max(0, nN.countdownFromMs - eN) / 1e3), !1)
      }
      updateTrackedStepPulse(NN) {
        var nN, eN, tN;
        const ON = An(NN);
        if (!ON) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const VN = NN => ON.subquests.filter((nN => NN(nN.status))).map((NN => NN.id)),
          uN = VN((NN => "completed" === NN || "skipped" === NN)),
          KN = VN((NN => "locked" !== NN)),
          HN = (null === (nN = this.trackedSteps) || void 0 === nN ? void 0 : nN.questId) === ON.id && ON.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (HN) {
          const NN = uN.filter((NN => !HN.finished.has(NN))),
            nN = VN((NN => "active" === NN || "ready" === NN)).filter((NN => !HN.unlocked.has(NN)));
          NN.length > 0 && this.trackedStepPulse++, (NN.length > 0 || nN.length > 0) && (this.trackedChange = {
            finished: new Set(NN),
            unlocked: new Set(nN),
            expiresAt: this.now() + En
          })
        } else {
          var FN;
          this.trackedStepPulse = (null === (FN = this.trackedSteps) || void 0 === FN ? void 0 : FN.questId) === ON.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: ON.id,
          progress: ON.progress,
          finished: new Set([...null !== (eN = null === HN || void 0 === HN ? void 0 : HN.finished) && void 0 !== eN ? eN : [], ...uN]),
          unlocked: new Set([...null !== (tN = null === HN || void 0 === HN ? void 0 : HN.unlocked) && void 0 !== tN ? tN : [], ...KN])
        }
      }
      entry(NN, nN) {
        var eN, tN;
        const ON = NN.id === (null === (eN = this.authoritative) || void 0 === eN ? void 0 : eN.trackedQuestId),
          VN = null !== this.trackReplyDeadline,
          uN = this.questTextTranslator(),
          KN = NN.subquests.map((nN => {
            var eN, tN, VN, KN, HN, FN;
            const fN = null !== (eN = nN.handInNpcName) && void 0 !== eN ? eN : NN.giverName,
              rN = this.translate("skyblockGame:progress", {
                current: nN.progress.toLocaleString(this.locale),
                target: nN.target.toLocaleString(this.locale)
              }),
              dN = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: fN ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [nN.status],
              LN = "active" === nN.status || "ready" === nN.status;
            return {
              id: nN.id,
              name: gn(uN, nN.nameKey, nN.nameParams),
              description: gn(uN, nN.descriptionKey, nN.descriptionParams),
              progress: rN,
              status: nN.status,
              statusLabel: dN ? this.translate(dN, {
                npc: fN
              }) : rN,
              iconItem: LN && null !== (tN = nN.questIconItem) && void 0 !== tN ? tN : null,
              barPercent: "active" === nN.status && nN.showsProgressBar ? Math.min(100, 100 * nN.progress / nN.target) : null,
              justFinished: ON && null !== (VN = null === (KN = this.trackedChange) || void 0 === KN ? void 0 : KN.finished.has(nN.id)) && void 0 !== VN && VN,
              justUnlocked: ON && null !== (HN = null === (FN = this.trackedChange) || void 0 === FN ? void 0 : FN.unlocked.has(nN.id)) && void 0 !== HN && HN
            }
          }));
        return {
          id: NN.id,
          name: gn(uN, NN.nameKey, NN.nameParams),
          description: gn(uN, NN.descriptionKey, NN.descriptionParams),
          progress: nN ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: NN.progress.toLocaleString(this.locale),
            target: NN.target.toLocaleString(this.locale)
          }),
          completed: nN,
          tracked: ON,
          selected: NN.id === this.selected,
          canTrack: !nN && !ON && !VN,
          trackLabel: this.translate(ON ? "skyblockGame:trackingQuest" : VN ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== NN.id,
          subquests: KN,
          focusStep: null !== (tN = KN.find((NN => null !== NN.barPercent))) && void 0 !== tN ? tN : null,
          clock: this.clockText(NN)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var NN, nN, eN, tN, ON, VN, uN, KN, HN, FN;
        const fN = [...null !== (NN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.active) && void 0 !== NN ? NN : [], ...null !== (eN = null === (tN = this.authoritative) || void 0 === tN ? void 0 : tN.completed) && void 0 !== eN ? eN : []];
        var rN, dN, LN, BN;
        fN.some((NN => NN.id === this.selected)) || (this.selected = null !== (rN = null !== (dN = null === (LN = this.authoritative) || void 0 === LN ? void 0 : LN.trackedQuestId) && void 0 !== dN ? dN : null === (BN = fN[0]) || void 0 === BN ? void 0 : BN.id) && void 0 !== rN ? rN : null);
        const jN = null !== (ON = null === (VN = this.authoritative) || void 0 === VN ? void 0 : VN.active.map((NN => this.entry(NN, !1)))) && void 0 !== ON ? ON : [];
        jN.sort(((NN, nN) => Number(nN.tracked) - Number(NN.tracked)));
        const TN = null !== (uN = null === (KN = this.authoritative) || void 0 === KN ? void 0 : KN.completed.map((NN => this.entry(NN, !0)))) && void 0 !== uN ? uN : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: jN,
          completed: TN,
          completedExpanded: this.completedExpanded,
          detail: null !== (HN = [...jN, ...TN].find((NN => NN.selected))) && void 0 !== HN ? HN : null,
          tracked: null !== (FN = jN.find((NN => NN.tracked))) && void 0 !== FN ? FN : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function An(NN) {
      var nN;
      return null !== (nN = null === NN || void 0 === NN ? void 0 : NN.active.find((nN => nN.id === NN.trackedQuestId))) && void 0 !== nN ? nN : null
    }
    const Ne = "skyblockDungeonsView";
    class ne extends FN {
      constructor(NN, nN) {
        let eN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          tN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(NN, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = nN, this.locale = eN, this.requestEnter = tN, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = NN => {
          this.selected = NN, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const NN = this.pickerEntry(),
            nN = null === NN || void 0 === NN ? void 0 : NN.difficulties[this.pageIndex];
          void 0 !== nN && null !== nN.unlockedBoss && (this.close(), this.requestEnter(NN.id, nN.difficulty))
        }
      }
      setTranslator(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = NN, this.locale = nN, this.emit()
      }
      vr(NN) {
        var nN, eN;
        if (!this.SB) return "open" === NN.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== NN.kind ? "snapshot" === NN.kind && (this.authoritative = NN.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (nN = null === (eN = this.pickerEntry()) || void 0 === eN ? void 0 : eN.difficulties.length) && void 0 !== nN ? nN : 1) - 1)), null === NN.snapshot && this.open ? this.close() : this.emit()) : this.choose(NN.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(NN) {
        var nN;
        const eN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.dungeons.find((nN => nN.id === NN));
        void 0 !== eN ? this.open && this.pickerDungeonId === NN || (this.pickerDungeonId = NN, this.pageIndex = Math.max(0, eN.difficulties.findLastIndex((NN => null !== NN.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${NN}`)
      }
      turnTo(NN) {
        var nN, eN;
        const tN = null !== (nN = null === (eN = this.pickerEntry()) || void 0 === eN ? void 0 : eN.difficulties.length) && void 0 !== nN ? nN : 0;
        NN < 0 || NN >= tN || NN === this.pageIndex || (this.pageIndex = NN, this.emit())
      }
      pickerEntry() {
        var NN, nN;
        return null !== (NN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.dungeons.find((NN => NN.id === this.pickerDungeonId))) && void 0 !== NN ? NN : null
      }
      difficulty(NN) {
        const nN = NN.completions > 0,
          eN = null === NN.bestMs ? null : yN(NN.bestMs);
        return {
          difficulty: NN.difficulty,
          label: this.translate(cN[NN.difficulty]),
          colour: oN[NN.difficulty],
          beaten: nN,
          bestTime: eN,
          completions: NN.completions,
          summary: nN ? [null === eN ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: eN
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: NN.completions.toLocaleString(this.locale)
          })].filter((NN => null !== NN)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(NN) {
        const nN = NN.difficulties.map((NN => this.difficulty(NN))),
          eN = nN.filter((NN => NN.beaten)).length;
        return {
          id: NN.id,
          name: this.translate(NN.nameKey),
          selected: NN.id === this.selected,
          beatenSummary: `${eN} / ${nN.length}`,
          difficulties: nN
        }
      }
      picker() {
        const NN = this.pickerEntry();
        if (null === NN || 0 === NN.difficulties.length) return null;
        const nN = NN.difficulties.map(((nN, eN) => {
          var tN, ON, VN, uN;
          const KN = nN.unlockedBoss,
            HN = null === KN ? this.lockedHint(NN, eN) : null;
          return {
            ...this.difficulty(nN),
            unlocked: null !== KN,
            bossName: null === KN ? null : this.translate(KN.bossNameKey),
            bossMobType: null !== (tN = null === KN || void 0 === KN ? void 0 : KN.bossMobType) && void 0 !== tN ? tN : null,
            bossMobVariation: null !== (ON = null === KN || void 0 === KN ? void 0 : KN.bossMobVariation) && void 0 !== ON ? ON : null,
            lockedHint: null !== (VN = null === HN || void 0 === HN ? void 0 : HN.text) && void 0 !== VN ? VN : null,
            lockedHintHighlight: null !== (uN = null === HN || void 0 === HN ? void 0 : HN.highlight) && void 0 !== uN ? uN : null,
            current: eN === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(NN.nameKey),
          pages: nN,
          page: nN[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < nN.length - 1
        }
      }
      lockedHint(NN, nN) {
        var eN, tN, ON;
        if (0 === nN && "number" === typeof NN.combatLevelLock) {
          const nN = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: NN.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: nN,
            colour: Yn("combat"),
            icon: Rn.combat
          })
        }
        const VN = null !== (eN = null === (tN = this.authoritative) || void 0 === tN ? void 0 : tN.dungeons) && void 0 !== eN ? eN : [],
          uN = nN > 0 ? NN : null !== (ON = VN[VN.indexOf(NN) - 1]) && void 0 !== ON ? ON : null,
          KN = nN > 0 ? NN.difficulties[nN - 1] : null === uN || void 0 === uN ? void 0 : uN.difficulties[0];
        if (null === uN || void 0 === KN) return null;
        const HN = this.translate(uN.nameKey);
        if (null === KN.unlockedBoss) return uN === NN ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, KN.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: HN
        }, KN.difficulty);
        const FN = this.translate(KN.unlockedBoss.bossNameKey);
        return uN === NN ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: FN
        }, KN.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: FN,
            dungeon: HN
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(NN, nN, eN) {
        return this.hintHighlighting(NN, nN, "difficulty", {
          name: this.translate(cN[eN]),
          colour: oN[eN],
          icon: null
        })
      }
      hintHighlighting(NN, nN, eN, tN) {
        let {
          name: ON,
          colour: VN,
          icon: uN
        } = tN;
        const KN = this.translate(NN, {
          ...nN,
          [eN]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(NN, {
            ...nN,
            [eN]: ON
          }),
          highlight: 2 === KN.length ? {
            before: KN[0],
            name: ON,
            after: KN[1],
            colour: VN,
            icon: uN
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var NN, nN, eN;
        const tN = null !== (NN = null === (nN = this.authoritative) || void 0 === nN ? void 0 : nN.dungeons) && void 0 !== NN ? NN : [];
        var ON, VN;
        tN.some((NN => NN.id === this.selected)) || (this.selected = null !== (ON = null === (VN = tN[0]) || void 0 === VN ? void 0 : VN.id) && void 0 !== ON ? ON : null);
        const uN = tN.map((NN => this.entry(NN)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: uN,
          detail: null !== (eN = uN.find((NN => NN.selected))) && void 0 !== eN ? eN : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const ee = ["mining", "farming", "foraging", "fishing", "combat"],
      te = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Oe = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function Ve() {
      for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
      return nN.map(((NN, nN) => ({
        amount: NN,
        coins: te[nN],
        xp: Oe[nN]
      })))
    }
    const ue = Ve(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Ke = Ve(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      He = Ve(50, 100, 250, 500, 1e3, 2500, 5e3),
      Fe = Ve(25, 50, 100, 250, 500, 1e3),
      fe = Ve(10, 25, 50, 100, 250, 500, 1e3),
      re = Ve(1, 5, 10, 25, 50);

    function de(NN, nN) {
      return {
        id: NN,
        category: "fishing",
        item: nN,
        drops: [nN],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe
      }
    }
    const Le = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Ke
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: He
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: He
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Fe
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Fe
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Ke
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: ue
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: ue
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: ue
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: He
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Ke
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Ke
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Ke
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: He
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: He
      }, de("wheatfish", "Wheatfish"), de("darter", "Darter"), de("sunset_minnow", "Sunset Minnow"), de("root_flounder", "Root Flounder"), de("greenfin_loach", "Greenfin Loach"), de("red_strongfish", "Red Strongfish"), de("green_strongfish", "Green Strongfish"), de("boomerang_fish", "Boomerang Fish"), de("seahorse", "Seahorse"), de("spined_stickleback", "Spined Stickleback"), de("moon_strongfish", "Moon Strongfish"), de("boulder_bass", "Boulder Bass"), de("grass_snapper", "Grass Snapper"), de("crystal_wheatfish", "Crystalized Wheatfish", re), de("moonstone_pupfish", "Moonstone Pupfish", re), de("reedglass_minnow", "Reedglass Minnow"), de("mangrove_herring", "Mangrove Herring"), de("mudline_perch", "Mudline Perch"), de("coastal_mullet", "Coastal Mullet"), de("reef_sardine", "Reef Sardine"), de("root_perch", "Root Perch"), de("driftwood_catfish", "Driftwood Catfish"), de("aether_minnow", "Aether Minnow"), de("needlefish", "Tri-Pointed Needlefish"), de("threadfin_bream", "Threadfin Bream"), de("mudbelly_tilapia", "Mudbelly Tilapia"), de("rotslab_eel", "Rotslab Eel"), de("polarflash_electron", "Polarflash Electron"), de("mireback_carp", "Mireback Carp"), de("blackwater_bream", "Blackwater Bream"), de("stone_grouper", "Stone Grouper"), de("shadeback_ray", "Shadeback Ray"), de("glacial_silverfish", "Glacial Silverfish"), de("hatchetfish", "Hatchetfish"), de("moonlit_boomerang", "Moonlit Boomerang Fish"), de("murkborne_ray", "Murkborne Ray"), de("bamboo_catfish", "Bamboo Catfish"), de("mossback_arapaima", "Mossback Arapaima"), de("murk_stingray", "Murk Stingray"), de("channel_sawfish", "Channel Sawfish"), de("boned_sturgeon", "Boned Sturgeon"), de("oarfish", "Oarfish"), de("snakehead", "Snakehead", re), de("eldertide_leviathan", "Eldertide Leviathan", re), de("pithead", "Pithead"), de("electric_eel", "Electric Eel"), de("shadow_darter", "Shadow Darter"), de("abyss_carp", "Abyss Carp"), de("nomai_moray", "Nomai Moray"), de("silver_dragonfish", "Silver Dragonfish"), de("giant_moray", "Giant Moray"), de("coelacanth", "Coelacanth", re), de("frost_herring", "Frost Herring"), de("permafrost_halibut", "Permafrost Halibut"), de("glacial_lanternfish", "Glacial Lanternfish"), de("frozen_grenadier", "Frozen Grenadier"), de("blackfin_icefish", "Blackfin Icefish"), de("moonfish", "Moonfish"), de("alpha_strongfish", "Alpha Moon Strongfish"), de("deep_lanternfish", "Deepwater Lanternfish", re), de("pearlescent_moonfish", "Pearlescent Moonfish", re), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Ke
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Fe
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Fe
      }],
      Be = (new Map(Le.map((NN => [NN.id, NN]))), new Map),
      je = new Map;
    for (const vK of Le) {
      for (const [NN, nN] of Object.entries(null !== (Te = vK.blocks) && void 0 !== Te ? Te : {})) {
        var Te;
        Be.set(NN, {
          collection: vK,
          amount: nN
        })
      }
      for (const NN of null !== (he = vK.drops) && void 0 !== he ? he : []) {
        var he;
        je.set(NN, vK)
      }
    }

    function Re(NN, nN) {
      let eN = 0;
      for (; eN < NN.tiers.length && nN >= NN.tiers[eN].amount;) eN++;
      return eN
    }
    const Xe = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Ye(NN) {
      return Xe[NN - 1]
    }
    const ge = "skyblockCollectionsView";
    class Je extends FN {
      constructor(NN, nN) {
        let eN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          tN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : NN => NN;
        super(NN, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = nN, this.locale = eN, this.itemName = tN, this.counts = null, this.category = "mining", this.selected = Le[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = NN => {
          this.category = NN, this.selected = this.inCategory(NN)[0].id, this.emit()
        }, this.select = NN => {
          this.selected = NN, this.emit()
        }
      }
      setTranslator(NN, nN, eN) {
        this.translate = NN, this.locale = nN, this.itemName = eN, this.emit()
      }
      vr(NN) {
        if (!this.SB)
          if ("collOpen" !== NN.kind) {
            (NN.collFull || null === this.counts) && (this.counts = new Map);
            for (const [nN, eN] of NN.collCounts) this.counts.set(nN, eN);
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
        var NN;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const nN = this.inCategory(this.category).map((NN => this.collectionView(NN))),
          eN = Le.reduce(((NN, nN) => NN + this.tierOf(nN)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: ee.map((NN => this.categoryView(NN))),
          collections: nN,
          detail: null !== (NN = nN.find((NN => NN.selected))) && void 0 !== NN ? NN : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(eN)
          })
        }
      }
      categoryView(NN) {
        const nN = this.inCategory(NN),
          eN = nN.reduce(((NN, nN) => NN + this.tierOf(nN)), 0),
          tN = nN.reduce(((NN, nN) => NN + nN.tiers.length), 0);
        return {
          id: NN,
          label: this.translate(`skyblockGame:${NN}`),
          icon: Rn[NN],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(eN),
            target: this.number(tN)
          }),
          selected: NN === this.category
        }
      }
      collectionView(NN) {
        var nN, eN;
        const tN = null !== (nN = this.counts.get(NN.id)) && void 0 !== nN ? nN : 0,
          ON = Re(NN, tN),
          VN = null !== (eN = NN.tiers[ON]) && void 0 !== eN ? eN : null,
          uN = 0 === ON ? 0 : NN.tiers[ON - 1].amount;
        return {
          id: NN.id,
          name: this.itemName(NN.item),
          icon: NN.item,
          selected: NN.id === this.selected,
          locked: 0 === tN,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(tN)
          }),
          tier: 0 === ON ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(ON),
          percent: null === VN ? 100 : Math.min(100, (tN - uN) / (VN.amount - uN) * 100),
          progress: null === VN ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(tN),
            target: this.number(VN.amount)
          }),
          nextReward: null === VN ? null : this.reward(NN, VN.coins, VN.xp)
        }
      }
      reward(NN, nN, eN) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(nN),
          xp: this.number(eN),
          skill: this.translate(`skyblockGame:${NN.category}`)
        })
      }
      tierLabel(NN) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Ye(NN)
        })
      }
      tierOf(NN) {
        var nN;
        return Re(NN, null !== (nN = this.counts.get(NN.id)) && void 0 !== nN ? nN : 0)
      }
      inCategory(NN) {
        return Le.filter((nN => nN.category === NN))
      }
      number(NN) {
        return NN.toLocaleString(this.locale)
      }
    }
    const ie = "skyblockPortalTransitView",
      we = "skyblockPortalArrival";
    class Ze {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.dr = NN, this.storage = nN, this.now = eN, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      vr(NN) {
        const nN = {
          zoneNameKey: NN.transitZoneNameKey,
          variation: NN.transitZoneVariation,
          colour: NN.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(we, nN), this.show("departure", nN.zoneNameKey, nN.colour, NN.transitDurationMs, NN.transitDurationMs + 1500, (() => {
          this.storage.removeItem(we)
        }))
      }
      resumeArrival(NN) {
        const nN = this.storage.getItem(we);
        this.storage.removeItem(we), null === nN || nN.variation !== NN || this.now() - nN.departedAt > 3e4 || this.show("arrival", nN.zoneNameKey, nN.colour, 3200, 2e4)
      }
      finishArrival(NN) {
        var nN;
        "arrival" === (null === (nN = this.view) || void 0 === nN ? void 0 : nN.phase) && this.view.token === NN && (this.clearTimer(), this.view = null, this.dr(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(NN, nN, eN, tN, ON, VN) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: NN,
          zoneNameKey: nN,
          colour: eN,
          durationMs: tN
        }, this.dr(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.dr(null), null === VN || void 0 === VN || VN()
        }), ON)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const be = "skyblockDailyRewardView",
      Ge = "skyblockDailyRewardCoin";
    class se {
      constructor(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          HN = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.dr = NN, this.isBusy = nN, this.holdQuestPopups = eN, this.onHeldCoinsChanged = tN, this.onCoinLanded = ON, this.onStarted = VN, this.onFinished = uN, this.onItemLanded = KN, this.now = HN, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var NN, nN;
        return null !== (NN = null === (nN = this.playing) || void 0 === nN ? void 0 : nN.view) && void 0 !== NN ? NN : null
      }
      getHeldCoins() {
        var NN, nN;
        let eN = 0;
        for (const tN of this.held) eN += tN.coins;
        return eN - (null !== (NN = null === (nN = this.playing) || void 0 === nN ? void 0 : nN.released) && void 0 !== NN ? NN : 0)
      }
      vr(NN) {
        "dailyRewardClaimed" !== NN.kind ? (this.queue.push(NN), this.kr()) : this.held.push({
          coins: NN.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      kr() {
        const NN = this.now();
        if (null === this.playing) return this.releaseUnshown(NN), void this.startNext(NN);
        const nN = this.playing,
          eN = NN - nN.startedAt,
          tN = nN.view.flyingCoins,
          ON = function(NN, nN) {
            let eN = 0;
            for (; eN < nN && oe(eN, nN) <= NN;) eN++;
            return eN
          }(eN, tN);
        if (ON !== nN.landed) {
          for (let NN = ON - nN.landed > 2 ? ON - 1 : nN.landed; NN < ON; NN++) this.onCoinLanded(NN, tN);
          nN.landed = ON, nN.released = Math.round(nN.view.coins * ON / tN), this.onHeldCoinsChanged()
        }
        for (; nN.itemsLanded < nN.view.items.length && 2e3 + 160 * nN.itemsLanded + 630 <= eN;) this.onItemLanded(nN.itemsLanded), nN.itemsLanded++;
        eN >= nN.view.durationMs && (this.finish(), this.startNext(NN))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.dr(null)
      }
      startNext(NN) {
        if (0 === this.queue.length || this.isBusy()) return;
        const nN = this.queue.shift();
        this.token++;
        const eN = {
          token: this.token,
          day: nN.dailyRewardDay,
          coins: nN.dailyRewardCoins,
          items: nN.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: nN.dailyRewardDay === bN ? 24 : 14
        };
        this.playing = {
          view: eN,
          startedAt: NN,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.dr(eN), this.onStarted(eN)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.dr(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(NN) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const nN = this.held.length;
        this.held = this.held.filter((nN => NN - nN.receivedAt < 6e4)), this.held.length !== nN && this.onHeldCoinsChanged()
      }
    }

    function ce(NN, nN) {
      return 450 + 715 * NN / (nN - 1)
    }

    function oe(NN, nN) {
      return ce(NN, nN) + 650
    }
    const ye = "skyblockMailboxView";
    class Ce {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.dr = NN, this.isBusy = nN, this.onStarted = eN, this.now = tN, this.waiting = [], this.playing = null, this.token = 0, this.itemName = NN => NN
      }
      getSnapshot() {
        var NN, nN;
        return null !== (NN = null === (nN = this.playing) || void 0 === nN ? void 0 : nN.view) && void 0 !== NN ? NN : null
      }
      setItemName(NN) {
        this.itemName = NN
      }
      vr(NN) {
        this.waiting.push(...NN.mailLetters), this.kr()
      }
      kr() {
        const NN = this.now();
        null !== this.playing && NN - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.dr(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(NN)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.dr(null)
      }
      start(NN) {
        const nN = this.waiting.slice(0, 3);
        this.token++;
        const eN = {
          token: this.token,
          letters: nN.map((NN => this.toView(NN))),
          more: this.waiting.length - nN.length,
          durationMs: 4500 + 700 * nN.length
        };
        this.waiting = [], this.playing = {
          view: eN,
          startedAt: NN
        }, this.dr(eN), this.onStarted(eN)
      }
      toView(NN) {
        return {
          coins: NN.mailCoins,
          items: NN.mailItems.map((NN => {
            var nN;
            return {
              itemName: NN.mailItemName,
              amount: NN.mailItemAmount,
              label: null !== (nN = NN.mailItemLabel) && void 0 !== nN ? nN : this.itemName(NN.mailItemName)
            }
          })),
          reasonKey: NN.mailReasonKey,
          reasonParams: NN.mailReasonParams
        }
      }
    }
    const Me = "skyblockQuestGraphView",
      De = "skyblockDevQuestJump";

    function pe(NN) {
      if (0 === NN.length) return "";
      const nN = [`M ${NN[0].x} ${NN[0].y}`];
      for (let tN = 1; tN < NN.length - 1; tN++) {
        const eN = NN[tN + 1];
        nN.push(`Q ${NN[tN].x} ${NN[tN].y} ${(NN[tN].x+eN.x)/2} ${(NN[tN].y+eN.y)/2}`)
      }
      const eN = NN[NN.length - 1];
      return nN.push(`L ${eN.x} ${eN.y}`), nN.join(" ")
    }

    function ve(NN, nN) {
      return NN < nN ? `${NN}|${nN}` : `${nN}|${NN}`
    }
    class Ie extends FN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          KN = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(NN, eN, tN), this.translate = nN, this.requestJump = ON, this.requestArrive = VN, this.storage = uN, this.now = KN, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = NN => {
          NN !== this.hoveredId && (this.hoveredId = NN, this.emit())
        }, this.jump = NN => {
          this.close(), this.requestJump(NN)
        }
      }
      vr(NN) {
        if (!this.SB)
          if ("graph" !== NN.kind) {
            if ("jumping" === NN.kind) {
              const nN = {
                questId: NN.graphQuestId,
                variation: NN.graphVariation,
                completes: NN.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(De, nN)
            }
          } else {
            const nN = ++this.graphCount;
            eN.e(144).then((() => eN(8893))).then((eN => {
              let {
                default: tN
              } = eN;
              this.SB || nN !== this.graphCount || (this.layout = function(NN, nN, eN) {
                var tN, ON;
                const VN = new NN.graphlib.Graph;
                VN.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), VN.setDefaultEdgeLabel((() => ({})));
                const uN = new Set;
                for (const fN of nN) uN.add(fN.graphQuestId), VN.setNode(fN.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const KN = eN.filter((NN => uN.has(NN.graphFromId) && uN.has(NN.graphToId) && NN.graphFromId !== NN.graphToId)),
                  HN = new Map;
                for (const fN of [...KN].sort(((NN, nN) => Number("awaits" === NN.graphEdgeKind) - Number("awaits" === nN.graphEdgeKind)))) {
                  const NN = ve(fN.graphFromId, fN.graphToId);
                  HN.has(NN) || (HN.set(NN, fN), VN.setEdge(fN.graphFromId, fN.graphToId))
                }
                NN.layout(VN);
                const FN = VN.graph();
                return {
                  width: Math.ceil(null !== (tN = FN.width) && void 0 !== tN ? tN : 0),
                  height: Math.ceil(null !== (ON = FN.height) && void 0 !== ON ? ON : 0),
                  nodes: nN.map((NN => {
                    var nN, eN;
                    const tN = VN.node(NN.graphQuestId);
                    return {
                      node: NN,
                      left: (null !== (nN = tN.x) && void 0 !== nN ? nN : 0) - 95,
                      top: (null !== (eN = tN.y) && void 0 !== eN ? eN : 0) - 26
                    }
                  })),
                  edges: KN.map((NN => {
                    var nN;
                    const eN = HN.get(ve(NN.graphFromId, NN.graphToId)),
                      tN = null !== (nN = VN.edge(eN.graphFromId, eN.graphToId).points) && void 0 !== nN ? nN : [];
                    return {
                      edge: NN,
                      key: `${NN.graphFromId}|${NN.graphToId}|${NN.graphEdgeKind}`,
                      path: pe(eN.graphFromId === NN.graphFromId ? tN : [...tN].reverse())
                    }
                  })),
                  plans: new Map(nN.map((NN => [NN.graphQuestId, new Set([NN.graphQuestId, ...NN.graphPlanIds])])))
                }
              }(tN, NN.graphNodes, NN.graphEdges), this.show())
            })).catch((NN => {
              console.error("The quest graph could not be laid out", NN)
            }))
          }
      }
      resumeJump(NN) {
        const nN = this.storage.getItem(De);
        this.storage.removeItem(De), null === nN || nN.variation !== NN || this.now() - nN.departedAt > 6e4 || this.requestArrive(nN.questId, nN.completes)
      }
      setTranslator(NN) {
        this.translate = NN, this.emit()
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
        var NN, nN;
        return null !== (NN = null === this.hoveredId || null === (nN = this.layout) || void 0 === nN ? void 0 : nN.plans.get(this.hoveredId)) && void 0 !== NN ? NN : new Set
      }
      buildSnapshot() {
        const NN = this.layout;
        if (null === NN) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const nN = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: NN.width,
          height: NN.height,
          nodes: NN.nodes.map((NN => {
            let {
              node: eN,
              left: tN,
              top: ON
            } = NN;
            return {
              id: eN.graphQuestId,
              name: this.translate(eN.graphNameKey),
              detail: null === eN.graphGiverName ? eN.graphZoneId : `${eN.graphGiverName} \xb7 ${eN.graphZoneId}`,
              state: eN.graphState,
              left: tN,
              top: ON,
              inPlan: nN.has(eN.graphQuestId),
              hovered: eN.graphQuestId === this.hoveredId
            }
          })),
          edges: NN.edges.map((NN => {
            let {
              edge: eN,
              key: tN,
              path: ON
            } = NN;
            return {
              key: tN,
              kind: eN.graphEdgeKind,
              path: ON,
              inPlan: nN.has(eN.graphFromId) && nN.has(eN.graphToId)
            }
          })),
          planning: nN.size > 0
        }
      }
    }
    var Se = eN(41221);
    const ke = 250,
      Ue = 2150,
      Qe = -2.8,
      le = 2.2,
      xe = -27,
      ae = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Pe = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      Ee = Math.round(50 + 1e3 * (Pe.delay + Pe.period / 2)),
      me = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      We = Array.from({
        length: 26
      }, ((NN, nN) => {
        const eN = 2.39996 * nN,
          tN = .5 + .618034 * nN % 1 * .23,
          ON = nN % 3 !== 2;
        return {
          rune: ON ? me[7 * nN % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(eN)*tN).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(eN)*tN).toFixed(3)})`,
            "--spin": 40 * (nN % 5 - 2) + "deg",
            "--size": (ON ? 1 + nN % 4 * .2 : .3 + nN % 2 * .15) + "rem",
            "--duration": `${(1.8+7*nN%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*nN%3).toFixed(2)}s`
          }
        }
      }));

    function ze(NN, nN) {
      return Array.from({
        length: 30 + 3 * NN + (nN ? 10 : 0)
      }, ((NN, nN) => {
        const eN = nN < 4,
          tN = eN ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          ON = eN ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          VN = eN ? 2.2 : .6 + Math.random(),
          uN = eN ? .3 : Math.random() < .5 ? .16 : .24,
          KN = eN ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": tN,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${ON.toFixed(2)}rem`,
          "--length": `${VN.toFixed(2)}rem`,
          "--width": `${uN}rem`,
          "--duration": `${Math.round(KN)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function qe(NN) {
      let {
        zeta: nN,
        period: eN
      } = NN;
      const tN = 2 * Math.PI / eN;
      return {
        w: tN,
        decay: nN * tN / Math.sqrt(1 - nN * nN)
      }
    }
    let Ae = !1;

    function Nt() {
      if (Ae) return;
      Ae = !0;
      const NN = document.createElement("style");
      NN.textContent = function() {
        const NN = qe(ae),
          nN = qe(Pe),
          eN = nN => Math.exp(-NN.decay * nN) * Math.sin(NN.w * nN),
          tN = eN(Math.atan(NN.w / NN.decay) / NN.w),
          ON = .25,
          VN = 2.15,
          uN = Math.round(215),
          KN = [];
        for (let HN = 0; HN <= uN; HN++) {
          const NN = HN / uN * VN;
          let FN = Math.sin(Math.min(NN, ON) / ON * Math.PI / 2) ** 2,
            fN = 0,
            rN = 1,
            dN = 1 - .2 * FN,
            LN = 1;
          if (NN >= ON) {
            const uN = NN - ON,
              KN = Math.max(0, uN - .05);
            FN = Math.exp(-KN / .05), fN = eN(KN + ae.lead * (1 - Math.exp(-KN / ae.rush))) / tN;
            const HN = KN - Pe.delay,
              BN = HN <= 0 ? 0 : 1 - Math.exp(-nN.decay * HN) * (Math.cos(nN.w * HN) + nN.decay / nN.w * Math.sin(nN.w * HN)),
              jN = Math.max(0, (NN - 1.77) / (VN - 1.77));
            rN = (1 + (Pe.to - 1) * BN) * (1 + .08 * jN), dN = 1.1 + 1.5 * Math.exp(-uN / .07) + .3 * Math.exp(-(((1e3 * uN - Ee) / 100) ** 2)) + .8 * jN, LN = 1 - jN ** 1.5
          }
          const BN = .15 * FN + Qe * fN,
            jN = -.1 * FN + le * fN,
            TN = 3 * FN + xe * fN;
          KN.push(`${(HN/uN*100).toFixed(3)}% { opacity: ${LN.toFixed(3)}; transform: translate(${BN.toFixed(3)}rem, ${jN.toFixed(3)}rem) rotate(${TN.toFixed(2)}deg) scale(${rN.toFixed(3)}); filter: brightness(${dN.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${KN.join(" ")} }`
      }(), document.head.append(NN)
    }
    const nt = "skyblockForgeView",
      et = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class tt extends FN {
      constructor(NN, nN, eN, ON, VN) {
        super(NN, eN, ON), this.translate = nN, this.requestForge = VN, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (NN, nN) => {
          var eN, tN;
          null !== this.forging || (null !== (eN = this.owned[(0, Se.r)(nN, NN)]) && void 0 !== eN ? eN : 0) <= 0 || (this.selected[NN] = this.selected[NN] === nN ? null : nN, this.status = null, null === (tN = this.onPartSelected) || void 0 === tN || tN.call(this), this.emit())
        }, this.forge = NN => {
          var nN, eN;
          const ON = this.selectedParts();
          if (null === ON || this.awaitingReply || null !== this.forging || !this.open) return;
          const VN = (0, Se.p)(ON);
          if (null === VN || VN.coalCost > this.coal) return;
          const uN = this.preview(VN),
            KN = null !== (nN = null === (eN = this.onForgeStarted) || void 0 === eN ? void 0 : eN.call(this, uN.tier, uN.named, NN)) && void 0 !== nN ? nN : () => {};
          if (this.dropArrival(), NN) {
            const NN = {
              id: ++this.forgeId,
              preview: uN,
              timers: [],
              stopSounds: KN,
              landed: !1,
              reply: null
            };
            NN.timers.push(setTimeout((() => {
              NN.landed = !0, null !== NN.reply && (this.apply(NN.reply), NN.reply = null, this.emit())
            }), ke), setTimeout((() => {
              this.finishForge(NN)
            }), Ue)), this.forging = NN
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tN.c), this.emit(), this.requestForge(ON)
        }, this.snapshot = this.buildSnapshot()
      }
      vr(NN) {
        var nN;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === NN.forgeMessageKind) return this.dropForge(), this.apply(NN), this.status = null, this.show(), void(null === (nN = this.onOpened) || void 0 === nN || nN.call(this));
        const eN = this.forging;
        if (null !== eN && null !== NN.forgeRefusalKey) this.dropForge();
        else if (null !== eN && !eN.landed) return void(eN.reply = NN);
        this.apply(NN), this.emit()
      }
      apply(NN) {
        if (this.owned = NN.forgeOwnedParts, this.coal = NN.forgeCoalOwned, this.keepSelectionOwned("open" === NN.forgeMessageKind), null !== NN.forgeForgedSwordId) {
          var nN;
          const eN = (0, Se.p)(NN.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (nN = null === eN || void 0 === eN ? void 0 : eN.displayName) && void 0 !== nN ? nN : ""
            }
          }
        } else null !== NN.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: NN.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(NN) {
        this.translate = NN, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(NN) {
        var nN;
        this.forging = null;
        const eN = this.selectedParts(),
          tN = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: NN.id,
          sameSword: null !== eN && (null === (nN = (0, Se.p)(eN)) || void 0 === nN ? void 0 : nN.displayName) === NN.preview.name,
          timer: tN
        }, this.emit()
      }
      dropForge() {
        const NN = this.forging;
        if (null !== NN) {
          this.forging = null;
          for (const nN of NN.timers) clearTimeout(nN);
          NN.stopSounds(), null !== NN.reply && this.apply(NN.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var NN, nN, eN;
        const tN = this.selectedParts(),
          ON = null === tN ? null : (0, Se.p)(tN),
          VN = null !== (NN = null === (nN = this.forging) || void 0 === nN ? void 0 : nN.preview) && void 0 !== NN ? NN : null === ON ? null : this.preview(ON);
        return {
          enabled: this.received,
          open: this.open,
          slots: Se.m.map((NN => ({
            kind: NN,
            label: this.translate(et[NN]),
            parts: this.partsFor(NN)
          }))),
          coalOwned: this.coal,
          preview: VN,
          unformedSword: Se.i[null !== (eN = this.selected.Blade) && void 0 !== eN ? eN : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((NN => NN > 0)),
          canForge: null !== VN && !VN.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(NN) {
        return {
          name: NN.displayName,
          lore: NN.lore,
          baseSword: NN.baseSword,
          enchantmentTier: NN.enchantmentTier,
          tier: Number(NN.enchantmentTier.slice(-1)),
          named: NN.named,
          stats: this.stats(NN),
          effects: NN.effects,
          coalCost: NN.coalCost,
          coalShort: null === this.forging && NN.coalCost > this.coal
        }
      }
      partsFor(NN) {
        const nN = [];
        for (const tN of Se.f) {
          var eN;
          const ON = (0, Se.r)(tN, NN),
            VN = null !== (eN = this.owned[ON]) && void 0 !== eN ? eN : 0;
          VN > 0 && nN.push({
            material: tN,
            itemName: ON,
            owned: VN,
            selected: this.selected[NN] === tN,
            placeholder: !1
          })
        }
        if (0 === nN.length) {
          const eN = Se.f[0];
          nN.push({
            material: eN,
            itemName: (0, Se.r)(eN, NN),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return nN
      }
      stats(NN) {
        const nN = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${NN.powerMultiplier.toFixed(2)}`,
          better: NN.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${NN.damageMultiplier.toFixed(2)}`,
          better: NN.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/NN.cooldownMultiplier).toFixed(2)}`,
          better: NN.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${NN.knockbackMultiplier.toFixed(2)}`,
          better: NN.knockbackMultiplier > 1
        }];
        return NN.reachBonus > 0 && nN.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${NN.reachBonus.toFixed(1)}`,
          better: !0
        }), NN.damageReduction > 0 && nN.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*NN.damageReduction)}%`,
          better: !0
        }), nN
      }
      selectedParts() {
        const {
          Blade: NN,
          Guard: nN,
          Handle: eN
        } = this.selected;
        return null === NN || null === nN || null === eN ? null : {
          blade: NN,
          guard: nN,
          handle: eN
        }
      }
      keepSelectionOwned(NN) {
        for (const eN of Se.m) {
          var nN;
          const tN = this.selected[eN];
          if (null !== tN && (null !== (nN = this.owned[(0, Se.r)(tN, eN)]) && void 0 !== nN ? nN : 0) > 0) continue;
          if (!NN) {
            this.selected[eN] = null;
            continue
          }
          const ON = [...Se.f].reverse().find((NN => {
            var nN;
            return (null !== (nN = this.owned[(0, Se.r)(NN, eN)]) && void 0 !== nN ? nN : 0) > 0
          }));
          this.selected[eN] = null !== ON && void 0 !== ON ? ON : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const Ot = "skyblockSmugglerView",
      Vt = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class ut extends FN {
      constructor(NN, nN, eN, ON, VN) {
        super(NN, eN, ON), this.translate = nN, this.requestBuy = VN, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = NN => NN, this.onBought = null, this.buy = NN => {
          const nN = this.deals[NN];
          void 0 !== nN && !this.awaitingReply && this.open && !this.soldOut.has(NN) && this.canAfford(nN) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tN.c), this.emit(), this.requestBuy(this.day, NN))
        }, this.snapshot = this.buildSnapshot()
      }
      vr(NN) {
        if (this.received = !0, this.day = NN.smugglerDay, this.deals = NN.smugglerDeals, this.rivets = NN.smugglerRivetsOwned, this.crests = NN.smugglerCrestsOwned, this.soldOut = new Set(NN.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + NN.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === NN.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = NN.smugglerBoughtSlot, null !== NN.smugglerBoughtSlot) {
          var nN, eN;
          const tN = this.deals[NN.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === tN ? "" : this.dealName(tN),
              amount: String(null !== (nN = null === tN || void 0 === tN ? void 0 : tN.smugglerDealAmount) && void 0 !== nN ? nN : 0)
            }
          }, this.boughtCount++, null === (eN = this.onBought) || void 0 === eN || eN.call(this)
        } else null !== NN.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: NN.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(NN, nN, eN) {
        this.translate = NN, void 0 !== eN && (this.itemName = eN), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(NN) {
        if (null !== NN.smugglerDealUniqueName) return NN.smugglerDealUniqueName;
        const nN = Vt[NN.smugglerDealItem];
        return void 0 === nN ? this.itemName(NN.smugglerDealItem) : this.translate(nN)
      }
      canAfford(NN) {
        return NN.smugglerDealRivets <= this.rivets && NN.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((NN, nN) => ({
            slot: nN,
            itemName: NN.smugglerDealItem,
            displayName: this.dealName(NN),
            enchantmentTier: NN.smugglerDealEnchantmentTier,
            amount: NN.smugglerDealAmount,
            rivets: NN.smugglerDealRivets,
            crests: NN.smugglerDealCrests,
            soldOut: this.soldOut.has(nN),
            justBought: this.boughtSlot === nN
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
    const Kt = "skyblockPassageView",
      Ht = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Ft(NN, nN) {
      return NN(Ht[nN])
    }

    function ft(NN, nN, eN, tN) {
      const ON = Math.ceil((eN - tN) / 864e5),
        VN = Ft(NN, nN);
      return ON > 1 ? NN("skyblockGame:passageNextDays", {
        phase: VN,
        days: String(ON)
      }) : NN("skyblockGame:passageNextSoon", {
        phase: VN
      })
    }
    class rt extends FN {
      constructor(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(NN, eN, tN), this.translate = nN, this.now = ON, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = NN => NN, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      vr(NN) {
        this.message = NN, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(NN, nN, eN) {
        this.translate = NN, void 0 !== eN && (this.itemName = eN), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(NN) {
        return {
          itemName: NN.passageFish,
          displayName: this.itemName(NN.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(NN.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const NN = this.message;
        return null === NN ? {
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
          phase: NN.passagePhase,
          phaseName: Ft(this.translate, NN.passagePhase),
          visitors: NN.passageVisitors.map((NN => this.describe(NN))),
          resting: this.describe(NN.passageResting),
          nextPhase: NN.passageNextPhase,
          next: ft(this.translate, NN.passageNextPhase, NN.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const dt = "skyblockKeepersChairView";
    class Lt extends FN {
      constructor(NN, nN, eN, ON, VN) {
        let uN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(NN, eN, ON), this.translate = nN, this.requestAim = VN, this.now = uN, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = NN => NN, this.aim = NN => {
          !this.awaitingReply && this.open && this.atChair && NN !== this.favoured && (null === NN || this.islands.some((nN => nN.keepersChairIslandId === NN && nN.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tN.c), this.emit(), this.requestAim(NN))
        }, this.snapshot = this.buildSnapshot()
      }
      vr(NN) {
        var nN, eN;
        this.received = !0;
        const tN = this.favoured,
          ON = this.atChair;
        var VN;
        return this.islands = NN.keepersChairIslands, this.favoured = NN.keepersChairFavoured, this.passage = null !== (nN = NN.keepersChairPassage) && void 0 !== nN ? nN : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (eN = NN.keepersChairAtChair) || void 0 === eN || eN, "place" === NN.keepersChairMessageKind ? (!ON && this.atChair && "refused" === (null === (VN = this.status) || void 0 === VN ? void 0 : VN.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === NN.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== NN.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: NN.keepersChairRefusalKey,
          island: null
        } : this.favoured !== tN && (this.status = null === this.favoured ? {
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
      receivePassage(NN) {
        this.received && (this.passage = NN, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(NN, nN, eN) {
        this.translate = NN, void 0 !== eN && (this.itemName = eN), this.emit()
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
      islandName(NN) {
        const nN = this.islands.find((nN => nN.keepersChairIslandId === NN));
        return void 0 === nN ? NN : this.translate(nN.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const NN = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          nN = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((NN => {
            const nN = NN.keepersChairFeaturedFish;
            return {
              id: NN.keepersChairIslandId,
              name: this.translate(NN.keepersChairIslandNameKey),
              relit: NN.keepersChairIslandRelit,
              featuredFish: null === nN ? null : {
                itemName: nN,
                displayName: this.itemName(nN)
              },
              favoured: NN.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === NN ? null : {
            tone: NN.tone,
            text: this.translate(NN.key, null === NN.island ? void 0 : {
              island: this.islandName(NN.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === nN ? null : {
            phase: nN.keepersChairPassagePhase,
            phaseName: Ft(this.translate, nN.keepersChairPassagePhase),
            nextPhase: nN.keepersChairPassageNextPhase,
            next: ft(this.translate, nN.keepersChairPassageNextPhase, nN.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Bt = "skyblockReachLogView",
      jt = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Tt = "Caught Fish",
      ht = [1, 2, 4];

    function Rt(NN, nN) {
      return NN.map((NN => ({
        ...NN,
        reachLogPageFish: NN.reachLogPageFish.map((NN => ({
          ...NN,
          reachLogFishFresh: nN(NN)
        })))
      })))
    }
    class Xt extends FN {
      constructor(NN, nN, eN, ON, VN) {
        super(NN, eN, ON), this.translate = nN, this.requestOpen = VN, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = NN => NN, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tN.c), this.emit(), this.requestOpen()))
        }, this.selectPage = NN => {
          this.pages.some((nN => nN.reachLogIslandId === NN)) && (this.selected = NN, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      vr(NN) {
        if (this.received = !0, "status" === NN.reachLogMessageKind) return !0 === NN.reachLogNews && this.markNews(), this.serverFresh = NN.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const nN = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== NN.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Rt(NN.reachLogPages, (NN => NN.reachLogFishFresh || this.heldFresh.has(NN.reachLogFishItem))), this.letGoShown = NN.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, nN) this.showPages();
          else {
            for (const NN of this.pages)
              for (const nN of NN.reachLogPageFish) nN.reachLogFishFresh && this.heldFresh.add(nN.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(NN, nN, eN) {
        this.translate = NN, this.pageViews = null, void 0 !== eN && (this.itemName = eN), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Rt(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var NN, nN, eN, tN;
        const ON = this.pages.find((NN => NN.reachLogPageFish.some((NN => NN.reachLogFishFresh))));
        if (void 0 !== ON) return ON.reachLogIslandId;
        if (null !== this.selected && this.pages.some((NN => NN.reachLogIslandId === this.selected))) return this.selected;
        return null !== (NN = null !== (nN = null === (eN = this.pages.filter((NN => NN.reachLogIslandAwake)).at(-1)) || void 0 === eN ? void 0 : eN.reachLogIslandId) && void 0 !== nN ? nN : null === (tN = this.pages[0]) || void 0 === tN ? void 0 : tN.reachLogIslandId) && void 0 !== NN ? NN : null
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
        return this.pages.map((NN => {
          var nN;
          return {
            id: NN.reachLogIslandId,
            name: this.translate(NN.reachLogIslandNameKey),
            awake: NN.reachLogIslandAwake,
            gold: NN.reachLogPageGold,
            caught: NN.reachLogPageFish.filter((NN => NN.reachLogFishCaught && !NN.reachLogFishVisitor)).length,
            total: NN.reachLogPageFish.filter((NN => !NN.reachLogFishVisitor)).length,
            fish: NN.reachLogPageFish.map((NN => {
              const nN = NN.reachLogFishBestKg;
              return {
                itemName: NN.reachLogFishItem,
                name: NN.reachLogFishCaught ? this.itemName(NN.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: NN.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / NN.reachLogFishChance))
                }),
                best: NN.reachLogFishCaught ? null === nN ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: nN.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: NN.reachLogFishMarks,
                ribbons: ht.map((nN => 0 !== (NN.reachLogFishRibbons & nN))),
                glimmer: 0 !== (8 & NN.reachLogFishRibbons),
                halo: 0 !== (32 & NN.reachLogFishRibbons),
                fresh: NN.reachLogFishFresh,
                visitor: NN.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (nN = NN.reachLogPageReturner) && void 0 !== nN ? nN : null)
          }
        }))
      }
      buildReturner(NN) {
        return null === NN ? null : {
          itemName: NN.reachLogReturnerFishItem,
          line: this.translate(NN.reachLogReturnerLineKey, {
            name: this.translate(NN.reachLogReturnerNameKey),
            trinket: this.translate(NN.reachLogReturnerTrinketKey)
          }),
          back: NN.reachLogReturnerBack
        }
      }
      receivePassagePhase(NN) {
        null !== this.passagePhase && this.passagePhase !== NN && (this.pagesCurrent = !1), this.passagePhase = NN
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const Yt = "skyblockLampLightView";
    class gt {
      constructor(NN, nN, eN) {
        this.dr = NN, this.translate = nN, this.requestCommand = eN, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.SB = !1, this.getSnapshot = () => this.snapshot, this.setRelease = NN => {
          NN ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = NN => {
          this.send("buy", NN)
        }, this.socket = NN => {
          this.send("socket", null !== NN && void 0 !== NN ? NN : MN)
        }, this.wearTint = NN => {
          this.send("tint", null !== NN && void 0 !== NN ? NN : MN)
        }, this.setSituation = NN => {
          this.situation = NN, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      vr(NN) {
        if (this.message = NN, null !== NN.lampLightShop && (this.shop = NN.lampLightShop), "open" === NN.lampLightKind && (this.refusalKey = null), "reply" === NN.lampLightKind) {
          var nN, eN;
          const VN = NN.lampLightReplyTag,
            uN = null !== VN && VN === (null === (nN = this.pendingOff) || void 0 === nN ? void 0 : nN.tag);
          var tN, ON;
          if (uN ? this.settleOff() : null !== VN && VN === (null === (eN = this.pending) || void 0 === eN ? void 0 : eN.tag) && this.settleReply(), this.refusalKey = NN.lampLightRefusalKey, null !== NN.lampLightBought && !uN) this.sparkle = {
            id: NN.lampLightBought,
            count: (null !== (tN = null === (ON = this.sparkle) || void 0 === ON ? void 0 : ON.count) && void 0 !== tN ? tN : 0) + 1
          }
        }
        NN.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === NN.lampLightKind && (this.lastGained = NN.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(NN) {
        NN !== this.atChair && (this.atChair = NN, NN && (this.refusalKey = null), this.emit())
      }
      setTranslator(NN, nN) {
        this.translate = NN, this.locale = null !== nN && void 0 !== nN ? nN : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.SB = !0
      }
      send(NN, nN) {
        var eN;
        null === this.pending && "ready" === (null === (eN = this.message) || void 0 === eN ? void 0 : eN.lampLightStatus) && this.atChair && (this.pending = this.request(NN, nN, (() => {
          this.pending = null
        })), this.emit())
      }
      request(NN, nN, eN) {
        const ON = ++this.lastTag,
          VN = setTimeout((() => {
            eN(), this.emit()
          }), tN.c);
        return this.requestCommand({
          lampLightVerb: NN,
          lampLightChoice: nN,
          lampLightCommandTag: ON
        }), {
          tag: ON,
          timeout: VN
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.SB || (this.snapshot = this.buildSnapshot(), this.dr(this.snapshot))
      }
      formatLight(NN) {
        return Math.floor(NN).toLocaleString(this.locale)
      }
      formatPercent(NN) {
        const nN = 100 * NN;
        return nN >= 10 ? Math.round(nN).toLocaleString(this.locale) : nN.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(NN, nN) {
        if ("bite" === NN) return this.translate("skyblockGame:lampLightBite", {
          seconds: (nN.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === NN) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(nN.lampLightRareChance)
        });
        if ("notice" === NN) return null === nN.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(nN.lampLightNoticeChance)
        });
        const eN = "meter" === NN ? nN.lampLightMeterCatches : nN.lampLightBloomCatches;
        return null === eN ? null : this.translate("meter" === NN ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(eN))
        })
      }
      oddsLines(NN, nN) {
        const eN = (NN, nN) => {
            var eN;
            return null !== (eN = {
              bite: nN.lampLightBiteMs,
              rare: nN.lampLightRareChance,
              meter: nN.lampLightMeterCatches,
              bloom: nN.lampLightBloomCatches,
              notice: nN.lampLightNoticeChance
            } [NN]) && void 0 !== eN ? eN : 0
          },
          tN = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          ON = [];
        for (const VN of ["bite", "rare", "meter", "bloom", "notice"]) {
          const uN = this.formatOdds(VN, NN),
            KN = this.formatOdds(VN, nN);
          if (null === uN || null === KN || "bite" !== VN && "rare" !== VN && uN === KN) continue;
          const HN = eN(VN, nN) - eN(VN, NN),
            FN = tN[VN] ? HN < 0 : HN > 0;
          ON.push({
            label: VN,
            before: uN,
            after: KN,
            tone: uN === KN ? "same" : FN ? "better" : "worse"
          })
        }
        return ON
      }
      charmView(NN, nN, eN) {
        const tN = NN.lampLightCharmId.charAt(0).toUpperCase() + NN.lampLightCharmId.slice(1),
          ON = "bloom" === this.situation;
        return {
          id: NN.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${tN}`),
          effect: this.translate(`skyblockGame:lampLightCharm${tN}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(NN.lampLightCharmCost)
          }),
          owned: NN.lampLightCharmOwned,
          affordable: eN >= NN.lampLightCharmCost,
          socketed: nN.lampLightSocketed === NN.lampLightCharmId,
          lines: this.oddsLines(ON ? nN.lampLightBareBloom : nN.lampLightBareOpen, ON ? NN.lampLightCharmBloom : NN.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var NN, nN, eN, tN;
        const ON = this.message,
          VN = "ready" === (null === ON || void 0 === ON ? void 0 : ON.lampLightStatus) ? this.shop : null,
          uN = null !== (NN = null === ON || void 0 === ON ? void 0 : ON.lampLightBalance) && void 0 !== NN ? NN : 0,
          KN = this.atChair,
          HN = "loading" === (null === ON || void 0 === ON ? void 0 : ON.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === ON || void 0 === ON ? void 0 : ON.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          FN = "ready" !== (null === ON || void 0 === ON ? void 0 : ON.lampLightStatus) || KN ? null !== (nN = this.refusalKey) && void 0 !== nN ? nN : HN : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== ON && "locked" !== ON.lampLightStatus,
          status: null !== (eN = null === ON || void 0 === ON ? void 0 : ON.lampLightStatus) && void 0 !== eN ? eN : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(uN)
          }),
          releasing: null !== (tN = null === ON || void 0 === ON ? void 0 : ON.lampLightReleasing) && void 0 !== tN && tN,
          gained: null === ON || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === ON || void 0 === ON ? void 0 : ON.lampLightStatus) && KN && null === this.pending,
          situation: this.situation,
          shop: null === VN ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: VN.lampLightOddsRod,
              island: this.translate(VN.lampLightIslandNameKey)
            }),
            heldRod: null !== VN.lampLightHeldRod,
            charms: VN.lampLightCharms.map((NN => this.charmView(NN, VN, uN))),
            tints: VN.lampLightTints.map((NN => {
              const nN = NN.lampLightTintId,
                [eN, tN, ON] = NN.lampLightTintColour;
              return {
                id: nN,
                name: this.translate(`skyblockGame:lampLightTint${nN.charAt(0).toUpperCase()}${nN.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(NN.lampLightTintCost)
                }),
                owned: NN.lampLightTintOwned,
                affordable: uN >= NN.lampLightTintCost,
                wearing: VN.lampLightTint === nN,
                colour: `rgb(${eN}, ${tN}, ${ON})`
              }
            })),
            wearingIslandColours: null === VN.lampLightTint
          },
          notice: null === FN ? null : this.translate(FN),
          sparkle: this.sparkle
        }
      }
    }
    const Jt = "skyblockMagmawardView";
    class it {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.dr = NN, this.now = nN, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = UN.map((() => 0)), this.wornAt = UN.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      vr(NN) {
        var nN, eN;
        const tN = UN.map(((nN, eN) => !0 === NN.magmawardPiecesWorn[eN]));
        if (!tN.includes(!0)) return this.snapshot = null, void this.dr(null);
        const ON = this.now(),
          VN = this.snapshot;
        null === VN && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const uN = NN.magmawardFuelCarried,
          KN = !tN.includes(!1);
        let HN = null !== (nN = null === VN || void 0 === VN ? void 0 : VN.pulse) && void 0 !== nN ? nN : null,
          FN = null !== (eN = null === VN || void 0 === VN ? void 0 : VN.flare) && void 0 !== eN ? eN : null;
        NN.magmawardFuelBurned ? (HN = "burn", FN = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = ON, this.flareAt = ON) : null !== VN && uN > VN.fuel && (HN = "gain", this.pulseToken++, this.pulseAt = ON), KN && null !== VN && !VN.fullSet && (FN = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = ON, this.setLitAt = ON);
        const fN = UN.map(((NN, nN) => (tN[nN] && null !== VN && !VN.pieces[nN].worn && (this.wornTokens[nN]++, this.wornAt[nN] = ON), {
          itemName: NN,
          worn: tN[nN],
          wornToken: this.wornTokens[nN],
          justWorn: tN[nN] && this.isPlaying(this.wornAt[nN], ON)
        })));
        this.snapshot = {
          pieces: fN,
          wornCount: tN.filter(Boolean).length,
          fullSet: KN,
          fuel: uN,
          fuelState: uN <= 0 ? "empty" : uN <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, ON) ? HN : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, ON) ? FN : null,
          flareToken: this.flareToken,
          setLit: KN && this.isPlaying(this.setLitAt, ON),
          setLitToken: this.setLitToken
        }, this.dr(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.dr(null)
      }
      isPlaying(NN, nN) {
        return nN - NN < 1200
      }
    }
    const wt = "skyblockGlowtideView";
    class Zt {
      constructor(NN) {
        this.dr = NN, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = NN => {
          this.arrow = NN, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      vr(NN) {
        this.bloom = NN.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.dr(null))
      }
      afterRender(NN, nN) {
        const eN = this.bloom;
        if (null === eN || null === NN) return;
        const tN = eN.glowtideBloomX - NN[0],
          ON = eN.glowtideBloomZ - NN[2],
          VN = Math.hypot(tN, ON),
          uN = this.snapshot,
          KN = null !== uN && void 0 !== uN && uN.inRange ? 1 : 0,
          HN = VN <= 12.5 + KN && NN[1] - eN.glowtideBloomY <= 10 + KN;
        !HN || null !== uN && void 0 !== uN && uN.inRange || this.inRangeToken++;
        const FN = {
          colour: eN.glowtideBloomColour,
          inRange: HN,
          fL: Math.round(VN),
          inRangeToken: this.inRangeToken
        };
        (null === uN || FN.colour !== uN.colour || FN.inRange !== uN.inRange || !HN && FN.fL !== uN.fL) && (this.snapshot = FN, this.dr(FN));
        const fN = dN.d.computeShortestRotation(nN, (0, dN.Xb)([tN, 0, ON]));
        null === this.arrow || Math.abs(fN - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${fN}rad)`, this.arrowTurn = fN)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.dr(null)
      }
    }
    const bt = "skyblockGlowMeterView";
    class Gt {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.dr = NN, this.now = nN, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      vr(NN) {
        const nN = this.now(),
          {
            glowMeterFill: eN,
            glowMeterCapacity: tN
          } = NN,
          ON = eN >= tN,
          VN = this.snapshot;
        null !== VN && (ON && !VN.full && (this.fullToken++, this.fullAt = nN), VN.full && !ON ? (this.burstToken++, this.burstAt = nN) : eN > VN.fill && (this.gainToken++, this.gainAt = nN)), this.snapshot = {
          fill: eN,
          capacity: tN,
          ratio: Math.min(1, Math.max(0, eN / tN)),
          full: ON,
          rares: NN.glowMeterRares,
          ready: ON && this.isPlaying(this.fullAt, nN),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, nN),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, nN),
          gainToken: this.gainToken
        }, this.dr(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.dr(null)
      }
      isPlaying(NN, nN) {
        return nN - NN < 2e3
      }
    }
    const st = "skyblockHushWaitView";
    class ct {
      constructor(NN) {
        this.dr = NN, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      vr(NN) {
        let {
          hushWaitMs: nN,
          hushWaitTotalMs: eN,
          hushWaitLines: tN
        } = NN;
        if (this.clearTimers(), this.token++, 0 === tN.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (nN <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: tN[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const ON = Math.max(null !== eN && void 0 !== eN ? eN : nN, nN),
          VN = ON - nN,
          uN = NN => ON * NN / tN.length,
          KN = NN => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: ON,
              elapsedMs: VN,
              line: tN[NN],
              lineIndex: NN
            })
          };
        let HN = 0;
        for (; HN + 1 < tN.length && uN(HN + 1) <= VN;) HN++;
        KN(HN);
        for (let FN = HN + 1; FN < tN.length; FN++) this.later(uN(FN) - VN, (() => {
          KN(FN)
        }));
        this.later(nN, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(NN) {
        this.snapshot = NN, this.dr(NN)
      }
      later(NN, nN) {
        this.timers.push(setTimeout(nN, NN))
      }
      clearTimers() {
        for (const NN of this.timers) clearTimeout(NN);
        this.timers = []
      }
    }
    const ot = "skyblockTideChartsView",
      yt = 36e5,
      Ct = 864e5;

    function Mt(NN, nN, eN) {
      const [tN, ON, VN, uN] = NN.tideChartArea, KN = Math.floor(nN), HN = Math.floor(eN);
      return KN >= tN && KN <= VN && HN >= ON && HN <= uN
    }

    function Dt(NN, nN, eN) {
      const [tN, ON, VN, uN] = NN.tideChartWater;
      return function(NN, nN, eN, tN, ON, VN) {
        const uN = 4 - QN(Math.floor(ON) - (NN - eN), eN);
        return 5 * QN(Math.floor(VN) - (nN - tN), tN) + uN
      }(tN, ON, VN, uN, nN, eN)
    }

    function pt(NN, nN, eN) {
      const tN = NN.tideCharts;
      for (let ON = 0; ON < tN.length; ON++)
        if (Mt(tN[ON], nN, eN)) return tN[ON];
      return null
    }

    function vt(NN, nN, eN) {
      const tN = Math.max(0, nN - eN);
      return tN > Ct ? NN("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(tN / Ct))
      }) : tN > yt ? NN("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(tN / yt))
      }) : NN("skyblockGame:tideChartsTurnSoon")
    }
    class It extends FN {
      constructor(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(NN, eN, tN), this.translate = nN, this.now = ON, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.oL = NN => {
          this.picked = NN, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      vr(NN) {
        const nN = this.message;
        if (null !== nN)
          for (const tN of NN.tideCharts) {
            var eN;
            const NN = nN.tideCharts.find((NN => NN.tideChartIsland === tN.tideChartIsland)),
              ON = tN.tideChartLit & ~(null !== (eN = null === NN || void 0 === NN ? void 0 : NN.tideChartLit) && void 0 !== eN ? eN : 0);
            void 0 !== NN && 0 !== ON && (this.pulse = {
              island: tN.tideChartIsland,
              cells: ON,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = NN, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(NN, nN) {
        var eN;
        const tN = null === this.message || Number.isNaN(NN) ? null : pt(this.message, NN, nN),
          ON = null !== (eN = null === tN || void 0 === tN ? void 0 : tN.tideChartIsland) && void 0 !== eN ? eN : null,
          VN = null === tN ? -1 : function(NN, nN, eN) {
            const [tN, ON, VN, uN] = NN.tideChartWater;
            return function(NN, nN, eN, tN, ON, VN, uN) {
              return ((ON - NN) / (eN + uN)) ** 2 + ((VN - nN) / (tN + uN)) ** 2 <= 1
            }(tN, ON, VN, uN, nN, eN, 2) ? Dt(NN, nN, eN) : -1
          }(tN, NN, nN);
        return (ON !== this.hereIsland || VN !== this.hereCell) && (this.hereIsland = ON, this.hereCell = VN, null !== ON && (this.lastIsland = ON), !0)
      }
      afterRender(NN) {
        if (null === this.message) return;
        this.lastX = null === NN ? Number.NaN : NN[0], this.lastZ = null === NN ? Number.NaN : NN[2];
        const nN = this.locate(this.lastX, this.lastZ),
          eN = this.expirePulses();
        (nN || eN || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const NN = this.now();
        return !(!this.open || NN - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = NN, vt(this.translate, this.message.tideChartTurnsInMs, NN - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(NN, nN) {
        const eN = null === this.message ? null : pt(this.message, NN, nN);
        if (null === eN) return;
        const tN = Dt(eN, NN, nN);
        0 === (eN.tideChartPreBlank & 1 << tN) && (this.cast = {
          island: eN.tideChartIsland,
          cell: tN,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const NN = this.now();
        let nN = !1;
        return 0 !== this.pulse.cells && NN - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, nN = !0), null !== this.cast && NN - this.cast.atMs >= 1500 && (this.cast = null, nN = !0), nN
      }
      setTranslator(NN) {
        this.translate = NN, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(NN, nN) {
        var eN;
        return null !== (eN = NN.tideCharts.find((NN => NN.tideChartIsland === nN))) && void 0 !== eN ? eN : null
      }
      describe(NN) {
        var nN, eN, tN;
        const ON = NN.tideChartIsland,
          VN = [];
        for (let LN = 0; LN < 25; LN++) {
          const nN = 1 << LN;
          0 !== (NN.tideChartLit & nN) ? VN.push("lit") : 0 !== (NN.tideChartClear & nN) ? VN.push("clear") : 0 !== (NN.tideChartPreBlank & nN) ? VN.push("shore") : VN.push("water")
        }
        const uN = function(NN) {
            let nN = 0;
            for (let eN = NN >>> 0; 0 !== eN; eN &= eN - 1) nN++;
            return nN
          }(NN.tideChartLit),
          KN = NN.tideChartInkCount,
          HN = this.translate(NN.tideChartIslandNameKey),
          FN = this.translate("skyblockGame:tideChartsLit", {
            lit: String(uN),
            ink: String(KN)
          }),
          fN = null === NN.tideChartPictureNameKey ? null : this.translate(NN.tideChartPictureNameKey),
          rN = this.hereIsland === ON && -1 !== this.hereCell ? this.hereCell : null,
          dN = [`${HN}: ${FN}.`];
        if (null !== fN && dN.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: fN
          })), null !== rN) {
          const NN = Math.floor(rN / 5) + 1,
            nN = rN % 5 + 1;
          dN.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(NN),
            column: String(nN)
          }))
        }
        return {
          island: ON,
          islandName: HN,
          cells: VN,
          hereCell: rN,
          lit: uN,
          ink: KN,
          litText: FN,
          pictureName: fN,
          gridLabel: dN.join(" "),
          pulseCells: this.pulse.island === ON ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (nN = this.cast) || void 0 === nN ? void 0 : nN.island) === ON ? this.cast.cell : null,
          castToken: null !== (eN = null === (tN = this.cast) || void 0 === tN ? void 0 : tN.token) && void 0 !== eN ? eN : 0
        }
      }
      buildSnapshot() {
        var NN, nN, eN;
        const tN = this.message;
        if (null === tN || 0 === tN.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const ON = this.findChart(tN, this.hereIsland),
          VN = null !== (NN = null !== (nN = null !== (eN = this.findChart(tN, this.open ? this.picked : null)) && void 0 !== eN ? eN : ON) && void 0 !== nN ? nN : this.findChart(tN, this.lastIsland)) && void 0 !== NN ? NN : tN.tideCharts[0],
          uN = null === ON ? null : this.describe(ON);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: uN,
          card: VN === ON ? uN : this.describe(VN),
          turnsText: vt(this.translate, tN.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(tN.tideChartBookCount)
          }),
          tabs: tN.tideCharts.map((NN => ({
            island: NN.tideChartIsland,
            name: this.translate(NN.tideChartIslandNameKey),
            selected: NN.tideChartIsland === VN.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const St = "skyblockRegularsView",
      kt = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Ut = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Qt(NN, nN) {
      return "given" === NN ? nN.given : "owed" === NN ? nN.owed : nN.goal
    }
    class lt extends FN {
      constructor(NN, nN, eN, tN) {
        super(NN, eN, tN), this.translate = nN, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = NN => NN, this.openIsland = NN => {
          this.selected = NN, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = NN => {
          this.selected = NN, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      vr(NN) {
        this.message = NN, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const NN = this.openedFromReachLog;
        return this.openedFromReachLog = !1, NN
      }
      setTranslator(NN, nN, eN) {
        this.translate = NN, void 0 !== eN && (this.itemName = eN), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(NN, nN, eN) {
        return {
          text: this.translate(Qt(NN, nN), eN),
          given: "given" === NN
        }
      }
      describeRegular(NN, nN) {
        const eN = this.translate,
          tN = null !== NN.regularKg,
          ON = NN.regularMeetings,
          VN = tN ? 0 === ON ? eN("skyblockGame:regularsNotMet") : 1 === ON ? eN("skyblockGame:regularsMeetingsOne") : eN("skyblockGame:regularsMeetings", {
            count: ON
          }) : "";
        return {
          id: NN.regularId,
          name: eN(NN.regularNameKey),
          line: eN(NN.regularLineKey),
          itemName: NN.regularFishItem,
          fishName: this.itemName(NN.regularFishItem),
          tagged: tN,
          size: null === NN.regularKg ? eN("skyblockGame:regularsNotTagged") : eN("skyblockGame:regularsSize", {
            kg: NN.regularKg.toFixed(1)
          }),
          meetings: VN,
          chance: eN("skyblockGame:regularsChance", {
            count: NN.regularOneInCasts
          }),
          resting: NN.regularRestingToday,
          gifts: [{
            text: eN("skyblockGame:regularsGiftFlare"),
            given: ON >= 3
          }, this.describeGift(NN.regularTintGift, kt, {
            tint: eN(NN.regularTintNameKey)
          })],
          history: [...NN.regularHistory].reverse().map((NN => {
            const tN = NN.regularMeetingKg.toFixed(1),
              ON = nN - NN.regularMeetingDay;
            return ON <= 0 ? eN("skyblockGame:regularsToday", {
              kg: tN
            }) : eN("skyblockGame:regularsDaysAgo", {
              days: ON,
              kg: tN
            })
          }))
        }
      }
      describeIsland(NN, nN) {
        return {
          id: NN.regularsIslandId,
          name: this.translate(NN.regularsIslandNameKey),
          charm: this.describeGift(NN.regularsCharmGift, Ut, {
            charm: this.translate(NN.regularsCharmNameKey)
          }),
          regulars: NN.regularsList.map((NN => this.describeRegular(NN, nN)))
        }
      }
      buildSnapshot() {
        var NN, nN, eN, tN;
        const ON = this.message;
        if (null === ON) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const VN = ON.regularsIslands.map((NN => this.describeIsland(NN, ON.regularsToday))),
          uN = null !== (NN = null !== (nN = null === (eN = VN.find((NN => NN.id === this.selected))) || void 0 === eN ? void 0 : eN.id) && void 0 !== nN ? nN : null === (tN = VN[0]) || void 0 === tN ? void 0 : tN.id) && void 0 !== NN ? NN : "";
        return {
          enabled: !0,
          open: this.open,
          selected: uN,
          islands: VN
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const xt = "skyblockHiddenWatersView";
    class Pt {
      constructor(NN) {
        this.dr = NN, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      vr(NN) {
        this.snapshot = function(NN) {
          const [nN, eN] = NN.hiddenWatersMapSize, tN = (NN, tN) => ({
            left: 1 - NN / nN,
            top: tN / eN
          }), ON = new Map;
          for (const [uN, KN] of NN.hiddenWatersGlimpses) {
            var VN;
            const NN = null !== (VN = ON.get(uN)) && void 0 !== VN ? VN : [];
            NN.push(KN), ON.set(uN, NN)
          }
          return {
            found: NN.hiddenWatersFound,
            total: NN.hiddenWatersTotal,
            aspect: eN / nN,
            pins: NN.hiddenWatersPins.map((NN => {
              let [nN, eN] = NN;
              return tN(nN, eN)
            })),
            islands: NN.hiddenWatersIslands.map((NN => {
              let [ON, VN, uN, KN] = NN;
              const {
                left: HN,
                top: FN
              } = tN(uN + 1, VN);
              return {
                left: HN,
                top: FN,
                width: (uN + 1 - ON) / nN,
                height: (KN + 1 - VN) / eN
              }
            })),
            glimpses: ON
          }
        }(NN), this.dr(this.snapshot)
      }
    }
    const Et = "skyblockDialogueView";
    class mt extends FN {
      constructor(NN, nN, eN, tN, ON) {
        super(NN, eN, tN), this.translate = nN, this.requestDialogue = ON, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = NN => {
          this.selection = {
            kind: "quest",
            questId: NN
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = NN => {
          this.selection = {
            kind: "character",
            npcId: NN
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      vr(NN) {
        this.received = !0, this.scripts = NN.questDialogueScripts, this.speakers = new Map(NN.questDialogueSpeakers.map((NN => [NN.dialogueSpeakerId, NN]))), this.emit()
      }
      setTranslator(NN) {
        this.translate = NN, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var NN;
        const nN = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...nN,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const eN = this.selection;
        if ("quest" === eN.kind) {
          const NN = this.scripts.find((NN => NN.dialogueQuestId === eN.questId));
          return {
            ...nN,
            characters: [],
            questFocus: eN.questId,
            conversations: NN ? [this.conversation(NN)] : []
          }
        }
        const tN = [];
        for (let VN = this.scripts.length - 1; VN >= 0; VN--) {
          const NN = this.scripts[VN].dialogueLines;
          for (let nN = NN.length - 1; nN >= 0; nN--) tN.includes(NN[nN].dialogueSpeakerId) || tN.push(NN[nN].dialogueSpeakerId)
        }
        const ON = null !== eN.npcId && tN.includes(eN.npcId) ? eN.npcId : null !== (NN = tN[0]) && void 0 !== NN ? NN : null;
        return {
          ...nN,
          characters: tN.map((NN => {
            var nN, eN;
            return {
              id: NN,
              styling: null !== (nN = null === (eN = this.speakers.get(NN)) || void 0 === eN ? void 0 : eN.dialogueSpeakerStyling) && void 0 !== nN ? nN : NN,
              selected: NN === ON
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((NN => NN.dialogueLines.some((NN => NN.dialogueSpeakerId === ON)))).map((NN => this.conversation(NN))).reverse()
        }
      }
      conversation(NN) {
        let nN = null;
        return {
          questId: NN.dialogueQuestId,
          questName: this.translate(NN.dialogueQuestNameKey),
          completed: NN.dialogueQuestCompleted,
          lines: NN.dialogueLines.map(((NN, eN) => {
            var tN;
            const ON = NN.dialogueSpeakerId === nN || null === (tN = this.speakers.get(NN.dialogueSpeakerId)) || void 0 === tN ? void 0 : tN.dialogueSpeakerStyling;
            return nN = NN.dialogueSpeakerId, {
              key: eN,
              display: {
                line: {
                  translationKey: NN.dialogueLineKey,
                  params: this.params(NN.dialogueLineParams)
                },
                speakerName: ON,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(NN) {
        if (void 0 !== NN) return Object.fromEntries(Object.entries(NN).map((NN => {
          let [nN, eN] = NN;
          return [nN, "string" === typeof eN ? eN : this.translate(eN.translationKey)]
        })))
      }
    }
    var Wt = eN(728),
      zt = eN(1496),
      qt = eN(125);
    const At = "skyblockAutographsView";

    function NO(NN) {
      const nN = Wt.i[NN];
      return {
        label: nN.chatTag.map((NN => NN.str)).join(""),
        icon: nN.icon,
        colour: nN.mainRGB
      }
    }
    class nO extends FN {
      constructor(NN) {
        let nN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = nN, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      vr(NN) {
        this.signatures = NN.autographSignatures, NN.autographOpen ? this.show() : this.emit()
      }
      setTranslator(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = nN, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var NN;
        const nN = null !== (NN = this.signatures) && void 0 !== NN ? NN : [],
          eN = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          tN = [...nN].sort(((NN, nN) => Number(null !== nN.autographRank) - Number(null !== NN.autographRank) || nN.autographSignedAtMs - NN.autographSignedAtMs)).map((NN => ({
            key: `${NN.autographSignedAtMs}|${NN.autographSignerName}`,
            name: (0, zt.b)(NN.autographSignerName, !qt.featureFlags.canSeeRealPlayerNames),
            rank: null === NN.autographRank ? null : NO(NN.autographRank),
            signedOn: eN.format(NN.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: tN,
          total: tN.length,
          rankTotal: tN.filter((NN => null !== NN.rank)).length
        }
      }
    }
    const eO = "skyblockHudView",
      tO = () => {},
      OO = {
        getItem: () => null,
        setItem: tO,
        removeItem: tO
      };
    class VO {
      constructor(NN) {
        let {
          translate: nN,
          translateWithIcons: eN,
          setMenuOpen: tN = tO,
          dismissMenu: ON = () => {
            tN(!1)
          },
          publishSkills: VN = tO,
          publishQuests: uN = tO,
          publishQuestNotification: KN = tO,
          publishDungeons: HN = tO,
          publishCollections: FN = tO,
          publishMap: fN = tO,
          publishHud: dN = tO,
          publishPortalTransit: LN = tO,
          publishDailyReward: BN = tO,
          publishMailbox: jN = tO,
          publishQuestGraph: TN = tO,
          publishForge: hN = tO,
          publishSmuggler: RN = tO,
          publishKeepersChair: XN = tO,
          publishReachLog: YN = tO,
          publishLampLight: gN = tO,
          publishMagmaward: iN = tO,
          publishGlowtide: wN = tO,
          publishGlowMeter: ZN = tO,
          publishHushWait: bN = tO,
          publishPassage: GN = tO,
          publishTideCharts: sN = tO,
          publishRegulars: cN = tO,
          publishHiddenWaters: oN = tO,
          publishDialogue: yN = tO,
          publishAutographs: CN = tO,
          isLoadingScreenUp: MN = () => !1,
          onDailyRewardCoinLanded: DN = tO,
          onDailyRewardStarted: pN = tO,
          onDailyRewardFinished: vN = tO,
          onDailyRewardItemLanded: IN = tO,
          onMailboxStarted: SN = tO,
          journeyStorage: kN = OO,
          requestTracking: UN = tO,
          requestTravel: QN = tO,
          requestDungeonEnter: lN = tO,
          requestQuestJump: xN = tO,
          requestQuestArrive: aN = tO,
          requestForge: PN = tO,
          requestSmuggle: EN = tO,
          requestKeepersChairAim: mN = tO,
          requestReachLogOpen: WN = tO,
          requestLampLight: zN = tO,
          requestDialogue: qN = tO
        } = NN;
        this.navigation = void 0, this.map = void 0, this.compass = new JN, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = NN => NN, this.close = () => {
          for (const NN of this.panels) NN.close()
        }, this.setMenuOpen = tN, this.publishHud = dN, this.portalTransit = new Ze(LN, kN), this.magmaward = new it(iN), this.glowtide = new Zt(wN), this.glowMeter = new Gt(ZN), this.hushWait = new ct(bN), this.dailyReward = new se(BN, (() => MN() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (NN => {
          this.quests.setNotificationsHeld(NN)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), DN, pN, vN, IN);
        const AN = NN => {
          this.panels.some((NN => NN.isOpen())) || (NN ? ON() : this.setMenuOpen(!1))
        };
        this.skills = new Pn(VN, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), nN, void 0, void 0, AN), this.quests = new qn(uN, UN, nN, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, AN, KN), this.dungeons = new ne(HN, nN, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, AN, lN), this.collections = new Je(FN, nN, (() => {
          this.beforePanelOpen(this.collections)
        }), AN), this.map = new rN(fN, QN, nN, (() => {
          this.beforePanelOpen(this.map)
        }), AN), this.questGraph = new Ie(TN, nN, (() => {
          this.beforePanelOpen(this.questGraph)
        }), AN, xN, aN, kN), this.forge = new tt(hN, nN, (() => {
          this.beforePanelOpen(this.forge)
        }), AN, PN), this.smuggler = new ut(RN, nN, (() => {
          this.beforePanelOpen(this.smuggler)
        }), AN, EN), this.lampLight = new gt(gN, nN, zN), this.keepersChair = new Lt(XN, nN, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (NN => {
          this.lampLight.onChairClosed(), AN(NN)
        }), mN), this.reachLog = new Xt(YN, nN, (() => {
          this.beforePanelOpen(this.reachLog)
        }), AN, WN), this.passage = new rt(GN, nN, (() => {
          this.beforePanelOpen(this.passage)
        }), AN), this.tideCharts = new It(sN, nN, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), AN), this.regulars = new lt(cN, nN, (() => {
          this.beforePanelOpen(this.regulars)
        }), (NN => {
          this.regulars.takeReturnToReachLog() && !NN && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), AN(NN)
        })), this.hiddenWaters = new Pt(oN), this.dialogue = new mt(yN, nN, (() => {
          this.beforePanelOpen(this.dialogue)
        }), AN, qN), this.autographs = new nO(CN, (() => {
          this.beforePanelOpen(this.autographs)
        }), AN), this.mailbox = new Ce(jN, (() => MN() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), SN), this.quests.translateWithIcons = null !== eN && void 0 !== eN ? eN : null, this.skills.onLevelUp = NN => {
          this.quests.notify(NN)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new xn(this.map, this.quests, this.compass, nN)
      }
      getHudSnapshot() {
        const NN = this.hudSnapshot,
          nN = this.dailyReward.getHeldCoins();
        return null === NN || nN <= 0 || !("hudPurseCoins" in NN) ? NN : {
          ...NN,
          hudPurseCoins: Math.max(0, NN.hudPurseCoins - nN)
        }
      }
      receiveHud(NN) {
        this.hudSnapshot = NN, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(NN) {
        this.setMenuOpen(!0);
        const nN = NN === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = NN;
        for (const eN of this.panels) eN === NN || nN && eN === this.reachLog || eN.close();
        this.openingPanel = null
      }
      setTranslator(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nN => this.resolveItemName(nN, NN);
        this.quests.translateWithIcons = null !== eN && void 0 !== eN ? eN : null, this.navigation.setTranslator(NN, nN), this.lampLight.setTranslator(NN, nN), this.mailbox.setItemName(tN);
        for (const ON of this.panels) ON.setTranslator(NN, nN, tN)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const NN of this.panels) NN.dispose()
      }
    }
    var uO = eN(1354),
      KO = eN.n(uO),
      HO = eN(21),
      FO = eN(40798),
      fO = eN(5874),
      rO = eN(2573),
      dO = eN(2386),
      LO = eN(37474),
      BO = eN(1441),
      jO = eN(1791),
      TO = eN(1521);

    function hO(NN) {
      let {
        controller: nN,
        minimap: eN,
        children: tN
      } = NN;
      const ON = (0, jO.f)(eO, nN.getHudSnapshot()),
        [VN, uN] = (0, wN.useState)(nN.skills.getSnapshot().overallLevel);
      (0, jO.e)(an, (NN => {
        uN(NN.overallLevel)
      }));
      const KN = (0, wN.useRef)(null);
      (0, jO.e)(Ge, (NN => {
        ! function(NN, nN) {
          if (null === NN || "function" !== typeof NN.animate) return;
          const eN = nN ? 1.35 : 1.15;
          NN.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${eN})`
          }, {
            transform: "scale(1)"
          }], {
            duration: nN ? 320 : 160,
            easing: "ease-out"
          }), NN.classList.toggle("Receiving", !nN), nN && (NN.classList.remove("Shine"), NN.offsetWidth, NN.classList.add("Shine"))
        }(KN.current, NN)
      }));
      const {
        t: HN
      } = (0, BO.D)(), {
        isTouchScreen: FN
      } = (0, HO.s)(["isTouchScreen"]), [fN, rN] = (0, wN.useState)(null);
      return (0, fO.l)(fN, ".SkyblockRightHud"), null !== ON || eN ? (0, TO.jsx)(FO.g, {
        placement: "topRight",
        children: (0, TO.jsxs)("div", {
          className: KO()("SkyblockRightHud", {
            TouchScreen: FN
          }),
          children: [eN, null !== ON && (0, TO.jsxs)("div", {
            ref: rN,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in ON ? (0, TO.jsx)("div", {
              className: "SkyblockHudHelp",
              children: ON.hudHelpText
            }) : (0, TO.jsxs)(TO.Fragment, {
              children: [(0, TO.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, TO.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, TO.jsx)("strong", {
                    style: {
                      color: dN.S.cyanUiText
                    },
                    children: HN(ON.hudZoneNameKey)
                  }), null !== VN && (0, TO.jsx)("span", {
                    style: {
                      color: dN.S.goldUiText
                    },
                    children: HN("skyblockGame:level", {
                      level: (0, LO.e)(VN)
                    })
                  })]
                }), (0, TO.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: KN,
                  children: [(0, TO.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, TO.jsx)(rO.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, LO.e)(ON.hudPurseCoins)]
                })]
              }), ON.hudClockText.length > 0 && (0, TO.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, TO.jsx)(dO.b, {
                  text: ON.hudClockText
                })
              })]
            }), tN, "hudZoneNameKey" in ON && (0, TO.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var RO = eN(42837);

    function XO(NN) {
      let {
        controller: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)();
      return (0, TO.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: nN.display.mountPlayer,
        title: eN("skyblockGame:mapYouAreHere"),
        children: (0, TO.jsx)(RO.d, {
          icon: "player"
        })
      })
    }
    const YO = eN(42843),
      gO = Object.fromEntries(YO.keys().map((NN => [NN.replace(/^\.\/(.*)\.png$/, "$1"), YO(NN)])));

    function JO(NN, nN) {
      var eN;
      return null !== (eN = gO[NN]) && void 0 !== eN ? eN : gO[nN]
    }

    function iO(NN) {
      let {
        imageKey: nN,
        fallbackImageKey: eN,
        geometryKey: tN,
        alt: ON,
        className: VN
      } = NN;
      const [uN, KN] = (0, wN.useState)((() => function(NN, nN) {
        return [{
          id: 0,
          imageKey: NN,
          geometryKey: nN,
          phase: "shown"
        }]
      }(nN, tN))), HN = function(NN, nN, eN) {
        const tN = NN[NN.length - 1];
        if (tN.imageKey === nN && tN.geometryKey === eN) return NN;
        const ON = {
          id: tN.id + 1,
          imageKey: nN,
          geometryKey: eN,
          phase: "entering"
        };
        return tN.geometryKey === eN ? [{
          ...tN,
          phase: "leaving"
        }, ON] : [ON]
      }(uN, nN, tN);
      return HN !== uN && KN(HN), (0, TO.jsx)(TO.Fragment, {
        children: HN.map((NN => (0, TO.jsx)("img", {
          className: KO()("SkyblockMapTerrainImage", VN, {
            Entering: "entering" === NN.phase,
            Leaving: "leaving" === NN.phase
          }),
          src: JO(NN.imageKey, eN),
          alt: "leaving" === NN.phase ? "" : ON,
          onAnimationEnd: () => {
            KN((nN => function(NN, nN) {
              return NN.flatMap((NN => NN.id !== nN ? [NN] : "leaving" === NN.phase ? [] : [{
                ...NN,
                phase: "shown"
              }]))
            }(nN, NN.id)))
          }
        }, NN.id)))
      })
    }
    var wO = eN(6488),
      ZO = eN(1797);

    function bO(NN) {
      if ("Tab" !== NN.key) return;
      const nN = Array.from(NN.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        eN = nN.indexOf(document.activeElement);
      var tN;
      if (NN.shiftKey && eN <= 0) NN.preventDefault(), null === (tN = nN.at(-1)) || void 0 === tN || tN.focus();
      else if (!NN.shiftKey && (-1 === eN || eN === nN.length - 1)) {
        var ON;
        NN.preventDefault(), null === (ON = nN[0]) || void 0 === ON || ON.focus()
      }
    }

    function GO() {
      const NN = (0, wN.useRef)(null);
      return (0, wN.useCallback)((nN => {
        var eN;
        nN ? (NN.current = document.activeElement, nN.focus()) : null === (eN = NN.current) || void 0 === eN || eN.focus()
      }), [])
    }

    function sO(NN) {
      let {
        percent: nN,
        label: eN,
        levelUpToken: tN,
        colour: ON
      } = NN;
      return (0, TO.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": eN,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": nN,
        "aria-valuetext": eN,
        children: [(0, TO.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${nN/100})`
          }
        }), null !== tN && void 0 !== tN && (0, TO.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": ON
          }
        }, tN)]
      })
    }

    function cO(NN) {
      let {
        mount: nN
      } = NN;
      return (0, TO.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: nN,
        hidden: !0,
        children: (0, TO.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, TO.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, TO.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function oO(NN, nN, eN, tN) {
      (0, wN.useLayoutEffect)((() => {
        const ON = NN.current;
        if (!eN || null === nN || void 0 === nN || !nN.local || !ON) return;
        const VN = Array.from(ON.querySelectorAll(".SkyblockMapNode")),
          uN = [...nN.points, ...nN.portals],
          KN = () => {
            const NN = ON.clientWidth,
              eN = ON.clientHeight,
              KN = VN.map(((ON, VN) => {
                const KN = uN[VN];
                return {
                  id: KN.id,
                  portal: VN >= nN.points.length,
                  x: KN.position[0] * NN / 100,
                  y: KN.position[1] * eN / 100,
                  width: ON.offsetWidth / tN,
                  height: ON.offsetHeight / tN
                }
              })),
              HN = new Map(uN.map(((NN, nN) => [NN.id, VN[nN]])));
            for (const nN of function(NN, nN, eN) {
                const tN = [],
                  ON = [...NN].sort(((NN, nN) => Number(nN.portal) - Number(NN.portal) || NN.id.localeCompare(nN.id)));
                for (const VN of ON) {
                  const NN = NN => Math.max(VN.width / 2, Math.min(nN - VN.width / 2, NN)),
                    ON = NN => Math.max(VN.height / 2, Math.min(eN - VN.height / 2, NN)),
                    uN = [NN(VN.x)],
                    KN = [ON(VN.y)];
                  for (const nN of tN) uN.push(NN(nN.x - (nN.width + VN.width) / 2 - 4), NN(nN.x + (nN.width + VN.width) / 2 + 4)), KN.push(ON(nN.y - (nN.height + VN.height) / 2 - 4), ON(nN.y + (nN.height + VN.height) / 2 + 4));
                  let HN = {
                      ...VN,
                      x: uN[0],
                      y: KN[0]
                    },
                    FN = 1 / 0,
                    fN = 1 / 0;
                  for (const nN of new Set(uN))
                    for (const NN of new Set(KN)) {
                      let eN = 0;
                      for (const uN of tN) eN += Math.max(0, (VN.width + uN.width) / 2 + 4 - Math.abs(nN - uN.x)) * Math.max(0, (VN.height + uN.height) / 2 + 4 - Math.abs(NN - uN.y));
                      const ON = (nN - VN.x) ** 2 + (NN - VN.y) ** 2;
                      (eN < FN || eN === FN && ON < fN) && (HN = {
                        ...VN,
                        x: nN,
                        y: NN
                      }, FN = eN, fN = ON)
                    }
                  tN.push(HN)
                }
                return tN
              }(KN, NN, eN)) {
              const NN = HN.get(nN.id);
              NN.style.left = `${nN.x}px`, NN.style.top = `${nN.y}px`
            }
          };
        KN();
        const HN = new ResizeObserver(KN);
        HN.observe(ON);
        for (const NN of VN) HN.observe(NN);
        return () => {
          HN.disconnect()
        }
      }), [NN, nN, eN, tN])
    }
    var yO = eN(42934),
      CO = eN(42948);

    function MO(NN) {
      var nN, eN, tN, ON;
      let {
        controller: VN,
        navigation: uN
      } = NN;
      const KN = (0, jO.f)(fN, VN.getSnapshot()),
        {
          t: HN
        } = (0, BO.D)(),
        FN = GO(),
        rN = KN.presentation,
        dN = (0, wN.useRef)(null),
        LN = (0, wN.useRef)(null),
        BN = Boolean(KN.open && (null === rN || void 0 === rN ? void 0 : rN.local) && rN.background),
        jN = (0, yO.c)(dN, BN, `${KN.open}|${KN.tab}|${null===rN||void 0===rN||null===(nN=rN.background)||void 0===nN?void 0:nN.geometryKey}`, null !== (eN = null === rN || void 0 === rN || null === (tN = rN.background) || void 0 === tN ? void 0 : tN.ratio) && void 0 !== eN ? eN : 2);
      if (oO(LN, rN, KN.open, jN.view.zoom), !rN || !KN.open) return null;
      const TN = rN.local ? rN.background : null,
        hN = {
          "--map-ratio": String(null !== (ON = null === TN || void 0 === TN ? void 0 : TN.ratio) && void 0 !== ON ? ON : 2),
          backgroundColor: null === TN || void 0 === TN ? void 0 : TN.colour
        },
        RN = {
          "--map-zoom": String(jN.view.zoom),
          transform: `translate(${100*jN.view.x}%, ${100*jN.view.y}%) scale(${jN.view.zoom})`
        };
      return (0, TO.jsx)(wO.c, {
        show: KN.open,
        close: VN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: FN,
          onKeyDown: bO,
          children: [(0, TO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TO.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, TO.jsx)("h2", {
                id: "skyblockMapTitle",
                children: HN("skyblockGame:map")
              }), rN.minimap && (0, TO.jsx)("p", {
                children: rN.minimap.caption
              })]
            }), (0, TO.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((NN => (0, TO.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": NN === KN.tab ? "true" : void 0,
                className: KO()({
                  Selected: NN === KN.tab
                }),
                "aria-pressed": NN === KN.tab,
                onClick: () => {
                  VN.selectTab(NN)
                },
                children: HN("local" === NN ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, NN)))
            }), (0, TO.jsx)(ZO.i, {
              padIgnore: !0,
              onClick: VN.dismiss
            })]
          }), (0, TO.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, TO.jsxs)("div", {
              ref: dN,
              className: KO()("SkyblockMapCanvas", {
                Local: rN.local,
                Overview: !rN.local,
                Zoomed: jN.view.zoom > 1
              }),
              style: hN,
              children: [(0, TO.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: BN ? RN : void 0,
                children: (0, TO.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: LN,
                  children: [TN && (0, TO.jsx)(iO, {
                    className: "SkyblockMapTerrain",
                    imageKey: TN.imageKey,
                    fallbackImageKey: TN.fallbackImageKey,
                    geometryKey: TN.geometryKey,
                    alt: TN.label
                  }), rN.local && (0, TO.jsx)(cO, {
                    mount: uN.display.mountMapSearchArea
                  }), !rN.local && (0, TO.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: rN.connections.map((NN => (0, TO.jsx)("line", {
                      className: KO()({
                        Explored: NN.explored
                      }),
                      x1: NN.start[0],
                      y1: NN.start[1],
                      x2: NN.end[0],
                      y2: NN.end[1]
                    }, NN.id)))
                  }), rN.points.map((NN => {
                    const nN = !rN.local && NN.thumbnail ? gO[NN.thumbnail] : void 0;
                    return (0, TO.jsxs)("div", {
                      className: KO()("SkyblockMapNode", {
                        Current: NN.current
                      }),
                      style: {
                        left: `${NN.position[0]}%`,
                        top: `${NN.position[1]}%`
                      },
                      children: [(0, TO.jsxs)(ZO.f, {
                        className: KO()("SkyblockMapPin", {
                          Unknown: !NN.visited,
                          Current: NN.current
                        }),
                        disabled: KN.pending,
                        onClick: () => {
                          VN.travel(NN.travelKind, NN.travelId)
                        },
                        children: [nN && (0, TO.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: nN,
                          alt: ""
                        }), !nN && (0, TO.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, TO.jsx)(RO.d, {
                            icon: NN.icon
                          })
                        }), (0, TO.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: NN.name
                        })]
                      }), NN.current && (0, TO.jsx)("span", {
                        className: KO()("SkyblockMapHereBadge", {
                          Above: NN.position[1] > 50
                        }),
                        children: HN("skyblockGame:mapYouAreHere")
                      })]
                    }, NN.id)
                  })), rN.portals.map((NN => (0, TO.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${NN.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${NN.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, TO.jsxs)(ZO.f, {
                      className: "SkyblockMapPin",
                      disabled: KN.pending,
                      onClick: () => {
                        VN.travel(NN.travelKind, NN.travelId)
                      },
                      children: [(0, TO.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: NN.colour
                        },
                        "aria-hidden": "true",
                        children: (0, TO.jsx)(RO.d, {
                          icon: NN.icon
                        })
                      }), (0, TO.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: NN.name
                      })]
                    })
                  }, NN.id))), rN.local && (0, TO.jsx)(XO, {
                    controller: uN
                  })]
                })
              }), BN && (0, TO.jsx)(CO.d, {
                zoom: jN,
                zoomInLabel: HN("skyblockGame:mapZoomIn"),
                zoomOutLabel: HN("skyblockGame:mapZoomOut")
              }), (0, TO.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: KN.feedback
              })]
            })
          }), (0, TO.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [rN.progress && (0, TO.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, TO.jsx)("span", {
                children: rN.progress
              }), (0, TO.jsx)(sO, {
                percent: rN.percent,
                label: rN.progress
              })]
            }), rN.noLandmarks && (0, TO.jsx)("span", {
              children: HN("skyblockGame:mapNoLandmarks")
            }), rN.canTravel && (0, TO.jsx)("span", {
              className: "SkyblockMapHint",
              children: HN("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function DO(NN) {
      let {
        view: nN,
        controller: eN,
        navigation: tN
      } = NN;
      const {
        t: ON
      } = (0, BO.D)(), {
        isTouchScreen: VN
      } = (0, HO.s)(["isTouchScreen"]);
      return (0, TO.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": ON("skyblockGame:mapLocal"),
        children: [VN && (0, TO.jsx)(ZO.f, {
          className: "SkyblockMinimapOpen",
          onClick: eN.showLocal,
          children: ON("skyblockGame:map")
        }), (0, TO.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: nN.colour
          },
          children: [(0, TO.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: tN.display.mountTerrain,
            style: {
              width: nN.width,
              height: nN.height
            },
            children: [(0, TO.jsx)(iO, {
              imageKey: nN.imageKey,
              fallbackImageKey: nN.fallbackImageKey,
              geometryKey: nN.geometryKey,
              alt: nN.label
            }), (0, TO.jsx)(cO, {
              mount: tN.display.mountMinimapSearchArea
            }), nN.markers.map((NN => (0, TO.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${NN.position[0]}%`,
                top: `${NN.position[1]}%`,
                color: NN.colour
              },
              title: NN.name,
              children: (0, TO.jsx)(RO.d, {
                icon: NN.icon
              })
            }, NN.id)))]
          }), (0, TO.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: ON("skyblockGame:mapYouAreHere"),
            children: (0, TO.jsx)(RO.d, {
              icon: "player"
            })
          })]
        }), (0, TO.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: nN.caption
        })]
      })
    }

    function pO(NN) {
      let {
        controller: nN
      } = NN;
      return (0, TO.jsxs)("div", {
        className: "SkyblockCompass",
        ref: nN.display.mountCompass,
        children: [(0, TO.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, TO.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, TO.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function vO(NN) {
      let {
        controller: nN,
        surface: eN
      } = NN;
      const {
        t: tN
      } = (0, BO.D)(), ON = (0, jO.f)(an, nN.getSnapshot()), VN = GO();
      return ON.enabled ? (0, TO.jsxs)(TO.Fragment, {
        children: ["hud" === eN && (0, TO.jsx)(FO.g, {
          placement: "statBars",
          children: ON.hud && (0, TO.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": ON.hud.colour
            },
            children: [(0, TO.jsx)(sO, {
              percent: ON.hud.skill.percent,
              label: ON.hud.skill.xp,
              levelUpToken: ON.hud.levelUpToken,
              colour: ON.hud.colour
            }), (0, TO.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, TO.jsxs)("span", {
                children: [ON.hud.skill.label, " \xb7 ", ON.hud.skill.level]
              }), (0, TO.jsx)("span", {
                children: ON.hud.gain
              })]
            })]
          })
        }), "hud" === eN && (0, TO.jsx)(FO.g, {
          children: ON.hud && (0, TO.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, TO.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, TO.jsx)("strong", {
                children: ON.hud.skill.label
              }), (0, TO.jsx)("span", {
                children: ON.hud.gain
              })]
            }), (0, TO.jsx)(sO, {
              percent: ON.hud.skill.percent,
              label: ON.hud.skill.xp,
              levelUpToken: ON.hud.levelUpToken,
              colour: ON.hud.colour
            }), (0, TO.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, TO.jsx)("span", {
                children: ON.hud.skill.level
              }), (0, TO.jsx)("span", {
                children: ON.hud.skill.xp
              })]
            })]
          })
        }), "menu" === eN && (0, TO.jsx)(wO.c, {
          show: ON.open,
          close: nN.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, TO.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: VN,
            onKeyDown: bO,
            children: [(0, TO.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, TO.jsxs)("div", {
                children: [(0, TO.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: tN("skyblockGame:skills")
                }), (0, TO.jsx)("p", {
                  children: tN("skyblockGame:skillsIntro")
                })]
              }), (0, TO.jsx)(ZO.i, {
                padIgnore: !0,
                onClick: nN.dismiss
              })]
            }), (0, TO.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, TO.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: ON.skills.map((NN => (0, TO.jsxs)(ZO.f, {
                  className: KO()("SkyblockSkillCard", {
                    Selected: NN.selected
                  }),
                  ariaPressed: NN.selected,
                  onClick: () => {
                    nN.select(NN.id)
                  },
                  children: [(0, TO.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, TO.jsx)(rO.e, {
                      itemName: NN.icon,
                      amount: 0
                    })
                  }), (0, TO.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, TO.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, TO.jsx)("strong", {
                        children: NN.label
                      }), (0, TO.jsx)("span", {
                        children: NN.level
                      })]
                    }), (0, TO.jsx)(sO, {
                      percent: NN.percent,
                      label: `${NN.label}: ${NN.xp}`
                    }), (0, TO.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: NN.xp
                    })]
                  })]
                }, NN.id)))
              }), ON.detail && (0, TO.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, TO.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, TO.jsx)(rO.e, {
                    itemName: ON.detail.icon,
                    amount: 0
                  })
                }), (0, TO.jsx)("h3", {
                  children: ON.detail.label
                }), (0, TO.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: ON.detail.level
                }), (0, TO.jsx)("p", {
                  children: ON.detail.description
                }), (0, TO.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, TO.jsx)("strong", {
                    children: tN("skyblockGame:currentBenefit")
                  }), (0, TO.jsx)("span", {
                    children: ON.detail.benefit
                  })]
                }), (0, TO.jsx)(sO, {
                  percent: ON.detail.percent,
                  label: ON.detail.xp
                }), (0, TO.jsx)("p", {
                  children: ON.detail.xp
                }), (0, TO.jsx)("h4", {
                  children: tN("skyblockGame:earnXp")
                }), (0, TO.jsx)("ul", {
                  children: ON.detail.sources.map((NN => (0, TO.jsx)("li", {
                    children: NN
                  }, NN)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var IO = eN(1676),
      SO = eN(7265),
      kO = eN(435);

    function UO(NN) {
      let {
        item: nN
      } = NN;
      return (0, TO.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, TO.jsx)(rO.e, {
          itemName: nN,
          amount: 0
        })
      })
    }

    function QO(NN) {
      let {
        name: nN,
        percent: eN,
        progress: tN
      } = NN;
      return (0, TO.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, TO.jsx)(sO, {
          percent: eN,
          label: `${(0,kO.xb)(nN)}: ${tN}`
        }), (0, TO.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: tN
        })]
      })
    }

    function lO(NN) {
      let {
        subquests: nN,
        showDescriptions: eN = !1
      } = NN;
      return (0, TO.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: nN.map((NN => {
          const nN = eN && "completed" === NN.status,
            tN = (0, TO.jsxs)("li", {
              className: KO()("SkyblockQuestStep", NN.status, {
                JustFinished: NN.justFinished,
                JustUnlocked: NN.justUnlocked
              }),
              tabIndex: nN ? 0 : void 0,
              children: [null !== NN.iconItem && (0, TO.jsx)(UO, {
                item: NN.iconItem
              }), null === NN.iconItem && (0, TO.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === NN.status ? "\u2713" : "skipped" === NN.status ? "\u2212" : "\u25cb"
              }), (0, TO.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, TO.jsx)("strong", {
                  children: (0, TO.jsx)(SO.d, {
                    text: NN.name
                  })
                }), eN && !nN && (0, TO.jsx)("span", {
                  children: (0, TO.jsx)(SO.d, {
                    text: NN.description
                  })
                }), null !== NN.barPercent && (0, TO.jsx)(QO, {
                  name: NN.name,
                  percent: NN.barPercent,
                  progress: NN.progress
                }), null === NN.barPercent && !nN && (0, TO.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: NN.statusLabel
                })]
              })]
            }, NN.id);
          return nN ? (0, TO.jsx)(IO.g, {
            delayShow: 200,
            tooltipInner: (0, TO.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, TO.jsx)("span", {
                children: (0, TO.jsx)(SO.d, {
                  text: NN.description
                })
              }), (0, TO.jsx)("strong", {
                children: NN.statusLabel
              })]
            }),
            children: tN
          }, NN.id) : tN
        }))
      })
    }

    function xO(NN) {
      let {
        quest: nN,
        select: eN
      } = NN;
      const {
        t: tN
      } = (0, BO.D)(), ON = nN.focusStep;
      return (0, TO.jsxs)(ZO.f, {
        className: KO()("SkyblockQuestCard", {
          Selected: nN.selected,
          Tracked: nN.tracked
        }),
        onClick: () => {
          eN(nN.id)
        },
        children: [(0, TO.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, TO.jsx)("strong", {
            children: (0, TO.jsx)(SO.d, {
              text: nN.name
            })
          }), nN.tracked && (0, TO.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: tN("skyblockGame:currentQuest")
          })]
        }), ON && (0, TO.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== ON.iconItem && (0, TO.jsx)(UO, {
            item: ON.iconItem
          }), (0, TO.jsx)(QO, {
            name: ON.name,
            percent: ON.barPercent,
            progress: ON.progress
          })]
        }), (0, TO.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: nN.progress
        })]
      })
    }

    function aO(NN) {
      let {
        controller: nN,
        surface: eN
      } = NN;
      const tN = (0, jO.f)(Wn, nN.getSnapshot()),
        {
          t: ON
        } = (0, BO.D)(),
        VN = GO();
      return tN.enabled ? (0, TO.jsxs)(TO.Fragment, {
        children: ["hud" === eN && (0, TO.jsx)(TO.Fragment, {
          children: tN.tracked && (0, TO.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: mn,
            children: (0, TO.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [tN.trackedStepPulse > 0 && (0, TO.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, tN.trackedStepPulse), (0, TO.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: ON("skyblockGame:currentQuest")
              }), (0, TO.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, TO.jsx)("strong", {
                  children: (0, TO.jsx)(SO.d, {
                    text: tN.tracked.name
                  })
                }), null !== tN.tracked.clock && (0, TO.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: tN.tracked.clock
                })]
              }), (0, TO.jsx)(lO, {
                subquests: tN.tracked.subquests
              })]
            })
          })
        }), "menu" === eN && (0, TO.jsx)(wO.c, {
          show: tN.open,
          close: nN.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, TO.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: VN,
            onKeyDown: bO,
            children: [(0, TO.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, TO.jsx)("div", {
                children: (0, TO.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: ON("skyblockGame:quests")
                })
              }), (0, TO.jsx)(ZO.i, {
                padIgnore: !0,
                onClick: nN.dismiss
              })]
            }), (0, TO.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, TO.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, TO.jsx)("h3", {
                  children: ON("skyblockGame:current")
                }), 0 === tN.active.length && (0, TO.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: ON("skyblockGame:noActiveQuests")
                }), tN.active.map((NN => (0, TO.jsx)(xO, {
                  quest: NN,
                  select: nN.select
                }, NN.id))), (0, TO.jsx)("h3", {
                  children: (0, TO.jsxs)("button", {
                    type: "button",
                    className: KO()("SkyblockQuestSectionToggle", {
                      Expanded: tN.completedExpanded
                    }),
                    "aria-expanded": tN.completedExpanded,
                    onClick: nN.toggleCompleted,
                    children: [(0, TO.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), ON("skyblockGame:completed"), (0, TO.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: tN.completed.length
                    })]
                  })
                }), tN.completedExpanded && 0 === tN.completed.length && (0, TO.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: ON("skyblockGame:noCompletedQuests")
                }), tN.completedExpanded && tN.completed.map((NN => (0, TO.jsx)(xO, {
                  quest: NN,
                  select: nN.select
                }, NN.id)))]
              }), tN.detail && (0, TO.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [tN.detail.completed && (0, TO.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: ON("skyblockGame:completedQuest")
                }), (0, TO.jsx)("h3", {
                  children: (0, TO.jsx)(SO.d, {
                    text: tN.detail.name
                  })
                }), (0, TO.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, TO.jsx)(SO.d, {
                    text: tN.detail.description
                  })
                }), (0, TO.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [tN.detail.progress, null !== tN.detail.clock && (0, TO.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: tN.detail.clock
                  })]
                }), (0, TO.jsx)(lO, {
                  subquests: tN.detail.subquests,
                  showDescriptions: !0
                }), tN.detail.tracked && (0, TO.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: tN.detail.trackLabel
                }), !tN.detail.completed && !tN.detail.tracked && (0, TO.jsx)(ZO.m, {
                  onClick: nN.trackSelected,
                  disabled: !tN.detail.canTrack,
                  children: tN.detail.trackLabel
                }), tN.detail.canViewDialogue && (0, TO.jsx)(ZO.f, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: nN.viewDialogue,
                  children: ON("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var PO = eN(1709),
      EO = eN(4543);

    function mO(NN, nN, eN, tN, ON) {
      const VN = NN => "linear" === ON ? NN : {
          Vt: ON,
          point: NN
        },
        uN = {};
      for (const [KN, HN] of tN)
        for (const [nN, eN] of Object.entries(NN(KN, HN, VN))) uN[nN] ??= {
          timeline: []
        }, uN[nN].timeline.push(eN);
      return {
        Nt: nN,
        loop: eN,
        et: uN
      }
    }
    const WO = .547,
      zO = .022,
      qO = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      AO = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function NV(NN, nN, eN) {
      const {
        drop: tN = 0,
        shift: ON = 0,
        torso: VN = 0,
        nod: uN = 0,
        tilt: KN = 0,
        legs: HN = [0, 0],
        arms: FN = 0,
        spread: fN = 0
      } = nN, rN = WO * Math.cos(VN) - zO * Math.sin(VN), dN = WO * Math.sin(VN) + zO * Math.cos(VN), LN = eN([0, -tN, ON]);
      return {
        LowerBody: {
          timeFraction: NN,
          position: LN,
          rotation: eN([0, 0, 0])
        },
        UpperBody: {
          timeFraction: NN,
          position: LN,
          rotation: eN([VN, 0, KN])
        },
        HeadMesh: {
          timeFraction: NN,
          position: eN([0, rN - WO - tN, dN - zO + ON]),
          rotation: eN([VN + uN, 0, KN])
        },
        LegLeftMesh: {
          timeFraction: NN,
          rotation: eN([HN[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: NN,
          rotation: eN([HN[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: NN,
          rotation: eN([FN, 0, fN])
        },
        ArmRightMesh: {
          timeFraction: NN,
          rotation: eN([FN, 0, -fN])
        }
      }
    }

    function nV(NN, nN, eN) {
      return mO(NV, NN, nN, eN, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function eV(NN) {
      return "number" === typeof NN ? [NN, NN] : NN
    }

    function tV(NN, nN, eN) {
      const {
        rise: tN = 0,
        shift: ON = 0,
        torso: VN = 0,
        twist: uN = 0,
        tilt: KN = 0,
        nod: HN = 0,
        cock: FN = 0,
        arms: fN = 0,
        spread: rN = 0
      } = nN, [dN, LN] = eV(fN), [BN, jN] = eV(rN);
      return {
        TorsoNode: {
          timeFraction: NN,
          position: eN([0, tN, ON]),
          rotation: eN([VN, uN, KN])
        },
        HeadMesh: {
          timeFraction: NN,
          rotation: eN([HN, 0, FN])
        },
        ArmLeftMesh: {
          timeFraction: NN,
          rotation: eN([dN, 0, BN])
        },
        ArmRightMesh: {
          timeFraction: NN,
          rotation: eN([LN, 0, -jN])
        }
      }
    }
    const OV = [1.0625, -1, 0];

    function VV(NN) {
      return "number" === typeof NN ? [NN, NN] : NN
    }

    function uV(NN, nN, eN) {
      const {
        drop: tN = 0,
        shift: ON = 0,
        torso: VN = 0,
        tilt: uN = 0,
        nod: KN = 0,
        cock: HN = 0,
        legs: FN = [0, 0],
        arms: fN = 0,
        spread: rN = 0
      } = nN, [dN, LN] = VV(fN), [BN, jN] = VV(rN), TN = -VN, hN = -uN, [RN, XN, YN] = function(NN, nN) {
        const [eN, tN, ON] = [-OV[0], OV[1], -OV[2]], VN = eN * Math.cos(nN) - tN * Math.sin(nN), uN = eN * Math.sin(nN) + tN * Math.cos(nN);
        return [VN - eN, -(uN * Math.cos(NN) - ON * Math.sin(NN) - tN), uN * Math.sin(NN) + ON * Math.cos(NN) - ON]
      }(TN, hN), gN = eN([0, -tN, ON]);
      return {
        TorsoNode: {
          timeFraction: NN,
          position: eN([RN, XN - tN, YN + ON]),
          rotation: eN([TN, 0, hN])
        },
        HeadMesh: {
          timeFraction: NN,
          rotation: eN([-KN, 0, -HN])
        },
        ArmLeftMesh: {
          timeFraction: NN,
          rotation: eN([-dN, 0, -BN])
        },
        ArmRightMesh: {
          timeFraction: NN,
          rotation: eN([-LN, 0, jN])
        },
        LegLeftMesh: {
          timeFraction: NN,
          position: gN,
          rotation: eN([-FN[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: NN,
          position: gN,
          rotation: eN([-FN[1], 0, 0])
        }
      }
    }
    var KV = eN(40475),
      HV = eN(42688),
      FV = eN(40467);

    function fV(NN, nN, eN) {
      var tN, ON;
      const VN = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return NN + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - NN) * eN
        },
        [uN, KN] = null !== (tN = NN.legs) && void 0 !== tN ? tN : [0, 0],
        [HN, FN] = null !== (ON = nN.legs) && void 0 !== ON ? ON : [0, 0];
      return {
        drop: VN(NN.drop, nN.drop),
        shift: VN(NN.shift, nN.shift),
        torso: VN(NN.torso, nN.torso),
        nod: VN(NN.nod, nN.nod),
        tilt: VN(NN.tilt, nN.tilt),
        legs: [VN(uN, HN), VN(KN, FN)],
        arms: VN(NN.arms, nN.arms),
        spread: VN(NN.spread, nN.spread)
      }
    }
    const rV = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      dV = nV(4400, !0, [
        [0, rV],
        [.16, {
          ...rV,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, rV],
        [.44, {
          ...rV,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, fV(rV, qO, .7)],
        [.66, fV(rV, qO, .78)],
        [.74, fV(rV, AO, .65)],
        [.86, {
          ...rV,
          drop: .14
        }],
        [1, rV]
      ], "catmull-rom-spline"),
      LV = {
        ...rV,
        drop: .14,
        torso: .3,
        spread: .4
      },
      BV = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      jV = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      TV = {
        caveGolem: dV,
        magmaGolem: nV(3600, !0, [
          [0, LV],
          [.12, {
            ...LV,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...LV,
            tilt: -.08
          }],
          [.4, {
            ...LV,
            tilt: .06,
            drop: .11
          }],
          [.52, fV(LV, qO, .9)],
          [.62, fV(LV, AO, .8)],
          [.7, fV(LV, AO, .45)],
          [.78, fV(LV, AO, .85)],
          [.9, {
            ...LV,
            drop: .17
          }],
          [1, LV]
        ], "catmull-rom-spline"),
        frostWraith: function(NN, nN, eN) {
          return mO(tV, NN, nN, eN, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, BV],
          [.14, {
            ...BV,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...BV,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...BV,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...BV,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...BV,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...BV,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...BV,
            rise: .16,
            tilt: -.04
          }],
          [1, BV]
        ], "catmull-rom-spline"),
        tikiTerror: function(NN, nN, eN) {
          return mO(uV, NN, nN, eN, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, jV],
          [.16, {
            ...jV,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, jV],
          [.44, {
            ...jV,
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
            ...jV,
            drop: .1
          }],
          [1, jV]
        ], "catmull-rom-spline")
      },
      hV = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      RV = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      XV = Object.fromEntries(Object.entries(TV).map((NN => {
        let [nN, eN] = NN;
        return [nN, (0, FV.d)((0, KV.d)(eN), nN)]
      })));

    function YV(NN) {
      const nN = function(NN) {
        var nN;
        const eN = (0, HV.f)(NN).poseRig;
        return null !== (nN = RV[NN]) && void 0 !== nN ? nN : void 0 === eN ? null : hV[eN]
      }(NN);
      return null === nN ? null : XV[nN]
    }

    function gV(NN) {
      return {
        "--difficulty-colour": NN
      }
    }
    const JV = (0, wN.lazy)((() => (0, EO.c)(eN.e(256).then((() => eN(57786))), (NN => NN.MobPreview))));

    function iV(NN) {
      var nN, eN, tN;
      let {
        picker: ON,
        controller: VN
      } = NN;
      const {
        t: uN
      } = (0, BO.D)(), KN = GO(), {
        page: HN
      } = ON;
      return (0, TO.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: KN,
        onKeyDown: NN => {
          "ArrowLeft" === NN.key ? (NN.preventDefault(), NN.stopPropagation(), VN.previous()) : "ArrowRight" === NN.key ? (NN.preventDefault(), NN.stopPropagation(), VN.next()) : bO(NN)
        },
        style: gV(HN.colour),
        children: [(0, TO.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, TO.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: ON.dungeonName
          }), (0, TO.jsx)(ZO.i, {
            padIgnore: !0,
            onClick: VN.dismiss
          })]
        }), (0, TO.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, TO.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, TO.jsx)(ZO.f, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !ON.canPrevious,
              onClick: VN.previous,
              children: (0, TO.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, TO.jsx)(PO.d, {
                  name: "angle-up"
                })
              })
            }), (0, TO.jsxs)("div", {
              className: KO()("SkyblockBossPickerBoss", {
                Locked: !HN.unlocked
              }),
              children: [null !== HN.bossMobType && (0, TO.jsx)(wN.Suspense, {
                fallback: (0, TO.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, TO.jsx)(JV, {
                  className: "SkyblockBossPickerModel",
                  mobType: HN.bossMobType,
                  variation: HN.bossMobVariation,
                  animation: null !== (nN = YV(HN.bossMobType)) && void 0 !== nN ? nN : void 0
                })
              }), null === HN.bossMobType && (0, TO.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, TO.jsx)(ZO.f, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !ON.canNext,
              onClick: VN.next,
              children: (0, TO.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, TO.jsx)(PO.d, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, TO.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, TO.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [HN.beaten && (0, TO.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), HN.label]
            }), (0, TO.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (eN = HN.bossName) && void 0 !== eN ? eN : "???"
            }), (0, TO.jsxs)("span", {
              className: KO()("SkyblockBossPickerRecord", {
                Locked: null !== HN.lockedHint
              }),
              children: [null !== HN.lockedHintHighlight && (0, TO.jsxs)(TO.Fragment, {
                children: [HN.lockedHintHighlight.before, (0, TO.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: gV(HN.lockedHintHighlight.colour),
                  children: [null !== HN.lockedHintHighlight.icon && (0, TO.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, TO.jsx)(rO.e, {
                      itemName: HN.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), HN.lockedHintHighlight.name]
                }), HN.lockedHintHighlight.after]
              }), null === HN.lockedHintHighlight && (null !== (tN = HN.lockedHint) && void 0 !== tN ? tN : HN.summary)]
            })]
          }), (0, TO.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: ON.pages.map((NN => (0, TO.jsx)("span", {
              className: KO()("SkyblockBossPickerDot", {
                Current: NN.current,
                Locked: !NN.unlocked
              }),
              style: gV(NN.colour)
            }, NN.difficulty)))
          }), (0, TO.jsx)(ZO.t, {
            className: "SkyblockBossPickerFight",
            disabled: !HN.unlocked,
            onClick: VN.enter,
            children: uN("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function wV(NN) {
      let {
        dungeon: nN,
        select: eN
      } = NN;
      return (0, TO.jsxs)(ZO.f, {
        className: KO()("SkyblockDungeonCard", {
          Selected: nN.selected
        }),
        onClick: () => {
          eN(nN.id)
        },
        children: [(0, TO.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, TO.jsx)("strong", {
            children: nN.name
          }), (0, TO.jsx)("span", {
            children: nN.beatenSummary
          })]
        }), (0, TO.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: nN.difficulties.map((NN => (0, TO.jsxs)("span", {
            className: KO()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: NN.beaten
            }),
            style: gV(NN.colour),
            title: NN.summary,
            children: [NN.beaten && (0, TO.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), NN.label]
          }, NN.difficulty)))
        })]
      })
    }

    function ZV(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(Ne, nN.getSnapshot()),
        {
          t: tN
        } = (0, BO.D)(),
        ON = GO();
      return eN.enabled ? (0, TO.jsxs)(wO.c, {
        show: eN.open,
        close: nN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [eN.picker && (0, TO.jsx)(iV, {
          picker: eN.picker,
          controller: nN
        }), !eN.picker && (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: ON,
          onKeyDown: bO,
          children: [(0, TO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: tN("skyblockGame:dungeons")
              }), (0, TO.jsx)("p", {
                children: tN("skyblockGame:dungeonsIntro")
              })]
            }), (0, TO.jsx)(ZO.i, {
              padIgnore: !0,
              onClick: nN.dismiss
            })]
          }), (0, TO.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, TO.jsx)("div", {
              className: "SkyblockDungeonList",
              children: eN.dungeons.map((NN => (0, TO.jsx)(wV, {
                dungeon: NN,
                select: nN.select
              }, NN.id)))
            }), eN.detail && (0, TO.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, TO.jsx)("h3", {
                children: eN.detail.name
              }), (0, TO.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: eN.detail.difficulties.map((NN => (0, TO.jsxs)("li", {
                  className: KO()("SkyblockDungeonRecord", {
                    Beaten: NN.beaten
                  }),
                  children: [(0, TO.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: gV(NN.colour),
                    children: [NN.beaten && (0, TO.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), NN.label]
                  }), (0, TO.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: NN.summary
                  })]
                }, NN.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function bV(NN) {
      let {
        collection: nN,
        select: eN
      } = NN;
      return (0, TO.jsxs)(ZO.f, {
        className: KO()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: nN.selected,
          Locked: nN.locked
        }),
        ariaPressed: nN.selected,
        onClick: () => {
          eN(nN.id)
        },
        children: [(0, TO.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, TO.jsx)(rO.e, {
            itemName: nN.icon,
            amount: 0
          })
        }), (0, TO.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, TO.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, TO.jsx)("strong", {
              children: nN.name
            }), (0, TO.jsx)("span", {
              children: nN.tier
            })]
          }), (0, TO.jsx)(sO, {
            percent: nN.percent,
            label: `${nN.name}: ${nN.progress}`
          }), (0, TO.jsx)("span", {
            className: "SkyblockSkillXp",
            children: nN.progress
          })]
        })]
      })
    }

    function GV(NN) {
      let {
        collection: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)();
      return (0, TO.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, TO.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, TO.jsx)(rO.e, {
            itemName: nN.icon,
            amount: 0
          })
        }), (0, TO.jsx)("h3", {
          children: nN.name
        }), (0, TO.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: nN.tier
        }), (0, TO.jsx)("p", {
          children: nN.locked ? eN("skyblockGame:collectionLocked") : nN.count
        }), null !== nN.nextReward && (0, TO.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, TO.jsx)("strong", {
            children: eN("skyblockGame:collectionNextReward")
          }), (0, TO.jsx)("span", {
            children: nN.nextReward
          })]
        }), (0, TO.jsx)(sO, {
          percent: nN.percent,
          label: nN.progress
        }), (0, TO.jsx)("p", {
          children: nN.progress
        })]
      })
    }

    function sV(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(ge, nN.getSnapshot()),
        {
          t: tN
        } = (0, BO.D)(),
        ON = GO();
      return eN.enabled ? (0, TO.jsx)(wO.c, {
        show: eN.open,
        close: nN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: ON,
          onKeyDown: bO,
          children: [(0, TO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: tN("skyblockGame:collections")
              }), (0, TO.jsxs)("p", {
                children: [tN("skyblockGame:collectionsIntro"), " ", eN.tiersUnlocked]
              })]
            }), (0, TO.jsx)(ZO.i, {
              padIgnore: !0,
              onClick: nN.dismiss
            })]
          }), (0, TO.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: eN.categories.map((NN => (0, TO.jsxs)(ZO.f, {
              className: KO()("SkyblockCollectionCategory", {
                Selected: NN.selected
              }),
              ariaPressed: NN.selected,
              padTabSelected: NN.selected,
              onClick: () => {
                nN.selectCategory(NN.id)
              },
              children: [(0, TO.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, TO.jsx)(rO.e, {
                  itemName: NN.icon,
                  amount: 0
                })
              }), (0, TO.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, TO.jsx)("strong", {
                  children: NN.label
                }), (0, TO.jsx)("span", {
                  children: NN.tiers
                })]
              })]
            }, NN.id)))
          }), (0, TO.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, TO.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: eN.collections.map((NN => (0, TO.jsx)(bV, {
                collection: NN,
                select: nN.select
              }, NN.id)))
            }), eN.detail && (0, TO.jsx)(GV, {
              collection: eN.detail
            })]
          })]
        })
      }) : null
    }
    const cV = ["completed", "active", "available", "locked"],
      oV = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function yV(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(Me, nN.getSnapshot()),
        {
          t: tN
        } = (0, BO.D)(),
        ON = GO();
      return eN.enabled ? (0, TO.jsx)(wO.c, {
        show: eN.open,
        close: nN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: ON,
          onKeyDown: bO,
          children: [(0, TO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: tN("skyblockDevQuests:title")
              }), (0, TO.jsx)("p", {
                children: tN("skyblockDevQuests:intro")
              })]
            }), (0, TO.jsx)(ZO.i, {
              onClick: nN.dismiss
            })]
          }), (0, TO.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [cV.map((NN => (0, TO.jsx)("span", {
              className: KO()("SkyblockQuestGraphLegendState", NN),
              children: tN(`skyblockDevQuests:state_${NN}`)
            }, NN))), oV.map((NN => (0, TO.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, TO.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, TO.jsx)("line", {
                  className: KO()("SkyblockQuestGraphEdge", NN),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), tN(`skyblockDevQuests:edge_${NN}`)]
            }, NN)))]
          }), (0, TO.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, TO.jsxs)("div", {
              className: KO()("SkyblockQuestGraphCanvas", {
                Planning: eN.planning
              }),
              style: {
                width: eN.width,
                height: eN.height
              },
              children: [(0, TO.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: eN.width,
                height: eN.height,
                "aria-hidden": "true",
                children: [(0, TO.jsx)("defs", {
                  children: (0, TO.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, TO.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), eN.edges.map((NN => (0, TO.jsx)("path", {
                  className: KO()("SkyblockQuestGraphEdge", NN.kind, {
                    InPlan: NN.inPlan
                  }),
                  d: NN.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, NN.key)))]
              }), eN.nodes.map((NN => (0, TO.jsxs)("button", {
                type: "button",
                className: KO()("SkyblockQuestGraphNode", NN.state, {
                  InPlan: NN.inPlan,
                  Hovered: NN.hovered
                }),
                style: {
                  left: NN.left,
                  top: NN.top,
                  width: 190,
                  height: 52
                },
                title: NN.id,
                onMouseEnter: () => {
                  nN.hover(NN.id)
                },
                onMouseLeave: () => {
                  nN.hover(null)
                },
                onFocus: () => {
                  nN.hover(NN.id)
                },
                onBlur: () => {
                  nN.hover(null)
                },
                onClick: () => {
                  nN.jump(NN.id)
                },
                children: [(0, TO.jsx)("strong", {
                  children: NN.name
                }), (0, TO.jsx)("span", {
                  children: NN.detail
                })]
              }, NN.id)))]
            })
          })]
        })
      }) : null
    }
    const CV = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      MV = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${Ee}ms`,
        "--forge-duration": "2150ms"
      },
      DV = Array.from({
        length: 18
      }, ((NN, nN) => ({
        "--ember-left": `${(4+92*(.618034*nN%1)).toFixed(1)}%`,
        "--ember-size": 3 + nN % 3 * 2 + "px",
        "--ember-drift": 14 * (nN % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*nN%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*nN%8).toFixed(2)}s`
      })));

    function pV(NN) {
      if (NN.style.removeProperty("--part-size"), null === NN.parentElement || "wrap" === getComputedStyle(NN.parentElement).flexWrap) return;
      const nN = [...NN.children],
        eN = getComputedStyle(NN),
        tN = parseFloat(eN.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        ON = (NN.clientHeight - parseFloat(eN.rowGap) * (nN.length - 1)) / nN.length,
        VN = nN.map((NN => {
          const nN = getComputedStyle(NN),
            eN = NN.querySelector("h3"),
            VN = NN.querySelector(".SkyblockForgeParts");
          if (null === eN || null === VN) return tN;
          const uN = ON - parseFloat(nN.paddingTop) - parseFloat(nN.paddingBottom) - eN.offsetHeight - parseFloat(getComputedStyle(eN).marginBottom),
            KN = parseFloat(getComputedStyle(VN).columnGap),
            HN = VN.children.length;
          let FN = 0;
          for (let tN = 1; tN <= HN; tN++) {
            const NN = Math.ceil(HN / tN);
            FN = Math.max(FN, Math.min((VN.clientWidth - KN * (tN - 1)) / tN, (uN - KN * (NN - 1)) / NN))
          }
          return FN
        }));
      NN.style.setProperty("--part-size", `${Math.floor(Math.max(tN,Math.min(...VN)))}px`)
    }

    function vV(NN) {
      var nN, eN, tN, ON, VN;
      let {
        controller: uN
      } = NN;
      const KN = (0, jO.f)(nt, uN.getSnapshot()),
        {
          t: HN
        } = (0, BO.D)(),
        FN = GO(),
        fN = function() {
          const NN = (0, wN.useRef)(null),
            nN = (0, wN.useRef)(null);
          return (0, wN.useLayoutEffect)((() => {
            null !== NN.current && pV(NN.current)
          })), (0, wN.useCallback)((eN => {
            var tN;
            null === (tN = nN.current) || void 0 === tN || tN.disconnect(), nN.current = null, NN.current = eN, null !== eN && (nN.current = new ResizeObserver((() => {
              pV(eN)
            })), nN.current.observe(eN))
          }), [])
        }(),
        rN = function(NN) {
          const nN = (0, wN.useRef)(null);
          return (0, wN.useLayoutEffect)((() => {
            const NN = nN.current;
            if (null !== NN) {
              NN.style.removeProperty("font-size");
              for (let nN = 1.7; nN > 1.1 && NN.scrollWidth > NN.clientWidth; nN -= .1) NN.style.fontSize = nN - .1 + "rem"
            }
          }), [NN]), (0, wN.useCallback)((NN => {
            nN.current = NN
          }), [])
        }(null === (nN = KN.preview) || void 0 === nN ? void 0 : nN.name),
        LN = (0, wN.useRef)(null),
        BN = (0, wN.useRef)({}),
        jN = KN.forging,
        TN = null !== (eN = null === jN || void 0 === jN ? void 0 : jN.preview.tier) && void 0 !== eN ? eN : 0,
        hN = null !== (tN = null === jN || void 0 === jN ? void 0 : jN.preview.named) && void 0 !== tN && tN,
        RN = (0, wN.useMemo)((() => {
          return null === jN ? null : {
            flames: (NN = TN, nN = hN, Array.from({
              length: 26 + 6 * NN + (nN ? 20 : 0)
            }, ((NN, nN) => {
              const eN = nN < 6,
                tN = Math.random() * Math.PI * 2,
                ON = eN ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                VN = Math.cos(tN) * ON,
                uN = Math.sin(tN) * ON - 2 - 3 * Math.random(),
                KN = Math.random(),
                [HN, FN, fN] = eN ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : KN < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : KN < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [KN < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": HN,
                "--x0": `${(.15*VN).toFixed(2)}rem`,
                "--y0": `${(.15*uN).toFixed(2)}rem`,
                "--x": `${VN.toFixed(2)}rem`,
                "--y": `${uN.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${FN.toFixed(2)}rem`,
                "--duration": `${Math.round(fN)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: ze(TN, hN)
          };
          var NN, nN
        }), [null === jN || void 0 === jN ? void 0 : jN.id]);
      if (!KN.enabled) return null;
      const XN = KN.preview,
        YN = KN.arriving,
        gN = null !== YN && !YN.sameSword,
        JN = null !== XN && (0, TO.jsx)(rO.e, {
          itemName: XN.baseSword,
          amount: 0,
          enchantmentTier: XN.enchantmentTier
        });
      return (0, TO.jsx)(wO.c, {
        show: KN.open,
        close: uN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: FN,
          onKeyDown: bO,
          children: [(0, TO.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: DV.map(((NN, nN) => (0, TO.jsx)("span", {
              style: NN
            }, nN)))
          }), (0, TO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: HN("skyblockGame:forgeTitle")
              }), (0, TO.jsx)("p", {
                children: HN("skyblockGame:forgeIntro")
              })]
            }), (0, TO.jsx)(ZO.i, {
              onClick: uN.dismiss
            })]
          }), (0, TO.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, TO.jsx)("div", {
              ref: fN,
              className: KO()("SkyblockForgeSlots", {
                Locked: null !== jN
              }),
              children: KN.slots.map((NN => (0, TO.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, TO.jsx)("h3", {
                  children: NN.label
                }), (0, TO.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: NN.parts.map((nN => (0, TO.jsx)("button", {
                    type: "button",
                    className: KO()("SkyblockForgePart", {
                      Selected: nN.selected,
                      Missing: nN.placeholder
                    }),
                    disabled: nN.placeholder,
                    title: nN.placeholder ? HN("skyblockGame:forgePickParts") : nN.itemName,
                    "aria-pressed": nN.selected,
                    onClick: () => {
                      uN.select(NN.kind, nN.material)
                    },
                    children: (0, TO.jsx)(rO.e, {
                      itemName: nN.itemName,
                      amount: nN.owned
                    })
                  }, nN.material)))
                })]
              }, NN.kind)))
            }), (0, TO.jsxs)("div", {
              className: KO()("SkyblockForgeAnvil", {
                Named: null === XN || void 0 === XN ? void 0 : XN.named
              }),
              style: {
                "--tier": null === XN ? "transparent" : dN.Cb[XN.enchantmentTier]
              },
              children: [(0, TO.jsxs)("div", {
                className: KO()("SkyblockForgeAltar", {
                  Forging: null !== jN
                }),
                style: null === jN ? void 0 : MV,
                children: [(0, TO.jsxs)("div", {
                  className: KO()("SkyblockForgeMount", {
                    Arrive: null !== YN
                  }),
                  children: [null === XN && (0, TO.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, TO.jsx)(rO.e, {
                      itemName: KN.unformedSword,
                      amount: 0
                    })
                  }), null !== XN && (0, TO.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== XN && null === jN && (0, TO.jsx)("div", {
                    ref: LN,
                    className: "SkyblockForgeFloat",
                    children: (0, TO.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: JN
                    })
                  }), null !== XN && (0, TO.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: We.map(((NN, nN) => (0, TO.jsx)("span", {
                      className: KO()({
                        Rune: "" !== NN.rune
                      }),
                      style: NN.style,
                      children: NN.rune
                    }, nN)))
                  }), null !== jN && null !== RN && (0, TO.jsxs)(TO.Fragment, {
                    children: [(0, TO.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, TO.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: RN.flames.map(((NN, nN) => (0, TO.jsx)("span", {
                        style: NN
                      }, nN)))
                    }), (0, TO.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: BN.current,
                      children: (0, TO.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: JN
                      })
                    }), (0, TO.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, TO.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (TN >= 4 || hN) && (0, TO.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, TO.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: RN.sparks.map(((NN, nN) => (0, TO.jsx)("span", {
                        style: NN
                      }, nN)))
                    }), (0, TO.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, TO.jsx)("p", {
                  className: KO()("SkyblockForgeStatus", null === (ON = KN.status) || void 0 === ON ? void 0 : ON.tone),
                  children: null === (VN = KN.status) || void 0 === VN ? void 0 : VN.text
                })]
              }), null === XN && (0, TO.jsx)("p", {
                className: KO()("SkyblockForgeName Waiting", {
                  ArriveText: gN
                }),
                children: HN(KN.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== XN && (0, TO.jsx)("h3", {
                ref: rN,
                className: KO()("SkyblockForgeName", {
                  ArriveText: gN
                }),
                title: XN.name,
                children: XN.name
              }), (null === XN || void 0 === XN ? void 0 : XN.named) && (0, TO.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: HN("skyblockGame:forgeSecret")
              }), (0, TO.jsxs)(ZO.t, {
                className: "SkyblockForgeButton",
                disabled: !KN.canForge,
                title: null === XN ? void 0 : HN("skyblockGame:forgeCoalOwned", {
                  owned: String(KN.coalOwned)
                }),
                onClick: () => {
                  BN.current = function(NN) {
                    const nN = null === NN ? "none" : getComputedStyle(NN).transform,
                      eN = new DOMMatrixReadOnly("none" === nN ? void 0 : nN);
                    return {
                      "--settle-y": `${eN.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(eN.b,eN.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(LN.current), Nt(), uN.forge(!(0, Dn.b)())
                },
                children: [HN("skyblockGame:forgeButton"), null !== XN && (0, TO.jsxs)("span", {
                  className: KO()("SkyblockForgeCost", {
                    Short: XN.coalShort
                  }),
                  children: [(0, TO.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, TO.jsx)(rO.e, {
                      itemName: Se.d,
                      amount: 0
                    })
                  }), XN.coalCost]
                })]
              })]
            }), (0, TO.jsxs)("div", {
              className: KO()("SkyblockForgeDetails", {
                Named: null === XN || void 0 === XN ? void 0 : XN.named
              }),
              children: [(0, TO.jsx)("p", {
                className: KO()("SkyblockForgeLore", {
                  ArriveText: gN
                }),
                title: null === XN || void 0 === XN ? void 0 : XN.lore,
                children: null === XN || void 0 === XN ? void 0 : XN.lore
              }), (0, TO.jsxs)("dl", {
                className: KO()("SkyblockForgeStats", {
                  ArriveText: gN
                }),
                children: [null === XN && CV.map((NN => (0, TO.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, TO.jsx)("dt", {
                    children: HN(NN)
                  }), (0, TO.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, NN))), null === XN || void 0 === XN ? void 0 : XN.stats.map((NN => (0, TO.jsxs)("div", {
                  className: KO()("SkyblockForgeStat", {
                    Better: NN.better
                  }),
                  children: [(0, TO.jsx)("dt", {
                    children: NN.label
                  }), (0, TO.jsx)("dd", {
                    children: NN.value
                  })]
                }, NN.label)))]
              }), (0, TO.jsx)("ul", {
                className: KO()("SkyblockForgeEffects", {
                  ArriveText: gN
                }),
                children: null === XN || void 0 === XN ? void 0 : XN.effects.map((NN => (0, TO.jsx)("li", {
                  children: NN
                }, NN)))
              })]
            })]
          })]
        })
      })
    }
    var IV = eN(42952);

    function SV(NN) {
      let {
        itemName: nN,
        amount: eN,
        owned: tN
      } = NN;
      return (0, TO.jsxs)("span", {
        className: KO()("SmugglerPackPrice", {
          Short: eN > tN
        }),
        children: [(0, TO.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, TO.jsx)(rO.e, {
            itemName: nN,
            amount: 0
          })
        }), (0, TO.jsx)("span", {
          children: (0, LO.e)(eN)
        })]
      })
    }

    function kV(NN, nN) {
      return nN.justBought ? NN.justBought : nN.soldOut ? NN.soldOut : NN.buy
    }

    function UV(NN) {
      let {
        keys: nN,
        deal: eN,
        pending: tN,
        boughtCount: ON,
        onBuy: VN
      } = NN;
      const {
        t: uN
      } = (0, BO.D)(), KN = function(NN) {
        return NN.prices.every((NN => {
          let {
            amount: nN,
            owned: eN
          } = NN;
          return nN <= eN
        }))
      }(eN);
      return (0, TO.jsxs)("div", {
        className: KO()("SmugglerPackPocket", {
          Bought: eN.justBought,
          Unaffordable: !KN,
          SoldOut: eN.soldOut && !eN.justBought
        }),
        children: [(0, TO.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, TO.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, TO.jsx)(rO.e, {
            itemName: eN.itemName,
            amount: 0,
            enchantmentTier: eN.enchantmentTier
          }), eN.amount > 1 && (0, TO.jsx)("span", {
            className: "SmugglerPackAmount",
            children: uN(nN.amount, {
              amount: eN.amount
            })
          })]
        }), (0, TO.jsx)("h3", {
          children: eN.displayName
        }), (0, TO.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, TO.jsx)("div", {
            className: "SmugglerPackPrices",
            children: eN.prices.map((NN => (0, TO.jsx)(SV, {
              ...NN
            }, NN.itemName)))
          }), (0, TO.jsx)(ZO.f, {
            className: "SmugglerPackBuy",
            disabled: eN.soldOut || !KN || tN,
            onClick: () => {
              VN(eN.slot)
            },
            children: uN(kV(nN, eN))
          })]
        })]
      }, eN.justBought ? ON : 0)
    }

    function QV(NN) {
      let {
        keys: nN,
        open: eN,
        onDismiss: tN,
        wallet: ON,
        deals: VN,
        rotatesAtMs: uN,
        status: KN,
        pending: HN,
        boughtCount: FN,
        onBuy: fN,
        panelRef: rN,
        onKeyDown: dN
      } = NN;
      const {
        t: LN
      } = (0, BO.D)(), BN = (0, IV.d)(nN, uN, eN);
      return (0, TO.jsx)(wO.c, {
        show: eN,
        close: tN,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, TO.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: rN,
          onKeyDown: dN,
          children: [(0, TO.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, TO.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, TO.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "smugglerPackTitle",
                children: LN(nN.title)
              }), (0, TO.jsx)("p", {
                children: LN(nN.intro)
              })]
            }), (0, TO.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, TO.jsx)("div", {
                className: "SmugglerPackWallet",
                children: ON.map((NN => {
                  let {
                    itemName: nN,
                    amount: eN
                  } = NN;
                  return (0, TO.jsx)(SV, {
                    itemName: nN,
                    amount: eN,
                    owned: eN
                  }, nN)
                }))
              }), (0, TO.jsx)(ZO.i, {
                onClick: tN
              })]
            })]
          }), (0, TO.jsx)("div", {
            className: "SmugglerPackPockets",
            children: VN.map((NN => (0, TO.jsx)(UV, {
              keys: nN,
              deal: NN,
              pending: HN,
              boughtCount: FN,
              onBuy: fN
            }, NN.slot)))
          }), (0, TO.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, TO.jsx)("span", {
              className: "SmugglerPackRotates",
              children: BN
            }), null !== KN && (0, TO.jsx)("span", {
              className: KO()("SmugglerPackStatus", KN.tone),
              children: KN.text
            })]
          })]
        })
      })
    }
    const lV = "Doom Rivet",
      xV = "Doom Crest",
      aV = {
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

    function PV(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(Ot, nN.getSnapshot()),
        tN = GO();
      return eN.enabled ? (0, TO.jsx)(QV, {
        keys: aV,
        open: eN.open,
        onDismiss: nN.dismiss,
        wallet: [{
          itemName: lV,
          amount: eN.rivetsOwned
        }, {
          itemName: xV,
          amount: eN.crestsOwned
        }],
        deals: eN.deals.map((NN => ({
          ...NN,
          prices: [{
            itemName: lV,
            amount: NN.rivets,
            owned: eN.rivetsOwned
          }, {
            itemName: xV,
            amount: NN.crests,
            owned: eN.crestsOwned
          }].filter((NN => {
            let {
              amount: nN
            } = NN;
            return nN > 0
          }))
        }))),
        rotatesAtMs: eN.rotatesAtMs,
        status: eN.status,
        pending: eN.pending,
        boughtCount: eN.boughtCount,
        onBuy: nN.buy,
        panelRef: tN,
        onKeyDown: bO
      }) : null
    }

    function EV(NN) {
      let {
        phase: nN,
        className: eN
      } = NN;
      return (0, TO.jsx)("span", {
        className: KO()("SkyblockMoon", `Moon-${nN}`, eN),
        "aria-hidden": "true"
      })
    }

    function mV(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(Kt, nN.getSnapshot()),
        {
          t: tN
        } = (0, BO.D)();
      return eN.enabled ? (0, TO.jsx)(FO.g, {
        placement: "statBars",
        children: (0, TO.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: KO()("SkyblockPassageChip", eN.open && "Open"),
          "aria-label": tN("skyblockGame:passageChipLabel", {
            phase: eN.phaseName
          }),
          title: tN("skyblockGame:passageChipLabel", {
            phase: eN.phaseName
          }),
          onMouseDown: NN => {
            NN.preventDefault()
          },
          onClick: nN.toggle,
          children: (0, TO.jsx)(EV, {
            phase: eN.phase
          }, eN.phase)
        })
      }) : null
    }

    function WV(NN) {
      let {
        fish: nN
      } = NN;
      return (0, TO.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, TO.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, TO.jsx)(rO.e, {
            itemName: nN.itemName,
            amount: 0
          })
        }), (0, TO.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, TO.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: nN.displayName
          }), (0, TO.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: nN.where
          })]
        })]
      })
    }

    function zV(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(Kt, nN.getSnapshot()),
        {
          t: tN
        } = (0, BO.D)(),
        ON = GO();
      return eN.enabled ? (0, TO.jsx)(wO.c, {
        show: eN.open,
        close: nN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: ON,
          onKeyDown: bO,
          children: [(0, TO.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, TO.jsx)(EV, {
              phase: eN.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: tN("skyblockGame:passageTitle")
              }), (0, TO.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: eN.phaseName
              })]
            }), (0, TO.jsx)(ZO.i, {
              padIgnore: !0,
              onClick: nN.dismiss
            })]
          }), (0, TO.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: tN("skyblockGame:passageIntro")
          }), (0, TO.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, TO.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, TO.jsx)("h3", {
                children: tN("skyblockGame:passageVisiting")
              }), (0, TO.jsx)("ul", {
                className: "SkyblockPassageList",
                children: eN.visitors.map((NN => (0, TO.jsx)(WV, {
                  fish: NN
                }, NN.itemName)))
              })]
            }), (0, TO.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== eN.resting && (0, TO.jsxs)(TO.Fragment, {
                children: [(0, TO.jsx)("h3", {
                  children: tN("skyblockGame:passageResting")
                }), (0, TO.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, TO.jsx)(WV, {
                    fish: eN.resting
                  })
                })]
              }), (0, TO.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, TO.jsx)(EV, {
                  phase: eN.nextPhase
                }), (0, TO.jsx)("span", {
                  children: eN.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function qV() {
      return (0, TO.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((NN => (0, TO.jsx)("i", {
          style: {
            "--sparkle-index": NN
          }
        }, NN)))
      })
    }

    function AV(NN) {
      var nN;
      let {
        charm: eN,
        view: tN,
        controller: ON
      } = NN;
      const {
        t: VN
      } = (0, BO.D)(), uN = tN.shop, KN = (null === (nN = tN.sparkle) || void 0 === nN ? void 0 : nN.id) === eN.id;
      return (0, TO.jsxs)("li", {
        className: KO()("SkyblockLampLightCharm", eN.owned && "Owned", eN.socketed && "Socketed"),
        children: [KN && (0, TO.jsx)(qV, {}, tN.sparkle.count), (0, TO.jsx)("h4", {
          children: eN.name
        }), (0, TO.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: eN.effect
        }), (0, TO.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: eN.lines.map((NN => (0, TO.jsxs)("li", {
            className: KO()("SkyblockLampLightOddsLine", "better" === NN.tone ? "Better" : "worse" === NN.tone ? "Worse" : "Same"),
            children: [(0, TO.jsx)("span", {
              className: "Before",
              children: NN.before
            }), (0, TO.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, TO.jsx)("span", {
              className: "After",
              children: NN.after
            })]
          }, NN.label)))
        }), (0, TO.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: eN.owned ? eN.socketed ? (0, TO.jsxs)(TO.Fragment, {
            children: [(0, TO.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: VN("skyblockGame:lampLightSocketed")
            }), (0, TO.jsx)(ZO.bb, {
              disabled: !tN.canCommand,
              ariaLabel: VN("skyblockGame:lampLightRemoveLabel", {
                charm: eN.name
              }),
              onClick: () => {
                ON.socket(null)
              },
              children: VN("skyblockGame:lampLightRemove")
            })]
          }) : (0, TO.jsx)(ZO.f, {
            disabled: !tN.canCommand || !uN.heldRod,
            ariaLabel: VN("skyblockGame:lampLightSocketLabel", {
              charm: eN.name
            }),
            onClick: () => {
              ON.socket(eN.id)
            },
            children: VN("skyblockGame:lampLightSocket")
          }) : (0, TO.jsx)(ZO.f, {
            disabled: !tN.canCommand || !eN.affordable,
            ariaLabel: VN("skyblockGame:lampLightBuyLabel", {
              item: eN.name,
              cost: eN.cost
            }),
            onClick: () => {
              ON.buy(eN.id)
            },
            children: eN.cost
          })
        })]
      })
    }

    function Nu(NN) {
      var nN;
      let {
        tint: eN,
        view: tN,
        controller: ON
      } = NN;
      const {
        t: VN
      } = (0, BO.D)();
      return (0, TO.jsxs)("li", {
        className: KO()("SkyblockLampLightTint", eN.wearing && "Wearing"),
        style: {
          "--tint-colour": eN.colour
        },
        children: [(null === (nN = tN.sparkle) || void 0 === nN ? void 0 : nN.id) === eN.id && (0, TO.jsx)(qV, {}, tN.sparkle.count), (0, TO.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, TO.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: eN.name
        }), eN.wearing ? (0, TO.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: VN("skyblockGame:lampLightWearing")
        }) : (0, TO.jsx)(ZO.f, {
          disabled: !tN.canCommand || !eN.owned && !eN.affordable,
          ariaLabel: eN.owned ? VN("skyblockGame:lampLightWearLabel", {
            tint: eN.name
          }) : VN("skyblockGame:lampLightBuyLabel", {
            item: eN.name,
            cost: eN.cost
          }),
          onClick: () => {
            eN.owned ? ON.wearTint(eN.id) : ON.buy(eN.id)
          },
          children: eN.owned ? VN("skyblockGame:lampLightWear") : eN.cost
        })]
      })
    }

    function nu(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(Yt, nN.getSnapshot()),
        {
          t: tN
        } = (0, BO.D)(),
        ON = eN.shop;
      return (0, TO.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, TO.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, TO.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: eN.balance
          }), (0, TO.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": eN.releasing,
            className: KO()("SkyblockLampLightSwitch", eN.releasing && "On"),
            disabled: eN.releasing ? "ready" !== eN.status : !eN.canCommand,
            onClick: () => {
              nN.setRelease(!eN.releasing)
            },
            children: [(0, TO.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, TO.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), tN("skyblockGame:lampLightRelease")]
          }), (0, TO.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: tN("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== eN.notice && (0, TO.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: eN.notice
        }), null !== ON && (0, TO.jsxs)(TO.Fragment, {
          children: [(0, TO.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, TO.jsx)("h3", {
              children: tN("skyblockGame:lampLightCharms")
            }), (0, TO.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: ON.oddsFor
            }), (0, TO.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((NN => (0, TO.jsx)("button", {
                type: "button",
                "aria-pressed": eN.situation === NN,
                className: KO()("SkyblockLampLightSituation", eN.situation === NN && "Selected"),
                onClick: () => {
                  nN.setSituation(NN)
                },
                children: tN("open" === NN ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, NN)))
            })]
          }), !ON.heldRod && (0, TO.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: tN("skyblockGame:lampLightHoldRod")
          }), (0, TO.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: ON.charms.map((NN => (0, TO.jsx)(AV, {
              charm: NN,
              view: eN,
              controller: nN
            }, NN.id)))
          }), (0, TO.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, TO.jsx)("h3", {
              children: tN("skyblockGame:lampLightTints")
            })
          }), (0, TO.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, TO.jsxs)("li", {
              className: KO()("SkyblockLampLightTint", "Islands", ON.wearingIslandColours && "Wearing"),
              children: [(0, TO.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, TO.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: tN("skyblockGame:lampLightIslandColours")
              }), ON.wearingIslandColours ? (0, TO.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: tN("skyblockGame:lampLightWearing")
              }) : (0, TO.jsx)(ZO.f, {
                disabled: !eN.canCommand,
                ariaLabel: tN("skyblockGame:lampLightWearLabel", {
                  tint: tN("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  nN.wearTint(null)
                },
                children: tN("skyblockGame:lampLightWear")
              })]
            }), ON.tints.map((NN => (0, TO.jsx)(Nu, {
              tint: NN,
              view: eN,
              controller: nN
            }, NN.id)))]
          })]
        })]
      })
    }

    function eu(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(Yt, nN.getSnapshot()),
        {
          t: tN
        } = (0, BO.D)();
      return eN.releasing ? (0, TO.jsx)(FO.g, {
        children: (0, TO.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            nN.setRelease(!1)
          },
          children: [(0, TO.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, TO.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [tN("skyblockGame:lampLightReleasing"), " \xb7 ", eN.balance]
          }), (0, TO.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: tN("skyblockGame:lampLightKeepCatches")
          }), null !== eN.gained && (0, TO.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: eN.gained.text
          }, eN.gained.count)]
        })
      }) : null
    }

    function tu(NN) {
      let {
        island: nN,
        view: eN,
        aim: tN
      } = NN;
      const {
        t: ON
      } = (0, BO.D)(), VN = nN.featuredFish;
      return (0, TO.jsxs)("li", {
        className: KO()("SkyblockKeepersChairIsland", `Island-${nN.id}`, nN.favoured && "Aimed", !nN.relit && "Dark"),
        children: [(0, TO.jsx)("h3", {
          children: nN.name
        }), nN.relit && null !== VN ? (0, TO.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, TO.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: ON("skyblockGame:keepersChairTideNotice")
          }), (0, TO.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, TO.jsx)(rO.e, {
              itemName: VN.itemName,
              amount: 0
            })
          }), (0, TO.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: VN.displayName
          })]
        }) : (0, TO.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, TO.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: ON("skyblockGame:keepersChairDark")
          })
        }), nN.relit && (nN.favoured ? (0, TO.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: ON("skyblockGame:keepersChairAimed")
        }) : (0, TO.jsx)(ZO.f, {
          className: "SkyblockKeepersChairAim",
          disabled: !eN.canAim,
          ariaLabel: ON("skyblockGame:keepersChairAimLabel", {
            island: nN.name
          }),
          onClick: () => {
            tN(nN.id)
          },
          children: ON("skyblockGame:keepersChairAim")
        }))]
      }, nN.favoured ? eN.aimedCount : 0)
    }

    function Ou(NN) {
      let {
        controller: nN,
        lampLight: eN
      } = NN;
      const tN = (0, jO.f)(dt, nN.getSnapshot()),
        ON = (0, jO.f)(Yt, eN.getSnapshot()),
        [VN, uN] = (0, wN.useState)("lamp"),
        {
          t: KN
        } = (0, BO.D)(),
        HN = GO();
      if (!tN.enabled) return null;
      const FN = "light" === VN && ON.enabled;
      return (0, TO.jsx)(wO.c, {
        show: tN.open,
        close: nN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TO.jsxs)("section", {
          className: KO()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", FN && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: HN,
          onKeyDown: bO,
          children: [(0, TO.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: KN("skyblockGame:keepersChairTitle")
              }), (0, TO.jsx)("p", {
                children: KN(FN ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, TO.jsx)(ZO.i, {
              padIgnore: !0,
              ariaLabel: KN("skyblockGame:keepersChairClose"),
              onClick: nN.dismiss
            })]
          }), ON.enabled && (0, TO.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((NN => (0, TO.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === NN === FN,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === NN === FN ? "true" : void 0,
              className: KO()("SkyblockKeepersChairTab", "light" === NN === FN && "Selected"),
              onClick: () => {
                uN(NN)
              },
              children: [KN("lamp" === NN ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === NN && (0, TO.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: ON.balance
              })]
            }, NN)))
          }), FN ? (0, TO.jsx)(nu, {
            controller: eN
          }) : (0, TO.jsx)(Vu, {
            view: tN,
            controller: nN
          })]
        })
      })
    }

    function Vu(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, BO.D)();
      return (0, TO.jsxs)(TO.Fragment, {
        children: [(0, TO.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: nN.islands.map((NN => (0, TO.jsx)(tu, {
            island: NN,
            view: nN,
            aim: eN.aim
          }, NN.id)))
        }), null !== nN.almanac && (0, TO.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, TO.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: tN("skyblockGame:passageTitle")
          }), (0, TO.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, TO.jsx)(EV, {
              phase: nN.almanac.phase
            }), nN.almanac.phaseName]
          }), (0, TO.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, TO.jsx)(EV, {
              phase: nN.almanac.nextPhase
            }), nN.almanac.next]
          })]
        }), (0, TO.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, TO.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: tN("skyblockGame:keepersChairFavour")
          }), nN.aimed && (0, TO.jsx)(ZO.bb, {
            className: "SkyblockKeepersChairRest",
            disabled: !nN.canAim,
            onClick: () => {
              eN.aim(null)
            },
            children: tN("skyblockGame:keepersChairRest")
          })]
        }), null !== nN.status && (0, TO.jsx)("p", {
          className: KO()("SkyblockKeepersChairStatus", "refused" === nN.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: nN.status.text
        })]
      })
    }

    function uu(NN) {
      let {
        controller: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)(), tN = (0, jO.f)(Bt, nN.getSnapshot());
      if (!tN.enabled) return null;
      const ON = tN.freshCount > 0 ? eN("skyblockGame:reachLogOpenNews", {
        count: tN.freshCount
      }) : eN("skyblockGame:reachLogOpen");
      return (0, TO.jsx)(FO.g, {
        placement: "statBars",
        children: (0, TO.jsxs)("button", {
          type: "button",
          className: KO()("SkyblockReachLogButton", tN.freshCount > 0 && "HasNews", tN.pending && "Pending"),
          "aria-label": ON,
          title: ON,
          onClick: nN.ask,
          children: [tN.news && (0, TO.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${tN.newsToken}`), (0, TO.jsx)("span", {
            className: KO()("SkyblockReachLogIcon", tN.news && "Jump"),
            "aria-hidden": "true",
            children: (0, TO.jsx)(rO.e, {
              itemName: Tt,
              amount: 0
            })
          }, `icon:${tN.newsToken}`), tN.freshCount > 0 && (0, TO.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: tN.freshCount
          })]
        })
      })
    }

    function Ku(NN) {
      let {
        gift: nN
      } = NN;
      return (0, TO.jsx)("li", {
        className: KO()("SkyblockRegularsGift", nN.given && "Given"),
        children: nN.text
      })
    }

    function Hu(NN) {
      let {
        regular: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)();
      return (0, TO.jsxs)("li", {
        className: KO()("SkyblockRegularsCard", nN.tagged ? "Tagged" : "Untagged", nN.resting && "Resting"),
        children: [(0, TO.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, TO.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: nN.fishName,
            children: (0, TO.jsx)(rO.e, {
              itemName: nN.itemName,
              amount: 0
            })
          }), (0, TO.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, TO.jsx)("h3", {
              children: nN.name
            }), (0, TO.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: nN.fishName
            })]
          })]
        }), (0, TO.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: nN.line
        }), (0, TO.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, TO.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: nN.size
          }), nN.tagged && (0, TO.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: nN.resting ? eN("skyblockGame:regularsResting") : nN.meetings
          })]
        }), (0, TO.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: nN.chance
        }), (0, TO.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: nN.gifts.map((NN => (0, TO.jsx)(Ku, {
            gift: NN
          }, NN.text)))
        }), nN.history.length > 0 && (0, TO.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: nN.history.map(((NN, nN) => (0, TO.jsx)("li", {
            children: NN
          }, nN)))
        })]
      })
    }

    function Fu(NN) {
      let {
        controller: nN,
        island: eN
      } = NN;
      const {
        t: tN
      } = (0, BO.D)(), ON = (0, jO.f)(St, nN.getSnapshot()), VN = ON.islands.find((NN => NN.id === eN));
      if (!ON.enabled || void 0 === VN) return null;
      const uN = tN("skyblockGame:regularsOpen");
      return (0, TO.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": uN,
        title: uN,
        onClick: () => {
          nN.openIsland(eN)
        },
        children: [(0, TO.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: tN("skyblockGame:regularsTitle")
        }), VN.regulars.map((NN => (0, TO.jsx)("span", {
          className: KO()("SkyblockRegularsStripIcon", NN.tagged && "Tagged"),
          title: NN.name,
          children: (0, TO.jsx)(rO.e, {
            itemName: NN.itemName,
            amount: 0
          })
        }, NN.id)))]
      })
    }

    function fu(NN) {
      var nN;
      let {
        controller: eN
      } = NN;
      const tN = (0, jO.f)(St, eN.getSnapshot()),
        {
          t: ON
        } = (0, BO.D)(),
        VN = GO();
      if (!tN.enabled) return null;
      const uN = null !== (nN = tN.islands.find((NN => NN.id === tN.selected))) && void 0 !== nN ? nN : null;
      return (0, TO.jsx)(wO.c, {
        show: tN.open,
        close: eN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: VN,
          onKeyDown: bO,
          children: [(0, TO.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: ON("skyblockGame:regularsTitle")
              }), (0, TO.jsx)("p", {
                children: ON("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, TO.jsx)(ZO.i, {
              padIgnore: !0,
              onClick: eN.dismiss
            })]
          }), (0, TO.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: tN.islands.map((NN => {
              const nN = NN.id === tN.selected;
              return (0, TO.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": nN,
                "data-pad-tab": !0,
                "data-pad-selected": nN ? "true" : void 0,
                className: KO()("SkyblockReachLogTab", `Island-${NN.id}`, nN && "Selected", NN.charm.given && "GoldPage"),
                onClick: () => {
                  eN.selectIsland(NN.id)
                },
                children: (0, TO.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: NN.name
                })
              }, NN.id)
            }))
          }), (0, TO.jsxs)("div", {
            className: KO()("SkyblockRegularsPage", null !== uN && `Island-${uN.id}`),
            role: "tabpanel",
            children: [(0, TO.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: ON("skyblockGame:regularsHow")
            }), null !== uN && (0, TO.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: uN.regulars.map((NN => (0, TO.jsx)(Hu, {
                regular: NN
              }, NN.id)))
            })]
          }), null !== uN && (0, TO.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, TO.jsx)("span", {
              className: KO()("SkyblockRegularsCharm", uN.charm.given && "Given"),
              children: uN.charm.text
            })
          })]
        })
      })
    }
    const ru = [{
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
      du = Array.from({
        length: 6
      }, ((NN, nN) => ({
        "--x": `${(88*(.618034*nN%1)).toFixed(1)}%`,
        "--y": `${(10+37*nN%70).toFixed(1)}%`,
        "--size": 7 + nN % 3 * 3 + "rem",
        "--drift-x": 3 * (nN % 3 - 1) + "rem",
        "--drift-y": 2 * (nN % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + nN % 4 * 3 + "s",
        "--delay": 2.5 * -nN + "s"
      }))),
      Lu = Array.from({
        length: 14
      }, ((NN, nN) => ({
        "--left": `${(3+94*((.618034*nN+.3)%1)).toFixed(1)}%`,
        "--size": 4 + nN % 4 * 2 + "px",
        "--sway": nN % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*nN%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*nN%12).toFixed(2)}s`
      }))),
      Bu = (0, wN.memo)((function(NN) {
        let {
          island: nN
        } = NN;
        return (0, TO.jsxs)("div", {
          className: KO()("SkyblockReachLogDepths", null !== nN && `Island-${nN}`),
          "aria-hidden": "true",
          children: [ru.map(((NN, nN) => (0, TO.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: NN
          }, `shaft${nN}`))), du.map(((NN, nN) => (0, TO.jsx)("span", {
            className: KO()("SkyblockReachLogMote", nN % 2 === 1 && "Violet"),
            style: NN
          }, `mote${nN}`))), Lu.map(((NN, nN) => (0, TO.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: NN
          }, `bubble${nN}`)))]
        })
      })),
      ju = 100;

    function Tu(NN) {
      let {
        view: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)();
      if (null === nN || 0 === nN.total) return null;
      const tN = ju * nN.aspect,
        ON = eN("skyblockGame:hiddenWatersCount", {
          found: nN.found,
          total: nN.total
        });
      return (0, TO.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${eN("skyblockGame:hiddenWatersTitle")}: ${ON}`,
        children: [(0, TO.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${tN}`,
          "aria-hidden": "true",
          children: [nN.islands.map(((NN, nN) => (0, TO.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (NN.left + NN.width / 2) * ju,
            cy: (NN.top + NN.height / 2) * tN,
            rx: NN.width / 2 * ju,
            ry: NN.height / 2 * tN
          }, nN))), nN.pins.map(((NN, nN) => (0, TO.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: NN.left * ju,
            cy: NN.top * tN,
            r: 13
          }, nN)))]
        }), (0, TO.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, TO.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: eN("skyblockGame:hiddenWatersTitle")
          }), (0, TO.jsx)("span", {
            className: nN.found === nN.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: ON
          })]
        })]
      })
    }

    function hu(NN) {
      let {
        view: nN,
        island: eN
      } = NN;
      const {
        t: tN
      } = (0, BO.D)(), ON = null === nN || void 0 === nN ? void 0 : nN.glimpses.get(eN);
      return void 0 === ON || 0 === ON.length ? null : (0, TO.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, TO.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: tN("skyblockGame:hiddenWatersGlimpsed")
        }), (0, TO.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: ON.map((NN => (0, TO.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, TO.jsx)(rO.e, {
              itemName: NN,
              amount: 0
            })
          }, NN)))
        })]
      })
    }
    const Ru = ["Bronze", "Silver", "Gold"],
      Xu = [{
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
      Yu = Xu.slice(0, 2);

    function gu(NN) {
      return NN ? Xu : Yu
    }

    function Ju(NN) {
      let {
        fish: nN,
        letGoShown: eN
      } = NN;
      const {
        t: tN
      } = (0, BO.D)();
      return (0, TO.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Ru.map(((NN, eN) => {
          const ON = eN < nN.marks;
          return (0, TO.jsx)("span", {
            className: KO()("SkyblockReachLogPip", NN, ON && "Earned", ON && nN.fresh && eN === nN.marks - 1 && "Newest"),
            title: tN(jt[eN])
          }, NN)
        })), (0, TO.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), gu(eN).map(((NN, eN) => (0, TO.jsx)("span", {
          className: KO()("SkyblockReachLogRibbon", NN.className, !0 === nN.ribbons[eN] && "Earned"),
          title: tN(NN.titleKey)
        }, NN.className)))]
      })
    }

    function iu(NN) {
      let {
        letGoShown: nN,
        haloShown: eN
      } = NN;
      const {
        t: tN
      } = (0, BO.D)();
      return (0, TO.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, TO.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tN("skyblockGame:reachLogMarks"),
          children: [(0, TO.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), tN("skyblockGame:reachLogLegendMarks")]
        }), gu(nN).map((NN => (0, TO.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tN(NN.titleKey),
          children: [(0, TO.jsx)("span", {
            className: KO()("SkyblockReachLogRibbon", NN.className, "Earned")
          }), tN(NN.legendKey)]
        }, NN.className))), (0, TO.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tN("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, TO.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), tN("skyblockGame:reachLogLegendGlimmer")]
        }), eN && (0, TO.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tN("skyblockGame:reachLogHaloTitle"),
          children: [(0, TO.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), tN("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function wu(NN) {
      let {
        returner: nN
      } = NN;
      return (0, TO.jsxs)("div", {
        className: KO()("SkyblockReachLogReturner", nN.back && "Back"),
        children: [(0, TO.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, TO.jsx)(rO.e, {
            itemName: nN.itemName,
            amount: 0
          })
        }), (0, TO.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: nN.line
        })]
      })
    }

    function Zu(NN) {
      let {
        fish: nN,
        letGoShown: eN
      } = NN;
      const {
        t: tN
      } = (0, BO.D)();
      return (0, TO.jsxs)("li", {
        className: KO()("SkyblockReachLogCard", nN.caught ? "Caught" : "Unknown", nN.marks >= 3 && "GoldCard", nN.fresh && "Fresh", nN.visitor && "Visitor"),
        children: [nN.visitor && (0, TO.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: tN("skyblockGame:reachLogVisitor")
        }), nN.fresh && Array.from({
          length: 4
        }, ((NN, nN) => (0, TO.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, nN))), (0, TO.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [nN.halo && (0, TO.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: tN("skyblockGame:reachLogHaloTitle")
          }), (0, TO.jsx)(rO.e, {
            itemName: nN.itemName,
            amount: 0
          }), nN.glimmer && (0, TO.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: tN("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, TO.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: nN.name
        }), (0, TO.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: nN.chance
        }), (0, TO.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: nN.best
        }), (0, TO.jsx)(Ju, {
          fish: nN,
          letGoShown: eN
        })]
      })
    }

    function bu(NN) {
      let {
        page: nN,
        letGoShown: eN,
        hiddenWaters: tN
      } = NN;
      const {
        t: ON
      } = (0, BO.D)();
      return nN.awake ? (0, TO.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: nN.fish.map((NN => (0, TO.jsx)(Zu, {
          fish: NN,
          letGoShown: eN
        }, NN.itemName)))
      }) : (0, TO.jsxs)(TO.Fragment, {
        children: [(0, TO.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: ON("skyblockGame:reachLogAsleep")
        }), (0, TO.jsx)(hu, {
          view: tN,
          island: nN.id
        })]
      })
    }

    function Gu(NN) {
      var nN, eN;
      let {
        controller: tN,
        regulars: ON,
        hiddenWaters: VN
      } = NN;
      const uN = (0, jO.f)(Bt, tN.getSnapshot()),
        KN = function(NN) {
          return (0, jO.f)(xt, NN.getSnapshot())
        }(VN),
        HN = (0, jO.f)(St, ON.getSnapshot()),
        {
          t: FN
        } = (0, BO.D)(),
        fN = GO();
      if (!uN.enabled) return null;
      const rN = null !== (nN = uN.pages.find((NN => NN.id === uN.selected))) && void 0 !== nN ? nN : null;
      return (0, TO.jsx)(wO.c, {
        show: uN.open,
        close: tN.dismiss,
        togglePointerLock: !1,
        className: KO()("SkyblockSkillsOverlay", HN.open && "SkyblockReachLogUnderLedger"),
        children: (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: fN,
          onKeyDown: bO,
          children: [(0, TO.jsx)(Bu, {
            island: null !== (eN = null === rN || void 0 === rN ? void 0 : rN.id) && void 0 !== eN ? eN : null
          }), (0, TO.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: FN("skyblockGame:reachLogTitle")
              }), (0, TO.jsx)("p", {
                children: FN("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, TO.jsx)(Tu, {
              view: KN
            }), (0, TO.jsx)(ZO.i, {
              padIgnore: !0,
              onClick: tN.dismiss
            })]
          }), (0, TO.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: uN.pages.map((NN => {
              const nN = NN.id === uN.selected,
                eN = NN.fish.some((NN => NN.fresh));
              return (0, TO.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": nN,
                "data-pad-tab": !0,
                "data-pad-selected": nN ? "true" : void 0,
                className: KO()("SkyblockReachLogTab", `Island-${NN.id}`, nN && "Selected", !NN.awake && "Asleep", NN.gold && "GoldPage", eN && "HasNews"),
                onClick: () => {
                  tN.selectPage(NN.id)
                },
                children: [(0, TO.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: NN.name
                }), NN.awake && (0, TO.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: FN("skyblockGame:reachLogCaughtCount", {
                    caught: NN.caught,
                    total: NN.total
                  })
                })]
              }, NN.id)
            }))
          }), (0, TO.jsxs)("div", {
            className: KO()("SkyblockReachLogPage", null !== rN && `Island-${rN.id}`),
            role: "tabpanel",
            children: [null !== rN && (0, TO.jsx)(bu, {
              page: rN,
              letGoShown: uN.letGoShown,
              hiddenWaters: KN
            }), !0 === (null === rN || void 0 === rN ? void 0 : rN.awake) && null !== rN.returner && (0, TO.jsx)(wu, {
              returner: rN.returner
            }), !0 === (null === rN || void 0 === rN ? void 0 : rN.awake) && (0, TO.jsx)(Fu, {
              controller: ON,
              island: rN.id
            })]
          }), (0, TO.jsx)("footer", {
            className: KO()("SkyblockReachLogFooter", null !== rN && `Island-${rN.id}`, !0 === (null === rN || void 0 === rN ? void 0 : rN.gold) && "GoldPage"),
            children: !0 === (null === rN || void 0 === rN ? void 0 : rN.gold) ? (0, TO.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: FN("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, TO.jsxs)(TO.Fragment, {
              children: [(0, TO.jsx)(iu, {
                letGoShown: uN.letGoShown,
                haloShown: !0 === (null === rN || void 0 === rN ? void 0 : rN.fish.some((NN => NN.halo)))
              }), (0, TO.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: FN("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var su = eN(7261);

    function cu(NN) {
      let {
        conversation: nN,
        completedLabel: eN
      } = NN;
      return (0, TO.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, TO.jsxs)("header", {
          children: [(0, TO.jsx)("h3", {
            children: nN.questName
          }), nN.completed && (0, TO.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: eN
          })]
        }), nN.lines.map((NN => (0, TO.jsx)(su.d, {
          display: NN.display
        }, NN.key)))]
      })
    }

    function ou(NN) {
      let {
        controller: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)(), tN = (0, jO.f)(Et, nN.getSnapshot()), ON = GO();
      if (!tN.enabled) return null;
      const VN = !tN.loading && 0 === tN.conversations.length;
      return (0, TO.jsx)(wO.c, {
        show: tN.open,
        close: nN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: ON,
          onKeyDown: bO,
          children: [(0, TO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: eN("skyblockDialogue:title")
              }), (0, TO.jsx)("p", {
                children: eN("skyblockDialogue:intro")
              })]
            }), (0, TO.jsx)(ZO.i, {
              padIgnore: !0,
              onClick: nN.dismiss
            })]
          }), (0, TO.jsxs)("div", {
            className: KO()("SkyblockDialogueBody", {
              SingleColumn: null !== tN.questFocus || 0 === tN.characters.length
            }),
            children: [null === tN.questFocus && tN.characters.length > 0 && (0, TO.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: tN.characters.map((NN => (0, TO.jsx)(ZO.f, {
                className: KO()("SkyblockDialogueCharacter", {
                  Selected: NN.selected
                }),
                onClick: () => {
                  nN.selectCharacter(NN.id)
                },
                children: (0, TO.jsx)(dO.b, {
                  text: NN.styling
                })
              }, NN.id)))
            }), (0, TO.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== tN.questFocus && (0, TO.jsx)(ZO.f, {
                className: "SkyblockDialogueBack",
                onClick: nN.showCharacters,
                children: eN("skyblockDialogue:allCharacters")
              }), tN.loading && (0, TO.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: eN("skyblockDialogue:loading")
              }), VN && (0, TO.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: eN(null === tN.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), tN.conversations.map((NN => (0, TO.jsx)(cu, {
                conversation: NN,
                completedLabel: tN.completedLabel
              }, NN.questId)))]
            })]
          })]
        })
      })
    }

    function yu(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(At, nN.getSnapshot()),
        {
          t: tN
        } = (0, BO.D)(),
        ON = GO();
      return eN.enabled ? (0, TO.jsx)(wO.c, {
        show: eN.open,
        close: nN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: ON,
          onKeyDown: bO,
          children: [(0, TO.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: tN("skyblockGame:autographBook")
              }), (0, TO.jsx)("p", {
                children: tN("skyblockGame:autographBookIntro")
              })]
            }), (0, TO.jsx)(ZO.i, {
              padIgnore: !0,
              onClick: nN.dismiss
            })]
          }), (0, TO.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, TO.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, TO.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, TO.jsx)("strong", {
                  children: eN.total
                }), (0, TO.jsx)("span", {
                  children: tN("skyblockGame:autographTotal")
                })]
              }), (0, TO.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, TO.jsx)("strong", {
                  children: eN.rankTotal
                }), (0, TO.jsx)("span", {
                  children: tN("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === eN.entries.length ? (0, TO.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: tN("skyblockGame:autographBookEmpty")
            }) : (0, TO.jsx)("ul", {
              className: "SkyblockAutographList",
              children: eN.entries.map((NN => (0, TO.jsxs)("li", {
                className: KO()("SkyblockAutograph", {
                  Ranked: null !== NN.rank
                }),
                style: null === NN.rank ? void 0 : {
                  color: NN.rank.colour
                },
                children: [null !== NN.rank && (0, TO.jsx)(PO.d, {
                  className: "SkyblockAutographRankIcon",
                  name: NN.rank.icon,
                  kit: (0, PO.h)(NN.rank.icon)
                }), (0, TO.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, TO.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: NN.name
                  }), (0, TO.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== NN.rank && (0, TO.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: NN.rank.label
                    }), (0, TO.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: NN.signedOn
                    })]
                  })]
                })]
              }, NN.key)))
            })]
          })]
        })
      }) : null
    }
    const Cu = (0, wN.memo)((function(NN) {
        let {
          controller: nN
        } = NN;
        return (0, TO.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: nN.display.mountWaypoint,
          children: [(0, TO.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, TO.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, TO.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, TO.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, TO.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, TO.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Mu = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Du(NN) {
      return "next" === NN.phase ? "\u2192" : Mu[NN.kind]
    }
    const pu = (0, wN.memo)((function(NN) {
      let {
        controller: nN,
        display: eN
      } = NN;
      const tN = (0, jO.f)(zn, nN.getNotificationSnapshot()),
        [ON, VN] = (0, wN.useState)(!1);
      return (0, jO.e)("qteStateUpdated", (NN => {
        VN(NN.isActive)
      })), (0, TO.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (ON ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [tN && (0, TO.jsxs)("div", {
          className: `SkyblockQuestNotification ${tN.kind} ${tN.phase}`,
          style: {
            "--quest-notification-duration": `${tN.durationMs}ms`,
            ...tN.accent && {
              "--quest-notification-accent": tN.accent
            }
          },
          children: [(0, TO.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (tN.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, TO.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Du(tN)
            }), tN.iconItem && (0, TO.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, TO.jsx)(rO.e, {
                itemName: tN.iconItem,
                amount: 0
              })
            })]
          }), (0, TO.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, TO.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: tN.title
            }), (0, TO.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, TO.jsx)(SO.d, {
                text: tN.name
              })
            }), tN.description && (0, TO.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, TO.jsx)(SO.d, {
                text: tN.description
              })
            }), tN.reward && (0, TO.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, TO.jsx)(SO.d, {
                text: tN.reward
              })
            })]
          })]
        }, tN.token), (null === tN || void 0 === tN ? void 0 : tN.waypointNameKey) && (0, TO.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": tN.waypointNameKey,
          "data-notification-token": tN.token,
          ref: eN.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${tN.token}`)]
      })
    }));

    function vu(NN) {
      const nN = parseInt(NN.replace("#", ""), 16);
      return `${nN>>16&255}, ${nN>>8&255}, ${255&nN}`
    }
    const Iu = (0, wN.memo)((function(NN) {
      let {
        controller: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)(), tN = (0, jO.f)(ie, nN.getSnapshot());
      if (!tN) return null;
      const ON = "arrival" === tN.phase;
      return (0, TO.jsxs)("div", {
        className: KO()("SkyblockPortalTransit", {
          Departure: !ON,
          Arrival: ON
        }),
        style: {
          "--portal-rgb": vu(tN.colour),
          "--portal-duration": `${tN.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, TO.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, TO.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            nN.finishArrival(tN.token)
          }
        }), (0, TO.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, TO.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !ON && (0, TO.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: eN("skyblockGame:portalTransitHeading")
          }), (0, TO.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: eN(tN.zoneNameKey)
          })]
        })]
      }, tN.token)
    }));

    function Su() {
      const NN = document.querySelector(".SkyblockHudCoins"),
        nN = null === NN || void 0 === NN ? void 0 : NN.getBoundingClientRect();
      return nN && nN.width > 0 ? {
        x: nN.left + Math.min(nN.width, 24) / 2,
        y: nN.top + nN.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function ku(NN) {
      return {
        x: NN.left + NN.width / 2,
        y: NN.top + NN.height / 2
      }
    }

    function Uu() {
      var NN;
      const nN = null === (NN = document.querySelector(".HotBar")) || void 0 === NN ? void 0 : NN.getBoundingClientRect();
      return nN && nN.width > 0 ? ku(nN) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Qu(NN) {
      let {
        items: nN,
        origins: eN,
        target: tN
      } = NN;
      return (0, TO.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: nN.map(((NN, nN) => {
          const ON = eN[nN];
          return (0, TO.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${ON.x}px`,
              top: `${ON.y}px`,
              "--item-dx": tN.x - ON.x + "px",
              "--item-dy": tN.y - ON.y + "px",
              "--item-delay": 2e3 + 160 * nN + "ms",
              "--item-flight": "700ms"
            },
            children: (0, TO.jsx)(rO.e, {
              itemName: NN.dailyRewardItemName,
              amount: 0
            })
          }, NN.dailyRewardItemName)
        }))
      })
    }

    function lu(NN, nN) {
      const eN = -Math.PI / 2 + 1.25 * (NN / (nN - 1) * 2 - 1),
        tN = 70 + NN % 3 * 22;
      return {
        x: Math.cos(eN) * tN,
        y: Math.sin(eN) * tN * .7
      }
    }

    function xu(NN) {
      let {
        origin: nN,
        target: eN,
        count: tN
      } = NN;
      const ON = [];
      for (let VN = 0; VN < tN; VN++) {
        const NN = lu(VN, tN);
        ON.push((0, TO.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${nN.x}px`,
            top: `${nN.y}px`,
            "--coin-bx": `${NN.x}px`,
            "--coin-by": `${NN.y}px`,
            "--coin-dx": eN.x - nN.x + "px",
            "--coin-dy": eN.y - nN.y + "px",
            "--coin-delay": `${ce(VN,tN)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, TO.jsx)(rO.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, VN))
      }
      return (0, TO.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: ON
      })
    }

    function au(NN) {
      let {
        day: nN
      } = NN;
      const eN = ZN[nN - 1];
      return (0, TO.jsxs)(TO.Fragment, {
        children: [(0, TO.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, TO.jsx)(rO.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, LO.e)(eN.dailyRewardCoins)]
        }), eN.dailyRewardItems.map((NN => (0, TO.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, TO.jsx)(rO.e, {
            itemName: NN.dailyRewardItemName,
            amount: 0
          }), "\xd7", NN.dailyRewardItemAmount]
        }, NN.dailyRewardItemName)))]
      })
    }

    function Pu(NN) {
      let {
        day: nN
      } = NN;
      const eN = GN(nN);
      return (0, TO.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: ZN.map(((NN, tN) => {
          const ON = tN + 1;
          return (0, TO.jsxs)("li", {
            className: KO()("SkyblockDailyRewardTile", {
              Claimed: ON < nN && ON !== eN,
              Today: ON === nN,
              Tomorrow: ON === eN,
              Jackpot: ON === bN
            }),
            children: [(0, TO.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: ON
            }), (0, TO.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, TO.jsx)(rO.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, LO.e)(NN.dailyRewardCoins)]
            }), NN.dailyRewardItems.map((NN => (0, TO.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, TO.jsx)(rO.e, {
                itemName: NN.dailyRewardItemName,
                amount: 0
              }), "\xd7", NN.dailyRewardItemAmount]
            }, NN.dailyRewardItemName)))]
          }, ON)
        }))
      })
    }

    function Eu(NN) {
      let {
        view: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)(), tN = (0, wN.useRef)(null), ON = (0, wN.useRef)(null), [VN, uN] = (0, wN.useState)(null);
      (0, wN.useLayoutEffect)((() => {
        var NN;
        const nN = null === (NN = tN.current) || void 0 === NN ? void 0 : NN.getBoundingClientRect();
        if (nN) {
          var eN, VN;
          const NN = Array.from(null !== (eN = null === (VN = ON.current) || void 0 === VN ? void 0 : VN.children) && void 0 !== eN ? eN : [], (NN => ku(NN.getBoundingClientRect())));
          uN({
            origin: ku(nN),
            target: Su(),
            itemOrigins: NN,
            itemTarget: Uu()
          })
        }
      }), []);
      const KN = GN(nN.day),
        HN = function(NN, nN) {
          const [eN, tN] = (0, wN.useState)((() => (0, Dn.b)() ? NN : 0));
          return (0, wN.useEffect)((() => {
            if ((0, Dn.b)()) return;
            const eN = performance.now();
            let ON = 0;
            const VN = uN => {
              const KN = Math.min(Math.max((uN - eN) / nN, 0), 1);
              tN(Math.round(NN * (1 - (1 - KN) ** 3))), KN < 1 && (ON = requestAnimationFrame(VN))
            };
            return ON = requestAnimationFrame(VN), () => {
              cancelAnimationFrame(ON)
            }
          }), [NN, nN]), eN
        }(nN.coins, 450);
      return (0, TO.jsxs)("div", {
        className: KO()("SkyblockDailyReward", {
          Jackpot: nN.day === bN
        }),
        style: {
          "--daily-duration": `${nN.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, TO.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, TO.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, TO.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, TO.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: eN("skyblockGame:dailyRewardTitle")
            }), (0, TO.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: eN("skyblockGame:dailyRewardDay", {
                day: String(nN.day)
              })
            })]
          }), (0, TO.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: tN,
            children: [(0, TO.jsx)(rO.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, TO.jsxs)("span", {
              children: ["+", (0, LO.e)(HN)]
            })]
          }), nN.items.length > 0 && (0, TO.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: ON,
            children: nN.items.map((NN => (0, TO.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, TO.jsx)(rO.e, {
                itemName: NN.dailyRewardItemName,
                amount: 0
              }), "\xd7", NN.dailyRewardItemAmount]
            }, NN.dailyRewardItemName)))
          }), (0, TO.jsx)(Pu, {
            day: nN.day
          }), (0, TO.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [eN("skyblockGame:dailyRewardComeBack"), (0, TO.jsx)(au, {
              day: KN
            })]
          })]
        }), null !== VN && (0, TO.jsx)(xu, {
          origin: VN.origin,
          target: VN.target,
          count: nN.flyingCoins
        }), null !== VN && VN.itemOrigins.length === nN.items.length && (0, TO.jsx)(Qu, {
          items: nN.items,
          origins: VN.itemOrigins,
          target: VN.itemTarget
        })]
      })
    }
    const mu = (0, wN.memo)((function(NN) {
        let {
          controller: nN
        } = NN;
        const eN = (0, jO.f)(be, nN.getSnapshot());
        return eN ? (0, TO.jsx)(Eu, {
          view: eN
        }, eN.token) : null
      })),
      Wu = "Gold Coin";

    function zu(NN) {
      return 650 + 220 * NN
    }

    function qu(NN) {
      return {
        "--letter-delay": `${zu(NN)}ms`,
        "--letter-land": `${zu(NN)+300}ms`
      }
    }

    function Au(NN) {
      let {
        letterCount: nN
      } = NN;
      return (0, TO.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, TO.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, TO.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, TO.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: nN
        }, ((NN, nN) => (0, TO.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: qu(nN),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, nN)))]
      })
    }

    function NK(NN) {
      var nN, eN, tN;
      let {
        letter: ON,
        index: VN
      } = NN;
      const {
        t: uN
      } = (0, BO.D)(), KN = null !== (nN = null === (eN = ON.items[0]) || void 0 === eN ? void 0 : eN.itemName) && void 0 !== nN ? nN : Wu;
      return (0, TO.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: qu(VN),
        children: [(0, TO.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, TO.jsx)(rO.e, {
            itemName: KN,
            amount: 0
          })
        }), (0, TO.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: uN(ON.reasonKey, null !== (tN = ON.reasonParams) && void 0 !== tN ? tN : void 0)
        }), (0, TO.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [ON.coins > 0 && (0, TO.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, TO.jsx)(rO.e, {
              itemName: Wu,
              amount: 0
            }), "+", (0, LO.e)(ON.coins)]
          }), ON.items.map(((NN, nN) => (0, TO.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, TO.jsx)(rO.e, {
              itemName: NN.itemName,
              amount: 0
            }), NN.label, " \xd7", NN.amount]
          }, nN)))]
        })]
      })
    }

    function nK(NN) {
      let {
        view: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)();
      return (0, TO.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${nN.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${zu(nN.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, TO.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, TO.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, TO.jsx)(Au, {
              letterCount: nN.letters.length
            }), (0, TO.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: eN("skyblockGame:mailboxTitle")
            })]
          }), (0, TO.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: nN.letters.map(((NN, nN) => (0, TO.jsx)(NK, {
              letter: NN,
              index: nN
            }, nN)))
          }), nN.more > 0 && (0, TO.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: eN("skyblockGame:mailboxMore", {
              count: String(nN.more)
            })
          })]
        })
      })
    }
    const eK = (0, wN.memo)((function(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(ye, nN.getSnapshot());
      return eN ? (0, TO.jsx)(nK, {
        view: eN
      }, eN.token) : null
    }));

    function tK(NN) {
      let {
        controller: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)(), tN = (0, jO.f)(Jt, nN.getSnapshot());
      if (null === tN) return null;
      const ON = tN.fullSet ? "empty" === tN.fuelState ? {
        text: eN("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: eN("skyblockGame:magmawardHudFullSet", {
          worn: String(tN.wornCount)
        }),
        tone: "partial"
      };
      return (0, TO.jsx)(FO.g, {
        placement: "statBars",
        children: (0, TO.jsxs)("div", {
          className: KO()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${tN.fuelState}`, {
            "SkyblockMagmawardHud-partial": !tN.fullSet,
            "SkyblockMagmawardHud-armed": tN.fullSet && "empty" !== tN.fuelState
          }),
          children: [null !== tN.flare && (0, TO.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${tN.flare}`
          }, `flare:${tN.flareToken}`), (0, TO.jsx)("div", {
            className: KO()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: tN.setLit
            }),
            children: tN.pieces.map(((NN, nN) => (0, TO.jsx)("div", {
              className: KO()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: NN.worn,
                SkyblockMagmawardPieceJustWorn: NN.justWorn
              }),
              children: (0, TO.jsx)(rO.e, {
                itemName: NN.itemName,
                amount: 0
              })
            }, `${nN}:${NN.wornToken}`)))
          }, `pieces:${tN.setLitToken}`), (0, TO.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, TO.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, TO.jsxs)("div", {
              className: KO()("SkyblockMagmawardFuelCounter", tN.pulse && `SkyblockMagmawardFuelCounter-${tN.pulse}`),
              children: [(0, TO.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, TO.jsx)(rO.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, TO.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: tN.fuel
              })]
            }, `counter:${tN.pulseToken}`), "burn" === tN.pulse && (0, TO.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${tN.pulseToken}`)]
          }), ON && (0, TO.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${ON.tone} SmallTextBold`,
            children: ON.text
          })]
        })
      })
    }

    function OK(NN) {
      let {
        controller: nN
      } = NN;
      const {
        t: eN,
        selectedLanguage: tN
      } = (0, BO.D)(), ON = (0, jO.f)(wt, nN.getSnapshot());
      return null === ON ? null : (0, TO.jsx)(FO.g, {
        placement: "statBars",
        children: (0, TO.jsxs)("div", {
          className: KO()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: ON.inRange
          }),
          style: {
            "--glowtide-colour": ON.colour
          },
          "aria-label": eN("skyblockGame:glowtideChipLabel"),
          children: [(0, TO.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), ON.inRange ? (0, TO.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: eN("skyblockGame:glowtideChipInRange")
          }, `call:${ON.inRangeToken}`) : (0, TO.jsxs)(TO.Fragment, {
            children: [(0, TO.jsx)("div", {
              ref: nN.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, TO.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: eN("skyblockGame:waypointDistance", {
                fL: gN(ON.fL, tN.code)
              })
            })]
          })]
        })
      })
    }

    function VK(NN) {
      let {
        controller: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)(), tN = (0, jO.f)(bt, nN.getSnapshot());
      return null === tN ? null : (0, TO.jsx)(FO.g, {
        placement: "statBars",
        children: (0, TO.jsxs)("div", {
          className: KO()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: tN.full
          }),
          "aria-label": eN("skyblockGame:glowMeterLabel", {
            fill: String(tN.fill),
            capacity: String(tN.capacity)
          }),
          children: [tN.burst && (0, TO.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${tN.burstToken}`), (0, TO.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, TO.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${tN.ratio})`
              }
            }), tN.gained && (0, TO.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${tN.gainToken}`), tN.full && Array.from({
              length: 5
            }, ((NN, nN) => (0, TO.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, nN)))]
          }), tN.full && tN.rares.map((NN => (0, TO.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, TO.jsx)(rO.e, {
              itemName: NN,
              amount: 0
            })
          }, NN))), tN.ready && (0, TO.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, TO.jsx)("span", {
              children: eN("skyblockGame:glowMeterReady")
            })
          }, `ready:${tN.fullToken}`)]
        })
      })
    }

    function uK(NN) {
      let {
        controller: nN
      } = NN;
      const {
        t: eN
      } = (0, BO.D)(), tN = (0, jO.f)(st, nN.getSnapshot());
      if (null === tN) return null;
      const ON = "waiting" === tN.phase,
        VN = {
          animationDuration: `${tN.waitMs}ms`,
          animationDelay: -tN.elapsedMs + "ms"
        },
        uN = ON ? void 0 : {
          animationDuration: `${tN.waitMs}ms`
        };
      return (0, TO.jsxs)("div", {
        className: ON ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [ON && (0, TO.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((NN, nN) => (0, TO.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, nN))), (0, TO.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: VN
          }), (0, TO.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, TO.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, TO.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: VN
            })]
          }), (0, TO.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, TO.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: uN,
          children: eN(tN.line)
        }, tN.lineIndex)]
      }, tN.token)
    }

    function KK(NN) {
      let {
        chart: nN,
        showHere: eN,
        className: tN
      } = NN;
      return (0, TO.jsx)("div", {
        className: KO()("SkyblockTideChartGrid", tN, null !== nN.pictureName && "Complete"),
        "aria-hidden": "true",
        children: nN.cells.map(((NN, tN) => {
          const ON = 0 !== (nN.pulseCells & 1 << tN),
            VN = nN.castCell === tN;
          return (0, TO.jsx)("span", {
            className: KO()("SkyblockTideChartCell", `Cell-${NN}`, ON && "Pulse", VN && "Cast", eN && nN.hereCell === tN && "Here")
          }, `${tN}:${ON?`p${nN.pulseToken}`:""}:${VN?`c${nN.castToken}`:""}`)
        }))
      })
    }

    function HK(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(ot, nN.getSnapshot()),
        {
          t: tN
        } = (0, BO.D)(),
        ON = eN.chip;
      if (!eN.enabled || null === ON) return null;
      const VN = tN("skyblockGame:tideChartsChipLabel", {
        island: ON.islandName,
        lit: String(ON.lit),
        ink: String(ON.ink)
      });
      return (0, TO.jsx)(FO.g, {
        placement: "statBars",
        children: (0, TO.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: KO()("SkyblockTideChartsChip", eN.open && "Open", null !== ON.pictureName && "Complete"),
          "aria-label": VN,
          title: VN,
          onMouseDown: NN => {
            NN.preventDefault()
          },
          onClick: nN.toggle,
          children: [(0, TO.jsx)(KK, {
            chart: ON,
            showHere: !1,
            className: "Mini"
          }), (0, TO.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [ON.lit, "/", ON.ink]
          })]
        })
      })
    }

    function FK(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, jO.f)(ot, nN.getSnapshot()),
        {
          t: tN
        } = (0, BO.D)(),
        ON = GO(),
        VN = eN.card;
      return eN.enabled && null !== VN ? (0, TO.jsx)(wO.c, {
        show: eN.open,
        close: nN.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, TO.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: ON,
          onKeyDown: bO,
          children: [(0, TO.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, TO.jsxs)("div", {
              children: [(0, TO.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: tN("skyblockGame:tideChartsTitle")
              }), (0, TO.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: tN("skyblockGame:tideChartsIntro")
              })]
            }), (0, TO.jsx)(ZO.i, {
              padIgnore: !0,
              ariaLabel: tN("skyblockGame:tideChartsClose"),
              onClick: nN.dismiss
            })]
          }), eN.tabs.length > 1 && (0, TO.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": tN("skyblockGame:tideChartsIslands"),
            children: eN.tabs.map((NN => (0, TO.jsx)("button", {
              type: "button",
              className: KO()("SkyblockTideChartsTab", NN.selected && "Selected"),
              "aria-pressed": NN.selected,
              onClick: () => {
                nN.oL(NN.island)
              },
              children: NN.name
            }, NN.island)))
          }), (0, TO.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, TO.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": VN.gridLabel,
              children: (0, TO.jsx)(KK, {
                chart: VN,
                showHere: !0,
                className: "Large"
              })
            }), (0, TO.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, TO.jsx)("h3", {
                children: VN.islandName
              }), (0, TO.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: VN.litText
              }), null === VN.pictureName ? (0, TO.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: tN("skyblockGame:tideChartsPictureHidden")
              }) : (0, TO.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: tN("skyblockGame:tideChartsPictureRevealed", {
                  picture: VN.pictureName
                })
              }, VN.pictureName), (0, TO.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, TO.jsxs)("li", {
                  children: [(0, TO.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), tN("skyblockGame:tideChartsLegendLit")]
                }), (0, TO.jsxs)("li", {
                  children: [(0, TO.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), tN("skyblockGame:tideChartsLegendClear")]
                }), null !== VN.hereCell && (0, TO.jsxs)("li", {
                  children: [(0, TO.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), tN("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, TO.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, TO.jsx)("span", {
                  children: eN.turnsText
                }), (0, TO.jsx)("span", {
                  children: eN.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function fK(NN) {
      var nN;
      let {
        controller: eN
      } = NN;
      const {
        selectedLanguage: tN
      } = (0, BO.D)(), ON = tN.code;
      (0, wN.useEffect)((() => {
        eN.setTranslator(((NN, nN) => (0, BO.x)(ON, NN, nN)), ON, ((NN, nN) => (0, BO.r)(ON, NN, nN)))
      }), [eN, ON]);
      const VN = (0, jO.f)(fN, eN.map.getSnapshot()),
        {
          openInGameMenuName: uN
        } = (0, HO.s)(["openInGameMenuName"]);
      return (0, TO.jsxs)(TO.Fragment, {
        children: [(0, TO.jsx)(pu, {
          controller: eN.quests,
          display: eN.navigation.display
        }), VN.enabled && !uN && (0, TO.jsx)(pO, {
          controller: eN.navigation
        }), (0, TO.jsx)(hO, {
          controller: eN,
          minimap: VN.enabled && (null === (nN = VN.presentation) || void 0 === nN ? void 0 : nN.minimap) && (0, TO.jsx)(DO, {
            view: VN.presentation.minimap,
            navigation: eN.navigation,
            controller: eN.map
          }),
          children: (0, TO.jsx)(aO, {
            controller: eN.quests,
            surface: "hud"
          })
        }), (0, TO.jsx)(Cu, {
          controller: eN.navigation
        }), (0, TO.jsx)(Iu, {
          controller: eN.portalTransit
        }), (0, TO.jsx)(mu, {
          controller: eN.dailyReward
        }), (0, TO.jsx)(eK, {
          controller: eN.mailbox
        }), (0, TO.jsx)(tK, {
          controller: eN.magmaward
        }), (0, TO.jsx)(OK, {
          controller: eN.glowtide
        }), (0, TO.jsx)(mV, {
          controller: eN.passage
        }), (0, TO.jsx)(HK, {
          controller: eN.tideCharts
        }), (0, TO.jsx)(VK, {
          controller: eN.glowMeter
        }), (0, TO.jsx)(uu, {
          controller: eN.reachLog
        }), (0, TO.jsx)(uK, {
          controller: eN.hushWait
        }), (0, TO.jsx)(eu, {
          controller: eN.lampLight
        }), (0, TO.jsx)(vO, {
          controller: eN.skills,
          surface: "hud"
        })]
      })
    }

    function rK(NN) {
      let {
        controller: nN
      } = NN;
      return (0, TO.jsxs)(TO.Fragment, {
        children: [(0, TO.jsx)(MO, {
          controller: nN.map,
          navigation: nN.navigation
        }), (0, TO.jsx)(vO, {
          controller: nN.skills,
          surface: "menu"
        }), (0, TO.jsx)(aO, {
          controller: nN.quests,
          surface: "menu"
        }), (0, TO.jsx)(ZV, {
          controller: nN.dungeons
        }), (0, TO.jsx)(sV, {
          controller: nN.collections
        }), (0, TO.jsx)(yV, {
          controller: nN.questGraph
        }), (0, TO.jsx)(vV, {
          controller: nN.forge
        }), (0, TO.jsx)(PV, {
          controller: nN.smuggler
        }), (0, TO.jsx)(Ou, {
          controller: nN.keepersChair,
          lampLight: nN.lampLight
        }), (0, TO.jsx)(Gu, {
          controller: nN.reachLog,
          regulars: nN.regulars,
          hiddenWaters: nN.hiddenWaters
        }), (0, TO.jsx)(fu, {
          controller: nN.regulars
        }), (0, TO.jsx)(zV, {
          controller: nN.passage
        }), (0, TO.jsx)(FK, {
          controller: nN.tideCharts
        }), (0, TO.jsx)(ou, {
          controller: nN.dialogue
        }), (0, TO.jsx)(yu, {
          controller: nN.autographs
        })]
      })
    }
    var dK = eN(40324);
    const LK = ke + Ee;

    function BK(NN, nN) {
      const eN = [{
        sound: "rpgKnifeSlice1",
        beat: ke,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: ke,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: ke,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: ke,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: ke,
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
        oL: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: LK + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        oL: !0,
        beat: LK + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: LK + 60,
        lead: 180,
        volume: .5 + .06 * NN,
        rate: .82 + .07 * NN
      }];
      return NN >= 4 && eN.push({
        sound: "exp_levelup",
        beat: LK + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), nN && eN.push({
        sound: "trumpetFlare",
        beat: LK + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), eN.push({
        sound: "harp_pling",
        beat: Ue,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), eN
    }
    class jK {
      constructor(NN) {
        this.deps = NN, this.pending = new Map, this.localHook = null
      }
      hookWaiting(NN, nN) {
        this.pending.delete(NN);
        const eN = this.deps.now();
        if (null === nN) {
          var tN;
          if ((null === (tN = this.localHook) || void 0 === tN ? void 0 : tN.hookId) === NN) {
            const NN = eN >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(NN)
          }
          return
        }
        const ON = eN + nN;
        this.settle(NN, ON) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(NN, {
          untilMs: eN + 1e3,
          biteAtMs: ON
        }))
      }
      getLocalHook() {
        var NN, nN;
        return null !== (NN = null === (nN = this.localHook) || void 0 === nN ? void 0 : nN.hookId) && void 0 !== NN ? NN : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const NN = this.deps.now();
        for (const [nN, {
            untilMs: eN,
            biteAtMs: tN
          }] of this.pending)(this.settle(nN, tN) || NN > eN) && this.pending.delete(nN)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(NN, nN) {
        const eN = this.deps.getLineOwner(NN);
        if (null === eN) return !1;
        if (!this.deps.isLocalPlayer(eN)) return !0;
        if (this.localHook = {
            hookId: NN,
            biteAtMs: nN
          }, !this.deps.isHushWaiting()) {
          const [nN, eN] = this.deps.getHookPosition(NN);
          this.deps.onCastLanded(nN, eN)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var TK = eN(3723);
    const hK = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      RK = {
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
    class XK {
      constructor(NN) {
        this.deps = NN, this.tell = null
      }
      receiveTell(NN) {
        let {
          biteTellTier: nN
        } = NN;
        this.tell = {
          tier: nN,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(NN) {
        const nN = this.tell;
        if (this.tell = null, !NN) return;
        const eN = null !== nN && this.deps.now() - nN.atMs <= 3e3 ? nN.tier : 0;
        this.deps.vibrate(hK[eN])
      }
      burstAtHook() {
        const NN = this.tell,
          nN = this.deps.getLocalHookPosition();
        null === NN || NN.burst || null === nN || (NN.burst = !0, this.deps.playParticles(function(NN, nN) {
          let [eN, tN, ON] = nN;
          const {
            count: VN,
            rise: uN,
            colour: KN
          } = RK[NN], [HN, FN, fN] = KN;
          return {
            texture: "glint",
            pos1: [eN - .3, tN, ON - .3],
            pos2: [eN + .3, tN + .2, ON + .3],
            dir1: [-.6, uN, -.6],
            dir2: [.6, 1.4 * uN, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: VN,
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
              minColor: [HN, FN, fN, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [HN, FN, fN, 0],
              maxColor: [HN, FN, fN, 0]
            }],
            blendMode: TK.g.Add,
            hideDist: 48
          }
        }(NN.tier, nN)))
      }
    }
    var YK = eN(1485),
      gK = eN(2435),
      JK = eN(40),
      iK = eN(42960),
      wK = eN(888);
    const ZK = wK.d.Xh * wK.d.playerEyeToHeightRatio;
    class bK {
      constructor(NN) {
        this.host = NN, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      vr(NN) {
        this.lava = NN, this.nextUpdateAt = 0
      }
      kr() {
        var NN;
        const nN = this.host.now();
        if (nN < this.nextUpdateAt) return;
        this.nextUpdateAt = nN + 250;
        const eN = this.host.playerPosition(),
          tN = eN && this.findNearest([eN[0], eN[1] + ZK, eN[2]]);
        if (!tN || tN.fL >= 40) return void this.stop();
        const ON = .5 * Math.min(1, (40 - tN.fL) / 8);
        this.loop ? this.loop.setRelativeVolume(ON) : this.loop = this.host.play("lavaFlow", ON, tN.position, 40 + ZK, 9, !0), null === (NN = this.loop) || void 0 === NN || NN.setPosition(tN.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var NN;
        null === (NN = this.loop) || void 0 === NN || NN.stop(), this.loop = null
      }
      findNearest(NN) {
        let nN = -1,
          eN = 1 / 0;
        for (let tN = 0; tN < this.lava.length; tN += 3) {
          const ON = this.lava[tN] - NN[0],
            VN = this.lava[tN + 1] - NN[1],
            uN = this.lava[tN + 2] - NN[2],
            KN = ON * ON + VN * VN + uN * uN;
          KN < eN && (eN = KN, nN = tN)
        }
        return nN < 0 ? null : {
          position: [this.lava[nN], this.lava[nN + 1], this.lava[nN + 2]],
          fL: Math.sqrt(eN)
        }
      }
    }
    var GK = eN(2566),
      sK = eN(42968);
    const cK = {
      "Grey Portal": "Gray"
    };
    for (const vK of dN.qd) cK[`${vK} Portal`] = vK;
    const oK = Object.keys(cK),
      yK = Object.fromEntries(oK.map((NN => [NN, (0, dN.ab)(dN.S[`${(0,dN.nf)(cK[NN])}Team`])])));
    Object.fromEntries(oK.map((NN => [NN, dN.S[`${(0,dN.nf)(cK[NN])}UiText`]])));
    class CK {
      constructor(NN, nN) {
        this.presentation = NN, this.portal = nN, this.unlocked = void 0
      }
      vr(NN) {
        const nN = !1 === this.unlocked && NN;
        this.unlocked = NN, this.kr();
        const {
          min: eN,
          max: tN,
          unlockedBlock: ON
        } = this.portal;
        if (nN && this.presentation.hasChunk(...eN)) {
          const [NN, nN, VN] = yK[ON];
          this.presentation.playParticles({
            pos1: [...eN],
            pos2: tN.map((NN => NN + 1)),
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
              minColor: [NN, nN, VN, 1],
              maxColor: [Math.min(255, NN + 55), Math.min(255, nN + 55), Math.min(255, VN + 90), 1]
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
      kr() {
        var NN;
        const nN = this.unlocked ? this.portal.unlockedBlock : null !== (NN = this.portal.lockedBlock) && void 0 !== NN ? NN : "Light Gray Portal",
          {
            min: eN,
            max: tN
          } = this.portal;
        for (let ON = eN[0]; ON <= tN[0]; ON++)
          for (let NN = eN[1]; NN <= tN[1]; NN++)
            for (let VN = eN[2]; VN <= tN[2]; VN++) this.presentation.hasChunk(ON, NN, VN) && this.presentation.FY(ON, NN, VN) !== nN && this.presentation.zT(ON, NN, VN, nN)
      }
    }
    var MK = eN(42829);
    eN(42814);
    const DK = {
        farming_1: {
          raises: NN => "NPC" === NN.type && "chef" === NN.variation,
          rise: .4
        },
        fishing_1: {
          raises: NN => "Draugr Warper" === NN.type,
          rise: .4
        }
      },
      pK = (NN, nN, eN, tN) => {
        let {
          localPlayerId: VN
        } = tN;
        const uN = new VO({
          translate: (NN, nN) => (0, BO.x)(YK.f.get().getCurrentLanguageCode(), NN, nN),
          translateWithIcons: (NN, nN) => (0, BO.r)(YK.f.get().getCurrentLanguageCode(), NN, nN),
          setMenuOpen: NN => {
            NN ? (0, PN.D)() : (0, PN.k)()
          },
          dismissMenu: PN.n,
          publishSkills: NN => {
            EN.k.dr(an, NN, !0)
          },
          publishQuests: NN => {
            EN.k.dr(Wn, NN, !0)
          },
          publishQuestNotification: NN => {
            EN.k.dr(zn, NN, !0)
          },
          publishDungeons: NN => {
            EN.k.dr(Ne, NN, !0)
          },
          publishCollections: NN => {
            EN.k.dr(ge, NN, !0)
          },
          publishMap: NN => {
            EN.k.dr(fN, NN, !0)
          },
          publishHud: NN => {
            EN.k.dr(eO, NN, !0)
          },
          publishPortalTransit: NN => {
            EN.k.dr(ie, NN, !0)
          },
          isLoadingScreenUp: () => HO.d.get("loadingOverlayVisible"),
          publishDailyReward: NN => {
            EN.k.dr(be, NN, !0)
          },
          publishMailbox: NN => {
            EN.k.dr(ye, NN, !0)
          },
          publishQuestGraph: NN => {
            EN.k.dr(Me, NN, !0)
          },
          publishForge: NN => {
            EN.k.dr(nt, NN, !0)
          },
          publishSmuggler: NN => {
            EN.k.dr(Ot, NN, !0)
          },
          publishKeepersChair: NN => {
            EN.k.dr(dt, NN, !0)
          },
          publishReachLog: NN => {
            EN.k.dr(Bt, NN, !0)
          },
          publishLampLight: NN => {
            EN.k.dr(Yt, NN, !0)
          },
          publishMagmaward: NN => {
            EN.k.dr(Jt, NN, !0)
          },
          publishGlowtide: NN => {
            EN.k.dr(wt, NN, !0)
          },
          publishGlowMeter: NN => {
            EN.k.dr(bt, NN, !0)
          },
          publishHushWait: NN => {
            EN.k.dr(st, NN, !0)
          },
          publishPassage: NN => {
            EN.k.dr(Kt, NN, !0)
          },
          publishTideCharts: NN => {
            EN.k.dr(ot, NN, !0)
          },
          publishRegulars: NN => {
            EN.k.dr(St, NN, !0)
          },
          publishHiddenWaters: NN => {
            EN.k.dr(xt, NN, !0)
          },
          publishDialogue: NN => {
            EN.k.dr(Et, NN, !0)
          },
          publishAutographs: NN => {
            EN.k.dr(At, NN, !0)
          },
          onDailyRewardStarted: NN => {
            oN.playSound(VN, NN.day === bN ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (NN, nN) => {
            oN.playSound(VN, "exp_collect", .35, 1 + .6 * NN / (nN - 1)), EN.k.dr(Ge, NN === nN - 1)
          },
          onDailyRewardItemLanded: NN => {
            oN.playSound(VN, "pickUp", .6, 1 + .15 * NN)
          },
          onMailboxStarted: () => {
            oN.playSound(VN, "rpgMetalClick", .6, 1), oN.playSound(VN, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            oN.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: JK.i,
          requestTracking: NN => {
            oN.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: NN
            })
          },
          requestDungeonEnter: (NN, nN) => {
            oN.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: NN,
              dungeonEnterDifficulty: nN
            })
          },
          requestQuestJump: NN => {
            oN.sendMessageToServer(CN, {
              devQuestsAction: "jump",
              devQuestsQuestId: NN
            })
          },
          requestQuestArrive: (NN, nN) => {
            oN.sendMessageToServer(CN, {
              devQuestsAction: "arrive",
              devQuestsQuestId: NN,
              devQuestsCompletes: nN
            })
          },
          requestForge: NN => {
            let {
              blade: nN,
              guard: eN,
              handle: tN
            } = NN;
            oN.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: nN,
              forgeGuard: eN,
              forgeHandle: tN
            })
          },
          requestDialogue: () => {
            oN.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (NN, nN) => {
            oN.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: NN,
              smugglerSlot: nN
            })
          },
          requestKeepersChairAim: NN => {
            oN.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: NN
            })
          },
          requestReachLogOpen: () => {
            oN.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: NN => {
            oN.sendMessageToServer("skyblockLampLightCommand", NN)
          },
          requestTravel: NN => {
            oN.sendMessageToServer("skyblockMapTravel", NN)
          }
        });
        let KN, HN, FN, rN, LN, BN, XN, YN, gN, JN, ZN, GN, cN, oN, yN = null;
        const MN = DK[null !== eN && void 0 !== eN ? eN : ""],
          IN = (NN, nN) => {
            null !== MN && void 0 !== MN && MN.raises(nN) && oN.setNametagOffset(NN, MN.rise)
          },
          UN = new XK({
            getLocalHookPosition: () => {
              const NN = QN.getLocalHook();
              return null !== NN && oN.checkValid(NN) ? oN.EY(NN) : null
            },
            playParticles: NN => {
              oN.playParticleEffect(NN)
            },
            vibrate: NN => {
              mN.g.play("fishBite", NN)
            },
            now: () => performance.now()
          }),
          QN = new jK({
            getLineOwner: NN => oN.checkValid(NN) ? oN.getLineOwner(NN) : null,
            isLocalPlayer: NN => oN.isLocalPlayer(NN),
            getHookPosition: NN => {
              const [nN, , eN] = oN.EY(NN);
              return [nN, eN]
            },
            isHushWaiting: () => {
              var NN;
              return "waiting" === (null === (NN = uN.hushWait.getSnapshot()) || void 0 === NN ? void 0 : NN.phase)
            },
            onCastLanded: (NN, nN) => {
              uN.tideCharts.castLanded(NN, nN)
            },
            onLocalHookSettled: () => {
              UN.onLocalHookSettled()
            },
            onLocalWaitEnded: NN => {
              UN.onLocalWaitEnded(NN)
            },
            now: () => performance.now()
          }),
          WN = new bK({
            now: () => performance.now(),
            playerPosition: () => oN.checkValid(VN) ? oN.EY(VN) : null,
            play: (NN, nN, eN, tN, ON, uN) => oN.playSound(VN, NN, nN, 1, {
              lV: eN,
              maxHearDist: tN,
              refDistance: ON
            }, uN)
          }),
          zN = new Map;
        let qN;
        return {
          plugins: {
            lavaParticles: (0, aN.e)(VN, (() => !WN.listsLava))
          },
          onCreate: NN => {
            oN = NN, yN = new sK.SkyblockEntityFacing(NN, MN ? IN : null), uN.portalTransit.resumeArrival(null !== eN && void 0 !== eN ? eN : null), (null !== eN && void 0 !== eN ? eN : ON) === ON && (qN = EN.k.subscribe("toggleMenu", (NN => {
              "inventory|Workbench" === NN && "cross_to_hub" === uN.quests.getTrackedQuestId() && oN.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [tN, ON] of Object.entries(null !== (nN = DN[null !== eN && void 0 !== eN ? eN : ""]) && void 0 !== nN ? nN : {})) {
              var nN;
              zN.set(tN, new CK({
                hasChunk: (nN, eN, tN) => NN.isBlockInLoadedChunk(nN, eN, tN),
                FY: (nN, eN, tN) => NN.blockIdToBlockName(NN.getBlockId(nN, eN, tN)),
                zT: (nN, eN, tN, ON) => {
                  NN.zT(nN, eN, tN, ON)
                },
                playParticles: nN => {
                  NN.playParticleEffect(nN)
                }
              }, ON))
            }
            cN = (0, GK.d)((NN => (0, Gn.f)(NN) ? (0, Gn.c)(NN) : null)), uN.resolveItemName = (nN, eN) => {
              const tN = NN.getItemStat(VN, nN, "displayName");
              return tN && "object" === typeof tN && "translationKey" in tN ? eN(tN.translationKey, (0, BO.n)(tN.params, gK.d.shown)) : "string" === typeof tN ? eN(tN) : nN
            }, uN.quests.notifications.onShown = NN => {
              "quest" === NN ? oN.playSound(VN, "magicAccent1", 1, 1) : "skillLevel" === NN ? oN.playSound(VN, "magicAccent1", 1, .6) : "landmark" === NN ? oN.playSound(VN, "trumpetFlare", 1, .6) : "npcNote" === NN ? oN.playSound(VN, "magicAccent2", .8, 1.1) : "started" === NN ? oN.playSound(VN, (0, dK.e)("bigDrumSwish"), 1, 1) : oN.playSound(VN, (0, dK.e)("rpgHandleSmallLeather"), 1, 1)
            }, uN.forge.onPartSelected = () => {
              oN.playSound(VN, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, uN.forge.onOpened = () => {
              ! function(NN) {
                NN.preloadSounds(BK(4, !0).map((NN => NN.sound)))
              }(NN)
            }, uN.forge.onForgeStarted = (nN, eN, tN) => function(NN, nN, eN, tN, ON) {
              const VN = [],
                uN = [],
                KN = eN => {
                  const tN = NN.playSound(nN, eN.oL ? (0, dK.e)(eN.sound) : eN.sound, eN.volume, eN.rate);
                  tN && (uN.push(tN), void 0 !== eN.cutAfter && VN.push(setTimeout((() => {
                    tN.fade(tN.getVolume(), 0, 300)
                  }), eN.cutAfter)))
                };
              for (const HN of BK(eN, tN)) ON ? VN.push(setTimeout((() => {
                KN(HN)
              }), Math.max(0, HN.beat - HN.lead / HN.rate))) : HN.beat !== ke && "magicAccent2" !== HN.sound && "trumpetFlare" !== HN.sound || KN(HN);
              return () => {
                for (const NN of VN) clearTimeout(NN);
                for (const NN of uN) NN.fade(NN.getVolume(), 0, 120)
              }
            }(NN, VN, nN, eN, tN), uN.smuggler.onBought = () => {
              (0, iK.c)(oN, VN)
            }, uN.compass.register(new jN(uN.map, !0)), uN.compass.register(new jN(uN.map, !1)), uN.compass.register(new hN(uN.map)), uN.compass.register(new RN((() => uN.quests.getSnapshot().compassTarget)));
            for (const eN of ["enemy", "npc"]) uN.compass.register(new TN(uN.map, eN, (nN => NN.checkValid(nN) ? NN.EY(nN) : void 0), (nN => NN.isAlive(nN))))
          },
          onAfterRender: (NN, nN) => {
            const eN = oN.checkValid(VN) ? oN.EY(VN) : null;
            uN.navigation.afterRender(eN, performance.now(), nN), uN.glowtide.afterRender(eN, nN.cameraHeading), uN.tideCharts.afterRender(eN), QN.afterRender()
          },
          onClose: () => {
            var NN, nN, eN, tN, ON, VN, fN, dN, BN, jN, TN, hN, RN, iN, wN;
            qN && EN.k.unsubscribe(qN), null === (NN = cN) || void 0 === NN || NN(), WN.dispose(), null === (nN = yN) || void 0 === nN || nN.dispose(), QN.dispose(), uN.dispose(), null === (eN = KN) || void 0 === eN || eN(), null === (tN = HN) || void 0 === tN || tN(), null === (ON = FN) || void 0 === ON || ON(), null === (VN = rN) || void 0 === VN || VN(), null === (fN = LN) || void 0 === fN || fN(), null === (dN = XN) || void 0 === dN || dN(), null === (BN = undefined) || void 0 === BN || BN(), null === (jN = YN) || void 0 === jN || jN(), null === (TN = gN) || void 0 === TN || TN(), null === (hN = JN) || void 0 === hN || hN(), null === (RN = ZN) || void 0 === RN || RN(), null === (iN = undefined) || void 0 === iN || iN(), null === (wN = GN) || void 0 === wN || wN()
          },
          onPlayerChangeBlock: (NN, nN, tN, ON, KN, HN) => {
            if (NN === VN && "Air" === HN) {
              const NN = oN.getClientOption(VN, "creative");
              uN.skills.predictBlock([nN, tN, ON], KN, NN);
              const HN = function(NN, nN) {
                  if ("hub" === nN || "farming_1" === nN || "mining_1" === nN) return !SN.has(NN) || "hub" !== nN && "mining_1" !== nN ? Object.hasOwn(vN, NN) ? vN[NN] : void 0 : pN
                }(KN, eN),
                FN = ("hub" === eN || "mining_1" === eN) && (dN.fe.some((NN => NN === KN)) || Object.hasOwn(kN, KN) || "mining_1" === eN && "Block of Coal" === KN);
              NN || void 0 === HN && !FN || oN.zT(nN, tN, ON, null !== HN && void 0 !== HN ? HN : pN)
            }
          },
          onPlayerAttackEntity: (NN, nN) => {
            if (NN !== VN || "Player" !== oN.getEntityType(nN)) return;
            const [eN, tN, ON] = oN.EY(nN);
            oN.burstParticlePreset("critical", [eN, tN + 1, ON], 10)
          },
          onChangeBlockFail: NN => {
            for (const {
                dV: nN
              }
              of NN) uN.skills.rejectBlock(nN)
          },
          onReceivedMessageFromServer: (NN, nN) => {
            if ("skyblockGatedPortal" === NN) {
              var eN;
              const [NN, tN] = nN;
              return void(null === (eN = zN.get(NN)) || void 0 === eN || eN.vr(tN))
            }
            if ("skyblockDailyReward" === NN) return void uN.dailyReward.vr(nN);
            if ("skyblockMailbox" === NN) return void uN.mailbox.vr(nN);
            if ("skyblockPortalTransit" === NN) return void uN.portalTransit.vr(nN);
            if ("skyblockLava" === NN) return void WN.vr(nN);
            if ("skyblockForge" === NN) return void uN.forge.vr(nN);
            if ("skyblockMagmaward" === NN) return void uN.magmaward.vr(nN);
            if ("skyblockGlowtide" === NN) return void uN.glowtide.vr(nN);
            if ("skyblockGlowMeter" === NN) return void uN.glowMeter.vr(nN);
            if ("skyblockHushWait" === NN) return void uN.hushWait.vr(nN);
            if ("skyblockPassage" === NN) {
              const NN = nN;
              return uN.passage.vr(NN), uN.reachLog.receivePassagePhase(NN.passagePhase), JN ??= (0, iN.B)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: uN.passage.show
              }), void uN.keepersChair.receivePassage({
                keepersChairPassagePhase: NN.passagePhase,
                keepersChairPassageNextPhase: NN.passageNextPhase,
                keepersChairPassageTurnsInMs: NN.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === NN) {
              const NN = nN;
              return uN.tideCharts.vr(NN), void(NN.tideCharts.length > 0 && (ZN ??= (0, iN.B)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: uN.tideCharts.show
              })))
            }
            if (NN === lN.x) {
              var tN;
              const {
                hookId: NN,
                waiting: eN
              } = nN;
              return void QN.hookWaiting(NN, null !== (tN = null === eN || void 0 === eN ? void 0 : eN.remainingMs) && void 0 !== tN ? tN : null)
            }
            if ("skyblockBiteTell" === NN) return void UN.receiveTell(nN);
            if ("skyblockSmuggler" === NN) return void uN.smuggler.vr(nN);
            if ("skyblockKeepersChair" === NN) return uN.keepersChair.vr(nN), void uN.lampLight.setAtChair(uN.keepersChair.isAtChair());
            if ("skyblockLampLight" === NN) {
              const NN = nN;
              var ON;
              if (uN.lampLight.vr(NN), NN.lampLightReleasing) gN ??= (0, iN.B)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  uN.lampLight.setRelease(!1)
                }
              });
              else null === (ON = gN) || void 0 === ON || ON(), gN = void 0;
              return
            }
            if ("skyblockRegulars" === NN) return void uN.regulars.vr(nN);
            if ("skyblockHiddenWaters" === NN) return void uN.hiddenWaters.vr(nN);
            if ("skyblockReachLog" === NN) return uN.reachLog.vr(nN), void(YN ??= (0, iN.B)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Tt
              },
              onClick: uN.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === NN) {
              for (const [NN, eN, tN, ON] of nN) oN.zT(NN, eN, tN, ON);
              return
            }
            if ("skyblockHud" === NN) uN.receiveHud(nN);
            else if ("skyblockMap" === NN) uN.map.vr(nN);
            else if (NN === xN.d) uN.skills.vr(nN);
            else if (NN === sN && "dialogue" === nN.kind) uN.dialogue.vr(nN);
            else if (NN === sN) uN.quests.vr(nN);
            else if ("skyblockDungeons" === NN) uN.dungeons.vr(nN);
            else if ("sbCollections" === NN) uN.collections.vr(nN);
            else if ("skyblockQuestGraph" === NN) uN.questGraph.vr(nN);
            else {
              if ("skyblockAutographs" !== NN) return;
              uN.autographs.vr(nN)
            }
            if (!HN && uN.map.getSnapshot().enabled) {
              const NN = (0, iN.B)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: uN.map.show
                }),
                nN = (0, PN.L)(uN.map.show);
              HN = () => {
                NN(), nN()
              }
            }!FN && uN.skills.getSnapshot().enabled && (FN = (0, iN.B)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: uN.skills.show
            })), !XN && uN.collections.getSnapshot().enabled && (XN = (0, iN.B)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: uN.collections.show
            })), !rN && uN.quests.getSnapshot().enabled && (rN = (0, iN.B)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: uN.quests.show
            })), !GN && uN.autographs.getSnapshot().enabled && (GN = (0, iN.B)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: uN.autographs.show
            }));
            const VN = uN.dungeons.getSnapshot().enabled;
            var fN;
            (FN || rN || VN) && BN !== VN && (BN = VN, null === (fN = LN) || void 0 === fN || fN(), LN = (0, iN.B)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: MK
              },
              disabled: !VN,
              panel: !0,
              onClick: uN.dungeons.show
            }));
            KN || (KN = (0, PN.R)((0, wN.createElement)(fK, {
              controller: uN
            }), {
              content: (0, wN.createElement)(rK, {
                controller: uN
              }),
              onClose: uN.close
            }))
          },
          kr: () => {
            var NN;
            for (const nN of zN.values()) nN.kr();
            WN.kr(), null === (NN = yN) || void 0 === NN || NN.kr(), uN.skills.kr(), uN.quests.kr(), uN.dailyReward.kr(), uN.mailbox.kr(), uN.map.kr()
          }
        }
      }
  },
  42765: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      f: () => ON
    });
    var tN = eN(448);
    const ON = (0, tN.Xb)([0, 0, -1]),
      VN = [{
        name: "S",
        bearing: (0, tN.Xb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, tN.Xb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: ON
      }, {
        name: "W",
        bearing: (0, tN.Xb)([1, 0, 0])
      }]
  },
  42760: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(42765);

    function ON(NN, nN, eN) {
      return [100 * (eN.mapMaxX - NN) / (eN.mapMaxX - eN.mapMinX), 100 * (nN - eN.mapMinZ) / (eN.mapMaxZ - eN.mapMinZ)]
    }

    function VN(NN, nN, eN, VN) {
      const [uN, KN] = ON(NN, nN, VN), HN = tN.f - eN;
      return {
        rotation: HN,
        transform: `rotate(${HN}rad) translate(-${uN}%, -${KN}%)`
      }
    }
  },
  42779: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => lN
    });
    var tN = eN(921),
      ON = eN(125),
      VN = eN(3723),
      uN = eN(41986),
      KN = eN(42787),
      HN = eN(888),
      FN = eN(40324),
      fN = eN(27);
    const rN = [.5, .75],
      dN = [.9, 1.1],
      LN = HN.d.Xh * HN.d.playerEyeToHeightRatio;
    class BN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TN;
        this.localPlayerId = NN, this.ambientLoops = nN, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          lV: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var NN, nN;
          null === (NN = this.loops[0]) || void 0 === NN || NN.setRelativeVolume(this.levels[0]), null === (nN = this.loops[1]) || void 0 === nN || nN.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(NN, nN, eN) {
        XN(this.ear, NN[0], NN[1] + LN, NN[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - nN, .001)), this.upStretch = Math.max(1, 9 / Math.max(eN + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(NN, nN, eN, tN) {
        if (!this.loopsOn) return;
        const ON = this.earSq(NN + .5, nN + 1, eN + .5);
        ON < this.nearestSq && (this.nearestSq = ON, XN(this.nearest, NN + .5, nN + 1, eN + .5), XN(this.nearestCell, NN, nN, eN), this.nearestId = tN)
      }
      endSweep(NN, nN, eN) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && hN(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < hN(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), RN(this.secondCell, this.firstCell), this.secondId = this.firstId, RN(this.second, this.placed[1])), this.place(NN, 0, this.nearest), RN(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(NN, nN, eN) ? this.place(NN, 1, this.second) : this.stopLoop(1))
      }
      pop(NN, nN) {
        var eN;
        if (hN(nN[0], nN[1], nN[2], this.ear) > 36) return;
        const tN = (0, FN.e)("lavaPop");
        tN && (RN(this.popAt, nN), null === (eN = NN.playSound(this.localPlayerId, tN, YN(rN), YN(dN), this.popSettings)) || void 0 === eN || eN.setPannerAttr(jN))
      }
      loopAt(NN) {
        return this.loops[NN] ? this.placed[NN] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (fN.k.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (fN.k.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(NN, nN, eN) {
        let {
          xs: tN,
          ys: ON,
          zs: VN,
          blockIds: uN
        } = nN, KN = -1, HN = 81;
        for (let jN = 0; jN < eN; jN++) {
          const NN = tN[jN] + .5,
            nN = ON[jN] + 1,
            eN = VN[jN] + .5;
          if (hN(NN, nN, eN, this.nearest) < 25) continue;
          const uN = this.earSq(NN, nN, eN);
          uN < HN && (HN = uN, KN = jN)
        }
        const [FN, fN, rN] = this.secondCell, [dN, LN, BN] = this.second;
        return !!(this.loops[1] && NN.getBlockId(FN, fN, rN) === this.secondId && 0 === NN.getBlockId(FN, fN + 1, rN) && hN(dN, LN, BN, this.nearest) >= 25 && Math.sqrt(this.earSq(dN, LN, BN)) < Math.min(9, Math.sqrt(HN) + 2)) || !(KN < 0) && (XN(this.secondCell, tN[KN], ON[KN], VN[KN]), this.secondId = uN[KN], XN(this.second, tN[KN] + .5, ON[KN] + 1, VN[KN] + .5), !0)
      }
      place(NN, nN, eN) {
        const tN = Math.sqrt(this.earSq(eN[0], eN[1], eN[2])),
          ON = Math.max(0, Math.min(1, (9 - tN) / 5)),
          VN = Math.sqrt(hN(eN[0], eN[1] + LN, eN[2], this.ear)),
          uN = .6 * ON * Math.min(1, 4 / VN);
        RN(this.placed[nN], eN);
        const KN = this.loops[nN];
        KN ? Math.abs(uN - this.levels[nN]) > .002 && (this.levels[nN] = uN, KN.setRelativeVolume(uN)) : (this.levels[nN] = uN, this.loops[nN] = NN.playSound(this.localPlayerId, "lavaNear", uN, 1, void 0, !0), this.volumeWatch ??= fN.k.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= fN.k.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(NN, nN, eN) {
        const tN = nN - this.ear[1];
        return (NN - this.ear[0]) ** 2 + (tN * (tN > 0 ? this.upStretch : this.downStretch)) ** 2 + (eN - this.ear[2]) ** 2
      }
      stopLoop(NN) {
        var nN;
        null === (nN = this.loops[NN]) || void 0 === nN || nN.stop(), this.loops[NN] = null
      }
    }
    const jN = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function TN() {
      return !0
    }

    function hN(NN, nN, eN, tN) {
      return (NN - tN[0]) ** 2 + (nN - tN[1]) ** 2 + (eN - tN[2]) ** 2
    }

    function RN(NN, nN) {
      NN[0] = nN[0], NN[1] = nN[1], NN[2] = nN[2]
    }

    function XN(NN, nN, eN, tN) {
      NN[0] = nN, NN[1] = eN, NN[2] = tN
    }

    function YN(NN) {
      let [nN, eN] = NN;
      return nN + Math.random() * (eN - nN)
    }
    const gN = 17,
      JN = Math.ceil(4.25),
      iN = 64,
      wN = 6 - .3 * Math.SQRT2,
      ZN = {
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
        blendMode: VN.g.Add,
        soft: !1
      },
      bN = {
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
        blendMode: VN.g.Add,
        soft: !1
      },
      GN = {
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
        blendMode: VN.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      sN = {
        ...GN,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      cN = [.45, 0, .45],
      oN = [.04, 0, .04],
      yN = [.08, 0, .08],
      CN = [.35, 0, .35];

    function MN(NN, nN) {
      return Math.ceil((nN * NN.life[1] + 1) * NN.count)
    }
    const DN = MN(ZN, 4),
      pN = MN(bN, .5),
      vN = MN(GN, .5),
      IN = MN(sN, .6);

    function SN(NN, nN, eN, tN, ON, VN, uN) {
      NN.xs[nN] = eN, NN.ys[nN] = tN, NN.zs[nN] = ON, NN.blockIds[nN] = VN, NN.surfaceYs[nN] = uN
    }

    function kN() {
      return {
        xs: new Int32Array(iN),
        ys: new Int32Array(iN),
        zs: new Int32Array(iN),
        blockIds: new Uint16Array(iN),
        surfaceYs: new Float32Array(iN)
      }
    }
    class UN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = NN, this.sounds = nN, this.lava = new Uint8Array(65536), this.fluidColumn = (0, uN.q)(), this.embers = new KN.g(ZN, DN, cN), this.pops = new KN.g(bN, pN, oN), this.popSmoke = new KN.g(GN, vN, yN), this.smoke = new KN.g(sN, IN, CN), this.live = kN(), this.count = 0, this.next = kN(), this.seen = 0, this.nearLive = kN(), this.nearCount = 0, this.nearNext = kN(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(JN * gN), this.heights = new Int32Array(JN * gN), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const eN of (0, uN.j)("lava")) this.lava[eN] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(NN, nN) {
        this.frame++;
        const eN = NN.particlesEnabled();
        if (eN || this.sounds) {
          if (this.band < 4) this.sweepBand(NN);
          else {
            const nN = performance.now();
            if (nN - this.lastSweepMs >= 500) {
              const eN = NN.getPositionView(this.localPlayerId);
              if (!eN) return void this.reset();
              this.lastSweepMs = nN, this.startSweep(eN), this.sweepBand(NN)
            }
          }
          this.emit(NN, Math.min(nN, 250) / 1e3, eN)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var NN;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (NN = this.sounds) || void 0 === NN || NN.stop()
      }
      startSweep(NN) {
        var nN;
        this.x0 = Math.floor(NN[0]) - 8, this.y0 = Math.floor(NN[1]) - 5, this.z0 = Math.floor(NN[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = NN[0], this.ear[1] = NN[1] + LN, this.ear[2] = NN[2], this.feetY = NN[1], this.band = 0, null === (nN = this.sounds) || void 0 === nN || nN.beginSweep(NN, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(NN) {
        const {
          ids: nN,
          heights: eN,
          next: tN,
          nearNext: ON,
          ear: VN,
          x0: KN,
          y0: HN
        } = this, FN = this.z0 + this.band * JN, fN = Math.min(FN + JN, this.z0 + gN), rN = (fN - FN) * gN;
        NN.readColumnTops(KN, FN, KN + gN, fN, HN, HN + 5 + 3 + 1, this.lava, nN, eN);
        const dN = NN.drawsLoweredFluidTops();
        for (let jN = 0; jN < rN; jN++) {
          var LN;
          const HN = nN[jN];
          if (0 === HN) continue;
          const fN = KN + jN % gN,
            rN = eN[jN],
            BN = FN + Math.floor(jN / gN);
          if (!NN.isBlockInLoadedChunk(fN, rN + 1, BN) || 0 !== NN.getBlockId(fN, rN + 1, BN)) continue;
          null === (LN = this.sounds) || void 0 === LN || LN.offer(fN, rN, BN, HN), this.seen++;
          const TN = this.seen <= iN ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            hN = rN + 1 - (dN ? (this.fluidColumn[HN] & uN.c) / 16 : 0);
          TN < iN && SN(tN, TN, fN, rN, BN, HN, hN);
          const RN = fN + .5 - VN[0],
            XN = BN + .5 - VN[2],
            YN = Math.max(Math.abs(hN - VN[1]), Math.abs(hN - this.feetY));
          if (RN * RN + YN * YN + XN * XN <= wN * wN) {
            this.nearSeen++;
            const NN = this.nearSeen <= iN ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            NN < iN && SN(ON, NN, fN, rN, BN, HN, hN)
          }
        }
        var BN;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, iN), this.next = this.live, this.live = tN, this.nearCount = Math.min(this.nearSeen, iN), this.nearNext = this.nearLive, this.nearLive = ON, null === (BN = this.sounds) || void 0 === BN || BN.endSweep(NN, tN, this.count))
      }
      emit(NN, nN, eN) {
        const tN = this.count;
        if (0 === tN) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var ON;
        (this.emberBudget = QN(this.emberBudget, tN, 3, 4, nN), this.popBudget = QN(this.popBudget, this.nearCount, 14, .5, nN), this.smokeBudget = QN(this.smokeBudget, tN, 6, .6, nN), eN && this.emberBudget >= 1 && this.pickCell(NN, this.live, tN, 0) && this.embers.emit(NN, this.centre, this.frame) && this.emberBudget--, eN && this.smokeBudget >= 1 && this.pickCell(NN, this.live, tN, 0) && this.smoke.emit(NN, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(NN, this.nearLive, this.nearCount, .3) && (!eN || this.pops.emit(NN, this.centre, this.frame))) && (eN && this.popSmoke.emit(NN, this.centre, this.frame), null === (ON = this.sounds) || void 0 === ON || ON.pop(NN, this.centre), this.popBudget--)
      }
      pickCell(NN, nN, eN, tN) {
        const ON = Math.floor(Math.random() * eN),
          VN = nN.xs[ON],
          uN = nN.ys[ON],
          KN = nN.zs[ON];
        if (NN.getBlockId(VN, uN, KN) !== nN.blockIds[ON] || 0 !== NN.getBlockId(VN, uN + 1, KN)) return !1;
        const HN = this.centre;
        return HN[0] = VN + .5 + tN * (2 * Math.random() - 1), HN[1] = nN.surfaceYs[ON], HN[2] = KN + .5 + tN * (2 * Math.random() - 1), !0
      }
    }

    function QN(NN, nN, eN, tN, ON) {
      return Math.min(NN + Math.min(nN / eN, tN) * ON, 2)
    }

    function lN(NN, nN) {
      let eN;
      const VN = new UN(NN, new BN(NN, nN));
      return {
        onCreate(NN) {
          eN = NN,
            function() {
              return "undefined" !== typeof window && (NN = (0, ON.isMobile)(), nN = (0, tN.d)(), NN && null !== nN && xN.has(nN));
              var NN, nN
            }() && VN.drawNoParticles()
        },
        onAfterRender(NN) {
          VN.onAfterRender(eN, NN)
        },
        onClose() {
          VN.dispose()
        }
      }
    }
    const xN = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  40189: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      d: () => tN
    });
    const tN = "skyblockSkills",
      ON = "skills_test_gym"
  },
  42846: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  42852: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  42859: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  42866: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  42870: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  42874: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  42882: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  42890: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  42898: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  42907: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  42915: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  42918: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  42925: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  42932: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);