export const id = 265;
export const ids = [63, 265];
export const modules = {
  41529: (VV, XV, PV) => {
    var tV = {
      "./combat_1.png": 41534,
      "./dungeon_crumbling_crypt.png": 41536,
      "./dungeon_frozen_hollow.png": 41544,
      "./dungeon_wildwood_grove.png": 41548,
      "./dungeons.png": 41556,
      "./farming_1.png": 41560,
      "./fishing_1.png": 41567,
      "./hub.png": 41576,
      "./island.png": 41583,
      "./mining_1.png": 41587,
      "./mining_1_bridge.png": 41594,
      "./mining_1_gallery.png": 41599,
      "./mining_1_hollow.png": 41603,
      "./mining_1_village.png": 41609
    };

    function pV(VV) {
      var XV = fV(VV);
      return PV(XV)
    }

    function fV(VV) {
      if (!PV.o(tV, VV)) {
        var XV = new Error("Cannot find module '" + VV + "'");
        throw XV.code = "MODULE_NOT_FOUND", XV
      }
      return tV[VV]
    }
    pV.keys = function() {
      return Object.keys(tV)
    }, pV.resolve = fV, VV.exports = pV, pV.id = 41529
  },
  41637: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      h: () => fV
    });
    const tV = new WeakMap;

    function pV(VV, XV) {
      return tV.set(VV, XV), VV
    }

    function fV(VV) {
      var XV;
      return null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : null
    }
  },
  41482: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => tV
    });
    class tV {
      constructor(VV, XV, PV) {
        this.mZ = VV, this.beforeOpen = XV, this.afterClose = PV, this.open = !1, this.KL = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.KL && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(VV) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(VV)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.KL = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.KL || (this.snapshot = this.buildSnapshot(), this.mZ(this.snapshot))
      }
    }
  },
  41643: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      SkyblockEntityFacing: () => SV,
      needsSkyblockEntityFacing: () => IV
    });
    var tV = PV(672),
      pV = PV(3333),
      fV = PV(41651);

    function IV(VV, XV) {
      if (VV.metaInfo === tV.e || "Iron Guardian" === VV.type || "Gold Guardian" === VV.type) return !0;
      if ("Pig" === VV.type) return "sitting" === VV.pose;
      if ("Person" !== VV.meshKind || void 0 === VV.meshOpts) return !1;
      let PV = null === XV || void 0 === XV ? void 0 : XV.get(VV.meshOpts);
      if (void 0 === PV) {
        var fV, IV;
        const tV = (0, pV.h)(VV);
        PV = !1, "pig_napoleon" === (null === tV || void 0 === tV || null === (fV = tV.opts.textures) || void 0 === fV ? void 0 : fV.head) ? PV = !0 : "npc_pig_head" === (null === tV || void 0 === tV || null === (IV = tV.opts.textures) || void 0 === IV ? void 0 : IV.head) && (PV = "sitting" === tV.opts.pose || "sitting"), XV && (XV.size >= 256 && XV.clear(), XV.set(VV.meshOpts, PV))
      }
      return "sitting" === PV ? "sitting" === VV.pose : PV
    }(0, fV.f)("skyblock", ((VV, XV) => {
      XV.setFacingTolerance(IV(VV) ? 0 : null)
    }));
    class SV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = VV, this.alsoVisit = XV, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = VV => {
          var XV;
          const PV = this.api.getEntityInfo(VV);
          PV && (IV(PV, this.meshFacingCache) && (this.api.setFacingTolerance(VV, 0), this.nextFacing.add(VV)), null === (XV = this.alsoVisit) || void 0 === XV || XV.call(this, VV, PV))
        }
      }
      rc() {
        const {
          api: VV
        } = this, XV = this.nextFacing;
        VV.forEachEntity(this.visit);
        for (const PV of this.facing) XV.has(PV) || VV.setFacingTolerance(PV, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = XV
      }
      dispose() {
        for (const VV of this.facing) this.api.setFacingTolerance(VV, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  41463: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => uS
    });
    var tV = PV(41418);
    const pV = "island";
    var fV = PV(41471);

    function IV(VV, XV, PV) {
      const tV = "local" === XV,
        IV = VV.background,
        gV = XV => IV ? (0, fV.e)(XV[0] - VV.mapOrigin[0], XV[2] - VV.mapOrigin[2], IV.bounds) : [50, 50],
        jV = (VV.insideDungeon ? [] : VV.landmarks).map((VV => {
          var XV, tV;
          return {
            id: VV.id,
            name: PV(VV.visited && VV.nameKey ? null !== (XV = VV.mapLabelKey) && void 0 !== XV ? XV : VV.nameKey : "skyblockGame:mapUnknown"),
            icon: VV.visited && null !== (tV = VV.icon) && void 0 !== tV ? tV : "unknown",
            visited: VV.visited,
            current: !1,
            position: gV(VV.position),
            travelKind: "landmark",
            travelId: VV.id
          }
        })),
        ZV = VV.zones.map((XV => {
          var tV;
          return {
            id: XV.id,
            name: PV(XV.visited && XV.nameKey ? XV.nameKey : "skyblockGame:mapUnknown"),
            icon: XV.visited && null !== (tV = XV.icon) && void 0 !== tV ? tV : "unknown",
            visited: XV.visited,
            current: XV.id === VV.zoneId,
            position: XV.position,
            thumbnail: XV.visited ? XV.id : void 0,
            travelKind: "zone",
            travelId: XV.id
          }
        })),
        cV = VV.insideDungeon || !IV ? [] : VV.portals.map((VV => {
          var XV;
          return {
            id: VV.id,
            name: PV(null !== (XV = VV.nameKey) && void 0 !== XV ? XV : "skyblockGame:mapUnknown"),
            icon: VV.visited ? "dungeons" === VV.destination ? "portal_orange" : "portal" : "unknown",
            visited: VV.visited,
            current: !1,
            position: gV(VV.position),
            colour: VV.colour,
            travelKind: "zone",
            travelId: VV.destination
          }
        })),
        bV = tV ? jV : ZV,
        kV = bV.filter((VV => VV.visited)).length,
        LV = IV ? (IV.bounds.mapMaxX - IV.bounds.mapMinX) / (IV.bounds.mapMaxZ - IV.bounds.mapMinZ) : 2,
        TV = IV ? JSON.stringify([IV.bounds, VV.mapOrigin]) : "";
      return {
        local: tV,
        points: bV,
        portals: tV ? cV : [],
        progress: bV.length ? PV("skyblockGame:mapDiscovered", {
          current: String(kV),
          total: String(bV.length)
        }) : null,
        percent: bV.length ? 100 * kV / bV.length : 0,
        canTravel: [...bV, ...tV ? cV : []].some((VV => VV.visited && !VV.current)),
        noLandmarks: tV && !VV.insideDungeon && 0 === jV.length,
        background: IV ? {
          imageKey: IV.imageKey,
          fallbackImageKey: VV.zoneId,
          geometryKey: TV,
          label: PV(IV.labelKey),
          colour: IV.backgroundColour,
          ratio: LV
        } : null,
        connections: SV(VV.zones),
        minimap: IV ? {
          imageKey: IV.imageKey,
          fallbackImageKey: VV.zoneId,
          geometryKey: TV,
          label: PV(IV.labelKey),
          colour: IV.backgroundColour,
          caption: PV(VV.zoneId === pV ? "skyblockGame:zoneIsland" : IV.labelKey),
          width: (IV.bounds.mapMaxX - IV.bounds.mapMinX) / IV.minimapSpan * 100 + "%",
          height: (IV.bounds.mapMaxZ - IV.bounds.mapMinZ) / IV.minimapSpan * 100 + "%",
          markers: [...jV, ...cV]
        } : null
      }
    }

    function SV(VV) {
      const XV = new Set;
      return VV.flatMap((PV => PV.connections.flatMap((tV => {
        const pV = VV.find((VV => VV.id === tV)),
          fV = [PV.id, tV].sort().join("|");
        return !pV || XV.has(fV) ? [] : (XV.add(fV), [{
          id: `${PV.id}-${tV}`,
          start: PV.position,
          end: pV.position,
          explored: PV.visited && pV.visited
        }])
      }))))
    }
    var gV = PV(41482);
    class jV extends gV.c {}
    const ZV = "skyblockMapView";
    class cV extends jV {
      constructor(VV, XV, PV) {
        let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(VV, pV, fV), this.requestTravel = XV, this.translate = PV, this.now = IV, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = VV => {
          this.tab = VV, this.feedbackKey = "", this.emit()
        }, this.travel = (VV, XV) => {
          if (!this.map || this.pending || this.KL) return;
          const PV = ("zone" === VV ? this.map.zones : this.map.landmarks).find((VV => VV.id === XV));
          if (PV) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in PV && !PV.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (PV.visited)
              if ("zone" === VV && XV === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const PV = ++this.nextRequestId;
                this.pending = {
                  requestId: PV,
                  expiresAt: this.now() + tV.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: VV,
                  mapTravelTargetId: XV,
                  mapTravelRequestId: PV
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
      setTranslator(VV) {
        this.translate = VV, this.emit()
      }
      Oc(VV) {
        var XV;
        if (!this.KL)
          if ("entities" !== VV.kind)
            if ("open" !== VV.kind) {
              var PV, tV;
              if ("snapshot" === VV.kind)(null === (PV = VV.snapshot) || void 0 === PV ? void 0 : PV.zoneId) !== (null === (tV = this.map) || void 0 === tV ? void 0 : tV.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = VV.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === VV.kind) {
                var pV;
                VV.requestId === (null === (pV = this.pending) || void 0 === pV ? void 0 : pV.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (VV.requestId === (null === (XV = this.pending) || void 0 === XV ? void 0 : XV.requestId)) {
                var fV;
                this.pending = null, this.feedbackKey = null !== (fV = VV.errorKey) && void 0 !== fV ? fV : "", null === VV.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = VV.entities
      }
      rc() {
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
          presentation: this.map ? IV(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var bV = PV(411);
    const kV = 67.5 * Math.PI / 180;

    function LV(VV, XV) {
      const PV = Math.abs(VV);
      if (PV > kV || XV.trackHalfWidth <= 0) return null;
      const tV = XV.trackHalfWidth,
        pV = XV.screenHalfWidth / (XV.tanHalfFovX * Math.max(.5, Math.cos(XV.pitch))),
        fV = Math.min(Math.atan(.6 * tV / pV), .75 * kV),
        IV = pV * Math.tan(fV);
      let SV;
      if (PV <= fV) SV = pV * Math.tan(PV);
      else {
        const VV = kV - fV,
          XV = Math.max(0, pV * VV / (Math.cos(fV) ** 2 * (tV - IV)) - 1),
          gV = (PV - fV) / VV;
        SV = IV + (tV - IV) * (1 + XV) * gV / (1 + XV * gV)
      }
      return 50 + Math.sign(VV) * SV * 50 / tV
    }
    class TV {
      constructor(VV, XV) {
        this.map = VV, this.visited = XV, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = XV ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const VV = this.map.getSnapshot().map;
        return !VV || VV.insideDungeon ? [] : VV.landmarks.filter((VV => VV.visited === this.visited)).map((VV => {
          var XV, PV;
          return {
            id: `landmark:${VV.id}`,
            position: VV.position,
            icon: null !== (XV = VV.icon) && void 0 !== XV ? XV : "unknown",
            nameKey: null !== (PV = VV.nameKey) && void 0 !== PV ? PV : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class wV {
      constructor(VV, XV, PV, tV) {
        this.map = VV, this.kind = XV, this.position = PV, this.alive = tV, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = XV, this.range = "enemy" === XV ? 48 : 64, this.limit = 12
      }
      jU(VV) {
        if ("enemy" !== this.kind || this.alive(VV.Qf)) return this.position(VV.Qf)
      }
      getPoints() {
        const VV = [];
        for (const tV of this.map.getEntities()) {
          if (tV.kind !== this.kind || "enemy" === this.kind && !this.alive(tV.compassEntityId)) continue;
          const pV = this.position(tV.compassEntityId);
          var XV, PV;
          if (pV) VV.push({
            id: `${this.kind}:${tV.compassEntityId}`,
            Qf: tV.compassEntityId,
            kind: this.kind,
            icon: null !== (XV = tV.icon) && void 0 !== XV ? XV : tV.npcSkin ? `npc_${tV.npcSkin}` : this.kind,
            displayName: tV.displayName,
            position: pV,
            nameKey: null !== (PV = tV.nameKey) && void 0 !== PV ? PV : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return VV
      }
    }
    class nV {
      constructor(VV) {
        this.map = VV, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const VV = this.map.getSnapshot().map;
        return !VV || VV.insideDungeon ? [] : VV.portals.map((VV => {
          var XV;
          return {
            id: "portal:" + VV.id,
            kind: "portal",
            position: VV.position,
            nameKey: null !== (XV = VV.nameKey) && void 0 !== XV ? XV : "skyblockGame:compassUnvisitedZone",
            icon: VV.visited ? "dungeons" === VV.destination ? "portal_orange" : "portal" : "unknown",
            colour: VV.colour
          }
        }))
      }
    }
    class eV {
      constructor(VV) {
        this.target = VV, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const VV = this.target();
        return VV ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: VV.position,
          nameKey: VV.nameKey
        }] : []
      }
    }

    function sV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV.position;
      const pV = tV[0] - XV[0],
        fV = tV[2] - XV[2];
      return {
        ...VV,
        position: tV,
        offset: bV.e.computeShortestRotation(PV, (0, bV.Pb)([pV, 0, fV])),
        distance: Math.hypot(pV, tV[1] - XV[1], fV)
      }
    }
    let YV;

    function UV(VV, XV) {
      var PV;
      return (null === (PV = YV) || void 0 === PV ? void 0 : PV.locale) !== XV && (YV = {
        locale: XV,
        near: new Intl.NumberFormat(XV, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(XV, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (VV < 10 ? YV.near : YV.far).format(VV)
    }
    class CV {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(VV) {
        return this.providers.set(VV.id, VV), this.refreshAt = 0, () => {
          this.providers.get(VV.id) === VV && (this.providers.delete(VV.id), this.refreshAt = 0)
        }
      }
      frame(VV, XV, PV) {
        if (PV >= this.refreshAt) {
          this.refreshAt = PV + 200, this.candidates = [];
          for (const XV of this.providers.values()) {
            if (!XV.enabled) continue;
            const PV = XV.getPoints().map((XV => {
              const PV = XV.position;
              return {
                point: XV,
                distance: Math.hypot(PV[0] - VV[0], PV[1] - VV[1], PV[2] - VV[2])
              }
            })).filter((VV => VV.distance <= XV.range)).sort(((VV, XV) => VV.distance - XV.distance)).slice(0, XV.limit);
            for (const {
                point: VV
              }
              of PV) this.candidates.push({
              provider: XV,
              point: VV
            })
          }
        }
        const tV = [];
        for (const {
            point: pV,
            provider: fV
          }
          of this.candidates) {
          if (!fV.enabled) continue;
          const PV = fV.jU ? fV.jU(pV) : pV.position;
          if (PV) {
            const fV = sV(pV, VV, XV, PV);
            Math.abs(fV.offset) <= kV && tV.push(fV)
          }
        }
        return tV
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var lV = PV(3759),
      EV = PV(70);
    const OV = [{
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
      FV = OV.length;

    function KV(VV) {
      return VV >= FV ? 1 : VV + 1
    }
    const rV = "skyblockQuests",
      WV = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      dV = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function aV(VV) {
      let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const PV = Math.max(0, Math.floor(VV)),
        tV = Math.floor(PV % 1e3 / 100),
        pV = Math.floor(PV / 1e3),
        fV = pV % 60,
        IV = Math.floor(pV / 60),
        SV = IV % 60,
        gV = Math.floor(IV / 60),
        jV = VV => VV < 10 ? `0${VV}` : String(VV),
        ZV = XV ? `.${tV}` : "";
      return gV > 0 ? `${gV}:${jV(SV)}:${jV(fV)}${ZV}` : `${SV}:${jV(fV)}${ZV}`
    }
    const iV = "skyblockDevQuests",
      zV = "none",
      uV = {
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
      vV = "Compressed Messy Stone",
      DV = {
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
      BV = ["Stone", "Diorite", "Andesite", "Granite"],
      QV = new Set(BV),
      oV = (Object.keys(DV), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const hV = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function qV(VV, XV) {
      const PV = Math.floor(5 * VV / (2 * XV + 1));
      return Math.min(4, Math.max(0, PV))
    }
    var GV = PV(1400);
    var JV = PV(39164);
    var NV = PV(3750),
      RV = PV(32),
      MV = PV(10632);
    const AV = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      yV = 1e3;

    function xV(VV) {
      return Math.max(0, VV)
    }

    function HV(VV) {
      return 1 + .01 * xV(VV)
    }

    function mV(VV) {
      return 1 + .005 * xV(VV)
    }

    function VX(VV) {
      return 1 + .005 * xV(VV)
    }

    function XX(VV) {
      return .01 * xV(VV)
    }

    function PX(VV) {
      return 150 / (150 + xV(VV))
    }

    function tX(VV) {
      return 1 + .002 * xV(VV)
    }

    function pX(VV) {
      return Math.round(10 * VV) / 10
    }

    function fX(VV, XV) {
      switch (VV) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: pX(100 * (mV(XV) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: pX(100 * (HV(XV) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: pX(100 * (VX(XV) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: pX(100 * XX(XV))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: pX(100 * (1 - PX(XV)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: pX(100 * (tX(XV) - 1))
          }
      }
    }

    function IX(VV) {
      return "farming" === VV ? 200 : 100
    }

    function SX(VV, XV) {
      if (!Number.isSafeInteger(VV) || VV < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const PV = IX(XV),
        tV = VV => function(VV, XV) {
          return IX(VV) * XV * (XV + 1) / 2
        }(XV, VV);
      let pV = Math.min(yV, Math.floor((Math.sqrt(8 * VV / PV + 1) - 1) / 2));
      return pV < yV && tV(pV + 1) <= VV ? pV++ : tV(pV) > VV && pV--, {
        totalXp: VV,
        level: pV,
        xpIntoLevel: VV - tV(pV),
        xpForNextLevel: pV === yV ? null : PV * (pV + 1)
      }
    }
    const gX = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function jX(VV) {
      return gX.has(VV)
    }
    const ZX = new Set(bV.Ab);

    function cX(VV) {
      return ZX.has(VV)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const bX = {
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
      kX = {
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
      LX = {
        ...kX,
        ...Object.fromEntries(Object.entries(oV).map((VV => {
          let [XV, PV] = VV;
          return [XV, 9 * kX[PV]]
        })))
      },
      TX = {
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
      wX = {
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
    const nX = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      eX = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function sX(VV) {
      return `rgb(${eX[VV].join(", ")})`
    }

    function YX(VV, XV, PV) {
      if (!PV) return VV(XV);
      const tV = {};
      for (const [pV, fV] of Object.entries(PV)) tV[pV] = "string" === typeof fV ? fV : VV(fV.translationKey);
      return VV(XV, tV)
    }
    class UX {
      constructor(VV, XV) {
        this.now = VV, this.getJournal = XV, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.Zg = !1, this.onShown = () => {}
      }
      enqueue(VV) {
        const XV = CX(VV);
        if (XV) this.pending.push(VV);
        else {
          const XV = this.pending.findIndex(CX);
          this.pending.splice(-1 === XV ? this.pending.length : XV, 0, VV)
        }
        return (null === this.current || null !== this.followUp && !XV) && (this.advance(), !0)
      }
      setHeld(VV) {
        return this.Zg = VV, !VV && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      rc() {
        const VV = this.getJournal(),
          XV = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === XV ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === XV || void 0 === XV ? void 0 : XV.kind) && VV && VV.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === XV || void 0 === XV ? void 0 : XV.kind)) {
          const VV = this.findFollowUp(this.current);
          if ("step" !== (null === VV || void 0 === VV ? void 0 : VV.kind) || VV.questId !== XV.questId || VV.step.id !== XV.step.id) return this.showFollowUp(VV, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(VV, XV, PV) {
        var tV, pV, fV, IV;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, VV, PV);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, VV);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, VV, XV);
        const {
          questCompletionKind: SV,
          questCompletionNameKey: gV
        } = this.current, jV = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, ZV = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, cV = "step" === (null === (tV = this.followUp) || void 0 === tV ? void 0 : tV.kind) ? this.followUp : null, bV = "explore" === (null === (pV = this.followUp) || void 0 === pV ? void 0 : pV.kind);
        let kV;
        return kV = bV ? VV("skyblockGame:questExploreTitle") : null !== cV ? "quest" === SV ? VV("skyblockGame:questNextQuestTitle", {
          quest: VV(cV.questNameKey)
        }) : VV("skyblockGame:questNextStepTitle") : VV("started" === SV ? "skyblockGame:questStartedTitle" : "quest" === SV ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? SV : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: kV,
          name: bV ? XV("skyblockGame:questExploreName") : null !== cV ? YX(XV, cV.step.nameKey, cV.step.nameParams) : YX(XV, gV, jV),
          description: bV ? XV("skyblockGame:questExploreDescription") : null === cV ? null : YX(XV, cV.step.descriptionKey, cV.step.descriptionParams),
          reward: null === this.followUp && ZV > 0 ? XV("skyblockGame:questCoinRewardSuffix", {
            amount: ZV.toLocaleString(PV)
          }) : null,
          iconItem: null !== (fV = null === cV || void 0 === cV ? void 0 : cV.step.questIconItem) && void 0 !== fV ? fV : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== cV && (null === (IV = this.getJournal()) || void 0 === IV ? void 0 : IV.trackedQuestId) === cV.questId ? cV.step.nameKey : null
        }
      }
      getSkillLevelView(VV, XV, PV) {
        let {
          skill: tV,
          beforeLevel: pV,
          level: fV
        } = VV;
        const IV = fX(tV, pV),
          SV = fX(tV, fV);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: XV(`skyblockGame:${tV}`),
          name: XV("skyblockGame:skillLevelUp", {
            to: fV.toLocaleString(PV)
          }),
          description: IV.percent === SV.percent ? null : XV(`${SV.translationKey}Change`, {
            before: IV.percent.toLocaleString(PV),
            after: SV.percent.toLocaleString(PV)
          }),
          reward: null,
          iconItem: nX[tV],
          accent: sX(tV),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(VV, XV) {
        let {
          landmarkNameKey: PV
        } = VV;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: XV("skyblockGame:landmarkDiscovered"),
          name: XV(PV),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(VV, XV, PV) {
        let {
          titleKey: tV,
          textKey: pV,
          params: fV = {},
          nameKeys: IV = {},
          iconItem: SV = null
        } = VV;
        const gV = {
          ...fV
        };
        for (const [jV, ZV] of Object.entries(IV)) gV[jV] = XV(ZV);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: XV(tV),
          name: PV(pV, gV),
          description: null,
          reward: null,
          iconItem: SV,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var VV;
        if (null !== this.followUp) return 5600;
        switch (null === (VV = this.current) || void 0 === VV ? void 0 : VV.questCompletionKind) {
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
      showFollowUp(VV, XV) {
        null === VV || this.Zg ? this.advance() : (this.followUp = VV, this.token++, this.shownAt = this.now(), this.expiresAt = null !== XV && void 0 !== XV ? XV : this.shownAt + this.durationMs())
      }
      findFollowUp(VV) {
        var XV;
        const PV = this.getJournal();
        if (!PV || this.hasPendingQuestPopup() || CX(VV)) return null;
        const tV = "started" === VV.questCompletionKind ? PV.active.some((XV => XV.id === VV.questCompletionQuestId)) : "quest" === VV.questCompletionKind ? PV.completed.some((XV => XV.id === VV.questCompletionQuestId)) : [...PV.active, ...PV.completed].some((XV => XV.id === VV.questCompletionQuestId && XV.subquests.some((XV => XV.id === VV.questCompletionStepId && "completed" === XV.status))));
        if (!tV) return null;
        if ("quest" === VV.questCompletionKind && 0 === PV.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const pV = PV.active.find((VV => VV.id === PV.trackedQuestId)),
          fV = null !== (XV = null === pV || void 0 === pV ? void 0 : pV.subquests.find((VV => "ready" === VV.status))) && void 0 !== XV ? XV : null === pV || void 0 === pV ? void 0 : pV.subquests.find((VV => "active" === VV.status));
        return fV ? {
          kind: "step",
          questId: pV.id,
          questNameKey: pV.nameKey,
          step: fV
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((VV => !CX(VV)))
      }
      advance() {
        var VV;
        this.current = this.Zg ? null : null !== (VV = this.pending.shift()) && void 0 !== VV ? VV : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function CX(VV) {
      return lX(VV.questCompletionKind)
    }

    function lX(VV) {
      return "skillLevel" === VV || "landmark" === VV || "npcNote" === VV
    }
    var EX = PV(41491),
      OX = PV(41496),
      FX = PV(41459),
      KX = PV(3347);
    const rX = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function WX(VV) {
      const XV = new KX.l(VV);
      return {
        radius: 45,
        squareness: 3,
        wobbles: rX.map((VV => {
          let {
            lobes: PV,
            amount: tV
          } = VV;
          return {
            lobes: PV[Math.floor(XV.next() * PV.length)],
            amount: tV[0] + XV.next() * (tV[1] - tV[0]),
            phase: 2 * XV.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function dX(VV) {
      let {
        radius: XV,
        squareness: PV,
        wobbles: tV,
        samples: pV
      } = VV;
      const fV = [];
      for (let IV = 0; IV < pV; IV++) {
        const VV = 2 * Math.PI * IV / pV,
          SV = Math.cos(VV),
          gV = Math.sin(VV),
          jV = XV * (Math.abs(SV) ** PV + Math.abs(gV) ** PV) ** (-1 / PV) * tV.reduce(((XV, PV) => {
            let {
              lobes: tV,
              amount: pV,
              phase: fV
            } = PV;
            return XV + pV * Math.sin(tV * VV + fV)
          }), 1);
        fV.push(`${(50+jV*SV).toFixed(2)} ${(50+jV*gV).toFixed(2)}`)
      }
      return `M${fV.join("L")}Z`
    }
    var aX = PV(4910);
    const iX = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class zX {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.KL = !1, this.mountCompass = VV => {
          var XV;
          if (null === (XV = this.stopLayout) || void 0 === XV || XV.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !VV || this.KL) return;
          const PV = VV.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: VV,
            track: PV,
            label: VV.querySelector(".SkyblockCompassLabel")
          }, PV.replaceChildren();
          for (let pV = 0; pV < 4; pV++) {
            const VV = document.createElement("span");
            VV.className = "SkyblockCompassCardinal", PV.appendChild(VV), this.cardinals.push(VV)
          }
          const tV = (0, FX.e)(iX, [VV], this.layout);
          this.stopLayout = () => {
            tV(), PV.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = VV => {
          this.terrain = this.KL ? null : VV, this.render(this.frame)
        }, this.mountMinimapSearchArea = VV => {
          this.mountSearchArea("minimap", VV)
        }, this.mountMapSearchArea = VV => {
          this.mountSearchArea("map", VV)
        }, this.mountPlayer = VV => {
          this.player = this.KL ? null : VV, this.render(this.frame)
        }, this.mountWaypoint = VV => {
          var XV, PV;
          if (null === (XV = this.stopWaypoint) || void 0 === XV || XV.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !VV || this.KL) return;
          const tV = VV.querySelector(".SkyblockQuestWaypointMarker");
          tV.replaceChildren((0, OX.b)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: VV,
            marker: tV,
            clip: VV.querySelector(".SkyblockQuestWaypointTextClip"),
            text: VV.querySelector(".SkyblockQuestWaypointText"),
            label: VV.querySelector(".SkyblockQuestWaypointLabel"),
            distance: VV.querySelector(".SkyblockQuestWaypointDistance"),
            hint: VV.querySelector(".SkyblockQuestWaypointHint")
          };
          const pV = () => {
              this.waypointMarkerSize = {
                width: tV.offsetWidth,
                height: tV.offsetHeight
              }, this.waypointInset = {
                x: tV.offsetWidth / 2 + 8,
                top: tV.offsetHeight + 8,
                bottom: 8
              }
            },
            fV = new ResizeObserver((() => {
              pV(), this.render(this.frame)
            }));
          fV.observe(tV, {
            box: "border-box"
          });
          const IV = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", IV), null === (PV = window.visualViewport) || void 0 === PV || PV.addEventListener("resize", IV), this.stopWaypoint = () => {
            var VV;
            fV.disconnect(), window.removeEventListener("resize", IV), null === (VV = window.visualViewport) || void 0 === VV || VV.removeEventListener("resize", IV)
          }, IV(), pV(), this.render(this.frame)
        }, this.mountWaypointOrigin = VV => {
          var XV;
          if (null === (XV = this.stopWaypointOrigin) || void 0 === XV || XV.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = VV && !this.KL ? Number(VV.dataset.notificationToken) : null, VV && !this.KL && !(0, aX.b)()) {
            const XV = {
              nameKey: VV.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = XV;
            const PV = () => {
                const PV = VV.getBoundingClientRect();
                XV.x = (PV.left + PV.width / 2) / window.innerWidth * 100, XV.y = (PV.top + PV.height / 2) / window.innerHeight * 100
              },
              tV = new ResizeObserver(PV);
            tV.observe(VV.parentElement), tV.observe(VV), window.addEventListener("resize", PV), this.stopWaypointOrigin = () => {
              tV.disconnect(), window.removeEventListener("resize", PV)
            }, PV()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const VV = this.compass.root,
            XV = getComputedStyle(VV),
            PV = getComputedStyle(document.documentElement),
            tV = parseFloat(PV.fontSize),
            pV = parseFloat(XV.getPropertyValue("--compass-icon-size")) * tV,
            fV = "1" === XV.getPropertyValue("--compass-fit-top").trim(),
            IV = fV ? 1 : 8,
            SV = Array.from(document.querySelectorAll(iX), (VV => {
              var XV;
              return (null !== (XV = VV.querySelector(".MiddleTextTop")) && void 0 !== XV ? XV : VV).getBoundingClientRect()
            })).filter((VV => VV.width > 0 && VV.height > 0));
          let gV = (parseFloat(PV.getPropertyValue("--notchTop")) || 0) + IV,
            jV = "";
          if (fV) {
            const XV = window.innerWidth / 2,
              PV = VV.getBoundingClientRect().height,
              fV = [gV, ...SV.map((VV => Math.max(gV, VV.bottom + IV)))].sort(((VV, XV) => VV - XV));
            for (const VV of fV) {
              let fV = XV - 8;
              for (const tV of SV) tV.bottom + IV <= VV || tV.top >= VV + PV + IV || (fV = Math.min(fV, tV.right <= XV ? XV - tV.right - 8 : tV.left - XV - 8));
              const ZV = 2 * fV - pV;
              if (ZV >= 16 * tV) {
                jV = `${ZV}px`, gV = VV;
                break
              }
            }
          }
          VV.style.maxWidth !== jV && (VV.style.maxWidth = jV);
          const ZV = VV.getBoundingClientRect(),
            cV = this.compassSize.trackHalfWidth;
          if (ZV.width > 0) {
            const VV = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: VV.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * pV / VV.width
          }
          if (!jV)
            for (const bV of SV) bV.right > ZV.left - 8 && bV.left < ZV.right + 8 && (gV = Math.max(gV, bV.bottom + IV));
          VV.style.top = `${gV}px`, this.compassSize.trackHalfWidth !== cV && this.render(this.frame)
        }
      }
      mountSearchArea(VV, XV) {
        this.searchAreas[VV] = this.KL ? null : XV, this.render(this.frame)
      }
      render(VV) {
        if (this.KL) return;
        if (this.frame = VV, this.compass && (uX(this.compass.root, !VV), VV)) {
          const XV = this.compassSize.trackHalfWidth / 50;
          VV.compass.cardinals.forEach(((VV, PV) => {
            const tV = this.cardinals[PV];
            tV.textContent !== VV.name && (tV.textContent = VV.name), uX(tV, VV.hidden), tV.style.translate = VV.left * XV + "px"
          }));
          const PV = new Set;
          VV.compass.markers.forEach(((tV, pV) => {
            var fV;
            PV.add(tV.id);
            let IV = this.markers.get(tV.id);
            IV || (IV = document.createElement("span"), IV.className = "SkyblockCompassMarker", this.markers.set(tV.id, IV), this.compass.track.appendChild(IV)), IV.dataset.icon !== tV.icon && (IV.dataset.icon = tV.icon, IV.replaceChildren((0, OX.b)(tV.icon))), IV.style.color = null !== (fV = tV.colour) && void 0 !== fV ? fV : "", IV.style.translate = tV.left * XV + "px", IV.style.zIndex = String(VV.compass.markers.length - pV), IV.title !== tV.name && (IV.title = tV.name)
          }));
          for (const [VV, tV] of this.markers) PV.has(VV) || (tV.remove(), this.markers.delete(VV));
          this.compass.label.textContent !== VV.compass.label && (this.compass.label.textContent = VV.compass.label)
        }
        this.terrain && (uX(this.terrain, !(null !== VV && void 0 !== VV && VV.minimap)), null !== VV && void 0 !== VV && VV.minimap && (this.terrain.style.transform = VV.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", VV.minimap.iconRotation)));
        const XV = null === VV || void 0 === VV ? void 0 : VV.searchArea;
        for (const PV of [this.searchAreas.minimap, this.searchAreas.map])
          if (PV && (uX(PV, !XV), XV)) {
            if (this.searchAreaPath.seed !== XV.shapeSeed && (this.searchAreaPath = {
                seed: XV.shapeSeed,
                d: dX(WX(XV.shapeSeed))
              }), PV.dataset.shapeSeed !== XV.shapeSeed) {
              PV.dataset.shapeSeed = XV.shapeSeed;
              for (const VV of PV.querySelectorAll("path")) VV.setAttribute("d", this.searchAreaPath.d)
            }
            PV.style.left = `${XV.left}%`, PV.style.top = `${XV.top}%`, PV.style.width = `${XV.width}%`, PV.style.height = `${XV.height}%`
          } if (this.player && (uX(this.player, !(null !== VV && void 0 !== VV && VV.player) || VV.player.hidden), null !== VV && void 0 !== VV && VV.player && (this.player.style.left = `${VV.player.left}%`, this.player.style.top = `${VV.player.top}%`, this.player.style.setProperty("--map-player-rotation", VV.player.rotation))), this.waypoint) {
          const {
            root: XV,
            marker: PV,
            clip: tV,
            text: pV,
            label: fV,
            distance: IV,
            hint: SV
          } = this.waypoint, gV = !(null !== VV && void 0 !== VV && VV.waypoint) || null !== VV.waypoint.popupToken && VV.waypoint.popupToken !== this.waypointOriginToken;
          uX(XV, gV);
          let jV = 1;
          const ZV = this.waypointLaunch;
          if (!gV && ZV && VV.waypoint.nameKey === ZV.nameKey) {
            const VV = performance.now();
            ZV.startedAt ??= VV, jV = Math.min(1, Math.max(0, (VV - ZV.startedAt - 450) / 1e3)), PV.style.opacity = String(Math.min(1, (VV - ZV.startedAt) / 150)), 1 === jV && (this.waypointLaunch = null)
          } else PV.style.opacity = "", ZV && null !== ZV.startedAt && (this.waypointLaunch = null);
          if (XV.classList.toggle("Launching", jV < 1), null !== VV && void 0 !== VV && VV.waypoint) {
            const XV = this.waypointInset,
              gV = "quest_talk" === VV.waypoint.markerIcon ? function(VV, XV, PV) {
                if (!VV.text || null === VV.blockHeight || 0 === VV.nearness) return VV;
                const tV = VV.blockHeight / 100 * PV.height,
                  pV = -VV.nearness * (vX * tV + XV.width / 2),
                  fV = VV.nearness * (DX * tV + XV.height / 2);
                return {
                  ...VV,
                  text: {
                    x: VV.text.x + pV / PV.width * 100,
                    y: VV.text.y + fV / PV.height * 100
                  }
                }
              }(VV.waypoint, this.waypointMarkerSize, this.viewport) : VV.waypoint,
              cV = (0, EX.b)(gV, XV, this.viewport),
              bV = jV * jV * (3 - 2 * jV),
              kV = jV < 1 ? ZV.x + (cV.x - ZV.x) * bV : cV.x,
              LV = jV < 1 ? ZV.y + (cV.y - ZV.y) * bV : cV.y;
            PV.style.translate = `${kV}vw ${LV}vh`, tV.style.clipPath = `inset(${XV.top}px ${XV.x}px ${XV.bottom}px)`, uX(pV, jV < 1 || !VV.waypoint.text), pV.style.opacity = String(1 - VV.waypoint.nearness), VV.waypoint.text && (pV.style.translate = `${VV.waypoint.text.x}vw ${VV.waypoint.text.y}vh`), fV.textContent !== VV.waypoint.name && (fV.textContent = VV.waypoint.name), this.markerIcon !== VV.waypoint.markerIcon && (this.markerIcon = VV.waypoint.markerIcon, PV.replaceChildren((0, OX.b)(this.markerIcon))), IV.textContent !== VV.waypoint.distance && (IV.textContent = VV.waypoint.distance), uX(SV, null === VV.waypoint.hint), null !== VV.waypoint.hint && SV.textContent !== VV.waypoint.hint && (SV.textContent = VV.waypoint.hint)
          }
        }
      }
      dispose() {
        var VV, XV;
        this.mountWaypointOrigin(null), this.render(null), null === (VV = this.stopLayout) || void 0 === VV || VV.call(this), this.stopLayout = null, null === (XV = this.stopWaypoint) || void 0 === XV || XV.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.KL = !0
      }
    }

    function uX(VV, XV) {
      VV.hidden !== XV && (VV.hidden = XV)
    }
    const vX = .55,
      DX = .6;
    var BX = PV(41474);
    const QX = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class oX {
      constructor(VV, XV, PV, tV) {
        this.map = VV, this.quests = XV, this.compass = PV, this.display = new zX, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.KL = !1, this.snapshot = null, this.texts = new Map, this.translate = tV
      }
      setTranslator(VV, XV) {
        this.translate = VV, this.locale = XV, this.metresFormat = new Intl.NumberFormat(XV), this.texts.clear()
      }
      translateCached(VV, XV) {
        const PV = void 0 === XV ? VV : `${VV} ${XV}`;
        let tV = this.texts.get(PV);
        return void 0 === tV && (this.texts.size >= 500 && this.texts.clear(), tV = this.translate(VV, void 0 === XV ? void 0 : {
          distance: XV
        }), this.texts.set(PV, tV)), tV
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(VV, XV, PV) {
        if (this.KL) return;
        if (!VV) return this.snapshot = null, void this.display.render(null);
        const tV = this.map.getSnapshot().map,
          pV = PV.cameraHeading,
          IV = {
            ...this.display.compassSize,
            tanHalfFovX: PV.tanHalfFovX,
            pitch: PV.cameraPitch
          },
          SV = [];
        if (tV)
          for (const fV of this.compass.frame(VV, pV, XV)) {
            const VV = LV(fV.offset, IV);
            null !== VV && SV.push({
              ...fV,
              left: VV
            })
          }
        const gV = function(VV, XV) {
            const PV = [],
              tV = VV => "quest" === VV.kind ? VV.distance - 1 : VV.distance,
              pV = [...VV].sort(((VV, XV) => tV(VV) - tV(XV) || VV.id.localeCompare(XV.id)));
            for (const fV of pV) {
              let VV = !1;
              if ("quest" !== fV.kind)
                for (const tV of PV)
                  if (Math.abs(tV.left - fV.left) < XV) {
                    VV = !0;
                    break
                  } VV || PV.push(fV)
            }
            return PV
          }(SV, this.display.compassSpacing),
          jV = function(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              PV = null;
            for (const tV of VV) Math.abs(tV.offset) <= XV && (!PV || tV.distance < PV.distance || tV.distance === PV.distance && Math.abs(tV.offset) < Math.abs(PV.offset)) && (PV = tV);
            return PV
          }(gV),
          ZV = VV => {
            var XV;
            return null !== (XV = VV.displayName) && void 0 !== XV ? XV : this.translateCached(VV.nameKey)
          },
          cV = {
            compass: {
              markers: gV.map((VV => ({
                id: VV.id,
                icon: VV.icon,
                colour: VV.colour,
                name: ZV(VV),
                left: VV.left
              }))),
              cardinals: BX.d.map((VV => {
                let {
                  name: XV,
                  bearing: PV
                } = VV;
                const tV = LV(bV.e.computeShortestRotation(pV, PV), IV);
                return {
                  name: XV,
                  left: null !== tV && void 0 !== tV ? tV : 0,
                  hidden: null === tV
                }
              })),
              label: jV ? `${ZV(jV)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",UV(jV.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== tV && void 0 !== tV && tV.background) {
          const XV = VV[0] - tV.mapOrigin[0],
            PV = VV[2] - tV.mapOrigin[2],
            {
              rotation: IV,
              transform: SV
            } = (0, fV.h)(XV, PV, pV, tV.background.bounds);
          cV.minimap = {
            transform: SV,
            iconRotation: -IV + "rad"
          };
          const [gV, jV] = (0, fV.e)(XV, PV, tV.background.bounds);
          cV.player = {
            left: gV,
            top: jV,
            hidden: gV < 0 || jV < 0 || gV > 100 || jV > 100,
            rotation: -IV + "rad"
          }
        }
        const {
          waypoint: kV
        } = this.quests.getSnapshot();
        if ("search" === (null === kV || void 0 === kV ? void 0 : kV.questMarkerIcon) && null !== tV && void 0 !== tV && tV.background) {
          const {
            bounds: VV
          } = tV.background, [XV, PV] = (0, fV.e)(kV.position[0] - tV.mapOrigin[0], kV.position[2] - tV.mapOrigin[2], VV);
          cV.searchArea = {
            left: XV,
            top: PV,
            width: 6400 / (VV.mapMaxX - VV.mapMinX),
            height: 6400 / (VV.mapMaxZ - VV.mapMinZ),
            shapeSeed: kV.nameKey
          }
        }
        const TV = this.quests.getNotificationSnapshot(),
          wV = "completion" === (null === TV || void 0 === TV ? void 0 : TV.phase) && !lX(TV.kind);
        if (kV && !wV) {
          const XV = Math.hypot(...kV.position.map(((XV, PV) => XV - VV[PV]))),
            tV = Math.round(XV),
            pV = "talk" === kV.questMarkerIcon ? Math.min(1, Math.max(0, (10 - XV) / 5)) : 0,
            fV = PV.projectWorldPosToViewport(kV.position),
            IV = fV && PV.projectWorldPosToViewport([kV.position[0], kV.position[1] - 1, kV.position[2]]);
          cV.waypoint = {
            ...PV.projectWorldPosToScreenPos(kV.position),
            text: fV,
            nearness: pV * pV * (3 - 2 * pV),
            blockHeight: fV && IV ? IV.y - fV.y : null,
            name: this.translateCached(kV.nameKey),
            nameKey: kV.nameKey,
            markerIcon: kV.questMarkerIcon ? QX[kV.questMarkerIcon] : "quest",
            popupToken: (null === TV || void 0 === TV ? void 0 : TV.waypointNameKey) === kV.nameKey ? TV.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(tV)),
            hint: "search" === kV.questMarkerIcon && Math.hypot(kV.position[0] - VV[0], kV.position[2] - VV[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = cV, this.display.render(cV)
      }
      dispose() {
        this.KL = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const hX = "skyblockSkillsView";
    class qX extends jV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          PV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VV => VV,
          tV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          pV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV => VV;
        super(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = XV, this.translate = PV, this.locale = tV, this.itemName = pV, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = VV => {
          this.selected = VV, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(VV, XV, PV) {
        this.translate = VV, XV !== this.locale && (this.numberFormat = new Intl.NumberFormat(XV)), this.locale = XV, this.itemName = PV, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(VV) {
        let XV = this.skillText.get(VV);
        return XV || (XV = {
          label: this.translate(`skyblockGame:${VV}`),
          description: this.translate(`skyblockGame:${VV}Description`)
        }, this.skillText.set(VV, XV)), XV
      }
      sources(VV) {
        if ("mining" === VV || "fishing" === VV) return this.buildSources(VV);
        let XV = this.sourceText.get(VV);
        return XV || (XV = this.buildSources(VV), this.sourceText.set(VV, XV)), XV
      }
      buildSources(VV) {
        const XV = this.translate;
        return "exploration" === VV ? [XV("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), XV("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === VV ? [XV("skyblockGame:logSource", {
          xp: this.number(bX["Maple Log"])
        })] : "combat" === VV ? [XV("skyblockGame:creatureKillSource"), XV("skyblockGame:noEnvironmentalXp")] : "farming" === VV ? [XV("skyblockGame:cropSource", {
          xp: this.number(TX["Wheat|FreshlyGrown"])
        }), XV("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), XV("skyblockGame:noYoungCropXp")] : Object.entries("mining" === VV ? LX : wX).map((VV => {
          let [PV, tV] = VV;
          return XV("skyblockGame:itemXpSource", {
            item: this.itemName(PV),
            xp: this.number(tV)
          })
        }))
      }
      number(VV) {
        return this.numberFormat.format(VV)
      }
      benefit(VV, XV) {
        const PV = fX(VV, XV);
        return this.translate(PV.translationKey, {
          bonus: this.number(PV.percent)
        })
      }
      Oc(VV) {
        if (!this.KL) {
          if ("snapshot" === VV.kind) this.progress = VV.progress, this.pending.clear(), this.recent = null;
          else if ("award" === VV.kind && this.progress) {
            const {
              award: XV
            } = VV;
            this.progress = {
              ...this.progress,
              [XV.skill]: XV.after
            };
            for (const [VV, tV] of this.pending) tV.skill === XV.skill && this.pending.delete(VV);
            const PV = XV.after.level > XV.before.level;
            this.recordGain(XV.skill, XV.amount, PV ? ++this.nextLevelUpToken : null), PV && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: XV.skill,
              beforeLevel: XV.before.level,
              level: XV.after.level
            })
          } else {
            if ("rejectBlock" === VV.kind) return void this.rejectBlock(VV.position);
            if ("open" === VV.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(VV, XV, PV) {
        if (!this.progress || this.KL || PV) return;
        const tV = function(VV, XV) {
          const PV = VV.split("|")[0];
          return "Air" === XV || XV === `Barkless ${VV}` ? Object.hasOwn(bX, PV) ? {
            skill: "foraging",
            amount: bX[PV]
          } : "Air" !== XV ? null : Object.hasOwn(LX, VV) ? {
            skill: "mining",
            amount: LX[VV]
          } : jX(VV) ? {
            skill: "farming",
            amount: 10
          } : cX(VV) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(TX, VV) ? {
            skill: "farming",
            amount: TX[VV]
          } : Object.hasOwn(DV, VV) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(XV, "Air");
        if (!tV) return;
        const pV = VV.join(",");
        if (this.pending.has(pV)) return;
        const fV = this.predictedProgress(tV.skill).totalXp + tV.amount;
        Number.isSafeInteger(fV) && (this.pending.set(pV, {
          ...tV,
          expires: this.now() + 2e3
        }), this.recordGain(tV.skill, 0), this.emit())
      }
      rejectBlock(VV) {
        this.pending.delete(VV.join(",")) && this.emit()
      }
      rc() {
        if (this.KL) return;
        let VV = !1;
        for (const [XV, PV] of this.pending) PV.expires <= this.now() && (this.pending.delete(XV), VV = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, VV = !0), VV && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(VV, XV) {
        var PV, tV;
        let pV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const fV = (null === (PV = this.recent) || void 0 === PV ? void 0 : PV.skill) === VV && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          IV = (null === (tV = this.recent) || void 0 === tV ? void 0 : tV.skill) === VV && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: VV,
          confirmed: fV + XV,
          expires: this.now() + 3e3,
          levelUpToken: null !== pV && void 0 !== pV ? pV : IV
        }
      }
      pendingXp(VV) {
        let XV = 0;
        for (const PV of this.pending.values()) PV.skill === VV && (XV += PV.amount);
        return XV
      }
      predictedProgress(VV) {
        const XV = this.progress[VV],
          PV = this.pendingXp(VV);
        return PV ? SX(XV.totalXp + PV, VV) : XV
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var VV, XV, PV;
        const tV = this.progress ? AV.map((VV => {
            const XV = this.predictedProgress(VV);
            return {
              ...this.text(VV),
              icon: nX[VV],
              benefit: this.benefit(VV, XV.level),
              sources: this.sources(VV),
              id: VV,
              selected: VV === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(XV.level)
              }),
              xp: null === XV.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(XV.xpIntoLevel),
                target: this.number(XV.xpForNextLevel)
              }),
              percent: null === XV.xpForNextLevel ? 100 : Math.min(100, XV.xpIntoLevel / XV.xpForNextLevel * 100)
            }
          })) : [],
          pV = tV.find((VV => {
            var XV;
            return VV.id === (null === (XV = this.recent) || void 0 === XV ? void 0 : XV.skill)
          })),
          fV = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: tV,
          detail: null !== (VV = tV.find((VV => VV.selected))) && void 0 !== VV ? VV : null,
          overallLevel: this.progress ? AV.reduce(((VV, XV) => VV + this.predictedProgress(XV).level), 0) : null,
          hud: pV && fV > 0 ? {
            skill: pV,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(fV)
            }),
            levelUpToken: null !== (XV = null === (PV = this.recent) || void 0 === PV ? void 0 : PV.levelUpToken) && void 0 !== XV ? XV : null,
            colour: sX(pV.id)
          } : null
        }
      }
    }
    const GX = Math.max(1600, 600, 950) + 400,
      JX = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      NX = "skyblockQuestsView",
      RX = "skyblockQuestNotificationView";
    class MX extends jV {
      constructor(VV, XV, PV) {
        let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(VV, pV, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = XV, this.translate = PV, this.now = fV, this.locale = IV, this.publishNotification = SV, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var VV, XV;
          this.selected = null !== (VV = null === (XV = this.authoritative) || void 0 === XV ? void 0 : XV.trackedQuestId) && void 0 !== VV ? VV : null, this.show()
        }, this.select = VV => {
          this.selected = VV, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const VV = this.snapshot.detail;
          !this.KL && null !== VV && void 0 !== VV && VV.canTrack && (this.trackReplyDeadline = this.now() + tV.b, this.requestTracking(VV.id), this.emit())
        }, this.viewDialogue = () => {
          const VV = this.snapshot.detail;
          var XV;
          VV && (null === (XV = this.onViewDialogue) || void 0 === XV || XV.call(this, VV.id))
        }, this.notifications = new UX(fV, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var VV, XV;
        return null !== (VV = null === (XV = this.authoritative) || void 0 === XV ? void 0 : XV.trackedQuestId) && void 0 !== VV ? VV : null
      }
      notify(VV) {
        !this.KL && this.notifications.enqueue(VV) && this.emitNotification()
      }
      setNotificationsHeld(VV) {
        (this.notifications.setHeld(VV) || VV) && this.emitNotification()
      }
      rc() {
        var VV, XV;
        if (this.KL) return;
        this.notifications.rc() && this.emitNotification();
        let PV = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, PV = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, PV = !0);
        const tV = AX(this.authoritative);
        null !== tV && void 0 !== tV && null !== (VV = tV.questClock) && void 0 !== VV && VV.running && this.clockText(tV) !== (null === (XV = this.snapshot.tracked) || void 0 === XV ? void 0 : XV.clock) && (PV = !0), PV && this.emit()
      }
      setTranslator(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = VV, this.locale = XV, this.emitNotification(), this.emit()
      }
      Oc(VV) {
        if (!this.KL)
          if ("completion" === VV.kind) this.notify(VV.questCompletion);
          else if ("landmark" === VV.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: VV.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === VV.kind) {
          var XV, PV, tV;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: VV.npcNoteTitleKey,
            textKey: VV.npcNoteTextKey,
            params: null !== (XV = VV.npcNoteParams) && void 0 !== XV ? XV : {},
            nameKeys: null !== (PV = VV.npcNoteNameKeys) && void 0 !== PV ? PV : {},
            iconItem: null !== (tV = VV.npcNoteIconItem) && void 0 !== tV ? tV : null
          })
        } else if ("open" === VV.kind) this.show();
        else if ("guidance" === VV.kind) this.waypoint = VV.waypoint, this.compassTarget = VV.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === VV.kind) {
          this.authoritative = VV.snapshot, this.notifications.rc() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const XV = this.trackedStepPulse;
          this.updateTrackedStepPulse(VV.snapshot), this.emit(), this.trackedStepPulse > XV && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.KL || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var VV;
        return null !== (VV = this.translateWithIcons) && void 0 !== VV ? VV : this.translate
      }
      clockText(VV) {
        const XV = VV.questClock;
        if (!XV) return null;
        const PV = XV.elapsedMs + (XV.running ? this.now() - this.receivedAt : 0);
        return void 0 === XV.countdownFromMs ? aV(PV, !1) : aV(1e3 * Math.ceil(Math.max(0, XV.countdownFromMs - PV) / 1e3), !1)
      }
      updateTrackedStepPulse(VV) {
        var XV, PV, tV;
        const pV = AX(VV);
        if (!pV) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const fV = VV => pV.subquests.filter((XV => VV(XV.status))).map((VV => VV.id)),
          IV = fV((VV => "completed" === VV || "skipped" === VV)),
          SV = fV((VV => "locked" !== VV)),
          gV = (null === (XV = this.trackedSteps) || void 0 === XV ? void 0 : XV.questId) === pV.id && pV.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (gV) {
          const VV = IV.filter((VV => !gV.finished.has(VV))),
            XV = fV((VV => "active" === VV || "ready" === VV)).filter((VV => !gV.unlocked.has(VV)));
          VV.length > 0 && this.trackedStepPulse++, (VV.length > 0 || XV.length > 0) && (this.trackedChange = {
            finished: new Set(VV),
            unlocked: new Set(XV),
            expiresAt: this.now() + GX
          })
        } else {
          var jV;
          this.trackedStepPulse = (null === (jV = this.trackedSteps) || void 0 === jV ? void 0 : jV.questId) === pV.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: pV.id,
          progress: pV.progress,
          finished: new Set([...null !== (PV = null === gV || void 0 === gV ? void 0 : gV.finished) && void 0 !== PV ? PV : [], ...IV]),
          unlocked: new Set([...null !== (tV = null === gV || void 0 === gV ? void 0 : gV.unlocked) && void 0 !== tV ? tV : [], ...SV])
        }
      }
      entry(VV, XV) {
        var PV, tV;
        const pV = VV.id === (null === (PV = this.authoritative) || void 0 === PV ? void 0 : PV.trackedQuestId),
          fV = null !== this.trackReplyDeadline,
          IV = this.questTextTranslator(),
          SV = VV.subquests.map((XV => {
            var PV, tV, fV, SV, gV, jV;
            const ZV = null !== (PV = XV.handInNpcName) && void 0 !== PV ? PV : VV.giverName,
              cV = this.translate("skyblockGame:progress", {
                current: XV.progress.toLocaleString(this.locale),
                target: XV.target.toLocaleString(this.locale)
              }),
              bV = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: ZV ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [XV.status],
              kV = "active" === XV.status || "ready" === XV.status;
            return {
              id: XV.id,
              name: YX(IV, XV.nameKey, XV.nameParams),
              description: YX(IV, XV.descriptionKey, XV.descriptionParams),
              progress: cV,
              status: XV.status,
              statusLabel: bV ? this.translate(bV, {
                npc: ZV
              }) : cV,
              iconItem: kV && null !== (tV = XV.questIconItem) && void 0 !== tV ? tV : null,
              barPercent: "active" === XV.status && XV.showsProgressBar ? Math.min(100, 100 * XV.progress / XV.target) : null,
              justFinished: pV && null !== (fV = null === (SV = this.trackedChange) || void 0 === SV ? void 0 : SV.finished.has(XV.id)) && void 0 !== fV && fV,
              justUnlocked: pV && null !== (gV = null === (jV = this.trackedChange) || void 0 === jV ? void 0 : jV.unlocked.has(XV.id)) && void 0 !== gV && gV
            }
          }));
        return {
          id: VV.id,
          name: YX(IV, VV.nameKey, VV.nameParams),
          description: YX(IV, VV.descriptionKey, VV.descriptionParams),
          progress: XV ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: VV.progress.toLocaleString(this.locale),
            target: VV.target.toLocaleString(this.locale)
          }),
          completed: XV,
          tracked: pV,
          selected: VV.id === this.selected,
          canTrack: !XV && !pV && !fV,
          trackLabel: this.translate(pV ? "skyblockGame:trackingQuest" : fV ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== VV.id,
          subquests: SV,
          focusStep: null !== (tV = SV.find((VV => null !== VV.barPercent))) && void 0 !== tV ? tV : null,
          clock: this.clockText(VV)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var VV, XV, PV, tV, pV, fV, IV, SV, gV, jV;
        const ZV = [...null !== (VV = null === (XV = this.authoritative) || void 0 === XV ? void 0 : XV.active) && void 0 !== VV ? VV : [], ...null !== (PV = null === (tV = this.authoritative) || void 0 === tV ? void 0 : tV.completed) && void 0 !== PV ? PV : []];
        var cV, bV, kV, LV;
        ZV.some((VV => VV.id === this.selected)) || (this.selected = null !== (cV = null !== (bV = null === (kV = this.authoritative) || void 0 === kV ? void 0 : kV.trackedQuestId) && void 0 !== bV ? bV : null === (LV = ZV[0]) || void 0 === LV ? void 0 : LV.id) && void 0 !== cV ? cV : null);
        const TV = null !== (pV = null === (fV = this.authoritative) || void 0 === fV ? void 0 : fV.active.map((VV => this.entry(VV, !1)))) && void 0 !== pV ? pV : [];
        TV.sort(((VV, XV) => Number(XV.tracked) - Number(VV.tracked)));
        const wV = null !== (IV = null === (SV = this.authoritative) || void 0 === SV ? void 0 : SV.completed.map((VV => this.entry(VV, !0)))) && void 0 !== IV ? IV : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: TV,
          completed: wV,
          completedExpanded: this.completedExpanded,
          detail: null !== (gV = [...TV, ...wV].find((VV => VV.selected))) && void 0 !== gV ? gV : null,
          tracked: null !== (jV = TV.find((VV => VV.tracked))) && void 0 !== jV ? jV : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function AX(VV) {
      var XV;
      return null !== (XV = null === VV || void 0 === VV ? void 0 : VV.active.find((XV => XV.id === VV.trackedQuestId))) && void 0 !== XV ? XV : null
    }
    const yX = "skyblockDungeonsView";
    class xX extends jV {
      constructor(VV, XV) {
        let PV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          tV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = XV, this.locale = PV, this.requestEnter = tV, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = VV => {
          this.selected = VV, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const VV = this.pickerEntry(),
            XV = null === VV || void 0 === VV ? void 0 : VV.difficulties[this.pageIndex];
          void 0 !== XV && null !== XV.unlockedBoss && (this.close(), this.requestEnter(VV.id, XV.difficulty))
        }
      }
      setTranslator(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = VV, this.locale = XV, this.emit()
      }
      Oc(VV) {
        var XV, PV;
        if (!this.KL) return "open" === VV.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== VV.kind ? "snapshot" === VV.kind && (this.authoritative = VV.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (XV = null === (PV = this.pickerEntry()) || void 0 === PV ? void 0 : PV.difficulties.length) && void 0 !== XV ? XV : 1) - 1)), null === VV.snapshot && this.open ? this.close() : this.emit()) : this.choose(VV.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(VV) {
        var XV;
        const PV = null === (XV = this.authoritative) || void 0 === XV ? void 0 : XV.dungeons.find((XV => XV.id === VV));
        void 0 !== PV ? this.open && this.pickerDungeonId === VV || (this.pickerDungeonId = VV, this.pageIndex = Math.max(0, PV.difficulties.findLastIndex((VV => null !== VV.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${VV}`)
      }
      turnTo(VV) {
        var XV, PV;
        const tV = null !== (XV = null === (PV = this.pickerEntry()) || void 0 === PV ? void 0 : PV.difficulties.length) && void 0 !== XV ? XV : 0;
        VV < 0 || VV >= tV || VV === this.pageIndex || (this.pageIndex = VV, this.emit())
      }
      pickerEntry() {
        var VV, XV;
        return null !== (VV = null === (XV = this.authoritative) || void 0 === XV ? void 0 : XV.dungeons.find((VV => VV.id === this.pickerDungeonId))) && void 0 !== VV ? VV : null
      }
      difficulty(VV) {
        const XV = VV.completions > 0,
          PV = null === VV.bestMs ? null : aV(VV.bestMs);
        return {
          difficulty: VV.difficulty,
          label: this.translate(WV[VV.difficulty]),
          colour: dV[VV.difficulty],
          beaten: XV,
          bestTime: PV,
          completions: VV.completions,
          summary: XV ? [null === PV ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: PV
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: VV.completions.toLocaleString(this.locale)
          })].filter((VV => null !== VV)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(VV) {
        const XV = VV.difficulties.map((VV => this.difficulty(VV))),
          PV = XV.filter((VV => VV.beaten)).length;
        return {
          id: VV.id,
          name: this.translate(VV.nameKey),
          selected: VV.id === this.selected,
          beatenSummary: `${PV} / ${XV.length}`,
          difficulties: XV
        }
      }
      picker() {
        const VV = this.pickerEntry();
        if (null === VV || 0 === VV.difficulties.length) return null;
        const XV = VV.difficulties.map(((XV, PV) => {
          var tV, pV, fV, IV;
          const SV = XV.unlockedBoss,
            gV = null === SV ? this.lockedHint(VV, PV) : null;
          return {
            ...this.difficulty(XV),
            unlocked: null !== SV,
            bossName: null === SV ? null : this.translate(SV.bossNameKey),
            bossMobType: null !== (tV = null === SV || void 0 === SV ? void 0 : SV.bossMobType) && void 0 !== tV ? tV : null,
            bossMobVariation: null !== (pV = null === SV || void 0 === SV ? void 0 : SV.bossMobVariation) && void 0 !== pV ? pV : null,
            lockedHint: null !== (fV = null === gV || void 0 === gV ? void 0 : gV.text) && void 0 !== fV ? fV : null,
            lockedHintHighlight: null !== (IV = null === gV || void 0 === gV ? void 0 : gV.highlight) && void 0 !== IV ? IV : null,
            current: PV === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(VV.nameKey),
          pages: XV,
          page: XV[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < XV.length - 1
        }
      }
      lockedHint(VV, XV) {
        var PV, tV, pV;
        if (0 === XV && "number" === typeof VV.combatLevelLock) {
          const XV = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: VV.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: XV,
            colour: sX("combat"),
            icon: nX.combat
          })
        }
        const fV = null !== (PV = null === (tV = this.authoritative) || void 0 === tV ? void 0 : tV.dungeons) && void 0 !== PV ? PV : [],
          IV = XV > 0 ? VV : null !== (pV = fV[fV.indexOf(VV) - 1]) && void 0 !== pV ? pV : null,
          SV = XV > 0 ? VV.difficulties[XV - 1] : null === IV || void 0 === IV ? void 0 : IV.difficulties[0];
        if (null === IV || void 0 === SV) return null;
        const gV = this.translate(IV.nameKey);
        if (null === SV.unlockedBoss) return IV === VV ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, SV.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: gV
        }, SV.difficulty);
        const jV = this.translate(SV.unlockedBoss.bossNameKey);
        return IV === VV ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: jV
        }, SV.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: jV,
            dungeon: gV
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(VV, XV, PV) {
        return this.hintHighlighting(VV, XV, "difficulty", {
          name: this.translate(WV[PV]),
          colour: dV[PV],
          icon: null
        })
      }
      hintHighlighting(VV, XV, PV, tV) {
        let {
          name: pV,
          colour: fV,
          icon: IV
        } = tV;
        const SV = this.translate(VV, {
          ...XV,
          [PV]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(VV, {
            ...XV,
            [PV]: pV
          }),
          highlight: 2 === SV.length ? {
            before: SV[0],
            name: pV,
            after: SV[1],
            colour: fV,
            icon: IV
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var VV, XV, PV;
        const tV = null !== (VV = null === (XV = this.authoritative) || void 0 === XV ? void 0 : XV.dungeons) && void 0 !== VV ? VV : [];
        var pV, fV;
        tV.some((VV => VV.id === this.selected)) || (this.selected = null !== (pV = null === (fV = tV[0]) || void 0 === fV ? void 0 : fV.id) && void 0 !== pV ? pV : null);
        const IV = tV.map((VV => this.entry(VV)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: IV,
          detail: null !== (PV = IV.find((VV => VV.selected))) && void 0 !== PV ? PV : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const HX = ["mining", "farming", "foraging", "fishing", "combat"],
      mX = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      VP = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function XP() {
      for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
      return XV.map(((VV, XV) => ({
        amount: VV,
        coins: mX[XV],
        xp: VP[XV]
      })))
    }
    const PP = XP(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      tP = XP(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      pP = XP(50, 100, 250, 500, 1e3, 2500, 5e3),
      fP = XP(25, 50, 100, 250, 500, 1e3),
      IP = XP(10, 25, 50, 100, 250, 500, 1e3),
      SP = XP(1, 5, 10, 25, 50);

    function gP(VV, XV) {
      return {
        id: VV,
        category: "fishing",
        item: XV,
        drops: [XV],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IP
      }
    }
    const jP = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: tP
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: pP
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: pP
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: fP
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: fP
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: tP
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: PP
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: PP
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: PP
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: pP
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: tP
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: tP
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: tP
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: pP
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: pP
      }, gP("wheatfish", "Wheatfish"), gP("darter", "Darter"), gP("sunset_minnow", "Sunset Minnow"), gP("root_flounder", "Root Flounder"), gP("greenfin_loach", "Greenfin Loach"), gP("red_strongfish", "Red Strongfish"), gP("green_strongfish", "Green Strongfish"), gP("boomerang_fish", "Boomerang Fish"), gP("seahorse", "Seahorse"), gP("spined_stickleback", "Spined Stickleback"), gP("moon_strongfish", "Moon Strongfish"), gP("boulder_bass", "Boulder Bass"), gP("grass_snapper", "Grass Snapper"), gP("crystal_wheatfish", "Crystalized Wheatfish", SP), gP("moonstone_pupfish", "Moonstone Pupfish", SP), gP("reedglass_minnow", "Reedglass Minnow"), gP("mangrove_herring", "Mangrove Herring"), gP("mudline_perch", "Mudline Perch"), gP("coastal_mullet", "Coastal Mullet"), gP("reef_sardine", "Reef Sardine"), gP("root_perch", "Root Perch"), gP("driftwood_catfish", "Driftwood Catfish"), gP("aether_minnow", "Aether Minnow"), gP("needlefish", "Tri-Pointed Needlefish"), gP("threadfin_bream", "Threadfin Bream"), gP("mudbelly_tilapia", "Mudbelly Tilapia"), gP("rotslab_eel", "Rotslab Eel"), gP("polarflash_electron", "Polarflash Electron"), gP("mireback_carp", "Mireback Carp"), gP("blackwater_bream", "Blackwater Bream"), gP("stone_grouper", "Stone Grouper"), gP("shadeback_ray", "Shadeback Ray"), gP("glacial_silverfish", "Glacial Silverfish"), gP("hatchetfish", "Hatchetfish"), gP("moonlit_boomerang", "Moonlit Boomerang Fish"), gP("murkborne_ray", "Murkborne Ray"), gP("bamboo_catfish", "Bamboo Catfish"), gP("mossback_arapaima", "Mossback Arapaima"), gP("murk_stingray", "Murk Stingray"), gP("channel_sawfish", "Channel Sawfish"), gP("boned_sturgeon", "Boned Sturgeon"), gP("oarfish", "Oarfish"), gP("snakehead", "Snakehead", SP), gP("eldertide_leviathan", "Eldertide Leviathan", SP), gP("pithead", "Pithead"), gP("electric_eel", "Electric Eel"), gP("shadow_darter", "Shadow Darter"), gP("abyss_carp", "Abyss Carp"), gP("nomai_moray", "Nomai Moray"), gP("silver_dragonfish", "Silver Dragonfish"), gP("giant_moray", "Giant Moray"), gP("coelacanth", "Coelacanth", SP), gP("frost_herring", "Frost Herring"), gP("permafrost_halibut", "Permafrost Halibut"), gP("glacial_lanternfish", "Glacial Lanternfish"), gP("frozen_grenadier", "Frozen Grenadier"), gP("blackfin_icefish", "Blackfin Icefish"), gP("moonfish", "Moonfish"), gP("alpha_strongfish", "Alpha Moon Strongfish"), gP("deep_lanternfish", "Deepwater Lanternfish", SP), gP("pearlescent_moonfish", "Pearlescent Moonfish", SP), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: tP
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: fP
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: fP
      }],
      ZP = (new Map(jP.map((VV => [VV.id, VV]))), new Map),
      cP = new Map;
    for (const vS of jP) {
      for (const [VV, XV] of Object.entries(null !== (bP = vS.blocks) && void 0 !== bP ? bP : {})) {
        var bP;
        ZP.set(VV, {
          collection: vS,
          amount: XV
        })
      }
      for (const VV of null !== (kP = vS.drops) && void 0 !== kP ? kP : []) {
        var kP;
        cP.set(VV, vS)
      }
    }

    function LP(VV, XV) {
      let PV = 0;
      for (; PV < VV.tiers.length && XV >= VV.tiers[PV].amount;) PV++;
      return PV
    }
    const TP = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function wP(VV) {
      return TP[VV - 1]
    }
    const nP = "skyblockCollectionsView";
    class eP extends jV {
      constructor(VV, XV) {
        let PV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          tV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV => VV;
        super(VV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = XV, this.locale = PV, this.itemName = tV, this.counts = null, this.category = "mining", this.selected = jP[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = VV => {
          this.category = VV, this.selected = this.inCategory(VV)[0].id, this.emit()
        }, this.select = VV => {
          this.selected = VV, this.emit()
        }
      }
      setTranslator(VV, XV, PV) {
        this.translate = VV, this.locale = XV, this.itemName = PV, this.emit()
      }
      Oc(VV) {
        if (!this.KL)
          if ("collOpen" !== VV.kind) {
            (VV.collFull || null === this.counts) && (this.counts = new Map);
            for (const [XV, PV] of VV.collCounts) this.counts.set(XV, PV);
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
        var VV;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const XV = this.inCategory(this.category).map((VV => this.collectionView(VV))),
          PV = jP.reduce(((VV, XV) => VV + this.tierOf(XV)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: HX.map((VV => this.categoryView(VV))),
          collections: XV,
          detail: null !== (VV = XV.find((VV => VV.selected))) && void 0 !== VV ? VV : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(PV)
          })
        }
      }
      categoryView(VV) {
        const XV = this.inCategory(VV),
          PV = XV.reduce(((VV, XV) => VV + this.tierOf(XV)), 0),
          tV = XV.reduce(((VV, XV) => VV + XV.tiers.length), 0);
        return {
          id: VV,
          label: this.translate(`skyblockGame:${VV}`),
          icon: nX[VV],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(PV),
            target: this.number(tV)
          }),
          selected: VV === this.category
        }
      }
      collectionView(VV) {
        var XV, PV;
        const tV = null !== (XV = this.counts.get(VV.id)) && void 0 !== XV ? XV : 0,
          pV = LP(VV, tV),
          fV = null !== (PV = VV.tiers[pV]) && void 0 !== PV ? PV : null,
          IV = 0 === pV ? 0 : VV.tiers[pV - 1].amount;
        return {
          id: VV.id,
          name: this.itemName(VV.item),
          icon: VV.item,
          selected: VV.id === this.selected,
          locked: 0 === tV,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(tV)
          }),
          tier: 0 === pV ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(pV),
          percent: null === fV ? 100 : Math.min(100, (tV - IV) / (fV.amount - IV) * 100),
          progress: null === fV ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(tV),
            target: this.number(fV.amount)
          }),
          nextReward: null === fV ? null : this.reward(VV, fV.coins, fV.xp)
        }
      }
      reward(VV, XV, PV) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(XV),
          xp: this.number(PV),
          skill: this.translate(`skyblockGame:${VV.category}`)
        })
      }
      tierLabel(VV) {
        return this.translate("skyblockGame:collectionTier", {
          tier: wP(VV)
        })
      }
      tierOf(VV) {
        var XV;
        return LP(VV, null !== (XV = this.counts.get(VV.id)) && void 0 !== XV ? XV : 0)
      }
      inCategory(VV) {
        return jP.filter((XV => XV.category === VV))
      }
      number(VV) {
        return VV.toLocaleString(this.locale)
      }
    }
    const sP = "skyblockPortalTransitView",
      YP = "skyblockPortalArrival";
    class UP {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.mZ = VV, this.storage = XV, this.now = PV, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Oc(VV) {
        const XV = {
          zoneNameKey: VV.transitZoneNameKey,
          variation: VV.transitZoneVariation,
          colour: VV.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(YP, XV), this.show("departure", XV.zoneNameKey, XV.colour, VV.transitDurationMs, VV.transitDurationMs + 1500, (() => {
          this.storage.removeItem(YP)
        }))
      }
      resumeArrival(VV) {
        const XV = this.storage.getItem(YP);
        this.storage.removeItem(YP), null === XV || XV.variation !== VV || this.now() - XV.departedAt > 3e4 || this.show("arrival", XV.zoneNameKey, XV.colour, 3200, 2e4)
      }
      finishArrival(VV) {
        var XV;
        "arrival" === (null === (XV = this.view) || void 0 === XV ? void 0 : XV.phase) && this.view.token === VV && (this.clearTimer(), this.view = null, this.mZ(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(VV, XV, PV, tV, pV, fV) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: VV,
          zoneNameKey: XV,
          colour: PV,
          durationMs: tV
        }, this.mZ(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.mZ(null), null === fV || void 0 === fV || fV()
        }), pV)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const CP = "skyblockDailyRewardView",
      lP = "skyblockDailyRewardCoin";
    class EP {
      constructor(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          gV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.mZ = VV, this.isBusy = XV, this.holdQuestPopups = PV, this.onHeldCoinsChanged = tV, this.onCoinLanded = pV, this.onStarted = fV, this.onFinished = IV, this.onItemLanded = SV, this.now = gV, this.Zg = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var VV, XV;
        return null !== (VV = null === (XV = this.playing) || void 0 === XV ? void 0 : XV.view) && void 0 !== VV ? VV : null
      }
      getHeldCoins() {
        var VV, XV;
        let PV = 0;
        for (const tV of this.Zg) PV += tV.coins;
        return PV - (null !== (VV = null === (XV = this.playing) || void 0 === XV ? void 0 : XV.released) && void 0 !== VV ? VV : 0)
      }
      Oc(VV) {
        "dailyRewardClaimed" !== VV.kind ? (this.queue.push(VV), this.rc()) : this.Zg.push({
          coins: VV.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      rc() {
        const VV = this.now();
        if (null === this.playing) return this.releaseUnshown(VV), void this.startNext(VV);
        const XV = this.playing,
          PV = VV - XV.startedAt,
          tV = XV.view.flyingCoins,
          pV = function(VV, XV) {
            let PV = 0;
            for (; PV < XV && FP(PV, XV) <= VV;) PV++;
            return PV
          }(PV, tV);
        if (pV !== XV.landed) {
          for (let VV = pV - XV.landed > 2 ? pV - 1 : XV.landed; VV < pV; VV++) this.onCoinLanded(VV, tV);
          XV.landed = pV, XV.released = Math.round(XV.view.coins * pV / tV), this.onHeldCoinsChanged()
        }
        for (; XV.itemsLanded < XV.view.items.length && 2e3 + 160 * XV.itemsLanded + 630 <= PV;) this.onItemLanded(XV.itemsLanded), XV.itemsLanded++;
        PV >= XV.view.durationMs && (this.finish(), this.startNext(VV))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.Zg = [], this.mZ(null)
      }
      startNext(VV) {
        if (0 === this.queue.length || this.isBusy()) return;
        const XV = this.queue.shift();
        this.token++;
        const PV = {
          token: this.token,
          day: XV.dailyRewardDay,
          coins: XV.dailyRewardCoins,
          items: XV.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: XV.dailyRewardDay === FV ? 24 : 14
        };
        this.playing = {
          view: PV,
          startedAt: VV,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.mZ(PV), this.onStarted(PV)
      }
      finish() {
        this.Zg.shift(), this.playing = null, this.holdQuestPopups(!1), this.mZ(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(VV) {
        if (this.queue.length > 0 || 0 === this.Zg.length) return;
        const XV = this.Zg.length;
        this.Zg = this.Zg.filter((XV => VV - XV.receivedAt < 6e4)), this.Zg.length !== XV && this.onHeldCoinsChanged()
      }
    }

    function OP(VV, XV) {
      return 450 + 715 * VV / (XV - 1)
    }

    function FP(VV, XV) {
      return OP(VV, XV) + 650
    }
    const KP = "skyblockMailboxView";
    class rP {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.mZ = VV, this.isBusy = XV, this.onStarted = PV, this.now = tV, this.waiting = [], this.playing = null, this.token = 0, this.itemName = VV => VV
      }
      getSnapshot() {
        var VV, XV;
        return null !== (VV = null === (XV = this.playing) || void 0 === XV ? void 0 : XV.view) && void 0 !== VV ? VV : null
      }
      setItemName(VV) {
        this.itemName = VV
      }
      Oc(VV) {
        this.waiting.push(...VV.mailLetters), this.rc()
      }
      rc() {
        const VV = this.now();
        null !== this.playing && VV - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.mZ(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(VV)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.mZ(null)
      }
      start(VV) {
        const XV = this.waiting.slice(0, 3);
        this.token++;
        const PV = {
          token: this.token,
          letters: XV.map((VV => this.toView(VV))),
          more: this.waiting.length - XV.length,
          durationMs: 4500 + 700 * XV.length
        };
        this.waiting = [], this.playing = {
          view: PV,
          startedAt: VV
        }, this.mZ(PV), this.onStarted(PV)
      }
      toView(VV) {
        return {
          coins: VV.mailCoins,
          items: VV.mailItems.map((VV => {
            var XV;
            return {
              itemName: VV.mailItemName,
              amount: VV.mailItemAmount,
              label: null !== (XV = VV.mailItemLabel) && void 0 !== XV ? XV : this.itemName(VV.mailItemName)
            }
          })),
          reasonKey: VV.mailReasonKey,
          reasonParams: VV.mailReasonParams
        }
      }
    }
    const WP = "skyblockQuestGraphView",
      dP = "skyblockDevQuestJump";

    function aP(VV) {
      if (0 === VV.length) return "";
      const XV = [`M ${VV[0].x} ${VV[0].y}`];
      for (let tV = 1; tV < VV.length - 1; tV++) {
        const PV = VV[tV + 1];
        XV.push(`Q ${VV[tV].x} ${VV[tV].y} ${(VV[tV].x+PV.x)/2} ${(VV[tV].y+PV.y)/2}`)
      }
      const PV = VV[VV.length - 1];
      return XV.push(`L ${PV.x} ${PV.y}`), XV.join(" ")
    }

    function iP(VV, XV) {
      return VV < XV ? `${VV}|${XV}` : `${XV}|${VV}`
    }
    class zP extends jV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(VV, PV, tV), this.translate = XV, this.requestJump = pV, this.requestArrive = fV, this.storage = IV, this.now = SV, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = VV => {
          VV !== this.hoveredId && (this.hoveredId = VV, this.emit())
        }, this.jump = VV => {
          this.close(), this.requestJump(VV)
        }
      }
      Oc(VV) {
        if (!this.KL)
          if ("graph" !== VV.kind) {
            if ("jumping" === VV.kind) {
              const XV = {
                questId: VV.graphQuestId,
                variation: VV.graphVariation,
                completes: VV.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(dP, XV)
            }
          } else {
            const XV = ++this.graphCount;
            PV.e(135).then((() => PV(7885))).then((PV => {
              let {
                default: tV
              } = PV;
              this.KL || XV !== this.graphCount || (this.layout = function(VV, XV, PV) {
                var tV, pV;
                const fV = new VV.graphlib.Graph;
                fV.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), fV.setDefaultEdgeLabel((() => ({})));
                const IV = new Set;
                for (const ZV of XV) IV.add(ZV.graphQuestId), fV.setNode(ZV.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const SV = PV.filter((VV => IV.has(VV.graphFromId) && IV.has(VV.graphToId) && VV.graphFromId !== VV.graphToId)),
                  gV = new Map;
                for (const ZV of [...SV].sort(((VV, XV) => Number("awaits" === VV.graphEdgeKind) - Number("awaits" === XV.graphEdgeKind)))) {
                  const VV = iP(ZV.graphFromId, ZV.graphToId);
                  gV.has(VV) || (gV.set(VV, ZV), fV.setEdge(ZV.graphFromId, ZV.graphToId))
                }
                VV.layout(fV);
                const jV = fV.graph();
                return {
                  width: Math.ceil(null !== (tV = jV.width) && void 0 !== tV ? tV : 0),
                  height: Math.ceil(null !== (pV = jV.height) && void 0 !== pV ? pV : 0),
                  nodes: XV.map((VV => {
                    var XV, PV;
                    const tV = fV.node(VV.graphQuestId);
                    return {
                      node: VV,
                      left: (null !== (XV = tV.x) && void 0 !== XV ? XV : 0) - 95,
                      top: (null !== (PV = tV.y) && void 0 !== PV ? PV : 0) - 26
                    }
                  })),
                  edges: SV.map((VV => {
                    var XV;
                    const PV = gV.get(iP(VV.graphFromId, VV.graphToId)),
                      tV = null !== (XV = fV.edge(PV.graphFromId, PV.graphToId).points) && void 0 !== XV ? XV : [];
                    return {
                      edge: VV,
                      key: `${VV.graphFromId}|${VV.graphToId}|${VV.graphEdgeKind}`,
                      path: aP(PV.graphFromId === VV.graphFromId ? tV : [...tV].reverse())
                    }
                  })),
                  plans: new Map(XV.map((VV => [VV.graphQuestId, new Set([VV.graphQuestId, ...VV.graphPlanIds])])))
                }
              }(tV, VV.graphNodes, VV.graphEdges), this.show())
            })).catch((VV => {
              console.error("The quest graph could not be laid out", VV)
            }))
          }
      }
      resumeJump(VV) {
        const XV = this.storage.getItem(dP);
        this.storage.removeItem(dP), null === XV || XV.variation !== VV || this.now() - XV.departedAt > 6e4 || this.requestArrive(XV.questId, XV.completes)
      }
      setTranslator(VV) {
        this.translate = VV, this.emit()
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
        var VV, XV;
        return null !== (VV = null === this.hoveredId || null === (XV = this.layout) || void 0 === XV ? void 0 : XV.plans.get(this.hoveredId)) && void 0 !== VV ? VV : new Set
      }
      buildSnapshot() {
        const VV = this.layout;
        if (null === VV) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const XV = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: VV.width,
          height: VV.height,
          nodes: VV.nodes.map((VV => {
            let {
              node: PV,
              left: tV,
              top: pV
            } = VV;
            return {
              id: PV.graphQuestId,
              name: this.translate(PV.graphNameKey),
              detail: null === PV.graphGiverName ? PV.graphZoneId : `${PV.graphGiverName} \xb7 ${PV.graphZoneId}`,
              state: PV.graphState,
              left: tV,
              top: pV,
              inPlan: XV.has(PV.graphQuestId),
              hovered: PV.graphQuestId === this.hoveredId
            }
          })),
          edges: VV.edges.map((VV => {
            let {
              edge: PV,
              key: tV,
              path: pV
            } = VV;
            return {
              key: tV,
              kind: PV.graphEdgeKind,
              path: pV,
              inPlan: XV.has(PV.graphFromId) && XV.has(PV.graphToId)
            }
          })),
          planning: XV.size > 0
        }
      }
    }
    var uP = PV(39942);
    const vP = 250,
      DP = 2150,
      BP = -2.8,
      QP = 2.2,
      oP = -27,
      hP = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      qP = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      GP = Math.round(50 + 1e3 * (qP.delay + qP.period / 2)),
      JP = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      NP = Array.from({
        length: 26
      }, ((VV, XV) => {
        const PV = 2.39996 * XV,
          tV = .5 + .618034 * XV % 1 * .23,
          pV = XV % 3 !== 2;
        return {
          rune: pV ? JP[7 * XV % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(PV)*tV).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(PV)*tV).toFixed(3)})`,
            "--spin": 40 * (XV % 5 - 2) + "deg",
            "--size": (pV ? 1 + XV % 4 * .2 : .3 + XV % 2 * .15) + "rem",
            "--duration": `${(1.8+7*XV%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*XV%3).toFixed(2)}s`
          }
        }
      }));

    function RP(VV, XV) {
      return Array.from({
        length: 30 + 3 * VV + (XV ? 10 : 0)
      }, ((VV, XV) => {
        const PV = XV < 4,
          tV = PV ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          pV = PV ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          fV = PV ? 2.2 : .6 + Math.random(),
          IV = PV ? .3 : Math.random() < .5 ? .16 : .24,
          SV = PV ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": tV,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${pV.toFixed(2)}rem`,
          "--length": `${fV.toFixed(2)}rem`,
          "--width": `${IV}rem`,
          "--duration": `${Math.round(SV)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function MP(VV) {
      let {
        zeta: XV,
        period: PV
      } = VV;
      const tV = 2 * Math.PI / PV;
      return {
        w: tV,
        decay: XV * tV / Math.sqrt(1 - XV * XV)
      }
    }
    let AP = !1;

    function yP() {
      if (AP) return;
      AP = !0;
      const VV = document.createElement("style");
      VV.textContent = function() {
        const VV = MP(hP),
          XV = MP(qP),
          PV = XV => Math.exp(-VV.decay * XV) * Math.sin(VV.w * XV),
          tV = PV(Math.atan(VV.w / VV.decay) / VV.w),
          pV = .25,
          fV = 2.15,
          IV = Math.round(215),
          SV = [];
        for (let gV = 0; gV <= IV; gV++) {
          const VV = gV / IV * fV;
          let jV = Math.sin(Math.min(VV, pV) / pV * Math.PI / 2) ** 2,
            ZV = 0,
            cV = 1,
            bV = 1 - .2 * jV,
            kV = 1;
          if (VV >= pV) {
            const IV = VV - pV,
              SV = Math.max(0, IV - .05);
            jV = Math.exp(-SV / .05), ZV = PV(SV + hP.lead * (1 - Math.exp(-SV / hP.rush))) / tV;
            const gV = SV - qP.delay,
              LV = gV <= 0 ? 0 : 1 - Math.exp(-XV.decay * gV) * (Math.cos(XV.w * gV) + XV.decay / XV.w * Math.sin(XV.w * gV)),
              TV = Math.max(0, (VV - 1.77) / (fV - 1.77));
            cV = (1 + (qP.to - 1) * LV) * (1 + .08 * TV), bV = 1.1 + 1.5 * Math.exp(-IV / .07) + .3 * Math.exp(-(((1e3 * IV - GP) / 100) ** 2)) + .8 * TV, kV = 1 - TV ** 1.5
          }
          const LV = .15 * jV + BP * ZV,
            TV = -.1 * jV + QP * ZV,
            wV = 3 * jV + oP * ZV;
          SV.push(`${(gV/IV*100).toFixed(3)}% { opacity: ${kV.toFixed(3)}; transform: translate(${LV.toFixed(3)}rem, ${TV.toFixed(3)}rem) rotate(${wV.toFixed(2)}deg) scale(${cV.toFixed(3)}); filter: brightness(${bV.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${SV.join(" ")} }`
      }(), document.head.append(VV)
    }
    const xP = "skyblockForgeView",
      HP = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class mP extends jV {
      constructor(VV, XV, PV, pV, fV) {
        super(VV, PV, pV), this.translate = XV, this.requestForge = fV, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (VV, XV) => {
          var PV, tV;
          null !== this.forging || (null !== (PV = this.owned[(0, uP.m)(XV, VV)]) && void 0 !== PV ? PV : 0) <= 0 || (this.selected[VV] = this.selected[VV] === XV ? null : XV, this.status = null, null === (tV = this.onPartSelected) || void 0 === tV || tV.call(this), this.emit())
        }, this.forge = VV => {
          var XV, PV;
          const pV = this.selectedParts();
          if (null === pV || this.awaitingReply || null !== this.forging || !this.open) return;
          const fV = (0, uP.i)(pV);
          if (null === fV || fV.coalCost > this.coal) return;
          const IV = this.preview(fV),
            SV = null !== (XV = null === (PV = this.onForgeStarted) || void 0 === PV ? void 0 : PV.call(this, IV.tier, IV.named, VV)) && void 0 !== XV ? XV : () => {};
          if (this.dropArrival(), VV) {
            const VV = {
              id: ++this.forgeId,
              preview: IV,
              timers: [],
              stopSounds: SV,
              landed: !1,
              reply: null
            };
            VV.timers.push(setTimeout((() => {
              VV.landed = !0, null !== VV.reply && (this.apply(VV.reply), VV.reply = null, this.emit())
            }), vP), setTimeout((() => {
              this.finishForge(VV)
            }), DP)), this.forging = VV
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tV.b), this.emit(), this.requestForge(pV)
        }, this.snapshot = this.buildSnapshot()
      }
      Oc(VV) {
        var XV;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === VV.forgeMessageKind) return this.dropForge(), this.apply(VV), this.status = null, this.show(), void(null === (XV = this.onOpened) || void 0 === XV || XV.call(this));
        const PV = this.forging;
        if (null !== PV && null !== VV.forgeRefusalKey) this.dropForge();
        else if (null !== PV && !PV.landed) return void(PV.reply = VV);
        this.apply(VV), this.emit()
      }
      apply(VV) {
        if (this.owned = VV.forgeOwnedParts, this.coal = VV.forgeCoalOwned, this.keepSelectionOwned("open" === VV.forgeMessageKind), null !== VV.forgeForgedSwordId) {
          var XV;
          const PV = (0, uP.i)(VV.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (XV = null === PV || void 0 === PV ? void 0 : PV.displayName) && void 0 !== XV ? XV : ""
            }
          }
        } else null !== VV.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: VV.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(VV) {
        this.translate = VV, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(VV) {
        var XV;
        this.forging = null;
        const PV = this.selectedParts(),
          tV = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: VV.id,
          sameSword: null !== PV && (null === (XV = (0, uP.i)(PV)) || void 0 === XV ? void 0 : XV.displayName) === VV.preview.name,
          timer: tV
        }, this.emit()
      }
      dropForge() {
        const VV = this.forging;
        if (null !== VV) {
          this.forging = null;
          for (const XV of VV.timers) clearTimeout(XV);
          VV.stopSounds(), null !== VV.reply && this.apply(VV.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var VV, XV, PV;
        const tV = this.selectedParts(),
          pV = null === tV ? null : (0, uP.i)(tV),
          fV = null !== (VV = null === (XV = this.forging) || void 0 === XV ? void 0 : XV.preview) && void 0 !== VV ? VV : null === pV ? null : this.preview(pV);
        return {
          enabled: this.received,
          open: this.open,
          slots: uP.h.map((VV => ({
            kind: VV,
            label: this.translate(HP[VV]),
            parts: this.partsFor(VV)
          }))),
          coalOwned: this.coal,
          preview: fV,
          unformedSword: uP.g[null !== (PV = this.selected.Blade) && void 0 !== PV ? PV : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((VV => VV > 0)),
          canForge: null !== fV && !fV.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(VV) {
        return {
          name: VV.displayName,
          lore: VV.lore,
          baseSword: VV.baseSword,
          enchantmentTier: VV.enchantmentTier,
          tier: Number(VV.enchantmentTier.slice(-1)),
          named: VV.named,
          stats: this.stats(VV),
          effects: VV.effects,
          coalCost: VV.coalCost,
          coalShort: null === this.forging && VV.coalCost > this.coal
        }
      }
      partsFor(VV) {
        const XV = [];
        for (const tV of uP.e) {
          var PV;
          const pV = (0, uP.m)(tV, VV),
            fV = null !== (PV = this.owned[pV]) && void 0 !== PV ? PV : 0;
          fV > 0 && XV.push({
            material: tV,
            itemName: pV,
            owned: fV,
            selected: this.selected[VV] === tV,
            placeholder: !1
          })
        }
        if (0 === XV.length) {
          const PV = uP.e[0];
          XV.push({
            material: PV,
            itemName: (0, uP.m)(PV, VV),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return XV
      }
      stats(VV) {
        const XV = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${VV.powerMultiplier.toFixed(2)}`,
          better: VV.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${VV.damageMultiplier.toFixed(2)}`,
          better: VV.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/VV.cooldownMultiplier).toFixed(2)}`,
          better: VV.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${VV.knockbackMultiplier.toFixed(2)}`,
          better: VV.knockbackMultiplier > 1
        }];
        return VV.reachBonus > 0 && XV.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${VV.reachBonus.toFixed(1)}`,
          better: !0
        }), VV.damageReduction > 0 && XV.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*VV.damageReduction)}%`,
          better: !0
        }), XV
      }
      selectedParts() {
        const {
          Blade: VV,
          Guard: XV,
          Handle: PV
        } = this.selected;
        return null === VV || null === XV || null === PV ? null : {
          blade: VV,
          guard: XV,
          handle: PV
        }
      }
      keepSelectionOwned(VV) {
        for (const PV of uP.h) {
          var XV;
          const tV = this.selected[PV];
          if (null !== tV && (null !== (XV = this.owned[(0, uP.m)(tV, PV)]) && void 0 !== XV ? XV : 0) > 0) continue;
          if (!VV) {
            this.selected[PV] = null;
            continue
          }
          const pV = [...uP.e].reverse().find((VV => {
            var XV;
            return (null !== (XV = this.owned[(0, uP.m)(VV, PV)]) && void 0 !== XV ? XV : 0) > 0
          }));
          this.selected[PV] = null !== pV && void 0 !== pV ? pV : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const Vt = "skyblockSmugglerView",
      Xt = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Pt extends jV {
      constructor(VV, XV, PV, pV, fV) {
        super(VV, PV, pV), this.translate = XV, this.requestBuy = fV, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = VV => VV, this.onBought = null, this.buy = VV => {
          const XV = this.deals[VV];
          void 0 !== XV && !this.awaitingReply && this.open && !this.soldOut.has(VV) && this.canAfford(XV) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tV.b), this.emit(), this.requestBuy(this.day, VV))
        }, this.snapshot = this.buildSnapshot()
      }
      Oc(VV) {
        if (this.received = !0, this.day = VV.smugglerDay, this.deals = VV.smugglerDeals, this.rivets = VV.smugglerRivetsOwned, this.crests = VV.smugglerCrestsOwned, this.soldOut = new Set(VV.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + VV.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === VV.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = VV.smugglerBoughtSlot, null !== VV.smugglerBoughtSlot) {
          var XV, PV;
          const tV = this.deals[VV.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === tV ? "" : this.dealName(tV),
              amount: String(null !== (XV = null === tV || void 0 === tV ? void 0 : tV.smugglerDealAmount) && void 0 !== XV ? XV : 0)
            }
          }, this.boughtCount++, null === (PV = this.onBought) || void 0 === PV || PV.call(this)
        } else null !== VV.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: VV.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(VV, XV, PV) {
        this.translate = VV, void 0 !== PV && (this.itemName = PV), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(VV) {
        if (null !== VV.smugglerDealUniqueName) return VV.smugglerDealUniqueName;
        const XV = Xt[VV.smugglerDealItem];
        return void 0 === XV ? this.itemName(VV.smugglerDealItem) : this.translate(XV)
      }
      canAfford(VV) {
        return VV.smugglerDealRivets <= this.rivets && VV.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((VV, XV) => ({
            slot: XV,
            itemName: VV.smugglerDealItem,
            displayName: this.dealName(VV),
            enchantmentTier: VV.smugglerDealEnchantmentTier,
            amount: VV.smugglerDealAmount,
            rivets: VV.smugglerDealRivets,
            crests: VV.smugglerDealCrests,
            soldOut: this.soldOut.has(XV),
            justBought: this.boughtSlot === XV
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
      pt = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function ft(VV, XV) {
      return VV(pt[XV])
    }

    function It(VV, XV, PV, tV) {
      const pV = Math.ceil((PV - tV) / 864e5),
        fV = ft(VV, XV);
      return pV > 1 ? VV("skyblockGame:passageNextDays", {
        phase: fV,
        days: String(pV)
      }) : VV("skyblockGame:passageNextSoon", {
        phase: fV
      })
    }
    class St extends jV {
      constructor(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(VV, PV, tV), this.translate = XV, this.now = pV, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = VV => VV, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Oc(VV) {
        this.message = VV, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(VV, XV, PV) {
        this.translate = VV, void 0 !== PV && (this.itemName = PV), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(VV) {
        return {
          itemName: VV.passageFish,
          displayName: this.itemName(VV.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(VV.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const VV = this.message;
        return null === VV ? {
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
          phase: VV.passagePhase,
          phaseName: ft(this.translate, VV.passagePhase),
          visitors: VV.passageVisitors.map((VV => this.describe(VV))),
          resting: this.describe(VV.passageResting),
          nextPhase: VV.passageNextPhase,
          next: It(this.translate, VV.passageNextPhase, VV.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const gt = "skyblockKeepersChairView";
    class jt extends jV {
      constructor(VV, XV, PV, pV, fV) {
        let IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(VV, PV, pV), this.translate = XV, this.requestAim = fV, this.now = IV, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = VV => VV, this.aim = VV => {
          !this.awaitingReply && this.open && this.atChair && VV !== this.favoured && (null === VV || this.islands.some((XV => XV.keepersChairIslandId === VV && XV.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tV.b), this.emit(), this.requestAim(VV))
        }, this.snapshot = this.buildSnapshot()
      }
      Oc(VV) {
        var XV, PV;
        this.received = !0;
        const tV = this.favoured,
          pV = this.atChair;
        var fV;
        return this.islands = VV.keepersChairIslands, this.favoured = VV.keepersChairFavoured, this.passage = null !== (XV = VV.keepersChairPassage) && void 0 !== XV ? XV : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (PV = VV.keepersChairAtChair) || void 0 === PV || PV, "place" === VV.keepersChairMessageKind ? (!pV && this.atChair && "refused" === (null === (fV = this.status) || void 0 === fV ? void 0 : fV.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === VV.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== VV.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: VV.keepersChairRefusalKey,
          island: null
        } : this.favoured !== tV && (this.status = null === this.favoured ? {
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
      receivePassage(VV) {
        this.received && (this.passage = VV, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(VV, XV, PV) {
        this.translate = VV, void 0 !== PV && (this.itemName = PV), this.emit()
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
      islandName(VV) {
        const XV = this.islands.find((XV => XV.keepersChairIslandId === VV));
        return void 0 === XV ? VV : this.translate(XV.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const VV = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          XV = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((VV => {
            const XV = VV.keepersChairFeaturedFish;
            return {
              id: VV.keepersChairIslandId,
              name: this.translate(VV.keepersChairIslandNameKey),
              relit: VV.keepersChairIslandRelit,
              featuredFish: null === XV ? null : {
                itemName: XV,
                displayName: this.itemName(XV)
              },
              favoured: VV.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === VV ? null : {
            tone: VV.tone,
            text: this.translate(VV.key, null === VV.island ? void 0 : {
              island: this.islandName(VV.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === XV ? null : {
            phase: XV.keepersChairPassagePhase,
            phaseName: ft(this.translate, XV.keepersChairPassagePhase),
            nextPhase: XV.keepersChairPassageNextPhase,
            next: It(this.translate, XV.keepersChairPassageNextPhase, XV.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Zt = "skyblockReachLogView",
      ct = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      bt = "Caught Fish",
      kt = [1, 2, 4];

    function Lt(VV, XV) {
      return VV.map((VV => ({
        ...VV,
        reachLogPageFish: VV.reachLogPageFish.map((VV => ({
          ...VV,
          reachLogFishFresh: XV(VV)
        })))
      })))
    }
    class Tt extends jV {
      constructor(VV, XV, PV, pV, fV) {
        super(VV, PV, pV), this.translate = XV, this.requestOpen = fV, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = VV => VV, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), tV.b), this.emit(), this.requestOpen()))
        }, this.selectPage = VV => {
          this.pages.some((XV => XV.reachLogIslandId === VV)) && (this.selected = VV, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Oc(VV) {
        if (this.received = !0, "status" === VV.reachLogMessageKind) return !0 === VV.reachLogNews && this.markNews(), this.serverFresh = VV.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const XV = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== VV.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Lt(VV.reachLogPages, (VV => VV.reachLogFishFresh || this.heldFresh.has(VV.reachLogFishItem))), this.letGoShown = VV.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, XV) this.showPages();
          else {
            for (const VV of this.pages)
              for (const XV of VV.reachLogPageFish) XV.reachLogFishFresh && this.heldFresh.add(XV.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(VV, XV, PV) {
        this.translate = VV, this.pageViews = null, void 0 !== PV && (this.itemName = PV), this.emit()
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
        var VV, XV, PV, tV;
        const pV = this.pages.find((VV => VV.reachLogPageFish.some((VV => VV.reachLogFishFresh))));
        if (void 0 !== pV) return pV.reachLogIslandId;
        if (null !== this.selected && this.pages.some((VV => VV.reachLogIslandId === this.selected))) return this.selected;
        return null !== (VV = null !== (XV = null === (PV = this.pages.filter((VV => VV.reachLogIslandAwake)).at(-1)) || void 0 === PV ? void 0 : PV.reachLogIslandId) && void 0 !== XV ? XV : null === (tV = this.pages[0]) || void 0 === tV ? void 0 : tV.reachLogIslandId) && void 0 !== VV ? VV : null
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
        return this.pages.map((VV => {
          var XV;
          return {
            id: VV.reachLogIslandId,
            name: this.translate(VV.reachLogIslandNameKey),
            awake: VV.reachLogIslandAwake,
            gold: VV.reachLogPageGold,
            caught: VV.reachLogPageFish.filter((VV => VV.reachLogFishCaught && !VV.reachLogFishVisitor)).length,
            total: VV.reachLogPageFish.filter((VV => !VV.reachLogFishVisitor)).length,
            fish: VV.reachLogPageFish.map((VV => {
              const XV = VV.reachLogFishBestKg;
              return {
                itemName: VV.reachLogFishItem,
                name: VV.reachLogFishCaught ? this.itemName(VV.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: VV.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / VV.reachLogFishChance))
                }),
                best: VV.reachLogFishCaught ? null === XV ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: XV.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: VV.reachLogFishMarks,
                ribbons: kt.map((XV => 0 !== (VV.reachLogFishRibbons & XV))),
                glimmer: 0 !== (8 & VV.reachLogFishRibbons),
                halo: 0 !== (32 & VV.reachLogFishRibbons),
                fresh: VV.reachLogFishFresh,
                visitor: VV.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (XV = VV.reachLogPageReturner) && void 0 !== XV ? XV : null)
          }
        }))
      }
      buildReturner(VV) {
        return null === VV ? null : {
          itemName: VV.reachLogReturnerFishItem,
          line: this.translate(VV.reachLogReturnerLineKey, {
            name: this.translate(VV.reachLogReturnerNameKey),
            trinket: this.translate(VV.reachLogReturnerTrinketKey)
          }),
          back: VV.reachLogReturnerBack
        }
      }
      receivePassagePhase(VV) {
        null !== this.passagePhase && this.passagePhase !== VV && (this.pagesCurrent = !1), this.passagePhase = VV
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const wt = "skyblockLampLightView";
    class nt {
      constructor(VV, XV, PV) {
        this.mZ = VV, this.translate = XV, this.requestCommand = PV, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.KL = !1, this.getSnapshot = () => this.snapshot, this.setRelease = VV => {
          VV ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = VV => {
          this.send("buy", VV)
        }, this.socket = VV => {
          this.send("socket", null !== VV && void 0 !== VV ? VV : zV)
        }, this.wearTint = VV => {
          this.send("tint", null !== VV && void 0 !== VV ? VV : zV)
        }, this.setSituation = VV => {
          this.situation = VV, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Oc(VV) {
        if (this.message = VV, null !== VV.lampLightShop && (this.shop = VV.lampLightShop), "open" === VV.lampLightKind && (this.refusalKey = null), "reply" === VV.lampLightKind) {
          var XV, PV;
          const fV = VV.lampLightReplyTag,
            IV = null !== fV && fV === (null === (XV = this.pendingOff) || void 0 === XV ? void 0 : XV.tag);
          var tV, pV;
          if (IV ? this.settleOff() : null !== fV && fV === (null === (PV = this.pending) || void 0 === PV ? void 0 : PV.tag) && this.settleReply(), this.refusalKey = VV.lampLightRefusalKey, null !== VV.lampLightBought && !IV) this.sparkle = {
            id: VV.lampLightBought,
            count: (null !== (tV = null === (pV = this.sparkle) || void 0 === pV ? void 0 : pV.count) && void 0 !== tV ? tV : 0) + 1
          }
        }
        VV.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === VV.lampLightKind && (this.lastGained = VV.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(VV) {
        VV !== this.atChair && (this.atChair = VV, VV && (this.refusalKey = null), this.emit())
      }
      setTranslator(VV, XV) {
        this.translate = VV, this.locale = null !== XV && void 0 !== XV ? XV : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.KL = !0
      }
      send(VV, XV) {
        var PV;
        null === this.pending && "ready" === (null === (PV = this.message) || void 0 === PV ? void 0 : PV.lampLightStatus) && this.atChair && (this.pending = this.request(VV, XV, (() => {
          this.pending = null
        })), this.emit())
      }
      request(VV, XV, PV) {
        const pV = ++this.lastTag,
          fV = setTimeout((() => {
            PV(), this.emit()
          }), tV.b);
        return this.requestCommand({
          lampLightVerb: VV,
          lampLightChoice: XV,
          lampLightCommandTag: pV
        }), {
          tag: pV,
          timeout: fV
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.KL || (this.snapshot = this.buildSnapshot(), this.mZ(this.snapshot))
      }
      formatLight(VV) {
        return Math.floor(VV).toLocaleString(this.locale)
      }
      formatPercent(VV) {
        const XV = 100 * VV;
        return XV >= 10 ? Math.round(XV).toLocaleString(this.locale) : XV.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(VV, XV) {
        if ("bite" === VV) return this.translate("skyblockGame:lampLightBite", {
          seconds: (XV.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === VV) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(XV.lampLightRareChance)
        });
        if ("notice" === VV) return null === XV.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(XV.lampLightNoticeChance)
        });
        const PV = "meter" === VV ? XV.lampLightMeterCatches : XV.lampLightBloomCatches;
        return null === PV ? null : this.translate("meter" === VV ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(PV))
        })
      }
      oddsLines(VV, XV) {
        const PV = (VV, XV) => {
            var PV;
            return null !== (PV = {
              bite: XV.lampLightBiteMs,
              rare: XV.lampLightRareChance,
              meter: XV.lampLightMeterCatches,
              bloom: XV.lampLightBloomCatches,
              notice: XV.lampLightNoticeChance
            } [VV]) && void 0 !== PV ? PV : 0
          },
          tV = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          pV = [];
        for (const fV of ["bite", "rare", "meter", "bloom", "notice"]) {
          const IV = this.formatOdds(fV, VV),
            SV = this.formatOdds(fV, XV);
          if (null === IV || null === SV || "bite" !== fV && "rare" !== fV && IV === SV) continue;
          const gV = PV(fV, XV) - PV(fV, VV),
            jV = tV[fV] ? gV < 0 : gV > 0;
          pV.push({
            label: fV,
            before: IV,
            after: SV,
            tone: IV === SV ? "same" : jV ? "better" : "worse"
          })
        }
        return pV
      }
      charmView(VV, XV, PV) {
        const tV = VV.lampLightCharmId.charAt(0).toUpperCase() + VV.lampLightCharmId.slice(1),
          pV = "bloom" === this.situation;
        return {
          id: VV.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${tV}`),
          effect: this.translate(`skyblockGame:lampLightCharm${tV}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(VV.lampLightCharmCost)
          }),
          owned: VV.lampLightCharmOwned,
          affordable: PV >= VV.lampLightCharmCost,
          socketed: XV.lampLightSocketed === VV.lampLightCharmId,
          lines: this.oddsLines(pV ? XV.lampLightBareBloom : XV.lampLightBareOpen, pV ? VV.lampLightCharmBloom : VV.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var VV, XV, PV, tV;
        const pV = this.message,
          fV = "ready" === (null === pV || void 0 === pV ? void 0 : pV.lampLightStatus) ? this.shop : null,
          IV = null !== (VV = null === pV || void 0 === pV ? void 0 : pV.lampLightBalance) && void 0 !== VV ? VV : 0,
          SV = this.atChair,
          gV = "loading" === (null === pV || void 0 === pV ? void 0 : pV.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === pV || void 0 === pV ? void 0 : pV.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          jV = "ready" !== (null === pV || void 0 === pV ? void 0 : pV.lampLightStatus) || SV ? null !== (XV = this.refusalKey) && void 0 !== XV ? XV : gV : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== pV && "locked" !== pV.lampLightStatus,
          status: null !== (PV = null === pV || void 0 === pV ? void 0 : pV.lampLightStatus) && void 0 !== PV ? PV : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(IV)
          }),
          releasing: null !== (tV = null === pV || void 0 === pV ? void 0 : pV.lampLightReleasing) && void 0 !== tV && tV,
          gained: null === pV || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === pV || void 0 === pV ? void 0 : pV.lampLightStatus) && SV && null === this.pending,
          situation: this.situation,
          shop: null === fV ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: fV.lampLightOddsRod,
              island: this.translate(fV.lampLightIslandNameKey)
            }),
            heldRod: null !== fV.lampLightHeldRod,
            charms: fV.lampLightCharms.map((VV => this.charmView(VV, fV, IV))),
            tints: fV.lampLightTints.map((VV => {
              const XV = VV.lampLightTintId,
                [PV, tV, pV] = VV.lampLightTintColour;
              return {
                id: XV,
                name: this.translate(`skyblockGame:lampLightTint${XV.charAt(0).toUpperCase()}${XV.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(VV.lampLightTintCost)
                }),
                owned: VV.lampLightTintOwned,
                affordable: IV >= VV.lampLightTintCost,
                wearing: fV.lampLightTint === XV,
                colour: `rgb(${PV}, ${tV}, ${pV})`
              }
            })),
            wearingIslandColours: null === fV.lampLightTint
          },
          notice: null === jV ? null : this.translate(jV),
          sparkle: this.sparkle
        }
      }
    }
    const et = "skyblockMagmawardView";
    class st {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.mZ = VV, this.now = XV, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = hV.map((() => 0)), this.wornAt = hV.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Oc(VV) {
        var XV, PV;
        const tV = hV.map(((XV, PV) => !0 === VV.magmawardPiecesWorn[PV]));
        if (!tV.includes(!0)) return this.snapshot = null, void this.mZ(null);
        const pV = this.now(),
          fV = this.snapshot;
        null === fV && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const IV = VV.magmawardFuelCarried,
          SV = !tV.includes(!1);
        let gV = null !== (XV = null === fV || void 0 === fV ? void 0 : fV.pulse) && void 0 !== XV ? XV : null,
          jV = null !== (PV = null === fV || void 0 === fV ? void 0 : fV.flare) && void 0 !== PV ? PV : null;
        VV.magmawardFuelBurned ? (gV = "burn", jV = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = pV, this.flareAt = pV) : null !== fV && IV > fV.fuel && (gV = "gain", this.pulseToken++, this.pulseAt = pV), SV && null !== fV && !fV.fullSet && (jV = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = pV, this.setLitAt = pV);
        const ZV = hV.map(((VV, XV) => (tV[XV] && null !== fV && !fV.pieces[XV].worn && (this.wornTokens[XV]++, this.wornAt[XV] = pV), {
          itemName: VV,
          worn: tV[XV],
          wornToken: this.wornTokens[XV],
          justWorn: tV[XV] && this.isPlaying(this.wornAt[XV], pV)
        })));
        this.snapshot = {
          pieces: ZV,
          wornCount: tV.filter(Boolean).length,
          fullSet: SV,
          fuel: IV,
          fuelState: IV <= 0 ? "empty" : IV <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, pV) ? gV : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, pV) ? jV : null,
          flareToken: this.flareToken,
          setLit: SV && this.isPlaying(this.setLitAt, pV),
          setLitToken: this.setLitToken
        }, this.mZ(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.mZ(null)
      }
      isPlaying(VV, XV) {
        return XV - VV < 1200
      }
    }
    const Yt = "skyblockGlowtideView";
    class Ut {
      constructor(VV) {
        this.mZ = VV, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = VV => {
          this.arrow = VV, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Oc(VV) {
        this.bloom = VV.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.mZ(null))
      }
      afterRender(VV, XV) {
        const PV = this.bloom;
        if (null === PV || null === VV) return;
        const tV = PV.glowtideBloomX - VV[0],
          pV = PV.glowtideBloomZ - VV[2],
          fV = Math.hypot(tV, pV),
          IV = this.snapshot,
          SV = null !== IV && void 0 !== IV && IV.inRange ? 1 : 0,
          gV = fV <= 12.5 + SV && VV[1] - PV.glowtideBloomY <= 10 + SV;
        !gV || null !== IV && void 0 !== IV && IV.inRange || this.inRangeToken++;
        const jV = {
          colour: PV.glowtideBloomColour,
          inRange: gV,
          distance: Math.round(fV),
          inRangeToken: this.inRangeToken
        };
        (null === IV || jV.colour !== IV.colour || jV.inRange !== IV.inRange || !gV && jV.distance !== IV.distance) && (this.snapshot = jV, this.mZ(jV));
        const ZV = bV.e.computeShortestRotation(XV, (0, bV.Pb)([tV, 0, pV]));
        null === this.arrow || Math.abs(ZV - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${ZV}rad)`, this.arrowTurn = ZV)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.mZ(null)
      }
    }
    const Ct = "skyblockGlowMeterView";
    class lt {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.mZ = VV, this.now = XV, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Oc(VV) {
        const XV = this.now(),
          {
            glowMeterFill: PV,
            glowMeterCapacity: tV
          } = VV,
          pV = PV >= tV,
          fV = this.snapshot;
        null !== fV && (pV && !fV.full && (this.fullToken++, this.fullAt = XV), fV.full && !pV ? (this.burstToken++, this.burstAt = XV) : PV > fV.fill && (this.gainToken++, this.gainAt = XV)), this.snapshot = {
          fill: PV,
          yc: tV,
          ratio: Math.min(1, Math.max(0, PV / tV)),
          full: pV,
          rares: VV.glowMeterRares,
          ready: pV && this.isPlaying(this.fullAt, XV),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, XV),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, XV),
          gainToken: this.gainToken
        }, this.mZ(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.mZ(null)
      }
      isPlaying(VV, XV) {
        return XV - VV < 2e3
      }
    }
    const Et = "skyblockHushWaitView";
    class Ot {
      constructor(VV) {
        this.mZ = VV, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Oc(VV) {
        let {
          hushWaitMs: XV,
          hushWaitTotalMs: PV,
          hushWaitLines: tV
        } = VV;
        if (this.clearTimers(), this.token++, 0 === tV.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (XV <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: tV[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const pV = Math.max(null !== PV && void 0 !== PV ? PV : XV, XV),
          fV = pV - XV,
          IV = VV => pV * VV / tV.length,
          SV = VV => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: pV,
              elapsedMs: fV,
              line: tV[VV],
              lineIndex: VV
            })
          };
        let gV = 0;
        for (; gV + 1 < tV.length && IV(gV + 1) <= fV;) gV++;
        SV(gV);
        for (let jV = gV + 1; jV < tV.length; jV++) this.later(IV(jV) - fV, (() => {
          SV(jV)
        }));
        this.later(XV, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(VV) {
        this.snapshot = VV, this.mZ(VV)
      }
      later(VV, XV) {
        this.timers.push(setTimeout(XV, VV))
      }
      clearTimers() {
        for (const VV of this.timers) clearTimeout(VV);
        this.timers = []
      }
    }
    const Ft = "skyblockTideChartsView",
      Kt = 36e5,
      rt = 864e5;

    function Wt(VV, XV, PV) {
      const [tV, pV, fV, IV] = VV.tideChartArea, SV = Math.floor(XV), gV = Math.floor(PV);
      return SV >= tV && SV <= fV && gV >= pV && gV <= IV
    }

    function dt(VV, XV, PV) {
      const [tV, pV, fV, IV] = VV.tideChartWater;
      return function(VV, XV, PV, tV, pV, fV) {
        const IV = 4 - qV(Math.floor(pV) - (VV - PV), PV);
        return 5 * qV(Math.floor(fV) - (XV - tV), tV) + IV
      }(tV, pV, fV, IV, XV, PV)
    }

    function it(VV, XV, PV) {
      const tV = VV.tideCharts;
      for (let pV = 0; pV < tV.length; pV++)
        if (Wt(tV[pV], XV, PV)) return tV[pV];
      return null
    }

    function zt(VV, XV, PV) {
      const tV = Math.max(0, XV - PV);
      return tV > rt ? VV("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(tV / rt))
      }) : tV > Kt ? VV("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(tV / Kt))
      }) : VV("skyblockGame:tideChartsTurnSoon")
    }
    class ut extends jV {
      constructor(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(VV, PV, tV), this.translate = XV, this.now = pV, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.sk = VV => {
          this.picked = VV, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Oc(VV) {
        const XV = this.message;
        if (null !== XV)
          for (const tV of VV.tideCharts) {
            var PV;
            const VV = XV.tideCharts.find((VV => VV.tideChartIsland === tV.tideChartIsland)),
              pV = tV.tideChartLit & ~(null !== (PV = null === VV || void 0 === VV ? void 0 : VV.tideChartLit) && void 0 !== PV ? PV : 0);
            void 0 !== VV && 0 !== pV && (this.pulse = {
              island: tV.tideChartIsland,
              cells: pV,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = VV, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(VV, XV) {
        var PV;
        const tV = null === this.message || Number.isNaN(VV) ? null : it(this.message, VV, XV),
          pV = null !== (PV = null === tV || void 0 === tV ? void 0 : tV.tideChartIsland) && void 0 !== PV ? PV : null,
          fV = null === tV ? -1 : function(VV, XV, PV) {
            const [tV, pV, fV, IV] = VV.tideChartWater;
            return function(VV, XV, PV, tV, pV, fV, IV) {
              return ((pV - VV) / (PV + IV)) ** 2 + ((fV - XV) / (tV + IV)) ** 2 <= 1
            }(tV, pV, fV, IV, XV, PV, 2) ? dt(VV, XV, PV) : -1
          }(tV, VV, XV);
        return (pV !== this.hereIsland || fV !== this.hereCell) && (this.hereIsland = pV, this.hereCell = fV, null !== pV && (this.lastIsland = pV), !0)
      }
      afterRender(VV) {
        if (null === this.message) return;
        this.lastX = null === VV ? Number.NaN : VV[0], this.lastZ = null === VV ? Number.NaN : VV[2];
        const XV = this.locate(this.lastX, this.lastZ),
          PV = this.expirePulses();
        (XV || PV || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const VV = this.now();
        return !(!this.open || VV - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = VV, zt(this.translate, this.message.tideChartTurnsInMs, VV - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(VV, XV) {
        const PV = null === this.message ? null : it(this.message, VV, XV);
        if (null === PV) return;
        const tV = dt(PV, VV, XV);
        0 === (PV.tideChartPreBlank & 1 << tV) && (this.cast = {
          island: PV.tideChartIsland,
          cell: tV,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const VV = this.now();
        let XV = !1;
        return 0 !== this.pulse.cells && VV - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, XV = !0), null !== this.cast && VV - this.cast.atMs >= 1500 && (this.cast = null, XV = !0), XV
      }
      setTranslator(VV) {
        this.translate = VV, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(VV, XV) {
        var PV;
        return null !== (PV = VV.tideCharts.find((VV => VV.tideChartIsland === XV))) && void 0 !== PV ? PV : null
      }
      describe(VV) {
        var XV, PV, tV;
        const pV = VV.tideChartIsland,
          fV = [];
        for (let kV = 0; kV < 25; kV++) {
          const XV = 1 << kV;
          0 !== (VV.tideChartLit & XV) ? fV.push("lit") : 0 !== (VV.tideChartClear & XV) ? fV.push("clear") : 0 !== (VV.tideChartPreBlank & XV) ? fV.push("shore") : fV.push("water")
        }
        const IV = function(VV) {
            let XV = 0;
            for (let PV = VV >>> 0; 0 !== PV; PV &= PV - 1) XV++;
            return XV
          }(VV.tideChartLit),
          SV = VV.tideChartInkCount,
          gV = this.translate(VV.tideChartIslandNameKey),
          jV = this.translate("skyblockGame:tideChartsLit", {
            lit: String(IV),
            ink: String(SV)
          }),
          ZV = null === VV.tideChartPictureNameKey ? null : this.translate(VV.tideChartPictureNameKey),
          cV = this.hereIsland === pV && -1 !== this.hereCell ? this.hereCell : null,
          bV = [`${gV}: ${jV}.`];
        if (null !== ZV && bV.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: ZV
          })), null !== cV) {
          const VV = Math.floor(cV / 5) + 1,
            XV = cV % 5 + 1;
          bV.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(VV),
            column: String(XV)
          }))
        }
        return {
          island: pV,
          islandName: gV,
          cells: fV,
          hereCell: cV,
          lit: IV,
          ink: SV,
          litText: jV,
          pictureName: ZV,
          gridLabel: bV.join(" "),
          pulseCells: this.pulse.island === pV ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (XV = this.cast) || void 0 === XV ? void 0 : XV.island) === pV ? this.cast.cell : null,
          castToken: null !== (PV = null === (tV = this.cast) || void 0 === tV ? void 0 : tV.token) && void 0 !== PV ? PV : 0
        }
      }
      buildSnapshot() {
        var VV, XV, PV;
        const tV = this.message;
        if (null === tV || 0 === tV.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const pV = this.findChart(tV, this.hereIsland),
          fV = null !== (VV = null !== (XV = null !== (PV = this.findChart(tV, this.open ? this.picked : null)) && void 0 !== PV ? PV : pV) && void 0 !== XV ? XV : this.findChart(tV, this.lastIsland)) && void 0 !== VV ? VV : tV.tideCharts[0],
          IV = null === pV ? null : this.describe(pV);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: IV,
          card: fV === pV ? IV : this.describe(fV),
          turnsText: zt(this.translate, tV.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(tV.tideChartBookCount)
          }),
          tabs: tV.tideCharts.map((VV => ({
            island: VV.tideChartIsland,
            name: this.translate(VV.tideChartIslandNameKey),
            selected: VV.tideChartIsland === fV.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const vt = "skyblockRegularsView",
      Dt = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Bt = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Qt(VV, XV) {
      return "given" === VV ? XV.given : "owed" === VV ? XV.owed : XV.goal
    }
    class ot extends jV {
      constructor(VV, XV, PV, tV) {
        super(VV, PV, tV), this.translate = XV, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = VV => VV, this.openIsland = VV => {
          this.selected = VV, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = VV => {
          this.selected = VV, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Oc(VV) {
        this.message = VV, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const VV = this.openedFromReachLog;
        return this.openedFromReachLog = !1, VV
      }
      setTranslator(VV, XV, PV) {
        this.translate = VV, void 0 !== PV && (this.itemName = PV), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(VV, XV, PV) {
        return {
          text: this.translate(Qt(VV, XV), PV),
          given: "given" === VV
        }
      }
      describeRegular(VV, XV) {
        const PV = this.translate,
          tV = null !== VV.regularKg,
          pV = VV.regularMeetings,
          fV = tV ? 0 === pV ? PV("skyblockGame:regularsNotMet") : 1 === pV ? PV("skyblockGame:regularsMeetingsOne") : PV("skyblockGame:regularsMeetings", {
            count: pV
          }) : "";
        return {
          id: VV.regularId,
          name: PV(VV.regularNameKey),
          line: PV(VV.regularLineKey),
          itemName: VV.regularFishItem,
          fishName: this.itemName(VV.regularFishItem),
          tagged: tV,
          size: null === VV.regularKg ? PV("skyblockGame:regularsNotTagged") : PV("skyblockGame:regularsSize", {
            kg: VV.regularKg.toFixed(1)
          }),
          meetings: fV,
          chance: PV("skyblockGame:regularsChance", {
            count: VV.regularOneInCasts
          }),
          resting: VV.regularRestingToday,
          gifts: [{
            text: PV("skyblockGame:regularsGiftFlare"),
            given: pV >= 3
          }, this.describeGift(VV.regularTintGift, Dt, {
            tint: PV(VV.regularTintNameKey)
          })],
          history: [...VV.regularHistory].reverse().map((VV => {
            const tV = VV.regularMeetingKg.toFixed(1),
              pV = XV - VV.regularMeetingDay;
            return pV <= 0 ? PV("skyblockGame:regularsToday", {
              kg: tV
            }) : PV("skyblockGame:regularsDaysAgo", {
              days: pV,
              kg: tV
            })
          }))
        }
      }
      describeIsland(VV, XV) {
        return {
          id: VV.regularsIslandId,
          name: this.translate(VV.regularsIslandNameKey),
          charm: this.describeGift(VV.regularsCharmGift, Bt, {
            charm: this.translate(VV.regularsCharmNameKey)
          }),
          regulars: VV.regularsList.map((VV => this.describeRegular(VV, XV)))
        }
      }
      buildSnapshot() {
        var VV, XV, PV, tV;
        const pV = this.message;
        if (null === pV) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const fV = pV.regularsIslands.map((VV => this.describeIsland(VV, pV.regularsToday))),
          IV = null !== (VV = null !== (XV = null === (PV = fV.find((VV => VV.id === this.selected))) || void 0 === PV ? void 0 : PV.id) && void 0 !== XV ? XV : null === (tV = fV[0]) || void 0 === tV ? void 0 : tV.id) && void 0 !== VV ? VV : "";
        return {
          enabled: !0,
          open: this.open,
          selected: IV,
          islands: fV
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const ht = "skyblockHiddenWatersView";
    class qt {
      constructor(VV) {
        this.mZ = VV, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Oc(VV) {
        this.snapshot = function(VV) {
          const [XV, PV] = VV.hiddenWatersMapSize, tV = (VV, tV) => ({
            left: 1 - VV / XV,
            top: tV / PV
          }), pV = new Map;
          for (const [IV, SV] of VV.hiddenWatersGlimpses) {
            var fV;
            const VV = null !== (fV = pV.get(IV)) && void 0 !== fV ? fV : [];
            VV.push(SV), pV.set(IV, VV)
          }
          return {
            found: VV.hiddenWatersFound,
            total: VV.hiddenWatersTotal,
            aspect: PV / XV,
            pins: VV.hiddenWatersPins.map((VV => {
              let [XV, PV] = VV;
              return tV(XV, PV)
            })),
            islands: VV.hiddenWatersIslands.map((VV => {
              let [pV, fV, IV, SV] = VV;
              const {
                left: gV,
                top: jV
              } = tV(IV + 1, fV);
              return {
                left: gV,
                top: jV,
                width: (IV + 1 - pV) / XV,
                height: (SV + 1 - fV) / PV
              }
            })),
            glimpses: pV
          }
        }(VV), this.mZ(this.snapshot)
      }
    }
    const Gt = "skyblockDialogueView";
    class Jt extends jV {
      constructor(VV, XV, PV, tV, pV) {
        super(VV, PV, tV), this.translate = XV, this.requestDialogue = pV, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = VV => {
          this.selection = {
            kind: "quest",
            questId: VV
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = VV => {
          this.selection = {
            kind: "character",
            npcId: VV
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Oc(VV) {
        this.received = !0, this.scripts = VV.questDialogueScripts, this.speakers = new Map(VV.questDialogueSpeakers.map((VV => [VV.dialogueSpeakerId, VV]))), this.emit()
      }
      setTranslator(VV) {
        this.translate = VV, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var VV;
        const XV = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...XV,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const PV = this.selection;
        if ("quest" === PV.kind) {
          const VV = this.scripts.find((VV => VV.dialogueQuestId === PV.questId));
          return {
            ...XV,
            characters: [],
            questFocus: PV.questId,
            conversations: VV ? [this.conversation(VV)] : []
          }
        }
        const tV = [];
        for (let fV = this.scripts.length - 1; fV >= 0; fV--) {
          const VV = this.scripts[fV].dialogueLines;
          for (let XV = VV.length - 1; XV >= 0; XV--) tV.includes(VV[XV].dialogueSpeakerId) || tV.push(VV[XV].dialogueSpeakerId)
        }
        const pV = null !== PV.npcId && tV.includes(PV.npcId) ? PV.npcId : null !== (VV = tV[0]) && void 0 !== VV ? VV : null;
        return {
          ...XV,
          characters: tV.map((VV => {
            var XV, PV;
            return {
              id: VV,
              styling: null !== (XV = null === (PV = this.speakers.get(VV)) || void 0 === PV ? void 0 : PV.dialogueSpeakerStyling) && void 0 !== XV ? XV : VV,
              selected: VV === pV
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((VV => VV.dialogueLines.some((VV => VV.dialogueSpeakerId === pV)))).map((VV => this.conversation(VV))).reverse()
        }
      }
      conversation(VV) {
        let XV = null;
        return {
          questId: VV.dialogueQuestId,
          questName: this.translate(VV.dialogueQuestNameKey),
          completed: VV.dialogueQuestCompleted,
          lines: VV.dialogueLines.map(((VV, PV) => {
            var tV;
            const pV = VV.dialogueSpeakerId === XV || null === (tV = this.speakers.get(VV.dialogueSpeakerId)) || void 0 === tV ? void 0 : tV.dialogueSpeakerStyling;
            return XV = VV.dialogueSpeakerId, {
              key: PV,
              display: {
                line: {
                  translationKey: VV.dialogueLineKey,
                  params: this.params(VV.dialogueLineParams)
                },
                speakerName: pV,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(VV) {
        if (void 0 !== VV) return Object.fromEntries(Object.entries(VV).map((VV => {
          let [XV, PV] = VV;
          return [XV, "string" === typeof PV ? PV : this.translate(PV.translationKey)]
        })))
      }
    }
    var Nt = PV(663),
      Rt = PV(1427),
      Mt = PV(112);
    const At = "skyblockAutographsView";

    function yt(VV) {
      const XV = Nt.l[VV];
      return {
        label: XV.chatTag.map((VV => VV.str)).join(""),
        icon: XV.icon,
        colour: XV.mainRGB
      }
    }
    class xt extends jV {
      constructor(VV) {
        let XV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = XV, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Oc(VV) {
        this.signatures = VV.autographSignatures, VV.autographOpen ? this.show() : this.emit()
      }
      setTranslator(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = XV, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var VV;
        const XV = null !== (VV = this.signatures) && void 0 !== VV ? VV : [],
          PV = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          tV = [...XV].sort(((VV, XV) => Number(null !== XV.autographRank) - Number(null !== VV.autographRank) || XV.autographSignedAtMs - VV.autographSignedAtMs)).map((VV => ({
            key: `${VV.autographSignedAtMs}|${VV.autographSignerName}`,
            name: (0, Rt.c)(VV.autographSignerName, !Mt.featureFlags.canSeeRealPlayerNames),
            rank: null === VV.autographRank ? null : yt(VV.autographRank),
            signedOn: PV.format(VV.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: tV,
          total: tV.length,
          rankTotal: tV.filter((VV => null !== VV.rank)).length
        }
      }
    }
    const Ht = "skyblockHudView",
      mt = () => {},
      Vp = {
        getItem: () => null,
        setItem: mt,
        removeItem: mt
      };
    class Xp {
      constructor(VV) {
        let {
          translate: XV,
          translateWithIcons: PV,
          setMenuOpen: tV = mt,
          dismissMenu: pV = () => {
            tV(!1)
          },
          publishSkills: fV = mt,
          publishQuests: IV = mt,
          publishQuestNotification: SV = mt,
          publishDungeons: gV = mt,
          publishCollections: jV = mt,
          publishMap: ZV = mt,
          publishHud: bV = mt,
          publishPortalTransit: kV = mt,
          publishDailyReward: LV = mt,
          publishMailbox: TV = mt,
          publishQuestGraph: wV = mt,
          publishForge: nV = mt,
          publishSmuggler: eV = mt,
          publishKeepersChair: sV = mt,
          publishReachLog: YV = mt,
          publishLampLight: UV = mt,
          publishMagmaward: lV = mt,
          publishGlowtide: EV = mt,
          publishGlowMeter: OV = mt,
          publishHushWait: FV = mt,
          publishPassage: KV = mt,
          publishTideCharts: rV = mt,
          publishRegulars: WV = mt,
          publishHiddenWaters: dV = mt,
          publishDialogue: aV = mt,
          publishAutographs: iV = mt,
          isLoadingScreenUp: zV = () => !1,
          onDailyRewardCoinLanded: uV = mt,
          onDailyRewardStarted: vV = mt,
          onDailyRewardFinished: DV = mt,
          onDailyRewardItemLanded: BV = mt,
          onMailboxStarted: QV = mt,
          journeyStorage: oV = Vp,
          requestTracking: hV = mt,
          requestTravel: qV = mt,
          requestDungeonEnter: GV = mt,
          requestQuestJump: JV = mt,
          requestQuestArrive: NV = mt,
          requestForge: RV = mt,
          requestSmuggle: MV = mt,
          requestKeepersChairAim: AV = mt,
          requestReachLogOpen: yV = mt,
          requestLampLight: xV = mt,
          requestDialogue: HV = mt
        } = VV;
        this.navigation = void 0, this.map = void 0, this.compass = new CV, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = VV => VV, this.close = () => {
          for (const VV of this.panels) VV.close()
        }, this.setMenuOpen = tV, this.publishHud = bV, this.portalTransit = new UP(kV, oV), this.magmaward = new st(lV), this.glowtide = new Ut(EV), this.glowMeter = new lt(OV), this.hushWait = new Ot(FV), this.dailyReward = new EP(LV, (() => zV() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (VV => {
          this.quests.setNotificationsHeld(VV)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), uV, vV, DV, BV);
        const mV = VV => {
          this.panels.some((VV => VV.isOpen())) || (VV ? pV() : this.setMenuOpen(!1))
        };
        this.skills = new qX(fV, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), XV, void 0, void 0, mV), this.quests = new MX(IV, hV, XV, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, mV, SV), this.dungeons = new xX(gV, XV, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, mV, GV), this.collections = new eP(jV, XV, (() => {
          this.beforePanelOpen(this.collections)
        }), mV), this.map = new cV(ZV, qV, XV, (() => {
          this.beforePanelOpen(this.map)
        }), mV), this.questGraph = new zP(wV, XV, (() => {
          this.beforePanelOpen(this.questGraph)
        }), mV, JV, NV, oV), this.forge = new mP(nV, XV, (() => {
          this.beforePanelOpen(this.forge)
        }), mV, RV), this.smuggler = new Pt(eV, XV, (() => {
          this.beforePanelOpen(this.smuggler)
        }), mV, MV), this.lampLight = new nt(UV, XV, xV), this.keepersChair = new jt(sV, XV, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (VV => {
          this.lampLight.onChairClosed(), mV(VV)
        }), AV), this.reachLog = new Tt(YV, XV, (() => {
          this.beforePanelOpen(this.reachLog)
        }), mV, yV), this.passage = new St(KV, XV, (() => {
          this.beforePanelOpen(this.passage)
        }), mV), this.tideCharts = new ut(rV, XV, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), mV), this.regulars = new ot(WV, XV, (() => {
          this.beforePanelOpen(this.regulars)
        }), (VV => {
          this.regulars.takeReturnToReachLog() && !VV && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), mV(VV)
        })), this.hiddenWaters = new qt(dV), this.dialogue = new Jt(aV, XV, (() => {
          this.beforePanelOpen(this.dialogue)
        }), mV, HV), this.autographs = new xt(iV, (() => {
          this.beforePanelOpen(this.autographs)
        }), mV), this.mailbox = new rP(TV, (() => zV() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), QV), this.quests.translateWithIcons = null !== PV && void 0 !== PV ? PV : null, this.skills.onLevelUp = VV => {
          this.quests.notify(VV)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new oX(this.map, this.quests, this.compass, XV)
      }
      getHudSnapshot() {
        const VV = this.hudSnapshot,
          XV = this.dailyReward.getHeldCoins();
        return null === VV || XV <= 0 || !("hudPurseCoins" in VV) ? VV : {
          ...VV,
          hudPurseCoins: Math.max(0, VV.hudPurseCoins - XV)
        }
      }
      receiveHud(VV) {
        this.hudSnapshot = VV, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(VV) {
        this.setMenuOpen(!0);
        const XV = VV === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = VV;
        for (const PV of this.panels) PV === VV || XV && PV === this.reachLog || PV.close();
        this.openingPanel = null
      }
      setTranslator(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XV => this.resolveItemName(XV, VV);
        this.quests.translateWithIcons = null !== PV && void 0 !== PV ? PV : null, this.navigation.setTranslator(VV, XV), this.lampLight.setTranslator(VV, XV), this.mailbox.setItemName(tV);
        for (const pV of this.panels) pV.setTranslator(VV, XV, tV)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const VV of this.panels) VV.dispose()
      }
    }
    var Pp = PV(1250),
      tp = PV.n(Pp),
      pp = PV(24),
      fp = PV(39510),
      Ip = PV(5213),
      Sp = PV(2288),
      gp = PV(2271),
      jp = PV(36489),
      Zp = PV(1338),
      cp = PV(1728),
      bp = PV(1452);

    function kp(VV) {
      let {
        controller: XV,
        minimap: PV,
        children: tV
      } = VV;
      const pV = (0, cp.j)(Ht, XV.getHudSnapshot()),
        [fV, IV] = (0, EV.useState)(XV.skills.getSnapshot().overallLevel);
      (0, cp.f)(hX, (VV => {
        IV(VV.overallLevel)
      }));
      const SV = (0, EV.useRef)(null);
      (0, cp.f)(lP, (VV => {
        ! function(VV, XV) {
          if (null === VV || "function" !== typeof VV.animate) return;
          const PV = XV ? 1.35 : 1.15;
          VV.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${PV})`
          }, {
            transform: "scale(1)"
          }], {
            duration: XV ? 320 : 160,
            easing: "ease-out"
          }), VV.classList.toggle("Receiving", !XV), XV && (VV.classList.remove("Shine"), VV.offsetWidth, VV.classList.add("Shine"))
        }(SV.current, VV)
      }));
      const {
        t: gV
      } = (0, Zp.F)(), {
        isTouchScreen: jV
      } = (0, pp.k)(["isTouchScreen"]), [ZV, cV] = (0, EV.useState)(null);
      return (0, Ip.l)(ZV, ".SkyblockRightHud"), null !== pV || PV ? (0, bp.jsx)(fp.g, {
        placement: "topRight",
        children: (0, bp.jsxs)("div", {
          className: tp()("SkyblockRightHud", {
            TouchScreen: jV
          }),
          children: [PV, null !== pV && (0, bp.jsxs)("div", {
            ref: cV,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in pV ? (0, bp.jsx)("div", {
              className: "SkyblockHudHelp",
              children: pV.hudHelpText
            }) : (0, bp.jsxs)(bp.Fragment, {
              children: [(0, bp.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, bp.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, bp.jsx)("strong", {
                    style: {
                      color: bV.L.cyanUiText
                    },
                    children: gV(pV.hudZoneNameKey)
                  }), null !== fV && (0, bp.jsx)("span", {
                    style: {
                      color: bV.L.goldUiText
                    },
                    children: gV("skyblockGame:level", {
                      level: (0, jp.c)(fV)
                    })
                  })]
                }), (0, bp.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: SV,
                  children: [(0, bp.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, bp.jsx)(Sp.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, jp.c)(pV.hudPurseCoins)]
                })]
              }), pV.hudClockText.length > 0 && (0, bp.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, bp.jsx)(gp.b, {
                  text: pV.hudClockText
                })
              })]
            }), tV, "hudZoneNameKey" in pV && (0, bp.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Lp = PV(41524);

    function Tp(VV) {
      let {
        controller: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)();
      return (0, bp.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: XV.display.mountPlayer,
        title: PV("skyblockGame:mapYouAreHere"),
        children: (0, bp.jsx)(Lp.d, {
          icon: "player"
        })
      })
    }
    const wp = PV(41529),
      np = Object.fromEntries(wp.keys().map((VV => [VV.replace(/^\.\/(.*)\.png$/, "$1"), wp(VV)])));

    function ep(VV, XV) {
      var PV;
      return null !== (PV = np[VV]) && void 0 !== PV ? PV : np[XV]
    }

    function sp(VV) {
      let {
        imageKey: XV,
        fallbackImageKey: PV,
        geometryKey: tV,
        alt: pV,
        className: fV
      } = VV;
      const [IV, SV] = (0, EV.useState)((() => function(VV, XV) {
        return [{
          id: 0,
          imageKey: VV,
          geometryKey: XV,
          phase: "shown"
        }]
      }(XV, tV))), gV = function(VV, XV, PV) {
        const tV = VV[VV.length - 1];
        if (tV.imageKey === XV && tV.geometryKey === PV) return VV;
        const pV = {
          id: tV.id + 1,
          imageKey: XV,
          geometryKey: PV,
          phase: "entering"
        };
        return tV.geometryKey === PV ? [{
          ...tV,
          phase: "leaving"
        }, pV] : [pV]
      }(IV, XV, tV);
      return gV !== IV && SV(gV), (0, bp.jsx)(bp.Fragment, {
        children: gV.map((VV => (0, bp.jsx)("img", {
          className: tp()("SkyblockMapTerrainImage", fV, {
            Entering: "entering" === VV.phase,
            Leaving: "leaving" === VV.phase
          }),
          src: ep(VV.imageKey, PV),
          alt: "leaving" === VV.phase ? "" : pV,
          onAnimationEnd: () => {
            SV((XV => function(VV, XV) {
              return VV.flatMap((VV => VV.id !== XV ? [VV] : "leaving" === VV.phase ? [] : [{
                ...VV,
                phase: "shown"
              }]))
            }(XV, VV.id)))
          }
        }, VV.id)))
      })
    }
    var Yp = PV(5843),
      Up = PV(1736);

    function Cp(VV) {
      if ("Tab" !== VV.key) return;
      const XV = Array.from(VV.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        PV = XV.indexOf(document.activeElement);
      var tV;
      if (VV.shiftKey && PV <= 0) VV.preventDefault(), null === (tV = XV.at(-1)) || void 0 === tV || tV.focus();
      else if (!VV.shiftKey && (-1 === PV || PV === XV.length - 1)) {
        var pV;
        VV.preventDefault(), null === (pV = XV[0]) || void 0 === pV || pV.focus()
      }
    }

    function lp() {
      const VV = (0, EV.useRef)(null);
      return (0, EV.useCallback)((XV => {
        var PV;
        XV ? (VV.current = document.activeElement, XV.focus()) : null === (PV = VV.current) || void 0 === PV || PV.focus()
      }), [])
    }

    function Ep(VV) {
      let {
        percent: XV,
        label: PV,
        levelUpToken: tV,
        colour: pV
      } = VV;
      return (0, bp.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": PV,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": XV,
        "aria-valuetext": PV,
        children: [(0, bp.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${XV/100})`
          }
        }), null !== tV && void 0 !== tV && (0, bp.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": pV
          }
        }, tV)]
      })
    }

    function Op(VV) {
      let {
        mount: XV
      } = VV;
      return (0, bp.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: XV,
        hidden: !0,
        children: (0, bp.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, bp.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, bp.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Fp(VV, XV, PV, tV) {
      (0, EV.useLayoutEffect)((() => {
        const pV = VV.current;
        if (!PV || null === XV || void 0 === XV || !XV.local || !pV) return;
        const fV = Array.from(pV.querySelectorAll(".SkyblockMapNode")),
          IV = [...XV.points, ...XV.portals],
          SV = () => {
            const VV = pV.clientWidth,
              PV = pV.clientHeight,
              SV = fV.map(((pV, fV) => {
                const SV = IV[fV];
                return {
                  id: SV.id,
                  portal: fV >= XV.points.length,
                  x: SV.position[0] * VV / 100,
                  y: SV.position[1] * PV / 100,
                  width: pV.offsetWidth / tV,
                  height: pV.offsetHeight / tV
                }
              })),
              gV = new Map(IV.map(((VV, XV) => [VV.id, fV[XV]])));
            for (const XV of function(VV, XV, PV) {
                const tV = [],
                  pV = [...VV].sort(((VV, XV) => Number(XV.portal) - Number(VV.portal) || VV.id.localeCompare(XV.id)));
                for (const fV of pV) {
                  const VV = VV => Math.max(fV.width / 2, Math.min(XV - fV.width / 2, VV)),
                    pV = VV => Math.max(fV.height / 2, Math.min(PV - fV.height / 2, VV)),
                    IV = [VV(fV.x)],
                    SV = [pV(fV.y)];
                  for (const XV of tV) IV.push(VV(XV.x - (XV.width + fV.width) / 2 - 4), VV(XV.x + (XV.width + fV.width) / 2 + 4)), SV.push(pV(XV.y - (XV.height + fV.height) / 2 - 4), pV(XV.y + (XV.height + fV.height) / 2 + 4));
                  let gV = {
                      ...fV,
                      x: IV[0],
                      y: SV[0]
                    },
                    jV = 1 / 0,
                    ZV = 1 / 0;
                  for (const XV of new Set(IV))
                    for (const VV of new Set(SV)) {
                      let PV = 0;
                      for (const IV of tV) PV += Math.max(0, (fV.width + IV.width) / 2 + 4 - Math.abs(XV - IV.x)) * Math.max(0, (fV.height + IV.height) / 2 + 4 - Math.abs(VV - IV.y));
                      const pV = (XV - fV.x) ** 2 + (VV - fV.y) ** 2;
                      (PV < jV || PV === jV && pV < ZV) && (gV = {
                        ...fV,
                        x: XV,
                        y: VV
                      }, jV = PV, ZV = pV)
                    }
                  tV.push(gV)
                }
                return tV
              }(SV, VV, PV)) {
              const VV = gV.get(XV.id);
              VV.style.left = `${XV.x}px`, VV.style.top = `${XV.y}px`
            }
          };
        SV();
        const gV = new ResizeObserver(SV);
        gV.observe(pV);
        for (const VV of fV) gV.observe(VV);
        return () => {
          gV.disconnect()
        }
      }), [VV, XV, PV, tV])
    }
    var Kp = PV(41617),
      rp = PV(41632);

    function Wp(VV) {
      var XV, PV, tV, pV;
      let {
        controller: fV,
        navigation: IV
      } = VV;
      const SV = (0, cp.j)(ZV, fV.getSnapshot()),
        {
          t: gV
        } = (0, Zp.F)(),
        jV = lp(),
        cV = SV.presentation,
        bV = (0, EV.useRef)(null),
        kV = (0, EV.useRef)(null),
        LV = Boolean(SV.open && (null === cV || void 0 === cV ? void 0 : cV.local) && cV.background),
        TV = (0, Kp.e)(bV, LV, `${SV.open}|${SV.tab}|${null===cV||void 0===cV||null===(XV=cV.background)||void 0===XV?void 0:XV.geometryKey}`, null !== (PV = null === cV || void 0 === cV || null === (tV = cV.background) || void 0 === tV ? void 0 : tV.ratio) && void 0 !== PV ? PV : 2);
      if (Fp(kV, cV, SV.open, TV.view.zoom), !cV || !SV.open) return null;
      const wV = cV.local ? cV.background : null,
        nV = {
          "--map-ratio": String(null !== (pV = null === wV || void 0 === wV ? void 0 : wV.ratio) && void 0 !== pV ? pV : 2),
          backgroundColor: null === wV || void 0 === wV ? void 0 : wV.colour
        },
        eV = {
          "--map-zoom": String(TV.view.zoom),
          transform: `translate(${100*TV.view.x}%, ${100*TV.view.y}%) scale(${TV.view.zoom})`
        };
      return (0, bp.jsx)(Yp.c, {
        show: SV.open,
        close: fV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: jV,
          onKeyDown: Cp,
          children: [(0, bp.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, bp.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, bp.jsx)("h2", {
                id: "skyblockMapTitle",
                children: gV("skyblockGame:map")
              }), cV.minimap && (0, bp.jsx)("p", {
                children: cV.minimap.caption
              })]
            }), (0, bp.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((VV => (0, bp.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": VV === SV.tab ? "true" : void 0,
                className: tp()({
                  Selected: VV === SV.tab
                }),
                "aria-pressed": VV === SV.tab,
                onClick: () => {
                  fV.selectTab(VV)
                },
                children: gV("local" === VV ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, VV)))
            }), (0, bp.jsx)(Up.g, {
              padIgnore: !0,
              onClick: fV.dismiss
            })]
          }), (0, bp.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, bp.jsxs)("div", {
              ref: bV,
              className: tp()("SkyblockMapCanvas", {
                Local: cV.local,
                Overview: !cV.local,
                Zoomed: TV.view.zoom > 1
              }),
              style: nV,
              children: [(0, bp.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: LV ? eV : void 0,
                children: (0, bp.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: kV,
                  children: [wV && (0, bp.jsx)(sp, {
                    className: "SkyblockMapTerrain",
                    imageKey: wV.imageKey,
                    fallbackImageKey: wV.fallbackImageKey,
                    geometryKey: wV.geometryKey,
                    alt: wV.label
                  }), cV.local && (0, bp.jsx)(Op, {
                    mount: IV.display.mountMapSearchArea
                  }), !cV.local && (0, bp.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: cV.connections.map((VV => (0, bp.jsx)("line", {
                      className: tp()({
                        Explored: VV.explored
                      }),
                      x1: VV.start[0],
                      y1: VV.start[1],
                      x2: VV.end[0],
                      y2: VV.end[1]
                    }, VV.id)))
                  }), cV.points.map((VV => {
                    const XV = !cV.local && VV.thumbnail ? np[VV.thumbnail] : void 0;
                    return (0, bp.jsxs)("div", {
                      className: tp()("SkyblockMapNode", {
                        Current: VV.current
                      }),
                      style: {
                        left: `${VV.position[0]}%`,
                        top: `${VV.position[1]}%`
                      },
                      children: [(0, bp.jsxs)(Up.d, {
                        className: tp()("SkyblockMapPin", {
                          Unknown: !VV.visited,
                          Current: VV.current
                        }),
                        disabled: SV.pending,
                        onClick: () => {
                          fV.travel(VV.travelKind, VV.travelId)
                        },
                        children: [XV && (0, bp.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: XV,
                          alt: ""
                        }), !XV && (0, bp.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, bp.jsx)(Lp.d, {
                            icon: VV.icon
                          })
                        }), (0, bp.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: VV.name
                        })]
                      }), VV.current && (0, bp.jsx)("span", {
                        className: tp()("SkyblockMapHereBadge", {
                          Above: VV.position[1] > 50
                        }),
                        children: gV("skyblockGame:mapYouAreHere")
                      })]
                    }, VV.id)
                  })), cV.portals.map((VV => (0, bp.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${VV.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${VV.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, bp.jsxs)(Up.d, {
                      className: "SkyblockMapPin",
                      disabled: SV.pending,
                      onClick: () => {
                        fV.travel(VV.travelKind, VV.travelId)
                      },
                      children: [(0, bp.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: VV.colour
                        },
                        "aria-hidden": "true",
                        children: (0, bp.jsx)(Lp.d, {
                          icon: VV.icon
                        })
                      }), (0, bp.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: VV.name
                      })]
                    })
                  }, VV.id))), cV.local && (0, bp.jsx)(Tp, {
                    controller: IV
                  })]
                })
              }), LV && (0, bp.jsx)(rp.c, {
                zoom: TV,
                zoomInLabel: gV("skyblockGame:mapZoomIn"),
                zoomOutLabel: gV("skyblockGame:mapZoomOut")
              }), (0, bp.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: SV.feedback
              })]
            })
          }), (0, bp.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [cV.progress && (0, bp.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, bp.jsx)("span", {
                children: cV.progress
              }), (0, bp.jsx)(Ep, {
                percent: cV.percent,
                label: cV.progress
              })]
            }), cV.noLandmarks && (0, bp.jsx)("span", {
              children: gV("skyblockGame:mapNoLandmarks")
            }), cV.canTravel && (0, bp.jsx)("span", {
              className: "SkyblockMapHint",
              children: gV("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function dp(VV) {
      let {
        view: XV,
        controller: PV,
        navigation: tV
      } = VV;
      const {
        t: pV
      } = (0, Zp.F)(), {
        isTouchScreen: fV
      } = (0, pp.k)(["isTouchScreen"]);
      return (0, bp.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": pV("skyblockGame:mapLocal"),
        children: [fV && (0, bp.jsx)(Up.d, {
          className: "SkyblockMinimapOpen",
          onClick: PV.showLocal,
          children: pV("skyblockGame:map")
        }), (0, bp.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: XV.colour
          },
          children: [(0, bp.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: tV.display.mountTerrain,
            style: {
              width: XV.width,
              height: XV.height
            },
            children: [(0, bp.jsx)(sp, {
              imageKey: XV.imageKey,
              fallbackImageKey: XV.fallbackImageKey,
              geometryKey: XV.geometryKey,
              alt: XV.label
            }), (0, bp.jsx)(Op, {
              mount: tV.display.mountMinimapSearchArea
            }), XV.markers.map((VV => (0, bp.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${VV.position[0]}%`,
                top: `${VV.position[1]}%`,
                color: VV.colour
              },
              title: VV.name,
              children: (0, bp.jsx)(Lp.d, {
                icon: VV.icon
              })
            }, VV.id)))]
          }), (0, bp.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: pV("skyblockGame:mapYouAreHere"),
            children: (0, bp.jsx)(Lp.d, {
              icon: "player"
            })
          })]
        }), (0, bp.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: XV.caption
        })]
      })
    }

    function ap(VV) {
      let {
        controller: XV
      } = VV;
      return (0, bp.jsxs)("div", {
        className: "SkyblockCompass",
        ref: XV.display.mountCompass,
        children: [(0, bp.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, bp.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, bp.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function ip(VV) {
      let {
        controller: XV,
        surface: PV
      } = VV;
      const {
        t: tV
      } = (0, Zp.F)(), pV = (0, cp.j)(hX, XV.getSnapshot()), fV = lp();
      return pV.enabled ? (0, bp.jsxs)(bp.Fragment, {
        children: ["hud" === PV && (0, bp.jsx)(fp.g, {
          placement: "statBars",
          children: pV.hud && (0, bp.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": pV.hud.colour
            },
            children: [(0, bp.jsx)(Ep, {
              percent: pV.hud.skill.percent,
              label: pV.hud.skill.xp,
              levelUpToken: pV.hud.levelUpToken,
              colour: pV.hud.colour
            }), (0, bp.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, bp.jsxs)("span", {
                children: [pV.hud.skill.label, " \xb7 ", pV.hud.skill.level]
              }), (0, bp.jsx)("span", {
                children: pV.hud.gain
              })]
            })]
          })
        }), "hud" === PV && (0, bp.jsx)(fp.g, {
          children: pV.hud && (0, bp.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, bp.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, bp.jsx)("strong", {
                children: pV.hud.skill.label
              }), (0, bp.jsx)("span", {
                children: pV.hud.gain
              })]
            }), (0, bp.jsx)(Ep, {
              percent: pV.hud.skill.percent,
              label: pV.hud.skill.xp,
              levelUpToken: pV.hud.levelUpToken,
              colour: pV.hud.colour
            }), (0, bp.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, bp.jsx)("span", {
                children: pV.hud.skill.level
              }), (0, bp.jsx)("span", {
                children: pV.hud.skill.xp
              })]
            })]
          })
        }), "menu" === PV && (0, bp.jsx)(Yp.c, {
          show: pV.open,
          close: XV.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, bp.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: fV,
            onKeyDown: Cp,
            children: [(0, bp.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, bp.jsxs)("div", {
                children: [(0, bp.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: tV("skyblockGame:skills")
                }), (0, bp.jsx)("p", {
                  children: tV("skyblockGame:skillsIntro")
                })]
              }), (0, bp.jsx)(Up.g, {
                padIgnore: !0,
                onClick: XV.dismiss
              })]
            }), (0, bp.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, bp.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: pV.skills.map((VV => (0, bp.jsxs)(Up.d, {
                  className: tp()("SkyblockSkillCard", {
                    Selected: VV.selected
                  }),
                  ariaPressed: VV.selected,
                  onClick: () => {
                    XV.select(VV.id)
                  },
                  children: [(0, bp.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, bp.jsx)(Sp.e, {
                      itemName: VV.icon,
                      amount: 0
                    })
                  }), (0, bp.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, bp.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, bp.jsx)("strong", {
                        children: VV.label
                      }), (0, bp.jsx)("span", {
                        children: VV.level
                      })]
                    }), (0, bp.jsx)(Ep, {
                      percent: VV.percent,
                      label: `${VV.label}: ${VV.xp}`
                    }), (0, bp.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: VV.xp
                    })]
                  })]
                }, VV.id)))
              }), pV.detail && (0, bp.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, bp.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, bp.jsx)(Sp.e, {
                    itemName: pV.detail.icon,
                    amount: 0
                  })
                }), (0, bp.jsx)("h3", {
                  children: pV.detail.label
                }), (0, bp.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: pV.detail.level
                }), (0, bp.jsx)("p", {
                  children: pV.detail.description
                }), (0, bp.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, bp.jsx)("strong", {
                    children: tV("skyblockGame:currentBenefit")
                  }), (0, bp.jsx)("span", {
                    children: pV.detail.benefit
                  })]
                }), (0, bp.jsx)(Ep, {
                  percent: pV.detail.percent,
                  label: pV.detail.xp
                }), (0, bp.jsx)("p", {
                  children: pV.detail.xp
                }), (0, bp.jsx)("h4", {
                  children: tV("skyblockGame:earnXp")
                }), (0, bp.jsx)("ul", {
                  children: pV.detail.sources.map((VV => (0, bp.jsx)("li", {
                    children: VV
                  }, VV)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var zp = PV(1646),
      vp = PV(6285),
      Dp = PV(396);

    function Bp(VV) {
      let {
        item: XV
      } = VV;
      return (0, bp.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, bp.jsx)(Sp.e, {
          itemName: XV,
          amount: 0
        })
      })
    }

    function Qp(VV) {
      let {
        name: XV,
        percent: PV,
        progress: tV
      } = VV;
      return (0, bp.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, bp.jsx)(Ep, {
          percent: PV,
          label: `${(0,Dp.pb)(XV)}: ${tV}`
        }), (0, bp.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: tV
        })]
      })
    }

    function op(VV) {
      let {
        subquests: XV,
        showDescriptions: PV = !1
      } = VV;
      return (0, bp.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: XV.map((VV => {
          const XV = PV && "completed" === VV.status,
            tV = (0, bp.jsxs)("li", {
              className: tp()("SkyblockQuestStep", VV.status, {
                JustFinished: VV.justFinished,
                JustUnlocked: VV.justUnlocked
              }),
              tabIndex: XV ? 0 : void 0,
              children: [null !== VV.iconItem && (0, bp.jsx)(Bp, {
                item: VV.iconItem
              }), null === VV.iconItem && (0, bp.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === VV.status ? "\u2713" : "skipped" === VV.status ? "\u2212" : "\u25cb"
              }), (0, bp.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, bp.jsx)("strong", {
                  children: (0, bp.jsx)(vp.e, {
                    text: VV.name
                  })
                }), PV && !XV && (0, bp.jsx)("span", {
                  children: (0, bp.jsx)(vp.e, {
                    text: VV.description
                  })
                }), null !== VV.barPercent && (0, bp.jsx)(Qp, {
                  name: VV.name,
                  percent: VV.barPercent,
                  progress: VV.progress
                }), null === VV.barPercent && !XV && (0, bp.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: VV.statusLabel
                })]
              })]
            }, VV.id);
          return XV ? (0, bp.jsx)(zp.h, {
            delayShow: 200,
            tooltipInner: (0, bp.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, bp.jsx)("span", {
                children: (0, bp.jsx)(vp.e, {
                  text: VV.description
                })
              }), (0, bp.jsx)("strong", {
                children: VV.statusLabel
              })]
            }),
            children: tV
          }, VV.id) : tV
        }))
      })
    }

    function hp(VV) {
      let {
        quest: XV,
        select: PV
      } = VV;
      const {
        t: tV
      } = (0, Zp.F)(), pV = XV.focusStep;
      return (0, bp.jsxs)(Up.d, {
        className: tp()("SkyblockQuestCard", {
          Selected: XV.selected,
          Tracked: XV.tracked
        }),
        onClick: () => {
          PV(XV.id)
        },
        children: [(0, bp.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, bp.jsx)("strong", {
            children: (0, bp.jsx)(vp.e, {
              text: XV.name
            })
          }), XV.tracked && (0, bp.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: tV("skyblockGame:currentQuest")
          })]
        }), pV && (0, bp.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== pV.iconItem && (0, bp.jsx)(Bp, {
            item: pV.iconItem
          }), (0, bp.jsx)(Qp, {
            name: pV.name,
            percent: pV.barPercent,
            progress: pV.progress
          })]
        }), (0, bp.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: XV.progress
        })]
      })
    }

    function qp(VV) {
      let {
        controller: XV,
        surface: PV
      } = VV;
      const tV = (0, cp.j)(NX, XV.getSnapshot()),
        {
          t: pV
        } = (0, Zp.F)(),
        fV = lp();
      return tV.enabled ? (0, bp.jsxs)(bp.Fragment, {
        children: ["hud" === PV && (0, bp.jsx)(bp.Fragment, {
          children: tV.tracked && (0, bp.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: JX,
            children: (0, bp.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [tV.trackedStepPulse > 0 && (0, bp.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, tV.trackedStepPulse), (0, bp.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: pV("skyblockGame:currentQuest")
              }), (0, bp.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, bp.jsx)("strong", {
                  children: (0, bp.jsx)(vp.e, {
                    text: tV.tracked.name
                  })
                }), null !== tV.tracked.clock && (0, bp.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: tV.tracked.clock
                })]
              }), (0, bp.jsx)(op, {
                subquests: tV.tracked.subquests
              })]
            })
          })
        }), "menu" === PV && (0, bp.jsx)(Yp.c, {
          show: tV.open,
          close: XV.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, bp.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: fV,
            onKeyDown: Cp,
            children: [(0, bp.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, bp.jsx)("div", {
                children: (0, bp.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: pV("skyblockGame:quests")
                })
              }), (0, bp.jsx)(Up.g, {
                padIgnore: !0,
                onClick: XV.dismiss
              })]
            }), (0, bp.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, bp.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, bp.jsx)("h3", {
                  children: pV("skyblockGame:current")
                }), 0 === tV.active.length && (0, bp.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: pV("skyblockGame:noActiveQuests")
                }), tV.active.map((VV => (0, bp.jsx)(hp, {
                  quest: VV,
                  select: XV.select
                }, VV.id))), (0, bp.jsx)("h3", {
                  children: (0, bp.jsxs)("button", {
                    type: "button",
                    className: tp()("SkyblockQuestSectionToggle", {
                      Expanded: tV.completedExpanded
                    }),
                    "aria-expanded": tV.completedExpanded,
                    onClick: XV.toggleCompleted,
                    children: [(0, bp.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), pV("skyblockGame:completed"), (0, bp.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: tV.completed.length
                    })]
                  })
                }), tV.completedExpanded && 0 === tV.completed.length && (0, bp.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: pV("skyblockGame:noCompletedQuests")
                }), tV.completedExpanded && tV.completed.map((VV => (0, bp.jsx)(hp, {
                  quest: VV,
                  select: XV.select
                }, VV.id)))]
              }), tV.detail && (0, bp.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [tV.detail.completed && (0, bp.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: pV("skyblockGame:completedQuest")
                }), (0, bp.jsx)("h3", {
                  children: (0, bp.jsx)(vp.e, {
                    text: tV.detail.name
                  })
                }), (0, bp.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, bp.jsx)(vp.e, {
                    text: tV.detail.description
                  })
                }), (0, bp.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [tV.detail.progress, null !== tV.detail.clock && (0, bp.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: tV.detail.clock
                  })]
                }), (0, bp.jsx)(op, {
                  subquests: tV.detail.subquests,
                  showDescriptions: !0
                }), tV.detail.tracked && (0, bp.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: tV.detail.trackLabel
                }), !tV.detail.completed && !tV.detail.tracked && (0, bp.jsx)(Up.k, {
                  onClick: XV.trackSelected,
                  disabled: !tV.detail.canTrack,
                  children: tV.detail.trackLabel
                }), tV.detail.canViewDialogue && (0, bp.jsx)(Up.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: XV.viewDialogue,
                  children: pV("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Gp = PV(1596),
      Jp = PV(4067);

    function Np(VV, XV, PV, tV, pV) {
      const fV = VV => "linear" === pV ? VV : {
          VI: pV,
          point: VV
        },
        IV = {};
      for (const [SV, gV] of tV)
        for (const [XV, PV] of Object.entries(VV(SV, gV, fV))) IV[XV] ??= {
          timeline: []
        }, IV[XV].timeline.push(PV);
      return {
        Mf: XV,
        loop: PV,
        yf: IV
      }
    }
    const Rp = .547,
      Mp = .022,
      Ap = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      yp = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function xp(VV, XV, PV) {
      const {
        drop: tV = 0,
        shift: pV = 0,
        torso: fV = 0,
        nod: IV = 0,
        tilt: SV = 0,
        legs: gV = [0, 0],
        arms: jV = 0,
        spread: ZV = 0
      } = XV, cV = Rp * Math.cos(fV) - Mp * Math.sin(fV), bV = Rp * Math.sin(fV) + Mp * Math.cos(fV), kV = PV([0, -tV, pV]);
      return {
        LowerBody: {
          timeFraction: VV,
          position: kV,
          rotation: PV([0, 0, 0])
        },
        UpperBody: {
          timeFraction: VV,
          position: kV,
          rotation: PV([fV, 0, SV])
        },
        HeadMesh: {
          timeFraction: VV,
          position: PV([0, cV - Rp - tV, bV - Mp + pV]),
          rotation: PV([fV + IV, 0, SV])
        },
        LegLeftMesh: {
          timeFraction: VV,
          rotation: PV([gV[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: VV,
          rotation: PV([gV[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: VV,
          rotation: PV([jV, 0, ZV])
        },
        ArmRightMesh: {
          timeFraction: VV,
          rotation: PV([jV, 0, -ZV])
        }
      }
    }

    function Hp(VV, XV, PV) {
      return Np(xp, VV, XV, PV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function mp(VV) {
      return "number" === typeof VV ? [VV, VV] : VV
    }

    function Vf(VV, XV, PV) {
      const {
        rise: tV = 0,
        shift: pV = 0,
        torso: fV = 0,
        twist: IV = 0,
        tilt: SV = 0,
        nod: gV = 0,
        cock: jV = 0,
        arms: ZV = 0,
        spread: cV = 0
      } = XV, [bV, kV] = mp(ZV), [LV, TV] = mp(cV);
      return {
        TorsoNode: {
          timeFraction: VV,
          position: PV([0, tV, pV]),
          rotation: PV([fV, IV, SV])
        },
        HeadMesh: {
          timeFraction: VV,
          rotation: PV([gV, 0, jV])
        },
        ArmLeftMesh: {
          timeFraction: VV,
          rotation: PV([bV, 0, LV])
        },
        ArmRightMesh: {
          timeFraction: VV,
          rotation: PV([kV, 0, -TV])
        }
      }
    }
    const Xf = [1.0625, -1, 0];

    function Pf(VV) {
      return "number" === typeof VV ? [VV, VV] : VV
    }

    function tf(VV, XV, PV) {
      const {
        drop: tV = 0,
        shift: pV = 0,
        torso: fV = 0,
        tilt: IV = 0,
        nod: SV = 0,
        cock: gV = 0,
        legs: jV = [0, 0],
        arms: ZV = 0,
        spread: cV = 0
      } = XV, [bV, kV] = Pf(ZV), [LV, TV] = Pf(cV), wV = -fV, nV = -IV, [eV, sV, YV] = function(VV, XV) {
        const [PV, tV, pV] = [-Xf[0], Xf[1], -Xf[2]], fV = PV * Math.cos(XV) - tV * Math.sin(XV), IV = PV * Math.sin(XV) + tV * Math.cos(XV);
        return [fV - PV, -(IV * Math.cos(VV) - pV * Math.sin(VV) - tV), IV * Math.sin(VV) + pV * Math.cos(VV) - pV]
      }(wV, nV), UV = PV([0, -tV, pV]);
      return {
        TorsoNode: {
          timeFraction: VV,
          position: PV([eV, sV - tV, YV + pV]),
          rotation: PV([wV, 0, nV])
        },
        HeadMesh: {
          timeFraction: VV,
          rotation: PV([-SV, 0, -gV])
        },
        ArmLeftMesh: {
          timeFraction: VV,
          rotation: PV([-bV, 0, -LV])
        },
        ArmRightMesh: {
          timeFraction: VV,
          rotation: PV([-kV, 0, TV])
        },
        LegLeftMesh: {
          timeFraction: VV,
          position: UV,
          rotation: PV([-jV[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: VV,
          position: UV,
          rotation: PV([-jV[1], 0, 0])
        }
      }
    }
    var pf = PV(40026),
      ff = PV(41402),
      If = PV(41637);

    function Sf(VV, XV, PV) {
      var tV, pV;
      const fV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return VV + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - VV) * PV
        },
        [IV, SV] = null !== (tV = VV.legs) && void 0 !== tV ? tV : [0, 0],
        [gV, jV] = null !== (pV = XV.legs) && void 0 !== pV ? pV : [0, 0];
      return {
        drop: fV(VV.drop, XV.drop),
        shift: fV(VV.shift, XV.shift),
        torso: fV(VV.torso, XV.torso),
        nod: fV(VV.nod, XV.nod),
        tilt: fV(VV.tilt, XV.tilt),
        legs: [fV(IV, gV), fV(SV, jV)],
        arms: fV(VV.arms, XV.arms),
        spread: fV(VV.spread, XV.spread)
      }
    }
    const gf = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      jf = Hp(4400, !0, [
        [0, gf],
        [.16, {
          ...gf,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, gf],
        [.44, {
          ...gf,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Sf(gf, Ap, .7)],
        [.66, Sf(gf, Ap, .78)],
        [.74, Sf(gf, yp, .65)],
        [.86, {
          ...gf,
          drop: .14
        }],
        [1, gf]
      ], "catmull-rom-spline"),
      Zf = {
        ...gf,
        drop: .14,
        torso: .3,
        spread: .4
      },
      bf = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      kf = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Lf = {
        caveGolem: jf,
        magmaGolem: Hp(3600, !0, [
          [0, Zf],
          [.12, {
            ...Zf,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...Zf,
            tilt: -.08
          }],
          [.4, {
            ...Zf,
            tilt: .06,
            drop: .11
          }],
          [.52, Sf(Zf, Ap, .9)],
          [.62, Sf(Zf, yp, .8)],
          [.7, Sf(Zf, yp, .45)],
          [.78, Sf(Zf, yp, .85)],
          [.9, {
            ...Zf,
            drop: .17
          }],
          [1, Zf]
        ], "catmull-rom-spline"),
        frostWraith: function(VV, XV, PV) {
          return Np(Vf, VV, XV, PV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, bf],
          [.14, {
            ...bf,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...bf,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...bf,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...bf,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...bf,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...bf,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...bf,
            rise: .16,
            tilt: -.04
          }],
          [1, bf]
        ], "catmull-rom-spline"),
        tikiTerror: function(VV, XV, PV) {
          return Np(tf, VV, XV, PV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, kf],
          [.16, {
            ...kf,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, kf],
          [.44, {
            ...kf,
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
            ...kf,
            drop: .1
          }],
          [1, kf]
        ], "catmull-rom-spline")
      },
      Tf = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      wf = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      nf = Object.fromEntries(Object.entries(Lf).map((VV => {
        let [XV, PV] = VV;
        return [XV, (0, If.e)((0, pf.h)(PV), XV)]
      })));

    function ef(VV) {
      const XV = function(VV) {
        var XV;
        const PV = (0, ff.c)(VV).poseRig;
        return null !== (XV = wf[VV]) && void 0 !== XV ? XV : void 0 === PV ? null : Tf[PV]
      }(VV);
      return null === XV ? null : nf[XV]
    }

    function sf(VV) {
      return {
        "--difficulty-colour": VV
      }
    }
    const Yf = (0, EV.lazy)((() => (0, Jp.c)(PV.e(242).then((() => PV(55325))), (VV => VV.MobPreview))));

    function Uf(VV) {
      var XV, PV, tV;
      let {
        picker: pV,
        controller: fV
      } = VV;
      const {
        t: IV
      } = (0, Zp.F)(), SV = lp(), {
        page: gV
      } = pV;
      return (0, bp.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: SV,
        onKeyDown: VV => {
          "ArrowLeft" === VV.key ? (VV.preventDefault(), VV.stopPropagation(), fV.previous()) : "ArrowRight" === VV.key ? (VV.preventDefault(), VV.stopPropagation(), fV.next()) : Cp(VV)
        },
        style: sf(gV.colour),
        children: [(0, bp.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, bp.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: pV.dungeonName
          }), (0, bp.jsx)(Up.g, {
            padIgnore: !0,
            onClick: fV.dismiss
          })]
        }), (0, bp.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, bp.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, bp.jsx)(Up.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !pV.canPrevious,
              onClick: fV.previous,
              children: (0, bp.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, bp.jsx)(Gp.e, {
                  name: "angle-up"
                })
              })
            }), (0, bp.jsxs)("div", {
              className: tp()("SkyblockBossPickerBoss", {
                Locked: !gV.unlocked
              }),
              children: [null !== gV.bossMobType && (0, bp.jsx)(EV.Suspense, {
                fallback: (0, bp.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, bp.jsx)(Yf, {
                  className: "SkyblockBossPickerModel",
                  mobType: gV.bossMobType,
                  variation: gV.bossMobVariation,
                  animation: null !== (XV = ef(gV.bossMobType)) && void 0 !== XV ? XV : void 0
                })
              }), null === gV.bossMobType && (0, bp.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, bp.jsx)(Up.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !pV.canNext,
              onClick: fV.next,
              children: (0, bp.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, bp.jsx)(Gp.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, bp.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, bp.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [gV.beaten && (0, bp.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), gV.label]
            }), (0, bp.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (PV = gV.bossName) && void 0 !== PV ? PV : "???"
            }), (0, bp.jsxs)("span", {
              className: tp()("SkyblockBossPickerRecord", {
                Locked: null !== gV.lockedHint
              }),
              children: [null !== gV.lockedHintHighlight && (0, bp.jsxs)(bp.Fragment, {
                children: [gV.lockedHintHighlight.before, (0, bp.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: sf(gV.lockedHintHighlight.colour),
                  children: [null !== gV.lockedHintHighlight.icon && (0, bp.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, bp.jsx)(Sp.e, {
                      itemName: gV.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), gV.lockedHintHighlight.name]
                }), gV.lockedHintHighlight.after]
              }), null === gV.lockedHintHighlight && (null !== (tV = gV.lockedHint) && void 0 !== tV ? tV : gV.summary)]
            })]
          }), (0, bp.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: pV.pages.map((VV => (0, bp.jsx)("span", {
              className: tp()("SkyblockBossPickerDot", {
                Current: VV.current,
                Locked: !VV.unlocked
              }),
              style: sf(VV.colour)
            }, VV.difficulty)))
          }), (0, bp.jsx)(Up.o, {
            className: "SkyblockBossPickerFight",
            disabled: !gV.unlocked,
            onClick: fV.enter,
            children: IV("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function Cf(VV) {
      let {
        dungeon: XV,
        select: PV
      } = VV;
      return (0, bp.jsxs)(Up.d, {
        className: tp()("SkyblockDungeonCard", {
          Selected: XV.selected
        }),
        onClick: () => {
          PV(XV.id)
        },
        children: [(0, bp.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, bp.jsx)("strong", {
            children: XV.name
          }), (0, bp.jsx)("span", {
            children: XV.beatenSummary
          })]
        }), (0, bp.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: XV.difficulties.map((VV => (0, bp.jsxs)("span", {
            className: tp()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: VV.beaten
            }),
            style: sf(VV.colour),
            title: VV.summary,
            children: [VV.beaten && (0, bp.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), VV.label]
          }, VV.difficulty)))
        })]
      })
    }

    function lf(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(yX, XV.getSnapshot()),
        {
          t: tV
        } = (0, Zp.F)(),
        pV = lp();
      return PV.enabled ? (0, bp.jsxs)(Yp.c, {
        show: PV.open,
        close: XV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [PV.picker && (0, bp.jsx)(Uf, {
          picker: PV.picker,
          controller: XV
        }), !PV.picker && (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: pV,
          onKeyDown: Cp,
          children: [(0, bp.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: tV("skyblockGame:dungeons")
              }), (0, bp.jsx)("p", {
                children: tV("skyblockGame:dungeonsIntro")
              })]
            }), (0, bp.jsx)(Up.g, {
              padIgnore: !0,
              onClick: XV.dismiss
            })]
          }), (0, bp.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, bp.jsx)("div", {
              className: "SkyblockDungeonList",
              children: PV.dungeons.map((VV => (0, bp.jsx)(Cf, {
                dungeon: VV,
                select: XV.select
              }, VV.id)))
            }), PV.detail && (0, bp.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, bp.jsx)("h3", {
                children: PV.detail.name
              }), (0, bp.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: PV.detail.difficulties.map((VV => (0, bp.jsxs)("li", {
                  className: tp()("SkyblockDungeonRecord", {
                    Beaten: VV.beaten
                  }),
                  children: [(0, bp.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: sf(VV.colour),
                    children: [VV.beaten && (0, bp.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), VV.label]
                  }), (0, bp.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: VV.summary
                  })]
                }, VV.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Ef(VV) {
      let {
        collection: XV,
        select: PV
      } = VV;
      return (0, bp.jsxs)(Up.d, {
        className: tp()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: XV.selected,
          Locked: XV.locked
        }),
        ariaPressed: XV.selected,
        onClick: () => {
          PV(XV.id)
        },
        children: [(0, bp.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, bp.jsx)(Sp.e, {
            itemName: XV.icon,
            amount: 0
          })
        }), (0, bp.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, bp.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, bp.jsx)("strong", {
              children: XV.name
            }), (0, bp.jsx)("span", {
              children: XV.tier
            })]
          }), (0, bp.jsx)(Ep, {
            percent: XV.percent,
            label: `${XV.name}: ${XV.progress}`
          }), (0, bp.jsx)("span", {
            className: "SkyblockSkillXp",
            children: XV.progress
          })]
        })]
      })
    }

    function Of(VV) {
      let {
        collection: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)();
      return (0, bp.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, bp.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, bp.jsx)(Sp.e, {
            itemName: XV.icon,
            amount: 0
          })
        }), (0, bp.jsx)("h3", {
          children: XV.name
        }), (0, bp.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: XV.tier
        }), (0, bp.jsx)("p", {
          children: XV.locked ? PV("skyblockGame:collectionLocked") : XV.count
        }), null !== XV.nextReward && (0, bp.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, bp.jsx)("strong", {
            children: PV("skyblockGame:collectionNextReward")
          }), (0, bp.jsx)("span", {
            children: XV.nextReward
          })]
        }), (0, bp.jsx)(Ep, {
          percent: XV.percent,
          label: XV.progress
        }), (0, bp.jsx)("p", {
          children: XV.progress
        })]
      })
    }

    function Ff(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(nP, XV.getSnapshot()),
        {
          t: tV
        } = (0, Zp.F)(),
        pV = lp();
      return PV.enabled ? (0, bp.jsx)(Yp.c, {
        show: PV.open,
        close: XV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: pV,
          onKeyDown: Cp,
          children: [(0, bp.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: tV("skyblockGame:collections")
              }), (0, bp.jsxs)("p", {
                children: [tV("skyblockGame:collectionsIntro"), " ", PV.tiersUnlocked]
              })]
            }), (0, bp.jsx)(Up.g, {
              padIgnore: !0,
              onClick: XV.dismiss
            })]
          }), (0, bp.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: PV.categories.map((VV => (0, bp.jsxs)(Up.d, {
              className: tp()("SkyblockCollectionCategory", {
                Selected: VV.selected
              }),
              ariaPressed: VV.selected,
              padTabSelected: VV.selected,
              onClick: () => {
                XV.selectCategory(VV.id)
              },
              children: [(0, bp.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, bp.jsx)(Sp.e, {
                  itemName: VV.icon,
                  amount: 0
                })
              }), (0, bp.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, bp.jsx)("strong", {
                  children: VV.label
                }), (0, bp.jsx)("span", {
                  children: VV.tiers
                })]
              })]
            }, VV.id)))
          }), (0, bp.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, bp.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: PV.collections.map((VV => (0, bp.jsx)(Ef, {
                collection: VV,
                select: XV.select
              }, VV.id)))
            }), PV.detail && (0, bp.jsx)(Of, {
              collection: PV.detail
            })]
          })]
        })
      }) : null
    }
    const Kf = ["completed", "active", "available", "locked"],
      rf = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function Wf(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(WP, XV.getSnapshot()),
        {
          t: tV
        } = (0, Zp.F)(),
        pV = lp();
      return PV.enabled ? (0, bp.jsx)(Yp.c, {
        show: PV.open,
        close: XV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: pV,
          onKeyDown: Cp,
          children: [(0, bp.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: tV("skyblockDevQuests:title")
              }), (0, bp.jsx)("p", {
                children: tV("skyblockDevQuests:intro")
              })]
            }), (0, bp.jsx)(Up.g, {
              onClick: XV.dismiss
            })]
          }), (0, bp.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Kf.map((VV => (0, bp.jsx)("span", {
              className: tp()("SkyblockQuestGraphLegendState", VV),
              children: tV(`skyblockDevQuests:state_${VV}`)
            }, VV))), rf.map((VV => (0, bp.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, bp.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, bp.jsx)("line", {
                  className: tp()("SkyblockQuestGraphEdge", VV),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), tV(`skyblockDevQuests:edge_${VV}`)]
            }, VV)))]
          }), (0, bp.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, bp.jsxs)("div", {
              className: tp()("SkyblockQuestGraphCanvas", {
                Planning: PV.planning
              }),
              style: {
                width: PV.width,
                height: PV.height
              },
              children: [(0, bp.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: PV.width,
                height: PV.height,
                "aria-hidden": "true",
                children: [(0, bp.jsx)("defs", {
                  children: (0, bp.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, bp.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), PV.edges.map((VV => (0, bp.jsx)("path", {
                  className: tp()("SkyblockQuestGraphEdge", VV.kind, {
                    InPlan: VV.inPlan
                  }),
                  d: VV.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, VV.key)))]
              }), PV.nodes.map((VV => (0, bp.jsxs)("button", {
                type: "button",
                className: tp()("SkyblockQuestGraphNode", VV.state, {
                  InPlan: VV.inPlan,
                  Hovered: VV.hovered
                }),
                style: {
                  left: VV.left,
                  top: VV.top,
                  width: 190,
                  height: 52
                },
                title: VV.id,
                onMouseEnter: () => {
                  XV.hover(VV.id)
                },
                onMouseLeave: () => {
                  XV.hover(null)
                },
                onFocus: () => {
                  XV.hover(VV.id)
                },
                onBlur: () => {
                  XV.hover(null)
                },
                onClick: () => {
                  XV.jump(VV.id)
                },
                children: [(0, bp.jsx)("strong", {
                  children: VV.name
                }), (0, bp.jsx)("span", {
                  children: VV.detail
                })]
              }, VV.id)))]
            })
          })]
        })
      }) : null
    }
    const df = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      af = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${GP}ms`,
        "--forge-duration": "2150ms"
      },
      zf = Array.from({
        length: 18
      }, ((VV, XV) => ({
        "--ember-left": `${(4+92*(.618034*XV%1)).toFixed(1)}%`,
        "--ember-size": 3 + XV % 3 * 2 + "px",
        "--ember-drift": 14 * (XV % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*XV%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*XV%8).toFixed(2)}s`
      })));

    function uf(VV) {
      if (VV.style.removeProperty("--part-size"), null === VV.parentElement || "wrap" === getComputedStyle(VV.parentElement).flexWrap) return;
      const XV = [...VV.children],
        PV = getComputedStyle(VV),
        tV = parseFloat(PV.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        pV = (VV.clientHeight - parseFloat(PV.rowGap) * (XV.length - 1)) / XV.length,
        fV = XV.map((VV => {
          const XV = getComputedStyle(VV),
            PV = VV.querySelector("h3"),
            fV = VV.querySelector(".SkyblockForgeParts");
          if (null === PV || null === fV) return tV;
          const IV = pV - parseFloat(XV.paddingTop) - parseFloat(XV.paddingBottom) - PV.offsetHeight - parseFloat(getComputedStyle(PV).marginBottom),
            SV = parseFloat(getComputedStyle(fV).columnGap),
            gV = fV.children.length;
          let jV = 0;
          for (let tV = 1; tV <= gV; tV++) {
            const VV = Math.ceil(gV / tV);
            jV = Math.max(jV, Math.min((fV.clientWidth - SV * (tV - 1)) / tV, (IV - SV * (VV - 1)) / VV))
          }
          return jV
        }));
      VV.style.setProperty("--part-size", `${Math.floor(Math.max(tV,Math.min(...fV)))}px`)
    }

    function vf(VV) {
      var XV, PV, tV, pV, fV;
      let {
        controller: IV
      } = VV;
      const SV = (0, cp.j)(xP, IV.getSnapshot()),
        {
          t: gV
        } = (0, Zp.F)(),
        jV = lp(),
        ZV = function() {
          const VV = (0, EV.useRef)(null),
            XV = (0, EV.useRef)(null);
          return (0, EV.useLayoutEffect)((() => {
            null !== VV.current && uf(VV.current)
          })), (0, EV.useCallback)((PV => {
            var tV;
            null === (tV = XV.current) || void 0 === tV || tV.disconnect(), XV.current = null, VV.current = PV, null !== PV && (XV.current = new ResizeObserver((() => {
              uf(PV)
            })), XV.current.observe(PV))
          }), [])
        }(),
        cV = function(VV) {
          const XV = (0, EV.useRef)(null);
          return (0, EV.useLayoutEffect)((() => {
            const VV = XV.current;
            if (null !== VV) {
              VV.style.removeProperty("font-size");
              for (let XV = 1.7; XV > 1.1 && VV.scrollWidth > VV.clientWidth; XV -= .1) VV.style.fontSize = XV - .1 + "rem"
            }
          }), [VV]), (0, EV.useCallback)((VV => {
            XV.current = VV
          }), [])
        }(null === (XV = SV.preview) || void 0 === XV ? void 0 : XV.name),
        kV = (0, EV.useRef)(null),
        LV = (0, EV.useRef)({}),
        TV = SV.forging,
        wV = null !== (PV = null === TV || void 0 === TV ? void 0 : TV.preview.tier) && void 0 !== PV ? PV : 0,
        nV = null !== (tV = null === TV || void 0 === TV ? void 0 : TV.preview.named) && void 0 !== tV && tV,
        eV = (0, EV.useMemo)((() => {
          return null === TV ? null : {
            flames: (VV = wV, XV = nV, Array.from({
              length: 26 + 6 * VV + (XV ? 20 : 0)
            }, ((VV, XV) => {
              const PV = XV < 6,
                tV = Math.random() * Math.PI * 2,
                pV = PV ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                fV = Math.cos(tV) * pV,
                IV = Math.sin(tV) * pV - 2 - 3 * Math.random(),
                SV = Math.random(),
                [gV, jV, ZV] = PV ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : SV < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : SV < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [SV < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": gV,
                "--x0": `${(.15*fV).toFixed(2)}rem`,
                "--y0": `${(.15*IV).toFixed(2)}rem`,
                "--x": `${fV.toFixed(2)}rem`,
                "--y": `${IV.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${jV.toFixed(2)}rem`,
                "--duration": `${Math.round(ZV)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: RP(wV, nV)
          };
          var VV, XV
        }), [null === TV || void 0 === TV ? void 0 : TV.id]);
      if (!SV.enabled) return null;
      const sV = SV.preview,
        YV = SV.arriving,
        UV = null !== YV && !YV.sameSword,
        CV = null !== sV && (0, bp.jsx)(Sp.e, {
          itemName: sV.baseSword,
          amount: 0,
          enchantmentTier: sV.enchantmentTier
        });
      return (0, bp.jsx)(Yp.c, {
        show: SV.open,
        close: IV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: jV,
          onKeyDown: Cp,
          children: [(0, bp.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: zf.map(((VV, XV) => (0, bp.jsx)("span", {
              style: VV
            }, XV)))
          }), (0, bp.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: gV("skyblockGame:forgeTitle")
              }), (0, bp.jsx)("p", {
                children: gV("skyblockGame:forgeIntro")
              })]
            }), (0, bp.jsx)(Up.g, {
              onClick: IV.dismiss
            })]
          }), (0, bp.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, bp.jsx)("div", {
              ref: ZV,
              className: tp()("SkyblockForgeSlots", {
                Locked: null !== TV
              }),
              children: SV.slots.map((VV => (0, bp.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, bp.jsx)("h3", {
                  children: VV.label
                }), (0, bp.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: VV.parts.map((XV => (0, bp.jsx)("button", {
                    type: "button",
                    className: tp()("SkyblockForgePart", {
                      Selected: XV.selected,
                      Missing: XV.placeholder
                    }),
                    disabled: XV.placeholder,
                    title: XV.placeholder ? gV("skyblockGame:forgePickParts") : XV.itemName,
                    "aria-pressed": XV.selected,
                    onClick: () => {
                      IV.select(VV.kind, XV.material)
                    },
                    children: (0, bp.jsx)(Sp.e, {
                      itemName: XV.itemName,
                      amount: XV.owned
                    })
                  }, XV.material)))
                })]
              }, VV.kind)))
            }), (0, bp.jsxs)("div", {
              className: tp()("SkyblockForgeAnvil", {
                Named: null === sV || void 0 === sV ? void 0 : sV.named
              }),
              style: {
                "--tier": null === sV ? "transparent" : bV.vb[sV.enchantmentTier]
              },
              children: [(0, bp.jsxs)("div", {
                className: tp()("SkyblockForgeAltar", {
                  Forging: null !== TV
                }),
                style: null === TV ? void 0 : af,
                children: [(0, bp.jsxs)("div", {
                  className: tp()("SkyblockForgeMount", {
                    Arrive: null !== YV
                  }),
                  children: [null === sV && (0, bp.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, bp.jsx)(Sp.e, {
                      itemName: SV.unformedSword,
                      amount: 0
                    })
                  }), null !== sV && (0, bp.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== sV && null === TV && (0, bp.jsx)("div", {
                    ref: kV,
                    className: "SkyblockForgeFloat",
                    children: (0, bp.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: CV
                    })
                  }), null !== sV && (0, bp.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: NP.map(((VV, XV) => (0, bp.jsx)("span", {
                      className: tp()({
                        Rune: "" !== VV.rune
                      }),
                      style: VV.style,
                      children: VV.rune
                    }, XV)))
                  }), null !== TV && null !== eV && (0, bp.jsxs)(bp.Fragment, {
                    children: [(0, bp.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, bp.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: eV.flames.map(((VV, XV) => (0, bp.jsx)("span", {
                        style: VV
                      }, XV)))
                    }), (0, bp.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: LV.current,
                      children: (0, bp.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: CV
                      })
                    }), (0, bp.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, bp.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (wV >= 4 || nV) && (0, bp.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, bp.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: eV.sparks.map(((VV, XV) => (0, bp.jsx)("span", {
                        style: VV
                      }, XV)))
                    }), (0, bp.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, bp.jsx)("p", {
                  className: tp()("SkyblockForgeStatus", null === (pV = SV.status) || void 0 === pV ? void 0 : pV.tone),
                  children: null === (fV = SV.status) || void 0 === fV ? void 0 : fV.text
                })]
              }), null === sV && (0, bp.jsx)("p", {
                className: tp()("SkyblockForgeName Waiting", {
                  ArriveText: UV
                }),
                children: gV(SV.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== sV && (0, bp.jsx)("h3", {
                ref: cV,
                className: tp()("SkyblockForgeName", {
                  ArriveText: UV
                }),
                title: sV.name,
                children: sV.name
              }), (null === sV || void 0 === sV ? void 0 : sV.named) && (0, bp.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: gV("skyblockGame:forgeSecret")
              }), (0, bp.jsxs)(Up.o, {
                className: "SkyblockForgeButton",
                disabled: !SV.canForge,
                title: null === sV ? void 0 : gV("skyblockGame:forgeCoalOwned", {
                  owned: String(SV.coalOwned)
                }),
                onClick: () => {
                  LV.current = function(VV) {
                    const XV = null === VV ? "none" : getComputedStyle(VV).transform,
                      PV = new DOMMatrixReadOnly("none" === XV ? void 0 : XV);
                    return {
                      "--settle-y": `${PV.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(PV.b,PV.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(kV.current), yP(), IV.forge(!(0, aX.b)())
                },
                children: [gV("skyblockGame:forgeButton"), null !== sV && (0, bp.jsxs)("span", {
                  className: tp()("SkyblockForgeCost", {
                    Short: sV.coalShort
                  }),
                  children: [(0, bp.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, bp.jsx)(Sp.e, {
                      itemName: uP.d,
                      amount: 0
                    })
                  }), sV.coalCost]
                })]
              })]
            }), (0, bp.jsxs)("div", {
              className: tp()("SkyblockForgeDetails", {
                Named: null === sV || void 0 === sV ? void 0 : sV.named
              }),
              children: [(0, bp.jsx)("p", {
                className: tp()("SkyblockForgeLore", {
                  ArriveText: UV
                }),
                title: null === sV || void 0 === sV ? void 0 : sV.lore,
                children: null === sV || void 0 === sV ? void 0 : sV.lore
              }), (0, bp.jsxs)("dl", {
                className: tp()("SkyblockForgeStats", {
                  ArriveText: UV
                }),
                children: [null === sV && df.map((VV => (0, bp.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, bp.jsx)("dt", {
                    children: gV(VV)
                  }), (0, bp.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, VV))), null === sV || void 0 === sV ? void 0 : sV.stats.map((VV => (0, bp.jsxs)("div", {
                  className: tp()("SkyblockForgeStat", {
                    Better: VV.better
                  }),
                  children: [(0, bp.jsx)("dt", {
                    children: VV.label
                  }), (0, bp.jsx)("dd", {
                    children: VV.value
                  })]
                }, VV.label)))]
              }), (0, bp.jsx)("ul", {
                className: tp()("SkyblockForgeEffects", {
                  ArriveText: UV
                }),
                children: null === sV || void 0 === sV ? void 0 : sV.effects.map((VV => (0, bp.jsx)("li", {
                  children: VV
                }, VV)))
              })]
            })]
          })]
        })
      })
    }
    var Df = PV(41639);

    function Bf(VV) {
      let {
        itemName: XV,
        amount: PV,
        owned: tV
      } = VV;
      return (0, bp.jsxs)("span", {
        className: tp()("SmugglerPackPrice", {
          Short: PV > tV
        }),
        children: [(0, bp.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, bp.jsx)(Sp.e, {
            itemName: XV,
            amount: 0
          })
        }), (0, bp.jsx)("span", {
          children: (0, jp.c)(PV)
        })]
      })
    }

    function Qf(VV, XV) {
      return XV.justBought ? VV.justBought : XV.soldOut ? VV.soldOut : VV.buy
    }

    function of(VV) {
      let {
        keys: XV,
        deal: PV,
        pending: tV,
        boughtCount: pV,
        onBuy: fV
      } = VV;
      const {
        t: IV
      } = (0, Zp.F)(), SV = function(VV) {
        return VV.prices.every((VV => {
          let {
            amount: XV,
            owned: PV
          } = VV;
          return XV <= PV
        }))
      }(PV);
      return (0, bp.jsxs)("div", {
        className: tp()("SmugglerPackPocket", {
          Bought: PV.justBought,
          Unaffordable: !SV,
          SoldOut: PV.soldOut && !PV.justBought
        }),
        children: [(0, bp.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, bp.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, bp.jsx)(Sp.e, {
            itemName: PV.itemName,
            amount: 0,
            enchantmentTier: PV.enchantmentTier
          }), PV.amount > 1 && (0, bp.jsx)("span", {
            className: "SmugglerPackAmount",
            children: IV(XV.amount, {
              amount: PV.amount
            })
          })]
        }), (0, bp.jsx)("h3", {
          children: PV.displayName
        }), (0, bp.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, bp.jsx)("div", {
            className: "SmugglerPackPrices",
            children: PV.prices.map((VV => (0, bp.jsx)(Bf, {
              ...VV
            }, VV.itemName)))
          }), (0, bp.jsx)(Up.d, {
            className: "SmugglerPackBuy",
            disabled: PV.soldOut || !SV || tV,
            onClick: () => {
              fV(PV.slot)
            },
            children: IV(Qf(XV, PV))
          })]
        })]
      }, PV.justBought ? pV : 0)
    }

    function hf(VV) {
      let {
        keys: XV,
        open: PV,
        onDismiss: tV,
        wallet: pV,
        deals: fV,
        rotatesAtMs: IV,
        status: SV,
        pending: gV,
        boughtCount: jV,
        onBuy: ZV,
        panelRef: cV,
        onKeyDown: bV
      } = VV;
      const {
        t: kV
      } = (0, Zp.F)(), LV = (0, Df.d)(XV, IV, PV);
      return (0, bp.jsx)(Yp.c, {
        show: PV,
        close: tV,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, bp.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: cV,
          onKeyDown: bV,
          children: [(0, bp.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, bp.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, bp.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "smugglerPackTitle",
                children: kV(XV.title)
              }), (0, bp.jsx)("p", {
                children: kV(XV.intro)
              })]
            }), (0, bp.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, bp.jsx)("div", {
                className: "SmugglerPackWallet",
                children: pV.map((VV => {
                  let {
                    itemName: XV,
                    amount: PV
                  } = VV;
                  return (0, bp.jsx)(Bf, {
                    itemName: XV,
                    amount: PV,
                    owned: PV
                  }, XV)
                }))
              }), (0, bp.jsx)(Up.g, {
                onClick: tV
              })]
            })]
          }), (0, bp.jsx)("div", {
            className: "SmugglerPackPockets",
            children: fV.map((VV => (0, bp.jsx)(of, {
              keys: XV,
              deal: VV,
              pending: gV,
              boughtCount: jV,
              onBuy: ZV
            }, VV.slot)))
          }), (0, bp.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, bp.jsx)("span", {
              className: "SmugglerPackRotates",
              children: LV
            }), null !== SV && (0, bp.jsx)("span", {
              className: tp()("SmugglerPackStatus", SV.tone),
              children: SV.text
            })]
          })]
        })
      })
    }
    const qf = "Doom Rivet",
      Gf = "Doom Crest",
      Jf = {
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

    function Nf(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(Vt, XV.getSnapshot()),
        tV = lp();
      return PV.enabled ? (0, bp.jsx)(hf, {
        keys: Jf,
        open: PV.open,
        onDismiss: XV.dismiss,
        wallet: [{
          itemName: qf,
          amount: PV.rivetsOwned
        }, {
          itemName: Gf,
          amount: PV.crestsOwned
        }],
        deals: PV.deals.map((VV => ({
          ...VV,
          prices: [{
            itemName: qf,
            amount: VV.rivets,
            owned: PV.rivetsOwned
          }, {
            itemName: Gf,
            amount: VV.crests,
            owned: PV.crestsOwned
          }].filter((VV => {
            let {
              amount: XV
            } = VV;
            return XV > 0
          }))
        }))),
        rotatesAtMs: PV.rotatesAtMs,
        status: PV.status,
        pending: PV.pending,
        boughtCount: PV.boughtCount,
        onBuy: XV.buy,
        panelRef: tV,
        onKeyDown: Cp
      }) : null
    }

    function Rf(VV) {
      let {
        phase: XV,
        className: PV
      } = VV;
      return (0, bp.jsx)("span", {
        className: tp()("SkyblockMoon", `Moon-${XV}`, PV),
        "aria-hidden": "true"
      })
    }

    function Mf(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(tt, XV.getSnapshot()),
        {
          t: tV
        } = (0, Zp.F)();
      return PV.enabled ? (0, bp.jsx)(fp.g, {
        placement: "statBars",
        children: (0, bp.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: tp()("SkyblockPassageChip", PV.open && "Open"),
          "aria-label": tV("skyblockGame:passageChipLabel", {
            phase: PV.phaseName
          }),
          title: tV("skyblockGame:passageChipLabel", {
            phase: PV.phaseName
          }),
          onMouseDown: VV => {
            VV.preventDefault()
          },
          onClick: XV.toggle,
          children: (0, bp.jsx)(Rf, {
            phase: PV.phase
          }, PV.phase)
        })
      }) : null
    }

    function Af(VV) {
      let {
        fish: XV
      } = VV;
      return (0, bp.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, bp.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, bp.jsx)(Sp.e, {
            itemName: XV.itemName,
            amount: 0
          })
        }), (0, bp.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, bp.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: XV.displayName
          }), (0, bp.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: XV.where
          })]
        })]
      })
    }

    function yf(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(tt, XV.getSnapshot()),
        {
          t: tV
        } = (0, Zp.F)(),
        pV = lp();
      return PV.enabled ? (0, bp.jsx)(Yp.c, {
        show: PV.open,
        close: XV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: pV,
          onKeyDown: Cp,
          children: [(0, bp.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, bp.jsx)(Rf, {
              phase: PV.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: tV("skyblockGame:passageTitle")
              }), (0, bp.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: PV.phaseName
              })]
            }), (0, bp.jsx)(Up.g, {
              padIgnore: !0,
              onClick: XV.dismiss
            })]
          }), (0, bp.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: tV("skyblockGame:passageIntro")
          }), (0, bp.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, bp.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, bp.jsx)("h3", {
                children: tV("skyblockGame:passageVisiting")
              }), (0, bp.jsx)("ul", {
                className: "SkyblockPassageList",
                children: PV.visitors.map((VV => (0, bp.jsx)(Af, {
                  fish: VV
                }, VV.itemName)))
              })]
            }), (0, bp.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== PV.resting && (0, bp.jsxs)(bp.Fragment, {
                children: [(0, bp.jsx)("h3", {
                  children: tV("skyblockGame:passageResting")
                }), (0, bp.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, bp.jsx)(Af, {
                    fish: PV.resting
                  })
                })]
              }), (0, bp.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, bp.jsx)(Rf, {
                  phase: PV.nextPhase
                }), (0, bp.jsx)("span", {
                  children: PV.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function xf() {
      return (0, bp.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((VV => (0, bp.jsx)("i", {
          style: {
            "--sparkle-index": VV
          }
        }, VV)))
      })
    }

    function Hf(VV) {
      var XV;
      let {
        charm: PV,
        view: tV,
        controller: pV
      } = VV;
      const {
        t: fV
      } = (0, Zp.F)(), IV = tV.shop, SV = (null === (XV = tV.sparkle) || void 0 === XV ? void 0 : XV.id) === PV.id;
      return (0, bp.jsxs)("li", {
        className: tp()("SkyblockLampLightCharm", PV.owned && "Owned", PV.socketed && "Socketed"),
        children: [SV && (0, bp.jsx)(xf, {}, tV.sparkle.count), (0, bp.jsx)("h4", {
          children: PV.name
        }), (0, bp.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: PV.effect
        }), (0, bp.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: PV.lines.map((VV => (0, bp.jsxs)("li", {
            className: tp()("SkyblockLampLightOddsLine", "better" === VV.tone ? "Better" : "worse" === VV.tone ? "Worse" : "Same"),
            children: [(0, bp.jsx)("span", {
              className: "Before",
              children: VV.before
            }), (0, bp.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, bp.jsx)("span", {
              className: "After",
              children: VV.after
            })]
          }, VV.label)))
        }), (0, bp.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: PV.owned ? PV.socketed ? (0, bp.jsxs)(bp.Fragment, {
            children: [(0, bp.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: fV("skyblockGame:lampLightSocketed")
            }), (0, bp.jsx)(Up.N, {
              disabled: !tV.canCommand,
              ariaLabel: fV("skyblockGame:lampLightRemoveLabel", {
                charm: PV.name
              }),
              onClick: () => {
                pV.socket(null)
              },
              children: fV("skyblockGame:lampLightRemove")
            })]
          }) : (0, bp.jsx)(Up.d, {
            disabled: !tV.canCommand || !IV.heldRod,
            ariaLabel: fV("skyblockGame:lampLightSocketLabel", {
              charm: PV.name
            }),
            onClick: () => {
              pV.socket(PV.id)
            },
            children: fV("skyblockGame:lampLightSocket")
          }) : (0, bp.jsx)(Up.d, {
            disabled: !tV.canCommand || !PV.affordable,
            ariaLabel: fV("skyblockGame:lampLightBuyLabel", {
              item: PV.name,
              cost: PV.cost
            }),
            onClick: () => {
              pV.buy(PV.id)
            },
            children: PV.cost
          })
        })]
      })
    }

    function mf(VV) {
      var XV;
      let {
        tint: PV,
        view: tV,
        controller: pV
      } = VV;
      const {
        t: fV
      } = (0, Zp.F)();
      return (0, bp.jsxs)("li", {
        className: tp()("SkyblockLampLightTint", PV.wearing && "Wearing"),
        style: {
          "--tint-colour": PV.colour
        },
        children: [(null === (XV = tV.sparkle) || void 0 === XV ? void 0 : XV.id) === PV.id && (0, bp.jsx)(xf, {}, tV.sparkle.count), (0, bp.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, bp.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: PV.name
        }), PV.wearing ? (0, bp.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: fV("skyblockGame:lampLightWearing")
        }) : (0, bp.jsx)(Up.d, {
          disabled: !tV.canCommand || !PV.owned && !PV.affordable,
          ariaLabel: PV.owned ? fV("skyblockGame:lampLightWearLabel", {
            tint: PV.name
          }) : fV("skyblockGame:lampLightBuyLabel", {
            item: PV.name,
            cost: PV.cost
          }),
          onClick: () => {
            PV.owned ? pV.wearTint(PV.id) : pV.buy(PV.id)
          },
          children: PV.owned ? fV("skyblockGame:lampLightWear") : PV.cost
        })]
      })
    }

    function VI(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(wt, XV.getSnapshot()),
        {
          t: tV
        } = (0, Zp.F)(),
        pV = PV.shop;
      return (0, bp.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, bp.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, bp.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: PV.balance
          }), (0, bp.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": PV.releasing,
            className: tp()("SkyblockLampLightSwitch", PV.releasing && "On"),
            disabled: PV.releasing ? "ready" !== PV.status : !PV.canCommand,
            onClick: () => {
              XV.setRelease(!PV.releasing)
            },
            children: [(0, bp.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, bp.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), tV("skyblockGame:lampLightRelease")]
          }), (0, bp.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: tV("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== PV.notice && (0, bp.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: PV.notice
        }), null !== pV && (0, bp.jsxs)(bp.Fragment, {
          children: [(0, bp.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, bp.jsx)("h3", {
              children: tV("skyblockGame:lampLightCharms")
            }), (0, bp.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: pV.oddsFor
            }), (0, bp.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((VV => (0, bp.jsx)("button", {
                type: "button",
                "aria-pressed": PV.situation === VV,
                className: tp()("SkyblockLampLightSituation", PV.situation === VV && "Selected"),
                onClick: () => {
                  XV.setSituation(VV)
                },
                children: tV("open" === VV ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, VV)))
            })]
          }), !pV.heldRod && (0, bp.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: tV("skyblockGame:lampLightHoldRod")
          }), (0, bp.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: pV.charms.map((VV => (0, bp.jsx)(Hf, {
              charm: VV,
              view: PV,
              controller: XV
            }, VV.id)))
          }), (0, bp.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, bp.jsx)("h3", {
              children: tV("skyblockGame:lampLightTints")
            })
          }), (0, bp.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, bp.jsxs)("li", {
              className: tp()("SkyblockLampLightTint", "Islands", pV.wearingIslandColours && "Wearing"),
              children: [(0, bp.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, bp.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: tV("skyblockGame:lampLightIslandColours")
              }), pV.wearingIslandColours ? (0, bp.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: tV("skyblockGame:lampLightWearing")
              }) : (0, bp.jsx)(Up.d, {
                disabled: !PV.canCommand,
                ariaLabel: tV("skyblockGame:lampLightWearLabel", {
                  tint: tV("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  XV.wearTint(null)
                },
                children: tV("skyblockGame:lampLightWear")
              })]
            }), pV.tints.map((VV => (0, bp.jsx)(mf, {
              tint: VV,
              view: PV,
              controller: XV
            }, VV.id)))]
          })]
        })]
      })
    }

    function XI(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(wt, XV.getSnapshot()),
        {
          t: tV
        } = (0, Zp.F)();
      return PV.releasing ? (0, bp.jsx)(fp.g, {
        children: (0, bp.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            XV.setRelease(!1)
          },
          children: [(0, bp.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, bp.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [tV("skyblockGame:lampLightReleasing"), " \xb7 ", PV.balance]
          }), (0, bp.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: tV("skyblockGame:lampLightKeepCatches")
          }), null !== PV.gained && (0, bp.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: PV.gained.text
          }, PV.gained.count)]
        })
      }) : null
    }

    function PI(VV) {
      let {
        island: XV,
        view: PV,
        aim: tV
      } = VV;
      const {
        t: pV
      } = (0, Zp.F)(), fV = XV.featuredFish;
      return (0, bp.jsxs)("li", {
        className: tp()("SkyblockKeepersChairIsland", `Island-${XV.id}`, XV.favoured && "Aimed", !XV.relit && "Dark"),
        children: [(0, bp.jsx)("h3", {
          children: XV.name
        }), XV.relit && null !== fV ? (0, bp.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, bp.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: pV("skyblockGame:keepersChairTideNotice")
          }), (0, bp.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, bp.jsx)(Sp.e, {
              itemName: fV.itemName,
              amount: 0
            })
          }), (0, bp.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: fV.displayName
          })]
        }) : (0, bp.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, bp.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: pV("skyblockGame:keepersChairDark")
          })
        }), XV.relit && (XV.favoured ? (0, bp.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: pV("skyblockGame:keepersChairAimed")
        }) : (0, bp.jsx)(Up.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !PV.canAim,
          ariaLabel: pV("skyblockGame:keepersChairAimLabel", {
            island: XV.name
          }),
          onClick: () => {
            tV(XV.id)
          },
          children: pV("skyblockGame:keepersChairAim")
        }))]
      }, XV.favoured ? PV.aimedCount : 0)
    }

    function tI(VV) {
      let {
        controller: XV,
        lampLight: PV
      } = VV;
      const tV = (0, cp.j)(gt, XV.getSnapshot()),
        pV = (0, cp.j)(wt, PV.getSnapshot()),
        [fV, IV] = (0, EV.useState)("lamp"),
        {
          t: SV
        } = (0, Zp.F)(),
        gV = lp();
      if (!tV.enabled) return null;
      const jV = "light" === fV && pV.enabled;
      return (0, bp.jsx)(Yp.c, {
        show: tV.open,
        close: XV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, bp.jsxs)("section", {
          className: tp()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", jV && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: gV,
          onKeyDown: Cp,
          children: [(0, bp.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: SV("skyblockGame:keepersChairTitle")
              }), (0, bp.jsx)("p", {
                children: SV(jV ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, bp.jsx)(Up.g, {
              padIgnore: !0,
              ariaLabel: SV("skyblockGame:keepersChairClose"),
              onClick: XV.dismiss
            })]
          }), pV.enabled && (0, bp.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((VV => (0, bp.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === VV === jV,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === VV === jV ? "true" : void 0,
              className: tp()("SkyblockKeepersChairTab", "light" === VV === jV && "Selected"),
              onClick: () => {
                IV(VV)
              },
              children: [SV("lamp" === VV ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === VV && (0, bp.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: pV.balance
              })]
            }, VV)))
          }), jV ? (0, bp.jsx)(VI, {
            controller: PV
          }) : (0, bp.jsx)(pI, {
            view: tV,
            controller: XV
          })]
        })
      })
    }

    function pI(VV) {
      let {
        view: XV,
        controller: PV
      } = VV;
      const {
        t: tV
      } = (0, Zp.F)();
      return (0, bp.jsxs)(bp.Fragment, {
        children: [(0, bp.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: XV.islands.map((VV => (0, bp.jsx)(PI, {
            island: VV,
            view: XV,
            aim: PV.aim
          }, VV.id)))
        }), null !== XV.almanac && (0, bp.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, bp.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: tV("skyblockGame:passageTitle")
          }), (0, bp.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, bp.jsx)(Rf, {
              phase: XV.almanac.phase
            }), XV.almanac.phaseName]
          }), (0, bp.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, bp.jsx)(Rf, {
              phase: XV.almanac.nextPhase
            }), XV.almanac.next]
          })]
        }), (0, bp.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, bp.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: tV("skyblockGame:keepersChairFavour")
          }), XV.aimed && (0, bp.jsx)(Up.N, {
            className: "SkyblockKeepersChairRest",
            disabled: !XV.canAim,
            onClick: () => {
              PV.aim(null)
            },
            children: tV("skyblockGame:keepersChairRest")
          })]
        }), null !== XV.status && (0, bp.jsx)("p", {
          className: tp()("SkyblockKeepersChairStatus", "refused" === XV.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: XV.status.text
        })]
      })
    }

    function fI(VV) {
      let {
        controller: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)(), tV = (0, cp.j)(Zt, XV.getSnapshot());
      if (!tV.enabled) return null;
      const pV = tV.freshCount > 0 ? PV("skyblockGame:reachLogOpenNews", {
        count: tV.freshCount
      }) : PV("skyblockGame:reachLogOpen");
      return (0, bp.jsx)(fp.g, {
        placement: "statBars",
        children: (0, bp.jsxs)("button", {
          type: "button",
          className: tp()("SkyblockReachLogButton", tV.freshCount > 0 && "HasNews", tV.pending && "Pending"),
          "aria-label": pV,
          title: pV,
          onClick: XV.ask,
          children: [tV.news && (0, bp.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${tV.newsToken}`), (0, bp.jsx)("span", {
            className: tp()("SkyblockReachLogIcon", tV.news && "Jump"),
            "aria-hidden": "true",
            children: (0, bp.jsx)(Sp.e, {
              itemName: bt,
              amount: 0
            })
          }, `icon:${tV.newsToken}`), tV.freshCount > 0 && (0, bp.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: tV.freshCount
          })]
        })
      })
    }

    function II(VV) {
      let {
        gift: XV
      } = VV;
      return (0, bp.jsx)("li", {
        className: tp()("SkyblockRegularsGift", XV.given && "Given"),
        children: XV.text
      })
    }

    function SI(VV) {
      let {
        regular: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)();
      return (0, bp.jsxs)("li", {
        className: tp()("SkyblockRegularsCard", XV.tagged ? "Tagged" : "Untagged", XV.resting && "Resting"),
        children: [(0, bp.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, bp.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: XV.fishName,
            children: (0, bp.jsx)(Sp.e, {
              itemName: XV.itemName,
              amount: 0
            })
          }), (0, bp.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, bp.jsx)("h3", {
              children: XV.name
            }), (0, bp.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: XV.fishName
            })]
          })]
        }), (0, bp.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: XV.line
        }), (0, bp.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, bp.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: XV.size
          }), XV.tagged && (0, bp.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: XV.resting ? PV("skyblockGame:regularsResting") : XV.meetings
          })]
        }), (0, bp.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: XV.chance
        }), (0, bp.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: XV.gifts.map((VV => (0, bp.jsx)(II, {
            gift: VV
          }, VV.text)))
        }), XV.history.length > 0 && (0, bp.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: XV.history.map(((VV, XV) => (0, bp.jsx)("li", {
            children: VV
          }, XV)))
        })]
      })
    }

    function gI(VV) {
      let {
        controller: XV,
        island: PV
      } = VV;
      const {
        t: tV
      } = (0, Zp.F)(), pV = (0, cp.j)(vt, XV.getSnapshot()), fV = pV.islands.find((VV => VV.id === PV));
      if (!pV.enabled || void 0 === fV) return null;
      const IV = tV("skyblockGame:regularsOpen");
      return (0, bp.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": IV,
        title: IV,
        onClick: () => {
          XV.openIsland(PV)
        },
        children: [(0, bp.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: tV("skyblockGame:regularsTitle")
        }), fV.regulars.map((VV => (0, bp.jsx)("span", {
          className: tp()("SkyblockRegularsStripIcon", VV.tagged && "Tagged"),
          title: VV.name,
          children: (0, bp.jsx)(Sp.e, {
            itemName: VV.itemName,
            amount: 0
          })
        }, VV.id)))]
      })
    }

    function jI(VV) {
      var XV;
      let {
        controller: PV
      } = VV;
      const tV = (0, cp.j)(vt, PV.getSnapshot()),
        {
          t: pV
        } = (0, Zp.F)(),
        fV = lp();
      if (!tV.enabled) return null;
      const IV = null !== (XV = tV.islands.find((VV => VV.id === tV.selected))) && void 0 !== XV ? XV : null;
      return (0, bp.jsx)(Yp.c, {
        show: tV.open,
        close: PV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: fV,
          onKeyDown: Cp,
          children: [(0, bp.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: pV("skyblockGame:regularsTitle")
              }), (0, bp.jsx)("p", {
                children: pV("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, bp.jsx)(Up.g, {
              padIgnore: !0,
              onClick: PV.dismiss
            })]
          }), (0, bp.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: tV.islands.map((VV => {
              const XV = VV.id === tV.selected;
              return (0, bp.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": XV,
                "data-pad-tab": !0,
                "data-pad-selected": XV ? "true" : void 0,
                className: tp()("SkyblockReachLogTab", `Island-${VV.id}`, XV && "Selected", VV.charm.given && "GoldPage"),
                onClick: () => {
                  PV.selectIsland(VV.id)
                },
                children: (0, bp.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: VV.name
                })
              }, VV.id)
            }))
          }), (0, bp.jsxs)("div", {
            className: tp()("SkyblockRegularsPage", null !== IV && `Island-${IV.id}`),
            role: "tabpanel",
            children: [(0, bp.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: pV("skyblockGame:regularsHow")
            }), null !== IV && (0, bp.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: IV.regulars.map((VV => (0, bp.jsx)(SI, {
                regular: VV
              }, VV.id)))
            })]
          }), null !== IV && (0, bp.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, bp.jsx)("span", {
              className: tp()("SkyblockRegularsCharm", IV.charm.given && "Given"),
              children: IV.charm.text
            })
          })]
        })
      })
    }
    const ZI = [{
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
      cI = Array.from({
        length: 6
      }, ((VV, XV) => ({
        "--x": `${(88*(.618034*XV%1)).toFixed(1)}%`,
        "--y": `${(10+37*XV%70).toFixed(1)}%`,
        "--size": 7 + XV % 3 * 3 + "rem",
        "--drift-x": 3 * (XV % 3 - 1) + "rem",
        "--drift-y": 2 * (XV % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + XV % 4 * 3 + "s",
        "--delay": 2.5 * -XV + "s"
      }))),
      bI = Array.from({
        length: 14
      }, ((VV, XV) => ({
        "--left": `${(3+94*((.618034*XV+.3)%1)).toFixed(1)}%`,
        "--size": 4 + XV % 4 * 2 + "px",
        "--sway": XV % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*XV%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*XV%12).toFixed(2)}s`
      }))),
      kI = (0, EV.memo)((function(VV) {
        let {
          island: XV
        } = VV;
        return (0, bp.jsxs)("div", {
          className: tp()("SkyblockReachLogDepths", null !== XV && `Island-${XV}`),
          "aria-hidden": "true",
          children: [ZI.map(((VV, XV) => (0, bp.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: VV
          }, `shaft${XV}`))), cI.map(((VV, XV) => (0, bp.jsx)("span", {
            className: tp()("SkyblockReachLogMote", XV % 2 === 1 && "Violet"),
            style: VV
          }, `mote${XV}`))), bI.map(((VV, XV) => (0, bp.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: VV
          }, `bubble${XV}`)))]
        })
      })),
      LI = 100;

    function TI(VV) {
      let {
        view: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)();
      if (null === XV || 0 === XV.total) return null;
      const tV = LI * XV.aspect,
        pV = PV("skyblockGame:hiddenWatersCount", {
          found: XV.found,
          total: XV.total
        });
      return (0, bp.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${PV("skyblockGame:hiddenWatersTitle")}: ${pV}`,
        children: [(0, bp.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${tV}`,
          "aria-hidden": "true",
          children: [XV.islands.map(((VV, XV) => (0, bp.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (VV.left + VV.width / 2) * LI,
            cy: (VV.top + VV.height / 2) * tV,
            rx: VV.width / 2 * LI,
            ry: VV.height / 2 * tV
          }, XV))), XV.pins.map(((VV, XV) => (0, bp.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: VV.left * LI,
            cy: VV.top * tV,
            r: 13
          }, XV)))]
        }), (0, bp.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, bp.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: PV("skyblockGame:hiddenWatersTitle")
          }), (0, bp.jsx)("span", {
            className: XV.found === XV.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: pV
          })]
        })]
      })
    }

    function wI(VV) {
      let {
        view: XV,
        island: PV
      } = VV;
      const {
        t: tV
      } = (0, Zp.F)(), pV = null === XV || void 0 === XV ? void 0 : XV.glimpses.get(PV);
      return void 0 === pV || 0 === pV.length ? null : (0, bp.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, bp.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: tV("skyblockGame:hiddenWatersGlimpsed")
        }), (0, bp.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: pV.map((VV => (0, bp.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, bp.jsx)(Sp.e, {
              itemName: VV,
              amount: 0
            })
          }, VV)))
        })]
      })
    }
    const nI = ["Bronze", "Silver", "Gold"],
      eI = [{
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
      sI = eI.slice(0, 2);

    function YI(VV) {
      return VV ? eI : sI
    }

    function UI(VV) {
      let {
        fish: XV,
        letGoShown: PV
      } = VV;
      const {
        t: tV
      } = (0, Zp.F)();
      return (0, bp.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [nI.map(((VV, PV) => {
          const pV = PV < XV.marks;
          return (0, bp.jsx)("span", {
            className: tp()("SkyblockReachLogPip", VV, pV && "Earned", pV && XV.fresh && PV === XV.marks - 1 && "Newest"),
            title: tV(ct[PV])
          }, VV)
        })), (0, bp.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), YI(PV).map(((VV, PV) => (0, bp.jsx)("span", {
          className: tp()("SkyblockReachLogRibbon", VV.className, !0 === XV.ribbons[PV] && "Earned"),
          title: tV(VV.titleKey)
        }, VV.className)))]
      })
    }

    function CI(VV) {
      let {
        letGoShown: XV,
        haloShown: PV
      } = VV;
      const {
        t: tV
      } = (0, Zp.F)();
      return (0, bp.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, bp.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tV("skyblockGame:reachLogMarks"),
          children: [(0, bp.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), tV("skyblockGame:reachLogLegendMarks")]
        }), YI(XV).map((VV => (0, bp.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tV(VV.titleKey),
          children: [(0, bp.jsx)("span", {
            className: tp()("SkyblockReachLogRibbon", VV.className, "Earned")
          }), tV(VV.legendKey)]
        }, VV.className))), (0, bp.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tV("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, bp.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), tV("skyblockGame:reachLogLegendGlimmer")]
        }), PV && (0, bp.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: tV("skyblockGame:reachLogHaloTitle"),
          children: [(0, bp.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), tV("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function lI(VV) {
      let {
        returner: XV
      } = VV;
      return (0, bp.jsxs)("div", {
        className: tp()("SkyblockReachLogReturner", XV.back && "Back"),
        children: [(0, bp.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, bp.jsx)(Sp.e, {
            itemName: XV.itemName,
            amount: 0
          })
        }), (0, bp.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: XV.line
        })]
      })
    }

    function EI(VV) {
      let {
        fish: XV,
        letGoShown: PV
      } = VV;
      const {
        t: tV
      } = (0, Zp.F)();
      return (0, bp.jsxs)("li", {
        className: tp()("SkyblockReachLogCard", XV.caught ? "Caught" : "Unknown", XV.marks >= 3 && "GoldCard", XV.fresh && "Fresh", XV.visitor && "Visitor"),
        children: [XV.visitor && (0, bp.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: tV("skyblockGame:reachLogVisitor")
        }), XV.fresh && Array.from({
          length: 4
        }, ((VV, XV) => (0, bp.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, XV))), (0, bp.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [XV.halo && (0, bp.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: tV("skyblockGame:reachLogHaloTitle")
          }), (0, bp.jsx)(Sp.e, {
            itemName: XV.itemName,
            amount: 0
          }), XV.glimmer && (0, bp.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: tV("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, bp.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: XV.name
        }), (0, bp.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: XV.chance
        }), (0, bp.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: XV.best
        }), (0, bp.jsx)(UI, {
          fish: XV,
          letGoShown: PV
        })]
      })
    }

    function OI(VV) {
      let {
        page: XV,
        letGoShown: PV,
        hiddenWaters: tV
      } = VV;
      const {
        t: pV
      } = (0, Zp.F)();
      return XV.awake ? (0, bp.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: XV.fish.map((VV => (0, bp.jsx)(EI, {
          fish: VV,
          letGoShown: PV
        }, VV.itemName)))
      }) : (0, bp.jsxs)(bp.Fragment, {
        children: [(0, bp.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: pV("skyblockGame:reachLogAsleep")
        }), (0, bp.jsx)(wI, {
          view: tV,
          island: XV.id
        })]
      })
    }

    function FI(VV) {
      var XV, PV;
      let {
        controller: tV,
        regulars: pV,
        hiddenWaters: fV
      } = VV;
      const IV = (0, cp.j)(Zt, tV.getSnapshot()),
        SV = function(VV) {
          return (0, cp.j)(ht, VV.getSnapshot())
        }(fV),
        gV = (0, cp.j)(vt, pV.getSnapshot()),
        {
          t: jV
        } = (0, Zp.F)(),
        ZV = lp();
      if (!IV.enabled) return null;
      const cV = null !== (XV = IV.pages.find((VV => VV.id === IV.selected))) && void 0 !== XV ? XV : null;
      return (0, bp.jsx)(Yp.c, {
        show: IV.open,
        close: tV.dismiss,
        togglePointerLock: !1,
        className: tp()("SkyblockSkillsOverlay", gV.open && "SkyblockReachLogUnderLedger"),
        children: (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: ZV,
          onKeyDown: Cp,
          children: [(0, bp.jsx)(kI, {
            island: null !== (PV = null === cV || void 0 === cV ? void 0 : cV.id) && void 0 !== PV ? PV : null
          }), (0, bp.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: jV("skyblockGame:reachLogTitle")
              }), (0, bp.jsx)("p", {
                children: jV("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, bp.jsx)(TI, {
              view: SV
            }), (0, bp.jsx)(Up.g, {
              padIgnore: !0,
              onClick: tV.dismiss
            })]
          }), (0, bp.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: IV.pages.map((VV => {
              const XV = VV.id === IV.selected,
                PV = VV.fish.some((VV => VV.fresh));
              return (0, bp.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": XV,
                "data-pad-tab": !0,
                "data-pad-selected": XV ? "true" : void 0,
                className: tp()("SkyblockReachLogTab", `Island-${VV.id}`, XV && "Selected", !VV.awake && "Asleep", VV.gold && "GoldPage", PV && "HasNews"),
                onClick: () => {
                  tV.selectPage(VV.id)
                },
                children: [(0, bp.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: VV.name
                }), VV.awake && (0, bp.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: jV("skyblockGame:reachLogCaughtCount", {
                    caught: VV.caught,
                    total: VV.total
                  })
                })]
              }, VV.id)
            }))
          }), (0, bp.jsxs)("div", {
            className: tp()("SkyblockReachLogPage", null !== cV && `Island-${cV.id}`),
            role: "tabpanel",
            children: [null !== cV && (0, bp.jsx)(OI, {
              page: cV,
              letGoShown: IV.letGoShown,
              hiddenWaters: SV
            }), !0 === (null === cV || void 0 === cV ? void 0 : cV.awake) && null !== cV.returner && (0, bp.jsx)(lI, {
              returner: cV.returner
            }), !0 === (null === cV || void 0 === cV ? void 0 : cV.awake) && (0, bp.jsx)(gI, {
              controller: pV,
              island: cV.id
            })]
          }), (0, bp.jsx)("footer", {
            className: tp()("SkyblockReachLogFooter", null !== cV && `Island-${cV.id}`, !0 === (null === cV || void 0 === cV ? void 0 : cV.gold) && "GoldPage"),
            children: !0 === (null === cV || void 0 === cV ? void 0 : cV.gold) ? (0, bp.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: jV("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, bp.jsxs)(bp.Fragment, {
              children: [(0, bp.jsx)(CI, {
                letGoShown: IV.letGoShown,
                haloShown: !0 === (null === cV || void 0 === cV ? void 0 : cV.fish.some((VV => VV.halo)))
              }), (0, bp.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: jV("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var KI = PV(6279);

    function rI(VV) {
      let {
        conversation: XV,
        completedLabel: PV
      } = VV;
      return (0, bp.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, bp.jsxs)("header", {
          children: [(0, bp.jsx)("h3", {
            children: XV.questName
          }), XV.completed && (0, bp.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: PV
          })]
        }), XV.lines.map((VV => (0, bp.jsx)(KI.c, {
          display: VV.display
        }, VV.key)))]
      })
    }

    function WI(VV) {
      let {
        controller: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)(), tV = (0, cp.j)(Gt, XV.getSnapshot()), pV = lp();
      if (!tV.enabled) return null;
      const fV = !tV.loading && 0 === tV.conversations.length;
      return (0, bp.jsx)(Yp.c, {
        show: tV.open,
        close: XV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: pV,
          onKeyDown: Cp,
          children: [(0, bp.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: PV("skyblockDialogue:title")
              }), (0, bp.jsx)("p", {
                children: PV("skyblockDialogue:intro")
              })]
            }), (0, bp.jsx)(Up.g, {
              padIgnore: !0,
              onClick: XV.dismiss
            })]
          }), (0, bp.jsxs)("div", {
            className: tp()("SkyblockDialogueBody", {
              SingleColumn: null !== tV.questFocus || 0 === tV.characters.length
            }),
            children: [null === tV.questFocus && tV.characters.length > 0 && (0, bp.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: tV.characters.map((VV => (0, bp.jsx)(Up.d, {
                className: tp()("SkyblockDialogueCharacter", {
                  Selected: VV.selected
                }),
                onClick: () => {
                  XV.selectCharacter(VV.id)
                },
                children: (0, bp.jsx)(gp.b, {
                  text: VV.styling
                })
              }, VV.id)))
            }), (0, bp.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== tV.questFocus && (0, bp.jsx)(Up.d, {
                className: "SkyblockDialogueBack",
                onClick: XV.showCharacters,
                children: PV("skyblockDialogue:allCharacters")
              }), tV.loading && (0, bp.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: PV("skyblockDialogue:loading")
              }), fV && (0, bp.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: PV(null === tV.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), tV.conversations.map((VV => (0, bp.jsx)(rI, {
                conversation: VV,
                completedLabel: tV.completedLabel
              }, VV.questId)))]
            })]
          })]
        })
      })
    }

    function dI(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(At, XV.getSnapshot()),
        {
          t: tV
        } = (0, Zp.F)(),
        pV = lp();
      return PV.enabled ? (0, bp.jsx)(Yp.c, {
        show: PV.open,
        close: XV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: pV,
          onKeyDown: Cp,
          children: [(0, bp.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: tV("skyblockGame:autographBook")
              }), (0, bp.jsx)("p", {
                children: tV("skyblockGame:autographBookIntro")
              })]
            }), (0, bp.jsx)(Up.g, {
              padIgnore: !0,
              onClick: XV.dismiss
            })]
          }), (0, bp.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, bp.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, bp.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, bp.jsx)("strong", {
                  children: PV.total
                }), (0, bp.jsx)("span", {
                  children: tV("skyblockGame:autographTotal")
                })]
              }), (0, bp.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, bp.jsx)("strong", {
                  children: PV.rankTotal
                }), (0, bp.jsx)("span", {
                  children: tV("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === PV.entries.length ? (0, bp.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: tV("skyblockGame:autographBookEmpty")
            }) : (0, bp.jsx)("ul", {
              className: "SkyblockAutographList",
              children: PV.entries.map((VV => (0, bp.jsxs)("li", {
                className: tp()("SkyblockAutograph", {
                  Ranked: null !== VV.rank
                }),
                style: null === VV.rank ? void 0 : {
                  color: VV.rank.colour
                },
                children: [null !== VV.rank && (0, bp.jsx)(Gp.e, {
                  className: "SkyblockAutographRankIcon",
                  name: VV.rank.icon,
                  kit: (0, Gp.f)(VV.rank.icon)
                }), (0, bp.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, bp.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: VV.name
                  }), (0, bp.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== VV.rank && (0, bp.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: VV.rank.label
                    }), (0, bp.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: VV.signedOn
                    })]
                  })]
                })]
              }, VV.key)))
            })]
          })]
        })
      }) : null
    }
    const aI = (0, EV.memo)((function(VV) {
        let {
          controller: XV
        } = VV;
        return (0, bp.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: XV.display.mountWaypoint,
          children: [(0, bp.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, bp.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, bp.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, bp.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, bp.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, bp.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      iI = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function zI(VV) {
      return "next" === VV.phase ? "\u2192" : iI[VV.kind]
    }
    const uI = (0, EV.memo)((function(VV) {
      let {
        controller: XV,
        display: PV
      } = VV;
      const tV = (0, cp.j)(RX, XV.getNotificationSnapshot()),
        [pV, fV] = (0, EV.useState)(!1);
      return (0, cp.f)("qteStateUpdated", (VV => {
        fV(VV.isActive)
      })), (0, bp.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (pV ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [tV && (0, bp.jsxs)("div", {
          className: `SkyblockQuestNotification ${tV.kind} ${tV.phase}`,
          style: {
            "--quest-notification-duration": `${tV.durationMs}ms`,
            ...tV.accent && {
              "--quest-notification-accent": tV.accent
            }
          },
          children: [(0, bp.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (tV.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, bp.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: zI(tV)
            }), tV.iconItem && (0, bp.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, bp.jsx)(Sp.e, {
                itemName: tV.iconItem,
                amount: 0
              })
            })]
          }), (0, bp.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, bp.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: tV.title
            }), (0, bp.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, bp.jsx)(vp.e, {
                text: tV.name
              })
            }), tV.description && (0, bp.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, bp.jsx)(vp.e, {
                text: tV.description
              })
            }), tV.reward && (0, bp.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, bp.jsx)(vp.e, {
                text: tV.reward
              })
            })]
          })]
        }, tV.token), (null === tV || void 0 === tV ? void 0 : tV.waypointNameKey) && (0, bp.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": tV.waypointNameKey,
          "data-notification-token": tV.token,
          ref: PV.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${tV.token}`)]
      })
    }));

    function vI(VV) {
      const XV = parseInt(VV.replace("#", ""), 16);
      return `${XV>>16&255}, ${XV>>8&255}, ${255&XV}`
    }
    const DI = (0, EV.memo)((function(VV) {
      let {
        controller: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)(), tV = (0, cp.j)(sP, XV.getSnapshot());
      if (!tV) return null;
      const pV = "arrival" === tV.phase;
      return (0, bp.jsxs)("div", {
        className: tp()("SkyblockPortalTransit", {
          Departure: !pV,
          Arrival: pV
        }),
        style: {
          "--portal-rgb": vI(tV.colour),
          "--portal-duration": `${tV.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, bp.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, bp.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            XV.finishArrival(tV.token)
          }
        }), (0, bp.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, bp.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !pV && (0, bp.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: PV("skyblockGame:portalTransitHeading")
          }), (0, bp.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: PV(tV.zoneNameKey)
          })]
        })]
      }, tV.token)
    }));

    function BI() {
      const VV = document.querySelector(".SkyblockHudCoins"),
        XV = null === VV || void 0 === VV ? void 0 : VV.getBoundingClientRect();
      return XV && XV.width > 0 ? {
        x: XV.left + Math.min(XV.width, 24) / 2,
        y: XV.top + XV.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function QI(VV) {
      return {
        x: VV.left + VV.width / 2,
        y: VV.top + VV.height / 2
      }
    }

    function oI() {
      var VV;
      const XV = null === (VV = document.querySelector(".HotBar")) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
      return XV && XV.width > 0 ? QI(XV) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function hI(VV) {
      let {
        items: XV,
        origins: PV,
        target: tV
      } = VV;
      return (0, bp.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: XV.map(((VV, XV) => {
          const pV = PV[XV];
          return (0, bp.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${pV.x}px`,
              top: `${pV.y}px`,
              "--item-dx": tV.x - pV.x + "px",
              "--item-dy": tV.y - pV.y + "px",
              "--item-delay": 2e3 + 160 * XV + "ms",
              "--item-flight": "700ms"
            },
            children: (0, bp.jsx)(Sp.e, {
              itemName: VV.dailyRewardItemName,
              amount: 0
            })
          }, VV.dailyRewardItemName)
        }))
      })
    }

    function qI(VV, XV) {
      const PV = -Math.PI / 2 + 1.25 * (VV / (XV - 1) * 2 - 1),
        tV = 70 + VV % 3 * 22;
      return {
        x: Math.cos(PV) * tV,
        y: Math.sin(PV) * tV * .7
      }
    }

    function GI(VV) {
      let {
        origin: XV,
        target: PV,
        count: tV
      } = VV;
      const pV = [];
      for (let fV = 0; fV < tV; fV++) {
        const VV = qI(fV, tV);
        pV.push((0, bp.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${XV.x}px`,
            top: `${XV.y}px`,
            "--coin-bx": `${VV.x}px`,
            "--coin-by": `${VV.y}px`,
            "--coin-dx": PV.x - XV.x + "px",
            "--coin-dy": PV.y - XV.y + "px",
            "--coin-delay": `${OP(fV,tV)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, bp.jsx)(Sp.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, fV))
      }
      return (0, bp.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: pV
      })
    }

    function JI(VV) {
      let {
        day: XV
      } = VV;
      const PV = OV[XV - 1];
      return (0, bp.jsxs)(bp.Fragment, {
        children: [(0, bp.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, bp.jsx)(Sp.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, jp.c)(PV.dailyRewardCoins)]
        }), PV.dailyRewardItems.map((VV => (0, bp.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, bp.jsx)(Sp.e, {
            itemName: VV.dailyRewardItemName,
            amount: 0
          }), "\xd7", VV.dailyRewardItemAmount]
        }, VV.dailyRewardItemName)))]
      })
    }

    function NI(VV) {
      let {
        day: XV
      } = VV;
      const PV = KV(XV);
      return (0, bp.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: OV.map(((VV, tV) => {
          const pV = tV + 1;
          return (0, bp.jsxs)("li", {
            className: tp()("SkyblockDailyRewardTile", {
              Claimed: pV < XV && pV !== PV,
              Today: pV === XV,
              Tomorrow: pV === PV,
              Jackpot: pV === FV
            }),
            children: [(0, bp.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: pV
            }), (0, bp.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, bp.jsx)(Sp.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, jp.c)(VV.dailyRewardCoins)]
            }), VV.dailyRewardItems.map((VV => (0, bp.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, bp.jsx)(Sp.e, {
                itemName: VV.dailyRewardItemName,
                amount: 0
              }), "\xd7", VV.dailyRewardItemAmount]
            }, VV.dailyRewardItemName)))]
          }, pV)
        }))
      })
    }

    function RI(VV) {
      let {
        view: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)(), tV = (0, EV.useRef)(null), pV = (0, EV.useRef)(null), [fV, IV] = (0, EV.useState)(null);
      (0, EV.useLayoutEffect)((() => {
        var VV;
        const XV = null === (VV = tV.current) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
        if (XV) {
          var PV, fV;
          const VV = Array.from(null !== (PV = null === (fV = pV.current) || void 0 === fV ? void 0 : fV.children) && void 0 !== PV ? PV : [], (VV => QI(VV.getBoundingClientRect())));
          IV({
            origin: QI(XV),
            target: BI(),
            itemOrigins: VV,
            itemTarget: oI()
          })
        }
      }), []);
      const SV = KV(XV.day),
        gV = function(VV, XV) {
          const [PV, tV] = (0, EV.useState)((() => (0, aX.b)() ? VV : 0));
          return (0, EV.useEffect)((() => {
            if ((0, aX.b)()) return;
            const PV = performance.now();
            let pV = 0;
            const fV = IV => {
              const SV = Math.min(Math.max((IV - PV) / XV, 0), 1);
              tV(Math.round(VV * (1 - (1 - SV) ** 3))), SV < 1 && (pV = requestAnimationFrame(fV))
            };
            return pV = requestAnimationFrame(fV), () => {
              cancelAnimationFrame(pV)
            }
          }), [VV, XV]), PV
        }(XV.coins, 450);
      return (0, bp.jsxs)("div", {
        className: tp()("SkyblockDailyReward", {
          Jackpot: XV.day === FV
        }),
        style: {
          "--daily-duration": `${XV.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, bp.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, bp.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, bp.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, bp.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: PV("skyblockGame:dailyRewardTitle")
            }), (0, bp.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: PV("skyblockGame:dailyRewardDay", {
                day: String(XV.day)
              })
            })]
          }), (0, bp.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: tV,
            children: [(0, bp.jsx)(Sp.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, bp.jsxs)("span", {
              children: ["+", (0, jp.c)(gV)]
            })]
          }), XV.items.length > 0 && (0, bp.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: pV,
            children: XV.items.map((VV => (0, bp.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, bp.jsx)(Sp.e, {
                itemName: VV.dailyRewardItemName,
                amount: 0
              }), "\xd7", VV.dailyRewardItemAmount]
            }, VV.dailyRewardItemName)))
          }), (0, bp.jsx)(NI, {
            day: XV.day
          }), (0, bp.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [PV("skyblockGame:dailyRewardComeBack"), (0, bp.jsx)(JI, {
              day: SV
            })]
          })]
        }), null !== fV && (0, bp.jsx)(GI, {
          origin: fV.origin,
          target: fV.target,
          count: XV.flyingCoins
        }), null !== fV && fV.itemOrigins.length === XV.items.length && (0, bp.jsx)(hI, {
          items: XV.items,
          origins: fV.itemOrigins,
          target: fV.itemTarget
        })]
      })
    }
    const MI = (0, EV.memo)((function(VV) {
        let {
          controller: XV
        } = VV;
        const PV = (0, cp.j)(CP, XV.getSnapshot());
        return PV ? (0, bp.jsx)(RI, {
          view: PV
        }, PV.token) : null
      })),
      AI = "Gold Coin";

    function yI(VV) {
      return 650 + 220 * VV
    }

    function xI(VV) {
      return {
        "--letter-delay": `${yI(VV)}ms`,
        "--letter-land": `${yI(VV)+300}ms`
      }
    }

    function HI(VV) {
      let {
        letterCount: XV
      } = VV;
      return (0, bp.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, bp.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, bp.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, bp.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: XV
        }, ((VV, XV) => (0, bp.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: xI(XV),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, XV)))]
      })
    }

    function mI(VV) {
      var XV, PV, tV;
      let {
        letter: pV,
        index: fV
      } = VV;
      const {
        t: IV
      } = (0, Zp.F)(), SV = null !== (XV = null === (PV = pV.items[0]) || void 0 === PV ? void 0 : PV.itemName) && void 0 !== XV ? XV : AI;
      return (0, bp.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: xI(fV),
        children: [(0, bp.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, bp.jsx)(Sp.e, {
            itemName: SV,
            amount: 0
          })
        }), (0, bp.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: IV(pV.reasonKey, null !== (tV = pV.reasonParams) && void 0 !== tV ? tV : void 0)
        }), (0, bp.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [pV.coins > 0 && (0, bp.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, bp.jsx)(Sp.e, {
              itemName: AI,
              amount: 0
            }), "+", (0, jp.c)(pV.coins)]
          }), pV.items.map(((VV, XV) => (0, bp.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, bp.jsx)(Sp.e, {
              itemName: VV.itemName,
              amount: 0
            }), VV.label, " \xd7", VV.amount]
          }, XV)))]
        })]
      })
    }

    function VS(VV) {
      let {
        view: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)();
      return (0, bp.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${XV.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${yI(XV.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, bp.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, bp.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, bp.jsx)(HI, {
              letterCount: XV.letters.length
            }), (0, bp.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: PV("skyblockGame:mailboxTitle")
            })]
          }), (0, bp.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: XV.letters.map(((VV, XV) => (0, bp.jsx)(mI, {
              letter: VV,
              index: XV
            }, XV)))
          }), XV.more > 0 && (0, bp.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: PV("skyblockGame:mailboxMore", {
              count: String(XV.more)
            })
          })]
        })
      })
    }
    const XS = (0, EV.memo)((function(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(KP, XV.getSnapshot());
      return PV ? (0, bp.jsx)(VS, {
        view: PV
      }, PV.token) : null
    }));

    function PS(VV) {
      let {
        controller: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)(), tV = (0, cp.j)(et, XV.getSnapshot());
      if (null === tV) return null;
      const pV = tV.fullSet ? "empty" === tV.fuelState ? {
        text: PV("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: PV("skyblockGame:magmawardHudFullSet", {
          worn: String(tV.wornCount)
        }),
        tone: "partial"
      };
      return (0, bp.jsx)(fp.g, {
        placement: "statBars",
        children: (0, bp.jsxs)("div", {
          className: tp()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${tV.fuelState}`, {
            "SkyblockMagmawardHud-partial": !tV.fullSet,
            "SkyblockMagmawardHud-armed": tV.fullSet && "empty" !== tV.fuelState
          }),
          children: [null !== tV.flare && (0, bp.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${tV.flare}`
          }, `flare:${tV.flareToken}`), (0, bp.jsx)("div", {
            className: tp()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: tV.setLit
            }),
            children: tV.pieces.map(((VV, XV) => (0, bp.jsx)("div", {
              className: tp()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: VV.worn,
                SkyblockMagmawardPieceJustWorn: VV.justWorn
              }),
              children: (0, bp.jsx)(Sp.e, {
                itemName: VV.itemName,
                amount: 0
              })
            }, `${XV}:${VV.wornToken}`)))
          }, `pieces:${tV.setLitToken}`), (0, bp.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, bp.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, bp.jsxs)("div", {
              className: tp()("SkyblockMagmawardFuelCounter", tV.pulse && `SkyblockMagmawardFuelCounter-${tV.pulse}`),
              children: [(0, bp.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, bp.jsx)(Sp.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, bp.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: tV.fuel
              })]
            }, `counter:${tV.pulseToken}`), "burn" === tV.pulse && (0, bp.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${tV.pulseToken}`)]
          }), pV && (0, bp.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${pV.tone} SmallTextBold`,
            children: pV.text
          })]
        })
      })
    }

    function tS(VV) {
      let {
        controller: XV
      } = VV;
      const {
        t: PV,
        selectedLanguage: tV
      } = (0, Zp.F)(), pV = (0, cp.j)(Yt, XV.getSnapshot());
      return null === pV ? null : (0, bp.jsx)(fp.g, {
        placement: "statBars",
        children: (0, bp.jsxs)("div", {
          className: tp()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: pV.inRange
          }),
          style: {
            "--glowtide-colour": pV.colour
          },
          "aria-label": PV("skyblockGame:glowtideChipLabel"),
          children: [(0, bp.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), pV.inRange ? (0, bp.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: PV("skyblockGame:glowtideChipInRange")
          }, `call:${pV.inRangeToken}`) : (0, bp.jsxs)(bp.Fragment, {
            children: [(0, bp.jsx)("div", {
              ref: XV.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, bp.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: PV("skyblockGame:waypointDistance", {
                distance: UV(pV.distance, tV.code)
              })
            })]
          })]
        })
      })
    }

    function pS(VV) {
      let {
        controller: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)(), tV = (0, cp.j)(Ct, XV.getSnapshot());
      return null === tV ? null : (0, bp.jsx)(fp.g, {
        placement: "statBars",
        children: (0, bp.jsxs)("div", {
          className: tp()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: tV.full
          }),
          "aria-label": PV("skyblockGame:glowMeterLabel", {
            fill: String(tV.fill),
            yc: String(tV.yc)
          }),
          children: [tV.burst && (0, bp.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${tV.burstToken}`), (0, bp.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, bp.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${tV.ratio})`
              }
            }), tV.gained && (0, bp.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${tV.gainToken}`), tV.full && Array.from({
              length: 5
            }, ((VV, XV) => (0, bp.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, XV)))]
          }), tV.full && tV.rares.map((VV => (0, bp.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, bp.jsx)(Sp.e, {
              itemName: VV,
              amount: 0
            })
          }, VV))), tV.ready && (0, bp.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, bp.jsx)("span", {
              children: PV("skyblockGame:glowMeterReady")
            })
          }, `ready:${tV.fullToken}`)]
        })
      })
    }

    function fS(VV) {
      let {
        controller: XV
      } = VV;
      const {
        t: PV
      } = (0, Zp.F)(), tV = (0, cp.j)(Et, XV.getSnapshot());
      if (null === tV) return null;
      const pV = "waiting" === tV.phase,
        fV = {
          animationDuration: `${tV.waitMs}ms`,
          animationDelay: -tV.elapsedMs + "ms"
        },
        IV = pV ? void 0 : {
          animationDuration: `${tV.waitMs}ms`
        };
      return (0, bp.jsxs)("div", {
        className: pV ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [pV && (0, bp.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((VV, XV) => (0, bp.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, XV))), (0, bp.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: fV
          }), (0, bp.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, bp.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, bp.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: fV
            })]
          }), (0, bp.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, bp.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: IV,
          children: PV(tV.line)
        }, tV.lineIndex)]
      }, tV.token)
    }

    function IS(VV) {
      let {
        chart: XV,
        showHere: PV,
        className: tV
      } = VV;
      return (0, bp.jsx)("div", {
        className: tp()("SkyblockTideChartGrid", tV, null !== XV.pictureName && "Complete"),
        "aria-hidden": "true",
        children: XV.cells.map(((VV, tV) => {
          const pV = 0 !== (XV.pulseCells & 1 << tV),
            fV = XV.castCell === tV;
          return (0, bp.jsx)("span", {
            className: tp()("SkyblockTideChartCell", `Cell-${VV}`, pV && "Pulse", fV && "Cast", PV && XV.hereCell === tV && "Here")
          }, `${tV}:${pV?`p${XV.pulseToken}`:""}:${fV?`c${XV.castToken}`:""}`)
        }))
      })
    }

    function SS(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(Ft, XV.getSnapshot()),
        {
          t: tV
        } = (0, Zp.F)(),
        pV = PV.chip;
      if (!PV.enabled || null === pV) return null;
      const fV = tV("skyblockGame:tideChartsChipLabel", {
        island: pV.islandName,
        lit: String(pV.lit),
        ink: String(pV.ink)
      });
      return (0, bp.jsx)(fp.g, {
        placement: "statBars",
        children: (0, bp.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: tp()("SkyblockTideChartsChip", PV.open && "Open", null !== pV.pictureName && "Complete"),
          "aria-label": fV,
          title: fV,
          onMouseDown: VV => {
            VV.preventDefault()
          },
          onClick: XV.toggle,
          children: [(0, bp.jsx)(IS, {
            chart: pV,
            showHere: !1,
            className: "Mini"
          }), (0, bp.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [pV.lit, "/", pV.ink]
          })]
        })
      })
    }

    function gS(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, cp.j)(Ft, XV.getSnapshot()),
        {
          t: tV
        } = (0, Zp.F)(),
        pV = lp(),
        fV = PV.card;
      return PV.enabled && null !== fV ? (0, bp.jsx)(Yp.c, {
        show: PV.open,
        close: XV.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, bp.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: pV,
          onKeyDown: Cp,
          children: [(0, bp.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, bp.jsxs)("div", {
              children: [(0, bp.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: tV("skyblockGame:tideChartsTitle")
              }), (0, bp.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: tV("skyblockGame:tideChartsIntro")
              })]
            }), (0, bp.jsx)(Up.g, {
              padIgnore: !0,
              ariaLabel: tV("skyblockGame:tideChartsClose"),
              onClick: XV.dismiss
            })]
          }), PV.tabs.length > 1 && (0, bp.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": tV("skyblockGame:tideChartsIslands"),
            children: PV.tabs.map((VV => (0, bp.jsx)("button", {
              type: "button",
              className: tp()("SkyblockTideChartsTab", VV.selected && "Selected"),
              "aria-pressed": VV.selected,
              onClick: () => {
                XV.sk(VV.island)
              },
              children: VV.name
            }, VV.island)))
          }), (0, bp.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, bp.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": fV.gridLabel,
              children: (0, bp.jsx)(IS, {
                chart: fV,
                showHere: !0,
                className: "Large"
              })
            }), (0, bp.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, bp.jsx)("h3", {
                children: fV.islandName
              }), (0, bp.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: fV.litText
              }), null === fV.pictureName ? (0, bp.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: tV("skyblockGame:tideChartsPictureHidden")
              }) : (0, bp.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: tV("skyblockGame:tideChartsPictureRevealed", {
                  picture: fV.pictureName
                })
              }, fV.pictureName), (0, bp.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, bp.jsxs)("li", {
                  children: [(0, bp.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), tV("skyblockGame:tideChartsLegendLit")]
                }), (0, bp.jsxs)("li", {
                  children: [(0, bp.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), tV("skyblockGame:tideChartsLegendClear")]
                }), null !== fV.hereCell && (0, bp.jsxs)("li", {
                  children: [(0, bp.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), tV("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, bp.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, bp.jsx)("span", {
                  children: PV.turnsText
                }), (0, bp.jsx)("span", {
                  children: PV.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function jS(VV) {
      var XV;
      let {
        controller: PV
      } = VV;
      const {
        selectedLanguage: tV
      } = (0, Zp.F)(), pV = tV.code;
      (0, EV.useEffect)((() => {
        PV.setTranslator(((VV, XV) => (0, Zp.B)(pV, VV, XV)), pV, ((VV, XV) => (0, Zp.w)(pV, VV, XV)))
      }), [PV, pV]);
      const fV = (0, cp.j)(ZV, PV.map.getSnapshot()),
        {
          openInGameMenuName: IV
        } = (0, pp.k)(["openInGameMenuName"]);
      return (0, bp.jsxs)(bp.Fragment, {
        children: [(0, bp.jsx)(uI, {
          controller: PV.quests,
          display: PV.navigation.display
        }), fV.enabled && !IV && (0, bp.jsx)(ap, {
          controller: PV.navigation
        }), (0, bp.jsx)(kp, {
          controller: PV,
          minimap: fV.enabled && (null === (XV = fV.presentation) || void 0 === XV ? void 0 : XV.minimap) && (0, bp.jsx)(dp, {
            view: fV.presentation.minimap,
            navigation: PV.navigation,
            controller: PV.map
          }),
          children: (0, bp.jsx)(qp, {
            controller: PV.quests,
            surface: "hud"
          })
        }), (0, bp.jsx)(aI, {
          controller: PV.navigation
        }), (0, bp.jsx)(DI, {
          controller: PV.portalTransit
        }), (0, bp.jsx)(MI, {
          controller: PV.dailyReward
        }), (0, bp.jsx)(XS, {
          controller: PV.mailbox
        }), (0, bp.jsx)(PS, {
          controller: PV.magmaward
        }), (0, bp.jsx)(tS, {
          controller: PV.glowtide
        }), (0, bp.jsx)(Mf, {
          controller: PV.passage
        }), (0, bp.jsx)(SS, {
          controller: PV.tideCharts
        }), (0, bp.jsx)(pS, {
          controller: PV.glowMeter
        }), (0, bp.jsx)(fI, {
          controller: PV.reachLog
        }), (0, bp.jsx)(fS, {
          controller: PV.hushWait
        }), (0, bp.jsx)(XI, {
          controller: PV.lampLight
        }), (0, bp.jsx)(ip, {
          controller: PV.skills,
          surface: "hud"
        })]
      })
    }

    function ZS(VV) {
      let {
        controller: XV
      } = VV;
      return (0, bp.jsxs)(bp.Fragment, {
        children: [(0, bp.jsx)(Wp, {
          controller: XV.map,
          navigation: XV.navigation
        }), (0, bp.jsx)(ip, {
          controller: XV.skills,
          surface: "menu"
        }), (0, bp.jsx)(qp, {
          controller: XV.quests,
          surface: "menu"
        }), (0, bp.jsx)(lf, {
          controller: XV.dungeons
        }), (0, bp.jsx)(Ff, {
          controller: XV.collections
        }), (0, bp.jsx)(Wf, {
          controller: XV.questGraph
        }), (0, bp.jsx)(vf, {
          controller: XV.forge
        }), (0, bp.jsx)(Nf, {
          controller: XV.smuggler
        }), (0, bp.jsx)(tI, {
          controller: XV.keepersChair,
          lampLight: XV.lampLight
        }), (0, bp.jsx)(FI, {
          controller: XV.reachLog,
          regulars: XV.regulars,
          hiddenWaters: XV.hiddenWaters
        }), (0, bp.jsx)(jI, {
          controller: XV.regulars
        }), (0, bp.jsx)(yf, {
          controller: XV.passage
        }), (0, bp.jsx)(gS, {
          controller: XV.tideCharts
        }), (0, bp.jsx)(WI, {
          controller: XV.dialogue
        }), (0, bp.jsx)(dI, {
          controller: XV.autographs
        })]
      })
    }
    var cS = PV(39215);
    const bS = vP + GP;

    function kS(VV, XV) {
      const PV = [{
        sound: "rpgKnifeSlice1",
        beat: vP,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: vP,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: vP,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: vP,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: vP,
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
        sk: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: bS + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        sk: !0,
        beat: bS + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: bS + 60,
        lead: 180,
        volume: .5 + .06 * VV,
        rate: .82 + .07 * VV
      }];
      return VV >= 4 && PV.push({
        sound: "exp_levelup",
        beat: bS + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), XV && PV.push({
        sound: "trumpetFlare",
        beat: bS + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), PV.push({
        sound: "harp_pling",
        beat: DP,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), PV
    }
    class LS {
      constructor(VV) {
        this.deps = VV, this.pending = new Map, this.localHook = null
      }
      hookWaiting(VV, XV) {
        this.pending.delete(VV);
        const PV = this.deps.now();
        if (null === XV) {
          var tV;
          if ((null === (tV = this.localHook) || void 0 === tV ? void 0 : tV.hookId) === VV) {
            const VV = PV >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(VV)
          }
          return
        }
        const pV = PV + XV;
        this.settle(VV, pV) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(VV, {
          untilMs: PV + 1e3,
          biteAtMs: pV
        }))
      }
      getLocalHook() {
        var VV, XV;
        return null !== (VV = null === (XV = this.localHook) || void 0 === XV ? void 0 : XV.hookId) && void 0 !== VV ? VV : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const VV = this.deps.now();
        for (const [XV, {
            untilMs: PV,
            biteAtMs: tV
          }] of this.pending)(this.settle(XV, tV) || VV > PV) && this.pending.delete(XV)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(VV, XV) {
        const PV = this.deps.getLineOwner(VV);
        if (null === PV) return !1;
        if (!this.deps.isLocalPlayer(PV)) return !0;
        if (this.localHook = {
            hookId: VV,
            biteAtMs: XV
          }, !this.deps.isHushWaiting()) {
          const [XV, PV] = this.deps.getHookPosition(VV);
          this.deps.onCastLanded(XV, PV)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var TS = PV(3333);
    const wS = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      nS = {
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
    class eS {
      constructor(VV) {
        this.deps = VV, this.tell = null
      }
      receiveTell(VV) {
        let {
          biteTellTier: XV
        } = VV;
        this.tell = {
          tier: XV,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(VV) {
        const XV = this.tell;
        if (this.tell = null, !VV) return;
        const PV = null !== XV && this.deps.now() - XV.atMs <= 3e3 ? XV.tier : 0;
        this.deps.vibrate(wS[PV])
      }
      burstAtHook() {
        const VV = this.tell,
          XV = this.deps.getLocalHookPosition();
        null === VV || VV.burst || null === XV || (VV.burst = !0, this.deps.playParticles(function(VV, XV) {
          let [PV, tV, pV] = XV;
          const {
            count: fV,
            rise: IV,
            colour: SV
          } = nS[VV], [gV, jV, ZV] = SV;
          return {
            texture: "glint",
            pos1: [PV - .3, tV, pV - .3],
            pos2: [PV + .3, tV + .2, pV + .3],
            dir1: [-.6, IV, -.6],
            dir2: [.6, 1.4 * IV, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: fV,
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
              minColor: [gV, jV, ZV, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [gV, jV, ZV, 0],
              maxColor: [gV, jV, ZV, 0]
            }],
            blendMode: TS.g.Add,
            hideDist: 48
          }
        }(VV.tier, XV)))
      }
    }
    var sS = PV(1406),
      YS = PV(2305),
      US = PV(42),
      CS = PV(41641),
      lS = PV(219);
    const ES = lS.e.Ln * lS.e.playerEyeToHeightRatio;
    class OS {
      constructor(VV) {
        this.host = VV, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      Oc(VV) {
        this.lava = VV, this.nextUpdateAt = 0
      }
      rc() {
        var VV;
        const XV = this.host.now();
        if (XV < this.nextUpdateAt) return;
        this.nextUpdateAt = XV + 250;
        const PV = this.host.playerPosition(),
          tV = PV && this.findNearest([PV[0], PV[1] + ES, PV[2]]);
        if (!tV || tV.distance >= 40) return void this.stop();
        const pV = .5 * Math.min(1, (40 - tV.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(pV) : this.loop = this.host.play("lavaFlow", pV, tV.position, 40 + ES, 9, !0), null === (VV = this.loop) || void 0 === VV || VV.setPosition(tV.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var VV;
        null === (VV = this.loop) || void 0 === VV || VV.stop(), this.loop = null
      }
      findNearest(VV) {
        let XV = -1,
          PV = 1 / 0;
        for (let tV = 0; tV < this.lava.length; tV += 3) {
          const pV = this.lava[tV] - VV[0],
            fV = this.lava[tV + 1] - VV[1],
            IV = this.lava[tV + 2] - VV[2],
            SV = pV * pV + fV * fV + IV * IV;
          SV < PV && (PV = SV, XV = tV)
        }
        return XV < 0 ? null : {
          position: [this.lava[XV], this.lava[XV + 1], this.lava[XV + 2]],
          distance: Math.sqrt(PV)
        }
      }
    }
    var FS = PV(2282),
      KS = PV(41643);
    const rS = {
      "Grey Portal": "Gray"
    };
    for (const vS of bV.Zc) rS[`${vS} Portal`] = vS;
    const WS = Object.keys(rS),
      dS = Object.fromEntries(WS.map((VV => [VV, (0, bV.X)(bV.L[`${(0,bV.We)(rS[VV])}Team`])])));
    Object.fromEntries(WS.map((VV => [VV, bV.L[`${(0,bV.We)(rS[VV])}UiText`]])));
    class aS {
      constructor(VV, XV) {
        this.presentation = VV, this.portal = XV, this.unlocked = void 0
      }
      Oc(VV) {
        const XV = !1 === this.unlocked && VV;
        this.unlocked = VV, this.rc();
        const {
          min: PV,
          max: tV,
          unlockedBlock: pV
        } = this.portal;
        if (XV && this.presentation.hasChunk(...PV)) {
          const [VV, XV, fV] = dS[pV];
          this.presentation.playParticles({
            pos1: [...PV],
            pos2: tV.map((VV => VV + 1)),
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
              minColor: [VV, XV, fV, 1],
              maxColor: [Math.min(255, VV + 55), Math.min(255, XV + 55), Math.min(255, fV + 90), 1]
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
      rc() {
        var VV;
        const XV = this.unlocked ? this.portal.unlockedBlock : null !== (VV = this.portal.lockedBlock) && void 0 !== VV ? VV : "Light Gray Portal",
          {
            min: PV,
            max: tV
          } = this.portal;
        for (let pV = PV[0]; pV <= tV[0]; pV++)
          for (let VV = PV[1]; VV <= tV[1]; VV++)
            for (let fV = PV[2]; fV <= tV[2]; fV++) this.presentation.hasChunk(pV, VV, fV) && this.presentation.mY(pV, VV, fV) !== XV && this.presentation.Rw(pV, VV, fV, XV)
      }
    }
    var iS = PV(41516);
    PV(41504);
    const zS = {
        farming_1: {
          raises: VV => "NPC" === VV.type && "chef" === VV.variation,
          rise: .4
        },
        fishing_1: {
          raises: VV => "Draugr Warper" === VV.type,
          rise: .4
        }
      },
      uS = (VV, XV, PV, tV) => {
        let {
          localPlayerId: fV
        } = tV;
        const IV = new Xp({
          translate: (VV, XV) => (0, Zp.B)(sS.h.get().getCurrentLanguageCode(), VV, XV),
          translateWithIcons: (VV, XV) => (0, Zp.w)(sS.h.get().getCurrentLanguageCode(), VV, XV),
          setMenuOpen: VV => {
            VV ? (0, NV.G)() : (0, NV.n)()
          },
          dismissMenu: NV.o,
          publishSkills: VV => {
            RV.j.mZ(hX, VV, !0)
          },
          publishQuests: VV => {
            RV.j.mZ(NX, VV, !0)
          },
          publishQuestNotification: VV => {
            RV.j.mZ(RX, VV, !0)
          },
          publishDungeons: VV => {
            RV.j.mZ(yX, VV, !0)
          },
          publishCollections: VV => {
            RV.j.mZ(nP, VV, !0)
          },
          publishMap: VV => {
            RV.j.mZ(ZV, VV, !0)
          },
          publishHud: VV => {
            RV.j.mZ(Ht, VV, !0)
          },
          publishPortalTransit: VV => {
            RV.j.mZ(sP, VV, !0)
          },
          isLoadingScreenUp: () => pp.b.get("loadingOverlayVisible"),
          publishDailyReward: VV => {
            RV.j.mZ(CP, VV, !0)
          },
          publishMailbox: VV => {
            RV.j.mZ(KP, VV, !0)
          },
          publishQuestGraph: VV => {
            RV.j.mZ(WP, VV, !0)
          },
          publishForge: VV => {
            RV.j.mZ(xP, VV, !0)
          },
          publishSmuggler: VV => {
            RV.j.mZ(Vt, VV, !0)
          },
          publishKeepersChair: VV => {
            RV.j.mZ(gt, VV, !0)
          },
          publishReachLog: VV => {
            RV.j.mZ(Zt, VV, !0)
          },
          publishLampLight: VV => {
            RV.j.mZ(wt, VV, !0)
          },
          publishMagmaward: VV => {
            RV.j.mZ(et, VV, !0)
          },
          publishGlowtide: VV => {
            RV.j.mZ(Yt, VV, !0)
          },
          publishGlowMeter: VV => {
            RV.j.mZ(Ct, VV, !0)
          },
          publishHushWait: VV => {
            RV.j.mZ(Et, VV, !0)
          },
          publishPassage: VV => {
            RV.j.mZ(tt, VV, !0)
          },
          publishTideCharts: VV => {
            RV.j.mZ(Ft, VV, !0)
          },
          publishRegulars: VV => {
            RV.j.mZ(vt, VV, !0)
          },
          publishHiddenWaters: VV => {
            RV.j.mZ(ht, VV, !0)
          },
          publishDialogue: VV => {
            RV.j.mZ(Gt, VV, !0)
          },
          publishAutographs: VV => {
            RV.j.mZ(At, VV, !0)
          },
          onDailyRewardStarted: VV => {
            dV.playSound(fV, VV.day === FV ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (VV, XV) => {
            dV.playSound(fV, "exp_collect", .35, 1 + .6 * VV / (XV - 1)), RV.j.mZ(lP, VV === XV - 1)
          },
          onDailyRewardItemLanded: VV => {
            dV.playSound(fV, "pickUp", .6, 1 + .15 * VV)
          },
          onMailboxStarted: () => {
            dV.playSound(fV, "rpgMetalClick", .6, 1), dV.playSound(fV, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            dV.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: US.p,
          requestTracking: VV => {
            dV.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: VV
            })
          },
          requestDungeonEnter: (VV, XV) => {
            dV.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: VV,
              dungeonEnterDifficulty: XV
            })
          },
          requestQuestJump: VV => {
            dV.sendMessageToServer(iV, {
              devQuestsAction: "jump",
              devQuestsQuestId: VV
            })
          },
          requestQuestArrive: (VV, XV) => {
            dV.sendMessageToServer(iV, {
              devQuestsAction: "arrive",
              devQuestsQuestId: VV,
              devQuestsCompletes: XV
            })
          },
          requestForge: VV => {
            let {
              blade: XV,
              guard: PV,
              handle: tV
            } = VV;
            dV.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: XV,
              forgeGuard: PV,
              forgeHandle: tV
            })
          },
          requestDialogue: () => {
            dV.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (VV, XV) => {
            dV.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: VV,
              smugglerSlot: XV
            })
          },
          requestKeepersChairAim: VV => {
            dV.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: VV
            })
          },
          requestReachLogOpen: () => {
            dV.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: VV => {
            dV.sendMessageToServer("skyblockLampLightCommand", VV)
          },
          requestTravel: VV => {
            dV.sendMessageToServer("skyblockMapTravel", VV)
          }
        });
        let SV, gV, jV, cV, kV, LV, sV, YV, UV, CV, OV, KV, WV, dV, aV = null;
        const zV = zS[null !== PV && void 0 !== PV ? PV : ""],
          BV = (VV, XV) => {
            null !== zV && void 0 !== zV && zV.raises(XV) && dV.setNametagOffset(VV, zV.rise)
          },
          hV = new eS({
            getLocalHookPosition: () => {
              const VV = qV.getLocalHook();
              return null !== VV && dV.checkValid(VV) ? dV.jU(VV) : null
            },
            playParticles: VV => {
              dV.playParticleEffect(VV)
            },
            vibrate: VV => {
              MV.g.play("fishBite", VV)
            },
            now: () => performance.now()
          }),
          qV = new LS({
            getLineOwner: VV => dV.checkValid(VV) ? dV.getLineOwner(VV) : null,
            isLocalPlayer: VV => dV.isLocalPlayer(VV),
            getHookPosition: VV => {
              const [XV, , PV] = dV.jU(VV);
              return [XV, PV]
            },
            isHushWaiting: () => {
              var VV;
              return "waiting" === (null === (VV = IV.hushWait.getSnapshot()) || void 0 === VV ? void 0 : VV.phase)
            },
            onCastLanded: (VV, XV) => {
              IV.tideCharts.castLanded(VV, XV)
            },
            onLocalHookSettled: () => {
              hV.onLocalHookSettled()
            },
            onLocalWaitEnded: VV => {
              hV.onLocalWaitEnded(VV)
            },
            now: () => performance.now()
          }),
          AV = new OS({
            now: () => performance.now(),
            playerPosition: () => dV.checkValid(fV) ? dV.jU(fV) : null,
            play: (VV, XV, PV, tV, pV, IV) => dV.playSound(fV, VV, XV, 1, {
              Cf: PV,
              maxHearDist: tV,
              refDistance: pV
            }, IV)
          }),
          yV = new Map;
        let xV;
        return {
          onCreate: VV => {
            dV = VV, aV = new KS.SkyblockEntityFacing(VV, zV ? BV : null), IV.portalTransit.resumeArrival(null !== PV && void 0 !== PV ? PV : null), (null !== PV && void 0 !== PV ? PV : pV) === pV && (xV = RV.j.subscribe("toggleMenu", (VV => {
              "inventory|Workbench" === VV && "cross_to_hub" === IV.quests.getTrackedQuestId() && dV.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [tV, pV] of Object.entries(null !== (XV = uV[null !== PV && void 0 !== PV ? PV : ""]) && void 0 !== XV ? XV : {})) {
              var XV;
              yV.set(tV, new aS({
                hasChunk: (XV, PV, tV) => VV.isBlockInLoadedChunk(XV, PV, tV),
                mY: (XV, PV, tV) => VV.blockIdToBlockName(VV.getBlockId(XV, PV, tV)),
                Rw: (XV, PV, tV, pV) => {
                  VV.Rw(XV, PV, tV, pV)
                },
                playParticles: XV => {
                  VV.playParticleEffect(XV)
                }
              }, pV))
            }
            WV = (0, FS.g)((VV => (0, OX.e)(VV) ? (0, OX.b)(VV) : null)), IV.resolveItemName = (XV, PV) => {
              const tV = VV.getItemStat(fV, XV, "displayName");
              return tV && "object" === typeof tV && "translationKey" in tV ? PV(tV.translationKey, (0, Zp.v)(tV.params, YS.d.shown)) : "string" === typeof tV ? PV(tV) : XV
            }, IV.quests.notifications.onShown = VV => {
              "quest" === VV ? dV.playSound(fV, "magicAccent1", 1, 1) : "skillLevel" === VV ? dV.playSound(fV, "magicAccent1", 1, .6) : "landmark" === VV ? dV.playSound(fV, "trumpetFlare", 1, .6) : "npcNote" === VV ? dV.playSound(fV, "magicAccent2", .8, 1.1) : "started" === VV ? dV.playSound(fV, (0, cS.g)("bigDrumSwish"), 1, 1) : dV.playSound(fV, (0, cS.g)("rpgHandleSmallLeather"), 1, 1)
            }, IV.forge.onPartSelected = () => {
              dV.playSound(fV, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, IV.forge.onOpened = () => {
              ! function(VV) {
                VV.preloadSounds(kS(4, !0).map((VV => VV.sound)))
              }(VV)
            }, IV.forge.onForgeStarted = (XV, PV, tV) => function(VV, XV, PV, tV, pV) {
              const fV = [],
                IV = [],
                SV = PV => {
                  const tV = VV.playSound(XV, PV.sk ? (0, cS.g)(PV.sound) : PV.sound, PV.volume, PV.rate);
                  tV && (IV.push(tV), void 0 !== PV.cutAfter && fV.push(setTimeout((() => {
                    tV.fade(tV.getVolume(), 0, 300)
                  }), PV.cutAfter)))
                };
              for (const gV of kS(PV, tV)) pV ? fV.push(setTimeout((() => {
                SV(gV)
              }), Math.max(0, gV.beat - gV.lead / gV.rate))) : gV.beat !== vP && "magicAccent2" !== gV.sound && "trumpetFlare" !== gV.sound || SV(gV);
              return () => {
                for (const VV of fV) clearTimeout(VV);
                for (const VV of IV) VV.fade(VV.getVolume(), 0, 120)
              }
            }(VV, fV, XV, PV, tV), IV.smuggler.onBought = () => {
              (0, CS.e)(dV, fV)
            }, IV.compass.register(new TV(IV.map, !0)), IV.compass.register(new TV(IV.map, !1)), IV.compass.register(new nV(IV.map)), IV.compass.register(new eV((() => IV.quests.getSnapshot().compassTarget)));
            for (const PV of ["enemy", "npc"]) IV.compass.register(new wV(IV.map, PV, (XV => VV.checkValid(XV) ? VV.jU(XV) : void 0), (XV => VV.isAlive(XV))))
          },
          onAfterRender: (VV, XV) => {
            const PV = dV.checkValid(fV) ? dV.jU(fV) : null;
            IV.navigation.afterRender(PV, performance.now(), XV), IV.glowtide.afterRender(PV, XV.cameraHeading), IV.tideCharts.afterRender(PV), qV.afterRender()
          },
          onClose: () => {
            var VV, XV, PV, tV, pV, fV, ZV, bV, LV, TV, wV, nV, eV, lV, EV;
            xV && RV.j.unsubscribe(xV), null === (VV = WV) || void 0 === VV || VV(), AV.dispose(), null === (XV = aV) || void 0 === XV || XV.dispose(), qV.dispose(), IV.dispose(), null === (PV = SV) || void 0 === PV || PV(), null === (tV = gV) || void 0 === tV || tV(), null === (pV = jV) || void 0 === pV || pV(), null === (fV = cV) || void 0 === fV || fV(), null === (ZV = kV) || void 0 === ZV || ZV(), null === (bV = sV) || void 0 === bV || bV(), null === (LV = undefined) || void 0 === LV || LV(), null === (TV = YV) || void 0 === TV || TV(), null === (wV = UV) || void 0 === wV || wV(), null === (nV = CV) || void 0 === nV || nV(), null === (eV = OV) || void 0 === eV || eV(), null === (lV = undefined) || void 0 === lV || lV(), null === (EV = KV) || void 0 === EV || EV()
          },
          onPlayerChangeBlock: (VV, XV, tV, pV, SV, gV) => {
            if (VV === fV && "Air" === gV) {
              const VV = dV.getClientOption(fV, "creative");
              IV.skills.predictBlock([XV, tV, pV], SV, VV);
              const gV = function(VV, XV) {
                  if ("hub" === XV || "farming_1" === XV || "mining_1" === XV) return !QV.has(VV) || "hub" !== XV && "mining_1" !== XV ? Object.hasOwn(DV, VV) ? DV[VV] : void 0 : vV
                }(SV, PV),
                jV = ("hub" === PV || "mining_1" === PV) && (bV.Hd.some((VV => VV === SV)) || Object.hasOwn(oV, SV) || "mining_1" === PV && "Block of Coal" === SV);
              VV || void 0 === gV && !jV || dV.Rw(XV, tV, pV, null !== gV && void 0 !== gV ? gV : vV)
            }
          },
          onPlayerAttackEntity: (VV, XV) => {
            if (VV !== fV || "Player" !== dV.getEntityType(XV)) return;
            const [PV, tV, pV] = dV.jU(XV);
            dV.burstParticlePreset("critical", [PV, tV + 1, pV], 10)
          },
          onChangeBlockFail: VV => {
            for (const {
                FP: XV
              }
              of VV) IV.skills.rejectBlock(XV)
          },
          onReceivedMessageFromServer: (VV, XV) => {
            if ("skyblockGatedPortal" === VV) {
              var PV;
              const [VV, tV] = XV;
              return void(null === (PV = yV.get(VV)) || void 0 === PV || PV.Oc(tV))
            }
            if ("skyblockDailyReward" === VV) return void IV.dailyReward.Oc(XV);
            if ("skyblockMailbox" === VV) return void IV.mailbox.Oc(XV);
            if ("skyblockPortalTransit" === VV) return void IV.portalTransit.Oc(XV);
            if ("skyblockLava" === VV) return void AV.Oc(XV);
            if ("skyblockForge" === VV) return void IV.forge.Oc(XV);
            if ("skyblockMagmaward" === VV) return void IV.magmaward.Oc(XV);
            if ("skyblockGlowtide" === VV) return void IV.glowtide.Oc(XV);
            if ("skyblockGlowMeter" === VV) return void IV.glowMeter.Oc(XV);
            if ("skyblockHushWait" === VV) return void IV.hushWait.Oc(XV);
            if ("skyblockPassage" === VV) {
              const VV = XV;
              return IV.passage.Oc(VV), IV.reachLog.receivePassagePhase(VV.passagePhase), CV ??= (0, lV.t)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: IV.passage.show
              }), void IV.keepersChair.receivePassage({
                keepersChairPassagePhase: VV.passagePhase,
                keepersChairPassageNextPhase: VV.passageNextPhase,
                keepersChairPassageTurnsInMs: VV.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === VV) {
              const VV = XV;
              return IV.tideCharts.Oc(VV), void(VV.tideCharts.length > 0 && (OV ??= (0, lV.t)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: IV.tideCharts.show
              })))
            }
            if (VV === GV.F) {
              var tV;
              const {
                hookId: VV,
                waiting: PV
              } = XV;
              return void qV.hookWaiting(VV, null !== (tV = null === PV || void 0 === PV ? void 0 : PV.remainingMs) && void 0 !== tV ? tV : null)
            }
            if ("skyblockBiteTell" === VV) return void hV.receiveTell(XV);
            if ("skyblockSmuggler" === VV) return void IV.smuggler.Oc(XV);
            if ("skyblockKeepersChair" === VV) return IV.keepersChair.Oc(XV), void IV.lampLight.setAtChair(IV.keepersChair.isAtChair());
            if ("skyblockLampLight" === VV) {
              const VV = XV;
              var pV;
              if (IV.lampLight.Oc(VV), VV.lampLightReleasing) UV ??= (0, lV.t)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  IV.lampLight.setRelease(!1)
                }
              });
              else null === (pV = UV) || void 0 === pV || pV(), UV = void 0;
              return
            }
            if ("skyblockRegulars" === VV) return void IV.regulars.Oc(XV);
            if ("skyblockHiddenWaters" === VV) return void IV.hiddenWaters.Oc(XV);
            if ("skyblockReachLog" === VV) return IV.reachLog.Oc(XV), void(YV ??= (0, lV.t)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: bt
              },
              onClick: IV.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === VV) {
              for (const [VV, PV, tV, pV] of XV) dV.Rw(VV, PV, tV, pV);
              return
            }
            if ("skyblockHud" === VV) IV.receiveHud(XV);
            else if ("skyblockMap" === VV) IV.map.Oc(XV);
            else if (VV === JV.i) IV.skills.Oc(XV);
            else if (VV === rV && "dialogue" === XV.kind) IV.dialogue.Oc(XV);
            else if (VV === rV) IV.quests.Oc(XV);
            else if ("skyblockDungeons" === VV) IV.dungeons.Oc(XV);
            else if ("sbCollections" === VV) IV.collections.Oc(XV);
            else if ("skyblockQuestGraph" === VV) IV.questGraph.Oc(XV);
            else {
              if ("skyblockAutographs" !== VV) return;
              IV.autographs.Oc(XV)
            }
            if (!gV && IV.map.getSnapshot().enabled) {
              const VV = (0, lV.t)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: IV.map.show
                }),
                XV = (0, NV.N)(IV.map.show);
              gV = () => {
                VV(), XV()
              }
            }!jV && IV.skills.getSnapshot().enabled && (jV = (0, lV.t)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: IV.skills.show
            })), !sV && IV.collections.getSnapshot().enabled && (sV = (0, lV.t)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: IV.collections.show
            })), !cV && IV.quests.getSnapshot().enabled && (cV = (0, lV.t)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: IV.quests.show
            })), !KV && IV.autographs.getSnapshot().enabled && (KV = (0, lV.t)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: IV.autographs.show
            }));
            const fV = IV.dungeons.getSnapshot().enabled;
            var ZV;
            (jV || cV || fV) && LV !== fV && (LV = fV, null === (ZV = kV) || void 0 === ZV || ZV(), kV = (0, lV.t)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: iS
              },
              disabled: !fV,
              panel: !0,
              onClick: IV.dungeons.show
            }));
            SV || (SV = (0, NV.U)((0, EV.createElement)(jS, {
              controller: IV
            }), {
              content: (0, EV.createElement)(ZS, {
                controller: IV
              }),
              onClose: IV.close
            }))
          },
          rc: () => {
            var VV;
            for (const XV of yV.values()) XV.rc();
            AV.rc(), null === (VV = aV) || void 0 === VV || VV.rc(), IV.skills.rc(), IV.quests.rc(), IV.dailyReward.rc(), IV.mailbox.rc(), IV.map.rc()
          }
        }
      }
  },
  41474: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      f: () => pV
    });
    var tV = PV(411);
    const pV = (0, tV.Pb)([0, 0, -1]),
      fV = [{
        name: "S",
        bearing: (0, tV.Pb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, tV.Pb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: pV
      }, {
        name: "W",
        bearing: (0, tV.Pb)([1, 0, 0])
      }]
  },
  41471: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      h: () => fV
    });
    var tV = PV(41474);

    function pV(VV, XV, PV) {
      return [100 * (PV.mapMaxX - VV) / (PV.mapMaxX - PV.mapMinX), 100 * (XV - PV.mapMinZ) / (PV.mapMaxZ - PV.mapMinZ)]
    }

    function fV(VV, XV, PV, fV) {
      const [IV, SV] = pV(VV, XV, fV), gV = tV.f - PV;
      return {
        rotation: gV,
        transform: `rotate(${gV}rad) translate(-${IV}%, -${SV}%)`
      }
    }
  },
  39164: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV,
      i: () => tV
    });
    const tV = "skyblockSkills",
      pV = "skills_test_gym"
  },
  41534: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  41536: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  41544: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  41548: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  41556: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  41560: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  41567: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  41576: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  41583: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  41587: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  41594: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  41599: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  41603: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41609: (VV, XV, PV) => {
    VV.exports = PV.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);