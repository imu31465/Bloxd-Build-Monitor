export const id = 249;
export const ids = [60, 249];
export const modules = {
  40226: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      e: () => nX
    });
    const fX = new WeakMap;

    function aX(XX, RX) {
      return fX.set(XX, RX), XX
    }

    function nX(XX) {
      var RX;
      return null !== (RX = fX.get(XX)) && void 0 !== RX ? RX : null
    }
  },
  40073: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      constructor(XX, RX, CX) {
        this.ed = XX, this.beforeOpen = RX, this.afterClose = CX, this.open = !1, this.vG = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.vG && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(XX) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(XX)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.vG = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.vG || (this.snapshot = this.buildSnapshot(), this.ed(this.snapshot))
      }
    }
  },
  40251: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      SkyblockEntityFacing: () => oX,
      needsSkyblockEntityFacing: () => AX
    });
    var fX = CX(677),
      aX = CX(3047),
      nX = CX(40259);

    function AX(XX, RX) {
      if (XX.metaInfo === fX.b || "Iron Guardian" === XX.type || "Gold Guardian" === XX.type) return !0;
      if ("Pig" === XX.type) return "sitting" === XX.pose;
      if ("Person" !== XX.meshKind || void 0 === XX.meshOpts) return !1;
      let CX = null === RX || void 0 === RX ? void 0 : RX.get(XX.meshOpts);
      if (void 0 === CX) {
        var nX, AX;
        const fX = (0, aX.i)(XX);
        CX = !1, "pig_napoleon" === (null === fX || void 0 === fX || null === (nX = fX.opts.textures) || void 0 === nX ? void 0 : nX.head) ? CX = !0 : "npc_pig_head" === (null === fX || void 0 === fX || null === (AX = fX.opts.textures) || void 0 === AX ? void 0 : AX.head) && (CX = "sitting" === fX.opts.pose || "sitting"), RX && (RX.size >= 256 && RX.clear(), RX.set(XX.meshOpts, CX))
      }
      return "sitting" === CX ? "sitting" === XX.pose : CX
    }(0, nX.h)("skyblock", ((XX, RX) => {
      RX.setFacingTolerance(AX(XX) ? 0 : null)
    }));
    class oX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = XX, this.alsoVisit = RX, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = XX => {
          var RX;
          const CX = this.api.getEntityInfo(XX);
          CX && (AX(CX, this.meshFacingCache) && (this.api.setFacingTolerance(XX, 0), this.nextFacing.add(XX)), null === (RX = this.alsoVisit) || void 0 === RX || RX.call(this, XX, CX))
        }
      }
      Id() {
        const {
          api: XX
        } = this, RX = this.nextFacing;
        XX.forEachEntity(this.visit);
        for (const CX of this.facing) RX.has(CX) || XX.setFacingTolerance(CX, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = RX
      }
      dispose() {
        for (const XX of this.facing) this.api.setFacingTolerance(XX, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  40056: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => Fo
    });
    const fX = "island";
    var aX = CX(40062);

    function nX(XX, RX, CX) {
      const nX = "local" === RX,
        oX = XX.background,
        iX = RX => oX ? (0, aX.b)(RX[0] - XX.mapOrigin[0], RX[2] - XX.mapOrigin[2], oX.bounds) : [50, 50],
        LX = (XX.insideDungeon ? [] : XX.landmarks).map((XX => {
          var RX, fX;
          return {
            id: XX.id,
            name: CX(XX.visited && XX.nameKey ? null !== (RX = XX.mapLabelKey) && void 0 !== RX ? RX : XX.nameKey : "skyblockGame:mapUnknown"),
            icon: XX.visited && null !== (fX = XX.icon) && void 0 !== fX ? fX : "unknown",
            visited: XX.visited,
            current: !1,
            position: iX(XX.position),
            travelKind: "landmark",
            travelId: XX.id
          }
        })),
        cX = XX.zones.map((RX => {
          var fX;
          return {
            id: RX.id,
            name: CX(RX.visited && RX.nameKey ? RX.nameKey : "skyblockGame:mapUnknown"),
            icon: RX.visited && null !== (fX = RX.icon) && void 0 !== fX ? fX : "unknown",
            visited: RX.visited,
            current: RX.id === XX.zoneId,
            position: RX.position,
            thumbnail: RX.visited ? RX.id : void 0,
            travelKind: "zone",
            travelId: RX.id
          }
        })),
        dX = XX.insideDungeon || !oX ? [] : XX.portals.map((XX => {
          var RX;
          return {
            id: XX.id,
            name: CX(null !== (RX = XX.nameKey) && void 0 !== RX ? RX : "skyblockGame:mapUnknown"),
            icon: XX.visited ? "dungeons" === XX.destination ? "portal_orange" : "portal" : "unknown",
            visited: XX.visited,
            current: !1,
            position: iX(XX.position),
            colour: XX.colour,
            travelKind: "zone",
            travelId: XX.destination
          }
        })),
        hX = nX ? LX : cX,
        PX = hX.filter((XX => XX.visited)).length,
        GX = oX ? (oX.bounds.mapMaxX - oX.bounds.mapMinX) / (oX.bounds.mapMaxZ - oX.bounds.mapMinZ) : 2,
        NX = oX ? JSON.stringify([oX.bounds, XX.mapOrigin]) : "";
      return {
        local: nX,
        points: hX,
        portals: nX ? dX : [],
        progress: hX.length ? CX("skyblockGame:mapDiscovered", {
          current: String(PX),
          total: String(hX.length)
        }) : null,
        percent: hX.length ? 100 * PX / hX.length : 0,
        canTravel: [...hX, ...nX ? dX : []].some((XX => XX.visited && !XX.current)),
        noLandmarks: nX && !XX.insideDungeon && 0 === LX.length,
        background: oX ? {
          imageKey: oX.imageKey,
          fallbackImageKey: XX.zoneId,
          geometryKey: NX,
          label: CX(oX.labelKey),
          colour: oX.backgroundColour,
          ratio: GX
        } : null,
        connections: AX(XX.zones),
        minimap: oX ? {
          imageKey: oX.imageKey,
          fallbackImageKey: XX.zoneId,
          geometryKey: NX,
          label: CX(oX.labelKey),
          colour: oX.backgroundColour,
          caption: CX(XX.zoneId === fX ? "skyblockGame:zoneIsland" : oX.labelKey),
          width: (oX.bounds.mapMaxX - oX.bounds.mapMinX) / oX.minimapSpan * 100 + "%",
          height: (oX.bounds.mapMaxZ - oX.bounds.mapMinZ) / oX.minimapSpan * 100 + "%",
          markers: [...LX, ...dX]
        } : null
      }
    }

    function AX(XX) {
      const RX = new Set;
      return XX.flatMap((CX => CX.connections.flatMap((fX => {
        const aX = XX.find((XX => XX.id === fX)),
          nX = [CX.id, fX].sort().join("|");
        return !aX || RX.has(nX) ? [] : (RX.add(nX), [{
          id: `${CX.id}-${fX}`,
          start: CX.position,
          end: aX.position,
          explored: CX.visited && aX.visited
        }])
      }))))
    }
    var oX = CX(40073);
    class iX extends oX.d {}
    const LX = "skyblockMapView";
    class cX extends iX {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(XX, fX, aX), this.requestTravel = RX, this.translate = CX, this.now = nX, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = XX => {
          this.tab = XX, this.feedbackKey = "", this.emit()
        }, this.travel = (XX, RX) => {
          if (!this.map || this.pending || this.vG) return;
          const CX = ("zone" === XX ? this.map.zones : this.map.landmarks).find((XX => XX.id === RX));
          if (CX) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in CX && !CX.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (CX.visited)
              if ("zone" === XX && RX === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const CX = ++this.nextRequestId;
                this.pending = {
                  requestId: CX,
                  expiresAt: this.now() + 1e4
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  kind: XX,
                  id: RX,
                  requestId: CX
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
      setTranslator(XX) {
        this.translate = XX, this.emit()
      }
      ld(XX) {
        var RX;
        if (!this.vG)
          if ("entities" !== XX.kind)
            if ("open" !== XX.kind) {
              var CX, fX;
              if ("snapshot" === XX.kind)(null === (CX = XX.snapshot) || void 0 === CX ? void 0 : CX.zoneId) !== (null === (fX = this.map) || void 0 === fX ? void 0 : fX.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = XX.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === XX.kind) {
                var aX;
                XX.requestId === (null === (aX = this.pending) || void 0 === aX ? void 0 : aX.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (XX.requestId === (null === (RX = this.pending) || void 0 === RX ? void 0 : RX.requestId)) {
                var nX;
                this.pending = null, this.feedbackKey = null !== (nX = XX.errorKey) && void 0 !== nX ? nX : "", null === XX.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = XX.entities
      }
      Id() {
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
          presentation: this.map ? nX(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var dX = CX(395);
    const hX = 67.5 * Math.PI / 180;

    function PX(XX, RX) {
      const CX = Math.abs(XX);
      if (CX > hX || RX.trackHalfWidth <= 0) return null;
      const fX = RX.trackHalfWidth,
        aX = RX.screenHalfWidth / (RX.tanHalfFovX * Math.max(.5, Math.cos(RX.pitch))),
        nX = Math.min(Math.atan(.6 * fX / aX), .75 * hX),
        AX = aX * Math.tan(nX);
      let oX;
      if (CX <= nX) oX = aX * Math.tan(CX);
      else {
        const XX = hX - nX,
          RX = Math.max(0, aX * XX / (Math.cos(nX) ** 2 * (fX - AX)) - 1),
          iX = (CX - nX) / XX;
        oX = AX + (fX - AX) * (1 + RX) * iX / (1 + RX * iX)
      }
      return 50 + Math.sign(XX) * oX * 50 / fX
    }
    class GX {
      constructor(XX, RX) {
        this.map = XX, this.visited = RX, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = RX ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const XX = this.map.getSnapshot().map;
        return !XX || XX.insideDungeon ? [] : XX.landmarks.filter((XX => XX.visited === this.visited)).map((XX => {
          var RX, CX;
          return {
            id: `landmark:${XX.id}`,
            position: XX.position,
            icon: null !== (RX = XX.icon) && void 0 !== RX ? RX : "unknown",
            nameKey: null !== (CX = XX.nameKey) && void 0 !== CX ? CX : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class NX {
      constructor(XX, RX, CX, fX) {
        this.map = XX, this.kind = RX, this.position = CX, this.alive = fX, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = RX, this.range = "enemy" === RX ? 48 : 64, this.limit = 12
      }
      iW(XX) {
        if ("enemy" !== this.kind || this.alive(XX.cC)) return this.position(XX.cC)
      }
      getPoints() {
        const XX = [];
        for (const fX of this.map.getEntities()) {
          if (fX.kind !== this.kind || "enemy" === this.kind && !this.alive(fX.compassEntityId)) continue;
          const aX = this.position(fX.compassEntityId);
          var RX, CX;
          if (aX) XX.push({
            id: `${this.kind}:${fX.compassEntityId}`,
            cC: fX.compassEntityId,
            kind: this.kind,
            icon: null !== (RX = fX.icon) && void 0 !== RX ? RX : fX.npcSkin ? `npc_${fX.npcSkin}` : this.kind,
            displayName: fX.displayName,
            position: aX,
            nameKey: null !== (CX = fX.nameKey) && void 0 !== CX ? CX : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return XX
      }
    }
    class eX {
      constructor(XX) {
        this.map = XX, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const XX = this.map.getSnapshot().map;
        return !XX || XX.insideDungeon ? [] : XX.portals.map((XX => {
          var RX;
          return {
            id: "portal:" + XX.id,
            kind: "portal",
            position: XX.position,
            nameKey: null !== (RX = XX.nameKey) && void 0 !== RX ? RX : "skyblockGame:compassUnvisitedZone",
            icon: XX.visited ? "dungeons" === XX.destination ? "portal_orange" : "portal" : "unknown",
            colour: XX.colour
          }
        }))
      }
    }
    class bX {
      constructor(XX) {
        this.target = XX, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const XX = this.target();
        return XX ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: XX.position,
          nameKey: XX.nameKey
        }] : []
      }
    }

    function QX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX.position;
      const aX = fX[0] - RX[0],
        nX = fX[2] - RX[2];
      return {
        ...XX,
        position: fX,
        offset: dX.e.computeShortestRotation(CX, (0, dX.Wb)([aX, 0, nX])),
        distance: Math.hypot(aX, fX[1] - RX[1], nX)
      }
    }
    let TX;

    function uX(XX, RX) {
      var CX;
      return (null === (CX = TX) || void 0 === CX ? void 0 : CX.locale) !== RX && (TX = {
        locale: RX,
        near: new Intl.NumberFormat(RX, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(RX, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (XX < 10 ? TX.near : TX.far).format(XX)
    }
    class jX {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(XX) {
        return this.providers.set(XX.id, XX), this.refreshAt = 0, () => {
          this.providers.get(XX.id) === XX && (this.providers.delete(XX.id), this.refreshAt = 0)
        }
      }
      frame(XX, RX, CX) {
        if (CX >= this.refreshAt) {
          this.refreshAt = CX + 200, this.candidates = [];
          for (const RX of this.providers.values()) {
            if (!RX.enabled) continue;
            const CX = RX.getPoints().map((RX => {
              const CX = RX.position;
              return {
                point: RX,
                distance: Math.hypot(CX[0] - XX[0], CX[1] - XX[1], CX[2] - XX[2])
              }
            })).filter((XX => XX.distance <= RX.range)).sort(((XX, RX) => XX.distance - RX.distance)).slice(0, RX.limit);
            for (const {
                point: XX
              }
              of CX) this.candidates.push({
              provider: RX,
              point: XX
            })
          }
        }
        const fX = [];
        for (const {
            point: aX,
            provider: nX
          }
          of this.candidates) {
          if (!nX.enabled) continue;
          const CX = nX.iW ? nX.iW(aX) : aX.position;
          if (CX) {
            const nX = QX(aX, XX, RX, CX);
            Math.abs(nX.offset) <= hX && fX.push(nX)
          }
        }
        return fX
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var SX = CX(3490),
      zX = CX(58);
    const WX = [{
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
      ZX = WX.length;

    function JX(XX) {
      return XX >= ZX ? 1 : XX + 1
    }
    const pX = "skyblockQuests",
      BX = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      VX = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function MX(XX) {
      let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const CX = Math.max(0, Math.floor(XX)),
        fX = Math.floor(CX % 1e3 / 100),
        aX = Math.floor(CX / 1e3),
        nX = aX % 60,
        AX = Math.floor(aX / 60),
        oX = AX % 60,
        iX = Math.floor(AX / 60),
        LX = XX => XX < 10 ? `0${XX}` : String(XX),
        cX = RX ? `.${fX}` : "";
      return iX > 0 ? `${iX}:${LX(oX)}:${LX(nX)}${cX}` : `${oX}:${LX(nX)}${cX}`
    }
    const UX = "devquests",
      FX = "none",
      xX = {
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
      yX = "Compressed Messy Stone",
      kX = {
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
      mX = ["Stone", "Diorite", "Andesite", "Granite"],
      vX = new Set(mX),
      KX = (Object.keys(kX), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const qX = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function lX(XX, RX) {
      const CX = Math.floor(5 * XX / (2 * RX + 1));
      return Math.min(4, Math.max(0, CX))
    }
    var YX = CX(1329);
    var DX = CX(37787);
    var IX = CX(3483),
      wX = CX(27),
      HX = CX(10070);
    const sX = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      OX = 1e3;

    function gX(XX) {
      return Math.max(0, XX)
    }

    function EX(XX) {
      return 1 + .01 * gX(XX)
    }

    function tX(XX) {
      return 1 + .005 * gX(XX)
    }

    function rX(XX) {
      return 1 + .005 * gX(XX)
    }

    function XR(XX) {
      return .01 * gX(XX)
    }

    function RR(XX) {
      return 150 / (150 + gX(XX))
    }

    function CR(XX) {
      return 1 + .002 * gX(XX)
    }

    function fR(XX) {
      return Math.round(10 * XX) / 10
    }

    function aR(XX, RX) {
      switch (XX) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: fR(100 * (tX(RX) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: fR(100 * (EX(RX) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: fR(100 * (rX(RX) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: fR(100 * XR(RX))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: fR(100 * (1 - RR(RX)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: fR(100 * (CR(RX) - 1))
          }
      }
    }

    function nR(XX) {
      return "farming" === XX ? 200 : 100
    }

    function AR(XX, RX) {
      if (!Number.isSafeInteger(XX) || XX < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const CX = nR(RX),
        fX = XX => function(XX, RX) {
          return nR(XX) * RX * (RX + 1) / 2
        }(RX, XX);
      let aX = Math.min(OX, Math.floor((Math.sqrt(8 * XX / CX + 1) - 1) / 2));
      return aX < OX && fX(aX + 1) <= XX ? aX++ : fX(aX) > XX && aX--, {
        totalXp: XX,
        level: aX,
        xpIntoLevel: XX - fX(aX),
        xpForNextLevel: aX === OX ? null : CX * (aX + 1)
      }
    }
    const oR = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function iR(XX) {
      return oR.has(XX)
    }
    const LR = new Set(dX.Hb);

    function cR(XX) {
      return LR.has(XX)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const dR = {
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
      hR = {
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
      PR = {
        ...hR,
        ...Object.fromEntries(Object.entries(KX).map((XX => {
          let [RX, CX] = XX;
          return [RX, 9 * hR[CX]]
        })))
      },
      GR = {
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
      NR = {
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
    const eR = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      bR = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function QR(XX) {
      return `rgb(${bR[XX].join(", ")})`
    }

    function TR(XX, RX, CX) {
      if (!CX) return XX(RX);
      const fX = {};
      for (const [aX, nX] of Object.entries(CX)) fX[aX] = "string" === typeof nX ? nX : XX(nX.translationKey);
      return XX(RX, fX)
    }
    class uR {
      constructor(XX, RX) {
        this.now = XX, this.getJournal = RX, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.ii = !1, this.onShown = () => {}
      }
      enqueue(XX) {
        const RX = jR(XX);
        if (RX) this.pending.push(XX);
        else {
          const RX = this.pending.findIndex(jR);
          this.pending.splice(-1 === RX ? this.pending.length : RX, 0, XX)
        }
        return (null === this.current || null !== this.followUp && !RX) && (this.advance(), !0)
      }
      setHeld(XX) {
        return this.ii = XX, !XX && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Id() {
        const XX = this.getJournal(),
          RX = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === RX ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === RX || void 0 === RX ? void 0 : RX.kind) && XX && XX.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === RX || void 0 === RX ? void 0 : RX.kind)) {
          const XX = this.findFollowUp(this.current);
          if ("step" !== (null === XX || void 0 === XX ? void 0 : XX.kind) || XX.questId !== RX.questId || XX.step.id !== RX.step.id) return this.showFollowUp(XX, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(XX, RX, CX) {
        var fX, aX, nX, AX;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, XX, CX);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, XX);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, XX, RX);
        const {
          questCompletionKind: oX,
          questCompletionNameKey: iX
        } = this.current, LX = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, cX = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, dX = "step" === (null === (fX = this.followUp) || void 0 === fX ? void 0 : fX.kind) ? this.followUp : null, hX = "explore" === (null === (aX = this.followUp) || void 0 === aX ? void 0 : aX.kind);
        let PX;
        return PX = hX ? XX("skyblockGame:questExploreTitle") : null !== dX ? "quest" === oX ? XX("skyblockGame:questNextQuestTitle", {
          quest: XX(dX.questNameKey)
        }) : XX("skyblockGame:questNextStepTitle") : XX("started" === oX ? "skyblockGame:questStartedTitle" : "quest" === oX ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? oX : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: PX,
          name: hX ? RX("skyblockGame:questExploreName") : null !== dX ? TR(RX, dX.step.nameKey, dX.step.nameParams) : TR(RX, iX, LX),
          description: hX ? RX("skyblockGame:questExploreDescription") : null === dX ? null : TR(RX, dX.step.descriptionKey, dX.step.descriptionParams),
          reward: null === this.followUp && cX > 0 ? RX("skyblockGame:questCoinRewardSuffix", {
            amount: cX.toLocaleString(CX)
          }) : null,
          iconItem: null !== (nX = null === dX || void 0 === dX ? void 0 : dX.step.questIconItem) && void 0 !== nX ? nX : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== dX && (null === (AX = this.getJournal()) || void 0 === AX ? void 0 : AX.trackedQuestId) === dX.questId ? dX.step.nameKey : null
        }
      }
      getSkillLevelView(XX, RX, CX) {
        let {
          skill: fX,
          beforeLevel: aX,
          level: nX
        } = XX;
        const AX = aR(fX, aX),
          oX = aR(fX, nX);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: RX(`skyblockGame:${fX}`),
          name: RX("skyblockGame:skillLevelUp", {
            to: nX.toLocaleString(CX)
          }),
          description: AX.percent === oX.percent ? null : RX(`${oX.translationKey}Change`, {
            before: AX.percent.toLocaleString(CX),
            after: oX.percent.toLocaleString(CX)
          }),
          reward: null,
          iconItem: eR[fX],
          accent: QR(fX),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(XX, RX) {
        let {
          landmarkNameKey: CX
        } = XX;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: RX("skyblockGame:landmarkDiscovered"),
          name: RX(CX),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(XX, RX, CX) {
        let {
          titleKey: fX,
          textKey: aX,
          params: nX = {},
          nameKeys: AX = {},
          iconItem: oX = null
        } = XX;
        const iX = {
          ...nX
        };
        for (const [LX, cX] of Object.entries(AX)) iX[LX] = RX(cX);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: RX(fX),
          name: CX(aX, iX),
          description: null,
          reward: null,
          iconItem: oX,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var XX;
        if (null !== this.followUp) return 5600;
        switch (null === (XX = this.current) || void 0 === XX ? void 0 : XX.questCompletionKind) {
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
      showFollowUp(XX, RX) {
        null === XX || this.ii ? this.advance() : (this.followUp = XX, this.token++, this.shownAt = this.now(), this.expiresAt = null !== RX && void 0 !== RX ? RX : this.shownAt + this.durationMs())
      }
      findFollowUp(XX) {
        var RX;
        const CX = this.getJournal();
        if (!CX || this.hasPendingQuestPopup() || jR(XX)) return null;
        const fX = "started" === XX.questCompletionKind ? CX.active.some((RX => RX.id === XX.questCompletionQuestId)) : "quest" === XX.questCompletionKind ? CX.completed.some((RX => RX.id === XX.questCompletionQuestId)) : [...CX.active, ...CX.completed].some((RX => RX.id === XX.questCompletionQuestId && RX.subquests.some((RX => RX.id === XX.questCompletionStepId && "completed" === RX.status))));
        if (!fX) return null;
        if ("quest" === XX.questCompletionKind && 0 === CX.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const aX = CX.active.find((XX => XX.id === CX.trackedQuestId)),
          nX = null !== (RX = null === aX || void 0 === aX ? void 0 : aX.subquests.find((XX => "ready" === XX.status))) && void 0 !== RX ? RX : null === aX || void 0 === aX ? void 0 : aX.subquests.find((XX => "active" === XX.status));
        return nX ? {
          kind: "step",
          questId: aX.id,
          questNameKey: aX.nameKey,
          step: nX
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((XX => !jR(XX)))
      }
      advance() {
        var XX;
        this.current = this.ii ? null : null !== (XX = this.pending.shift()) && void 0 !== XX ? XX : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function jR(XX) {
      return SR(XX.questCompletionKind)
    }

    function SR(XX) {
      return "skillLevel" === XX || "landmark" === XX || "npcNote" === XX
    }
    var zR = CX(40080),
      WR = CX(40088),
      ZR = CX(40047),
      JR = CX(3054);
    const pR = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function BR(XX) {
      const RX = new JR.h(XX);
      return {
        radius: 45,
        squareness: 3,
        wobbles: pR.map((XX => {
          let {
            lobes: CX,
            amount: fX
          } = XX;
          return {
            lobes: CX[Math.floor(RX.next() * CX.length)],
            amount: fX[0] + RX.next() * (fX[1] - fX[0]),
            phase: 2 * RX.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function VR(XX) {
      let {
        radius: RX,
        squareness: CX,
        wobbles: fX,
        samples: aX
      } = XX;
      const nX = [];
      for (let AX = 0; AX < aX; AX++) {
        const XX = 2 * Math.PI * AX / aX,
          oX = Math.cos(XX),
          iX = Math.sin(XX),
          LX = RX * (Math.abs(oX) ** CX + Math.abs(iX) ** CX) ** (-1 / CX) * fX.reduce(((RX, CX) => {
            let {
              lobes: fX,
              amount: aX,
              phase: nX
            } = CX;
            return RX + aX * Math.sin(fX * XX + nX)
          }), 1);
        nX.push(`${(50+LX*oX).toFixed(2)} ${(50+LX*iX).toFixed(2)}`)
      }
      return `M${nX.join("L")}Z`
    }
    const MR = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class UR {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.vG = !1, this.mountCompass = XX => {
          var RX;
          if (null === (RX = this.stopLayout) || void 0 === RX || RX.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !XX || this.vG) return;
          const CX = XX.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: XX,
            track: CX,
            label: XX.querySelector(".SkyblockCompassLabel")
          }, CX.replaceChildren();
          for (let aX = 0; aX < 4; aX++) {
            const XX = document.createElement("span");
            XX.className = "SkyblockCompassCardinal", CX.appendChild(XX), this.cardinals.push(XX)
          }
          const fX = (0, ZR.e)(MR, [XX], this.layout);
          this.stopLayout = () => {
            fX(), CX.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = XX => {
          this.terrain = this.vG ? null : XX, this.render(this.frame)
        }, this.mountMinimapSearchArea = XX => {
          this.mountSearchArea("minimap", XX)
        }, this.mountMapSearchArea = XX => {
          this.mountSearchArea("map", XX)
        }, this.mountPlayer = XX => {
          this.player = this.vG ? null : XX, this.render(this.frame)
        }, this.mountWaypoint = XX => {
          var RX, CX;
          if (null === (RX = this.stopWaypoint) || void 0 === RX || RX.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !XX || this.vG) return;
          const fX = XX.querySelector(".SkyblockQuestWaypointMarker");
          fX.replaceChildren((0, WR.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: XX,
            marker: fX,
            clip: XX.querySelector(".SkyblockQuestWaypointTextClip"),
            text: XX.querySelector(".SkyblockQuestWaypointText"),
            label: XX.querySelector(".SkyblockQuestWaypointLabel"),
            distance: XX.querySelector(".SkyblockQuestWaypointDistance"),
            hint: XX.querySelector(".SkyblockQuestWaypointHint")
          };
          const aX = () => {
              this.waypointMarkerSize = {
                width: fX.offsetWidth,
                height: fX.offsetHeight
              }, this.waypointInset = {
                x: fX.offsetWidth / 2 + 8,
                top: fX.offsetHeight + 8,
                bottom: 8
              }
            },
            nX = new ResizeObserver((() => {
              aX(), this.render(this.frame)
            }));
          nX.observe(fX, {
            box: "border-box"
          });
          const AX = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", AX), null === (CX = window.visualViewport) || void 0 === CX || CX.addEventListener("resize", AX), this.stopWaypoint = () => {
            var XX;
            nX.disconnect(), window.removeEventListener("resize", AX), null === (XX = window.visualViewport) || void 0 === XX || XX.removeEventListener("resize", AX)
          }, AX(), aX(), this.render(this.frame)
        }, this.mountWaypointOrigin = XX => {
          var RX;
          if (null === (RX = this.stopWaypointOrigin) || void 0 === RX || RX.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = XX && !this.vG ? Number(XX.dataset.notificationToken) : null, XX && !this.vG && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const RX = {
              nameKey: XX.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = RX;
            const CX = () => {
                const CX = XX.getBoundingClientRect();
                RX.x = (CX.left + CX.width / 2) / window.innerWidth * 100, RX.y = (CX.top + CX.height / 2) / window.innerHeight * 100
              },
              fX = new ResizeObserver(CX);
            fX.observe(XX.parentElement), fX.observe(XX), window.addEventListener("resize", CX), this.stopWaypointOrigin = () => {
              fX.disconnect(), window.removeEventListener("resize", CX)
            }, CX()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const XX = this.compass.root,
            RX = getComputedStyle(XX),
            CX = getComputedStyle(document.documentElement),
            fX = parseFloat(CX.fontSize),
            aX = parseFloat(RX.getPropertyValue("--compass-icon-size")) * fX,
            nX = "1" === RX.getPropertyValue("--compass-fit-top").trim(),
            AX = nX ? 1 : 8,
            oX = Array.from(document.querySelectorAll(MR), (XX => {
              var RX;
              return (null !== (RX = XX.querySelector(".MiddleTextTop")) && void 0 !== RX ? RX : XX).getBoundingClientRect()
            })).filter((XX => XX.width > 0 && XX.height > 0));
          let iX = (parseFloat(CX.getPropertyValue("--notchTop")) || 0) + AX,
            LX = "";
          if (nX) {
            const RX = window.innerWidth / 2,
              CX = XX.getBoundingClientRect().height,
              nX = [iX, ...oX.map((XX => Math.max(iX, XX.bottom + AX)))].sort(((XX, RX) => XX - RX));
            for (const XX of nX) {
              let nX = RX - 8;
              for (const fX of oX) fX.bottom + AX <= XX || fX.top >= XX + CX + AX || (nX = Math.min(nX, fX.right <= RX ? RX - fX.right - 8 : fX.left - RX - 8));
              const cX = 2 * nX - aX;
              if (cX >= 16 * fX) {
                LX = `${cX}px`, iX = XX;
                break
              }
            }
          }
          XX.style.maxWidth !== LX && (XX.style.maxWidth = LX);
          const cX = XX.getBoundingClientRect(),
            dX = this.compassSize.trackHalfWidth;
          if (cX.width > 0) {
            const XX = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: XX.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * aX / XX.width
          }
          if (!LX)
            for (const hX of oX) hX.right > cX.left - 8 && hX.left < cX.right + 8 && (iX = Math.max(iX, hX.bottom + AX));
          XX.style.top = `${iX}px`, this.compassSize.trackHalfWidth !== dX && this.render(this.frame)
        }
      }
      mountSearchArea(XX, RX) {
        this.searchAreas[XX] = this.vG ? null : RX, this.render(this.frame)
      }
      render(XX) {
        if (this.vG) return;
        if (this.frame = XX, this.compass && (FR(this.compass.root, !XX), XX)) {
          const RX = this.compassSize.trackHalfWidth / 50;
          XX.compass.cardinals.forEach(((XX, CX) => {
            const fX = this.cardinals[CX];
            fX.textContent !== XX.name && (fX.textContent = XX.name), FR(fX, XX.hidden), fX.style.translate = XX.left * RX + "px"
          }));
          const CX = new Set;
          XX.compass.markers.forEach(((fX, aX) => {
            var nX;
            CX.add(fX.id);
            let AX = this.markers.get(fX.id);
            AX || (AX = document.createElement("span"), AX.className = "SkyblockCompassMarker", this.markers.set(fX.id, AX), this.compass.track.appendChild(AX)), AX.dataset.icon !== fX.icon && (AX.dataset.icon = fX.icon, AX.replaceChildren((0, WR.d)(fX.icon))), AX.style.color = null !== (nX = fX.colour) && void 0 !== nX ? nX : "", AX.style.translate = fX.left * RX + "px", AX.style.zIndex = String(XX.compass.markers.length - aX), AX.title !== fX.name && (AX.title = fX.name)
          }));
          for (const [XX, fX] of this.markers) CX.has(XX) || (fX.remove(), this.markers.delete(XX));
          this.compass.label.textContent !== XX.compass.label && (this.compass.label.textContent = XX.compass.label)
        }
        this.terrain && (FR(this.terrain, !(null !== XX && void 0 !== XX && XX.minimap)), null !== XX && void 0 !== XX && XX.minimap && (this.terrain.style.transform = XX.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", XX.minimap.iconRotation)));
        const RX = null === XX || void 0 === XX ? void 0 : XX.searchArea;
        for (const CX of [this.searchAreas.minimap, this.searchAreas.map])
          if (CX && (FR(CX, !RX), RX)) {
            if (this.searchAreaPath.seed !== RX.shapeSeed && (this.searchAreaPath = {
                seed: RX.shapeSeed,
                d: VR(BR(RX.shapeSeed))
              }), CX.dataset.shapeSeed !== RX.shapeSeed) {
              CX.dataset.shapeSeed = RX.shapeSeed;
              for (const XX of CX.querySelectorAll("path")) XX.setAttribute("d", this.searchAreaPath.d)
            }
            CX.style.left = `${RX.left}%`, CX.style.top = `${RX.top}%`, CX.style.width = `${RX.width}%`, CX.style.height = `${RX.height}%`
          } if (this.player && (FR(this.player, !(null !== XX && void 0 !== XX && XX.player) || XX.player.hidden), null !== XX && void 0 !== XX && XX.player && (this.player.style.left = `${XX.player.left}%`, this.player.style.top = `${XX.player.top}%`, this.player.style.setProperty("--map-player-rotation", XX.player.rotation))), this.waypoint) {
          const {
            root: RX,
            marker: CX,
            clip: fX,
            text: aX,
            label: nX,
            distance: AX,
            hint: oX
          } = this.waypoint, iX = !(null !== XX && void 0 !== XX && XX.waypoint) || null !== XX.waypoint.popupToken && XX.waypoint.popupToken !== this.waypointOriginToken;
          FR(RX, iX);
          let LX = 1;
          const cX = this.waypointLaunch;
          if (!iX && cX && XX.waypoint.nameKey === cX.nameKey) {
            const XX = performance.now();
            cX.startedAt ??= XX, LX = Math.min(1, Math.max(0, (XX - cX.startedAt - 450) / 1e3)), CX.style.opacity = String(Math.min(1, (XX - cX.startedAt) / 150)), 1 === LX && (this.waypointLaunch = null)
          } else CX.style.opacity = "", cX && null !== cX.startedAt && (this.waypointLaunch = null);
          if (RX.classList.toggle("Launching", LX < 1), null !== XX && void 0 !== XX && XX.waypoint) {
            const RX = this.waypointInset,
              iX = "quest_talk" === XX.waypoint.markerIcon ? function(XX, RX, CX) {
                if (!XX.text || null === XX.blockHeight || 0 === XX.nearness) return XX;
                const fX = XX.blockHeight / 100 * CX.height,
                  aX = -XX.nearness * (xR * fX + RX.width / 2),
                  nX = XX.nearness * (yR * fX + RX.height / 2);
                return {
                  ...XX,
                  text: {
                    x: XX.text.x + aX / CX.width * 100,
                    y: XX.text.y + nX / CX.height * 100
                  }
                }
              }(XX.waypoint, this.waypointMarkerSize, this.viewport) : XX.waypoint,
              dX = (0, zR.b)(iX, RX, this.viewport),
              hX = LX * LX * (3 - 2 * LX),
              PX = LX < 1 ? cX.x + (dX.x - cX.x) * hX : dX.x,
              GX = LX < 1 ? cX.y + (dX.y - cX.y) * hX : dX.y;
            CX.style.translate = `${PX}vw ${GX}vh`, fX.style.clipPath = `inset(${RX.top}px ${RX.x}px ${RX.bottom}px)`, FR(aX, LX < 1 || !XX.waypoint.text), aX.style.opacity = String(1 - XX.waypoint.nearness), XX.waypoint.text && (aX.style.translate = `${XX.waypoint.text.x}vw ${XX.waypoint.text.y}vh`), nX.textContent !== XX.waypoint.name && (nX.textContent = XX.waypoint.name), this.markerIcon !== XX.waypoint.markerIcon && (this.markerIcon = XX.waypoint.markerIcon, CX.replaceChildren((0, WR.d)(this.markerIcon))), AX.textContent !== XX.waypoint.distance && (AX.textContent = XX.waypoint.distance), FR(oX, null === XX.waypoint.hint), null !== XX.waypoint.hint && oX.textContent !== XX.waypoint.hint && (oX.textContent = XX.waypoint.hint)
          }
        }
      }
      dispose() {
        var XX, RX;
        this.mountWaypointOrigin(null), this.render(null), null === (XX = this.stopLayout) || void 0 === XX || XX.call(this), this.stopLayout = null, null === (RX = this.stopWaypoint) || void 0 === RX || RX.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.vG = !0
      }
    }

    function FR(XX, RX) {
      XX.hidden !== RX && (XX.hidden = RX)
    }
    const xR = .55,
      yR = .6;
    var kR = CX(40071);
    const mR = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class vR {
      constructor(XX, RX, CX, fX) {
        this.map = XX, this.quests = RX, this.compass = CX, this.display = new UR, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.vG = !1, this.snapshot = null, this.texts = new Map, this.translate = fX
      }
      setTranslator(XX, RX) {
        this.translate = XX, this.locale = RX, this.metresFormat = new Intl.NumberFormat(RX), this.texts.clear()
      }
      translateCached(XX, RX) {
        const CX = void 0 === RX ? XX : `${XX} ${RX}`;
        let fX = this.texts.get(CX);
        return void 0 === fX && (this.texts.size >= 500 && this.texts.clear(), fX = this.translate(XX, void 0 === RX ? void 0 : {
          distance: RX
        }), this.texts.set(CX, fX)), fX
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(XX, RX, CX) {
        if (this.vG) return;
        if (!XX) return this.snapshot = null, void this.display.render(null);
        const fX = this.map.getSnapshot().map,
          nX = CX.cameraHeading,
          AX = {
            ...this.display.compassSize,
            tanHalfFovX: CX.tanHalfFovX,
            pitch: CX.cameraPitch
          },
          oX = [];
        if (fX)
          for (const aX of this.compass.frame(XX, nX, RX)) {
            const XX = PX(aX.offset, AX);
            null !== XX && oX.push({
              ...aX,
              left: XX
            })
          }
        const iX = function(XX, RX) {
            const CX = [],
              fX = XX => "quest" === XX.kind ? XX.distance - 1 : XX.distance,
              aX = [...XX].sort(((XX, RX) => fX(XX) - fX(RX) || XX.id.localeCompare(RX.id)));
            for (const nX of aX) {
              let XX = !1;
              if ("quest" !== nX.kind)
                for (const fX of CX)
                  if (Math.abs(fX.left - nX.left) < RX) {
                    XX = !0;
                    break
                  } XX || CX.push(nX)
            }
            return CX
          }(oX, this.display.compassSpacing),
          LX = function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              CX = null;
            for (const fX of XX) Math.abs(fX.offset) <= RX && (!CX || fX.distance < CX.distance || fX.distance === CX.distance && Math.abs(fX.offset) < Math.abs(CX.offset)) && (CX = fX);
            return CX
          }(iX),
          cX = XX => {
            var RX;
            return null !== (RX = XX.displayName) && void 0 !== RX ? RX : this.translateCached(XX.nameKey)
          },
          hX = {
            compass: {
              markers: iX.map((XX => ({
                id: XX.id,
                icon: XX.icon,
                colour: XX.colour,
                name: cX(XX),
                left: XX.left
              }))),
              cardinals: kR.e.map((XX => {
                let {
                  name: RX,
                  bearing: CX
                } = XX;
                const fX = PX(dX.e.computeShortestRotation(nX, CX), AX);
                return {
                  name: RX,
                  left: null !== fX && void 0 !== fX ? fX : 0,
                  hidden: null === fX
                }
              })),
              label: LX ? `${cX(LX)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",uX(LX.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== fX && void 0 !== fX && fX.background) {
          const RX = XX[0] - fX.mapOrigin[0],
            CX = XX[2] - fX.mapOrigin[2],
            {
              rotation: AX,
              transform: oX
            } = (0, aX.f)(RX, CX, nX, fX.background.bounds);
          hX.minimap = {
            transform: oX,
            iconRotation: -AX + "rad"
          };
          const [iX, LX] = (0, aX.b)(RX, CX, fX.background.bounds);
          hX.player = {
            left: iX,
            top: LX,
            hidden: iX < 0 || LX < 0 || iX > 100 || LX > 100,
            rotation: -AX + "rad"
          }
        }
        const {
          waypoint: GX
        } = this.quests.getSnapshot();
        if ("search" === (null === GX || void 0 === GX ? void 0 : GX.questMarkerIcon) && null !== fX && void 0 !== fX && fX.background) {
          const {
            bounds: XX
          } = fX.background, [RX, CX] = (0, aX.b)(GX.position[0] - fX.mapOrigin[0], GX.position[2] - fX.mapOrigin[2], XX);
          hX.searchArea = {
            left: RX,
            top: CX,
            width: 6400 / (XX.mapMaxX - XX.mapMinX),
            height: 6400 / (XX.mapMaxZ - XX.mapMinZ),
            shapeSeed: GX.nameKey
          }
        }
        const NX = this.quests.getNotificationSnapshot(),
          eX = "completion" === (null === NX || void 0 === NX ? void 0 : NX.phase) && !SR(NX.kind);
        if (GX && !eX) {
          const RX = Math.hypot(...GX.position.map(((RX, CX) => RX - XX[CX]))),
            fX = Math.round(RX),
            aX = "talk" === GX.questMarkerIcon ? Math.min(1, Math.max(0, (10 - RX) / 5)) : 0,
            nX = CX.projectWorldPosToViewport(GX.position),
            AX = nX && CX.projectWorldPosToViewport([GX.position[0], GX.position[1] - 1, GX.position[2]]);
          hX.waypoint = {
            ...CX.projectWorldPosToScreenPos(GX.position),
            text: nX,
            nearness: aX * aX * (3 - 2 * aX),
            blockHeight: nX && AX ? AX.y - nX.y : null,
            name: this.translateCached(GX.nameKey),
            nameKey: GX.nameKey,
            markerIcon: GX.questMarkerIcon ? mR[GX.questMarkerIcon] : "quest",
            popupToken: (null === NX || void 0 === NX ? void 0 : NX.waypointNameKey) === GX.nameKey ? NX.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(fX)),
            hint: "search" === GX.questMarkerIcon && Math.hypot(GX.position[0] - XX[0], GX.position[2] - XX[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = hX, this.display.render(hX)
      }
      dispose() {
        this.vG = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const KR = "skyblockSkillsView";
    class qR extends iX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          CX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XX => XX,
          fX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          aX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : XX => XX;
        super(XX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = RX, this.translate = CX, this.locale = fX, this.itemName = aX, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = XX => {
          this.selected = XX, this.emit()
        }
      }
      setTranslator(XX, RX, CX) {
        this.translate = XX, this.locale = RX, this.itemName = CX, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(XX) {
        let RX = this.skillText.get(XX);
        return RX || (RX = {
          label: this.translate(`skyblockGame:${XX}`),
          description: this.translate(`skyblockGame:${XX}Description`)
        }, this.skillText.set(XX, RX)), RX
      }
      sources(XX) {
        if ("mining" === XX || "fishing" === XX) return this.buildSources(XX);
        let RX = this.sourceText.get(XX);
        return RX || (RX = this.buildSources(XX), this.sourceText.set(XX, RX)), RX
      }
      buildSources(XX) {
        const RX = this.translate;
        return "exploration" === XX ? [RX("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), RX("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === XX ? [RX("skyblockGame:logSource", {
          xp: this.number(dR["Maple Log"])
        })] : "combat" === XX ? [RX("skyblockGame:creatureKillSource"), RX("skyblockGame:noEnvironmentalXp")] : "farming" === XX ? [RX("skyblockGame:cropSource", {
          xp: this.number(GR["Wheat|FreshlyGrown"])
        }), RX("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), RX("skyblockGame:noYoungCropXp")] : Object.entries("mining" === XX ? PR : NR).map((XX => {
          let [CX, fX] = XX;
          return RX("skyblockGame:itemXpSource", {
            item: this.itemName(CX),
            xp: this.number(fX)
          })
        }))
      }
      number(XX) {
        return XX.toLocaleString(this.locale)
      }
      benefit(XX, RX) {
        const CX = aR(XX, RX);
        return this.translate(CX.translationKey, {
          bonus: this.number(CX.percent)
        })
      }
      ld(XX) {
        if (!this.vG) {
          if ("snapshot" === XX.kind) this.progress = XX.progress, this.pending.clear(), this.recent = null;
          else if ("award" === XX.kind && this.progress) {
            const {
              award: RX
            } = XX;
            this.progress = {
              ...this.progress,
              [RX.skill]: RX.after
            };
            for (const [XX, fX] of this.pending) fX.skill === RX.skill && this.pending.delete(XX);
            const CX = RX.after.level > RX.before.level;
            this.recordGain(RX.skill, RX.amount, CX ? ++this.nextLevelUpToken : null), CX && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: RX.skill,
              beforeLevel: RX.before.level,
              level: RX.after.level
            })
          } else {
            if ("rejectBlock" === XX.kind) return void this.rejectBlock(XX.position);
            if ("open" === XX.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(XX, RX, CX) {
        if (!this.progress || this.vG || CX) return;
        const fX = function(XX, RX) {
          const CX = XX.split("|")[0];
          return "Air" === RX || RX === `Barkless ${XX}` ? Object.hasOwn(dR, CX) ? {
            skill: "foraging",
            amount: dR[CX]
          } : "Air" !== RX ? null : Object.hasOwn(PR, XX) ? {
            skill: "mining",
            amount: PR[XX]
          } : iR(XX) ? {
            skill: "farming",
            amount: 10
          } : cR(XX) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(GR, XX) ? {
            skill: "farming",
            amount: GR[XX]
          } : Object.hasOwn(kX, XX) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(RX, "Air");
        if (!fX) return;
        const aX = XX.join(",");
        if (this.pending.has(aX)) return;
        const nX = this.predictedProgress(fX.skill).totalXp + fX.amount;
        Number.isSafeInteger(nX) && (this.pending.set(aX, {
          ...fX,
          expires: this.now() + 2e3
        }), this.recordGain(fX.skill, 0), this.emit())
      }
      rejectBlock(XX) {
        this.pending.delete(XX.join(",")) && this.emit()
      }
      Id() {
        if (this.vG) return;
        let XX = !1;
        for (const [RX, CX] of this.pending) CX.expires <= this.now() && (this.pending.delete(RX), XX = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, XX = !0), XX && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(XX, RX) {
        var CX, fX;
        let aX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const nX = (null === (CX = this.recent) || void 0 === CX ? void 0 : CX.skill) === XX && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          AX = (null === (fX = this.recent) || void 0 === fX ? void 0 : fX.skill) === XX && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: XX,
          confirmed: nX + RX,
          expires: this.now() + 3e3,
          levelUpToken: null !== aX && void 0 !== aX ? aX : AX
        }
      }
      pendingXp(XX) {
        let RX = 0;
        for (const CX of this.pending.values()) CX.skill === XX && (RX += CX.amount);
        return RX
      }
      predictedProgress(XX) {
        const RX = this.progress[XX],
          CX = this.pendingXp(XX);
        return CX ? AR(RX.totalXp + CX, XX) : RX
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var XX, RX, CX;
        const fX = this.progress ? sX.map((XX => {
            const RX = this.predictedProgress(XX);
            return {
              ...this.text(XX),
              icon: eR[XX],
              benefit: this.benefit(XX, RX.level),
              sources: this.sources(XX),
              id: XX,
              selected: XX === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(RX.level)
              }),
              xp: null === RX.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(RX.xpIntoLevel),
                target: this.number(RX.xpForNextLevel)
              }),
              percent: null === RX.xpForNextLevel ? 100 : Math.min(100, RX.xpIntoLevel / RX.xpForNextLevel * 100)
            }
          })) : [],
          aX = fX.find((XX => {
            var RX;
            return XX.id === (null === (RX = this.recent) || void 0 === RX ? void 0 : RX.skill)
          })),
          nX = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: fX,
          detail: null !== (XX = fX.find((XX => XX.selected))) && void 0 !== XX ? XX : null,
          overallLevel: this.progress ? sX.reduce(((XX, RX) => XX + this.predictedProgress(RX).level), 0) : null,
          hud: aX && nX > 0 ? {
            skill: aX,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(nX)
            }),
            levelUpToken: null !== (RX = null === (CX = this.recent) || void 0 === CX ? void 0 : CX.levelUpToken) && void 0 !== RX ? RX : null,
            colour: QR(aX.id)
          } : null
        }
      }
    }
    const lR = Math.max(1600, 600, 950) + 400,
      YR = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      DR = "skyblockQuestsView",
      IR = "skyblockQuestNotificationView";
    class wR extends iX {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          AX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(XX, fX, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = RX, this.translate = CX, this.now = aX, this.locale = nX, this.publishNotification = AX, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var XX, RX;
          this.selected = null !== (XX = null === (RX = this.authoritative) || void 0 === RX ? void 0 : RX.trackedQuestId) && void 0 !== XX ? XX : null, this.show()
        }, this.select = XX => {
          this.selected = XX, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const XX = this.snapshot.detail;
          !this.vG && null !== XX && void 0 !== XX && XX.canTrack && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = this.now() + 2500, this.waitingForTrack = !0, this.requestTracking(XX.id), this.emit())
        }, this.viewDialogue = () => {
          const XX = this.snapshot.detail;
          var RX;
          XX && (null === (RX = this.onViewDialogue) || void 0 === RX || RX.call(this, XX.id))
        }, this.notifications = new uR(aX, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var XX, RX;
        return null !== (XX = null === (RX = this.authoritative) || void 0 === RX ? void 0 : RX.trackedQuestId) && void 0 !== XX ? XX : null
      }
      notify(XX) {
        !this.vG && this.notifications.enqueue(XX) && this.emitNotification()
      }
      setNotificationsHeld(XX) {
        (this.notifications.setHeld(XX) || XX) && this.emitNotification()
      }
      Id() {
        var XX, RX;
        if (this.vG) return;
        this.notifications.Id() && this.emitNotification();
        let CX = !1;
        this.trackAvailableAt && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = 0, this.waitingForTrack = !1, CX = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, CX = !0);
        const fX = HR(this.authoritative);
        null !== fX && void 0 !== fX && null !== (XX = fX.questClock) && void 0 !== XX && XX.running && this.clockText(fX) !== (null === (RX = this.snapshot.tracked) || void 0 === RX ? void 0 : RX.clock) && (CX = !0), CX && this.emit()
      }
      setTranslator(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = XX, this.locale = RX, this.emitNotification(), this.emit()
      }
      ld(XX) {
        if (!this.vG)
          if ("completion" === XX.kind) this.notify(XX.questCompletion);
          else if ("landmark" === XX.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: XX.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === XX.kind) {
          var RX, CX, fX;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: XX.npcNoteTitleKey,
            textKey: XX.npcNoteTextKey,
            params: null !== (RX = XX.npcNoteParams) && void 0 !== RX ? RX : {},
            nameKeys: null !== (CX = XX.npcNoteNameKeys) && void 0 !== CX ? CX : {},
            iconItem: null !== (fX = XX.npcNoteIconItem) && void 0 !== fX ? fX : null
          })
        } else if ("open" === XX.kind) this.show();
        else if ("guidance" === XX.kind) this.waypoint = XX.waypoint, this.compassTarget = XX.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === XX.kind) {
          this.authoritative = XX.snapshot, this.notifications.Id() && this.emitNotification(), this.receivedAt = this.now(), this.waitingForTrack = !1;
          const RX = this.trackedStepPulse;
          this.updateTrackedStepPulse(XX.snapshot), this.emit(), this.trackedStepPulse > RX && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.vG || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var XX;
        return null !== (XX = this.translateWithIcons) && void 0 !== XX ? XX : this.translate
      }
      clockText(XX) {
        const RX = XX.questClock;
        if (!RX) return null;
        const CX = RX.elapsedMs + (RX.running ? this.now() - this.receivedAt : 0);
        return void 0 === RX.countdownFromMs ? MX(CX, !1) : MX(1e3 * Math.ceil(Math.max(0, RX.countdownFromMs - CX) / 1e3), !1)
      }
      updateTrackedStepPulse(XX) {
        var RX, CX, fX;
        const aX = HR(XX);
        if (!aX) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const nX = XX => aX.subquests.filter((RX => XX(RX.status))).map((XX => XX.id)),
          AX = nX((XX => "completed" === XX || "skipped" === XX)),
          oX = nX((XX => "locked" !== XX)),
          iX = (null === (RX = this.trackedSteps) || void 0 === RX ? void 0 : RX.questId) === aX.id && aX.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (iX) {
          const XX = AX.filter((XX => !iX.finished.has(XX))),
            RX = nX((XX => "active" === XX || "ready" === XX)).filter((XX => !iX.unlocked.has(XX)));
          XX.length > 0 && this.trackedStepPulse++, (XX.length > 0 || RX.length > 0) && (this.trackedChange = {
            finished: new Set(XX),
            unlocked: new Set(RX),
            expiresAt: this.now() + lR
          })
        } else {
          var LX;
          this.trackedStepPulse = (null === (LX = this.trackedSteps) || void 0 === LX ? void 0 : LX.questId) === aX.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: aX.id,
          progress: aX.progress,
          finished: new Set([...null !== (CX = null === iX || void 0 === iX ? void 0 : iX.finished) && void 0 !== CX ? CX : [], ...AX]),
          unlocked: new Set([...null !== (fX = null === iX || void 0 === iX ? void 0 : iX.unlocked) && void 0 !== fX ? fX : [], ...oX])
        }
      }
      entry(XX, RX) {
        var CX, fX;
        const aX = XX.id === (null === (CX = this.authoritative) || void 0 === CX ? void 0 : CX.trackedQuestId),
          nX = this.now() < this.trackAvailableAt,
          AX = this.questTextTranslator(),
          oX = XX.subquests.map((RX => {
            var CX, fX, nX, oX, iX, LX;
            const cX = null !== (CX = RX.handInNpcName) && void 0 !== CX ? CX : XX.giverName,
              dX = this.translate("skyblockGame:progress", {
                current: RX.progress.toLocaleString(this.locale),
                target: RX.target.toLocaleString(this.locale)
              }),
              hX = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: cX ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [RX.status],
              PX = "active" === RX.status || "ready" === RX.status;
            return {
              id: RX.id,
              name: TR(AX, RX.nameKey, RX.nameParams),
              description: TR(AX, RX.descriptionKey, RX.descriptionParams),
              progress: dX,
              status: RX.status,
              statusLabel: hX ? this.translate(hX, {
                npc: cX
              }) : dX,
              iconItem: PX && null !== (fX = RX.questIconItem) && void 0 !== fX ? fX : null,
              barPercent: "active" === RX.status && RX.showsProgressBar ? Math.min(100, 100 * RX.progress / RX.target) : null,
              justFinished: aX && null !== (nX = null === (oX = this.trackedChange) || void 0 === oX ? void 0 : oX.finished.has(RX.id)) && void 0 !== nX && nX,
              justUnlocked: aX && null !== (iX = null === (LX = this.trackedChange) || void 0 === LX ? void 0 : LX.unlocked.has(RX.id)) && void 0 !== iX && iX
            }
          }));
        return {
          id: XX.id,
          name: TR(AX, XX.nameKey, XX.nameParams),
          description: TR(AX, XX.descriptionKey, XX.descriptionParams),
          progress: RX ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: XX.progress.toLocaleString(this.locale),
            target: XX.target.toLocaleString(this.locale)
          }),
          completed: RX,
          tracked: aX,
          selected: XX.id === this.selected,
          canTrack: !RX && !aX && !nX,
          trackLabel: this.translate(aX ? "skyblockGame:trackingQuest" : this.waitingForTrack ? "skyblockGame:updating" : nX ? "skyblockGame:pleaseWait" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== XX.id,
          subquests: oX,
          focusStep: null !== (fX = oX.find((XX => null !== XX.barPercent))) && void 0 !== fX ? fX : null,
          clock: this.clockText(XX)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var XX, RX, CX, fX, aX, nX, AX, oX, iX, LX;
        const cX = [...null !== (XX = null === (RX = this.authoritative) || void 0 === RX ? void 0 : RX.active) && void 0 !== XX ? XX : [], ...null !== (CX = null === (fX = this.authoritative) || void 0 === fX ? void 0 : fX.completed) && void 0 !== CX ? CX : []];
        var dX, hX, PX, GX;
        cX.some((XX => XX.id === this.selected)) || (this.selected = null !== (dX = null !== (hX = null === (PX = this.authoritative) || void 0 === PX ? void 0 : PX.trackedQuestId) && void 0 !== hX ? hX : null === (GX = cX[0]) || void 0 === GX ? void 0 : GX.id) && void 0 !== dX ? dX : null);
        const NX = null !== (aX = null === (nX = this.authoritative) || void 0 === nX ? void 0 : nX.active.map((XX => this.entry(XX, !1)))) && void 0 !== aX ? aX : [];
        NX.sort(((XX, RX) => Number(RX.tracked) - Number(XX.tracked)));
        const eX = null !== (AX = null === (oX = this.authoritative) || void 0 === oX ? void 0 : oX.completed.map((XX => this.entry(XX, !0)))) && void 0 !== AX ? AX : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: NX,
          completed: eX,
          completedExpanded: this.completedExpanded,
          detail: null !== (iX = [...NX, ...eX].find((XX => XX.selected))) && void 0 !== iX ? iX : null,
          tracked: null !== (LX = NX.find((XX => XX.tracked))) && void 0 !== LX ? LX : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function HR(XX) {
      var RX;
      return null !== (RX = null === XX || void 0 === XX ? void 0 : XX.active.find((RX => RX.id === XX.trackedQuestId))) && void 0 !== RX ? RX : null
    }
    const sR = "skyblockDungeonsView";
    class OR extends iX {
      constructor(XX, RX) {
        let CX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          fX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(XX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = RX, this.locale = CX, this.requestEnter = fX, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = XX => {
          this.selected = XX, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const XX = this.pickerEntry(),
            RX = null === XX || void 0 === XX ? void 0 : XX.difficulties[this.pageIndex];
          void 0 !== RX && null !== RX.unlockedBoss && (this.close(), this.requestEnter(XX.id, RX.difficulty))
        }
      }
      setTranslator(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = XX, this.locale = RX, this.emit()
      }
      ld(XX) {
        var RX, CX;
        if (!this.vG) return "open" === XX.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== XX.kind ? "snapshot" === XX.kind && (this.authoritative = XX.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (RX = null === (CX = this.pickerEntry()) || void 0 === CX ? void 0 : CX.difficulties.length) && void 0 !== RX ? RX : 1) - 1)), null === XX.snapshot && this.open ? this.close() : this.emit()) : this.choose(XX.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(XX) {
        var RX;
        const CX = null === (RX = this.authoritative) || void 0 === RX ? void 0 : RX.dungeons.find((RX => RX.id === XX));
        void 0 !== CX ? this.open && this.pickerDungeonId === XX || (this.pickerDungeonId = XX, this.pageIndex = Math.max(0, CX.difficulties.findLastIndex((XX => null !== XX.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${XX}`)
      }
      turnTo(XX) {
        var RX, CX;
        const fX = null !== (RX = null === (CX = this.pickerEntry()) || void 0 === CX ? void 0 : CX.difficulties.length) && void 0 !== RX ? RX : 0;
        XX < 0 || XX >= fX || XX === this.pageIndex || (this.pageIndex = XX, this.emit())
      }
      pickerEntry() {
        var XX, RX;
        return null !== (XX = null === (RX = this.authoritative) || void 0 === RX ? void 0 : RX.dungeons.find((XX => XX.id === this.pickerDungeonId))) && void 0 !== XX ? XX : null
      }
      difficulty(XX) {
        const RX = XX.completions > 0,
          CX = null === XX.bestMs ? null : MX(XX.bestMs);
        return {
          difficulty: XX.difficulty,
          label: this.translate(BX[XX.difficulty]),
          colour: VX[XX.difficulty],
          beaten: RX,
          bestTime: CX,
          completions: XX.completions,
          summary: RX ? [null === CX ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: CX
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: XX.completions.toLocaleString(this.locale)
          })].filter((XX => null !== XX)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(XX) {
        const RX = XX.difficulties.map((XX => this.difficulty(XX))),
          CX = RX.filter((XX => XX.beaten)).length;
        return {
          id: XX.id,
          name: this.translate(XX.nameKey),
          selected: XX.id === this.selected,
          beatenSummary: `${CX} / ${RX.length}`,
          difficulties: RX
        }
      }
      picker() {
        const XX = this.pickerEntry();
        if (null === XX || 0 === XX.difficulties.length) return null;
        const RX = XX.difficulties.map(((RX, CX) => {
          var fX, aX, nX, AX;
          const oX = RX.unlockedBoss,
            iX = null === oX ? this.lockedHint(XX, CX) : null;
          return {
            ...this.difficulty(RX),
            unlocked: null !== oX,
            bossName: null === oX ? null : this.translate(oX.bossNameKey),
            bossMobType: null !== (fX = null === oX || void 0 === oX ? void 0 : oX.bossMobType) && void 0 !== fX ? fX : null,
            bossMobVariation: null !== (aX = null === oX || void 0 === oX ? void 0 : oX.bossMobVariation) && void 0 !== aX ? aX : null,
            lockedHint: null !== (nX = null === iX || void 0 === iX ? void 0 : iX.text) && void 0 !== nX ? nX : null,
            lockedHintHighlight: null !== (AX = null === iX || void 0 === iX ? void 0 : iX.highlight) && void 0 !== AX ? AX : null,
            current: CX === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(XX.nameKey),
          pages: RX,
          page: RX[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < RX.length - 1
        }
      }
      lockedHint(XX, RX) {
        var CX, fX, aX;
        if (0 === RX && "number" === typeof XX.combatLevelLock) {
          const RX = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: XX.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: RX,
            colour: QR("combat"),
            icon: eR.combat
          })
        }
        const nX = null !== (CX = null === (fX = this.authoritative) || void 0 === fX ? void 0 : fX.dungeons) && void 0 !== CX ? CX : [],
          AX = RX > 0 ? XX : null !== (aX = nX[nX.indexOf(XX) - 1]) && void 0 !== aX ? aX : null,
          oX = RX > 0 ? XX.difficulties[RX - 1] : null === AX || void 0 === AX ? void 0 : AX.difficulties[0];
        if (null === AX || void 0 === oX) return null;
        const iX = this.translate(AX.nameKey);
        if (null === oX.unlockedBoss) return AX === XX ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, oX.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: iX
        }, oX.difficulty);
        const LX = this.translate(oX.unlockedBoss.bossNameKey);
        return AX === XX ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: LX
        }, oX.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: LX,
            dungeon: iX
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(XX, RX, CX) {
        return this.hintHighlighting(XX, RX, "difficulty", {
          name: this.translate(BX[CX]),
          colour: VX[CX],
          icon: null
        })
      }
      hintHighlighting(XX, RX, CX, fX) {
        let {
          name: aX,
          colour: nX,
          icon: AX
        } = fX;
        const oX = this.translate(XX, {
          ...RX,
          [CX]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(XX, {
            ...RX,
            [CX]: aX
          }),
          highlight: 2 === oX.length ? {
            before: oX[0],
            name: aX,
            after: oX[1],
            colour: nX,
            icon: AX
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var XX, RX, CX;
        const fX = null !== (XX = null === (RX = this.authoritative) || void 0 === RX ? void 0 : RX.dungeons) && void 0 !== XX ? XX : [];
        var aX, nX;
        fX.some((XX => XX.id === this.selected)) || (this.selected = null !== (aX = null === (nX = fX[0]) || void 0 === nX ? void 0 : nX.id) && void 0 !== aX ? aX : null);
        const AX = fX.map((XX => this.entry(XX)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: AX,
          detail: null !== (CX = AX.find((XX => XX.selected))) && void 0 !== CX ? CX : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const gR = ["mining", "farming", "foraging", "fishing", "combat"],
      ER = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      tR = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function rR() {
      for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
      return RX.map(((XX, RX) => ({
        amount: XX,
        coins: ER[RX],
        xp: tR[RX]
      })))
    }
    const XC = rR(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      RC = rR(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      CC = rR(50, 100, 250, 500, 1e3, 2500, 5e3),
      fC = rR(25, 50, 100, 250, 500, 1e3),
      aC = rR(10, 25, 50, 100, 250, 500, 1e3),
      nC = rR(1, 5, 10, 25, 50);

    function AC(XX, RX) {
      return {
        id: XX,
        category: "fishing",
        item: RX,
        drops: [RX],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC
      }
    }
    const oC = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: RC
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: CC
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: CC
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: fC
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: fC
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: RC
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: XC
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: XC
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: XC
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: CC
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: RC
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: RC
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: RC
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: CC
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: CC
      }, AC("wheatfish", "Wheatfish"), AC("darter", "Darter"), AC("sunset_minnow", "Sunset Minnow"), AC("root_flounder", "Root Flounder"), AC("greenfin_loach", "Greenfin Loach"), AC("red_strongfish", "Red Strongfish"), AC("green_strongfish", "Green Strongfish"), AC("boomerang_fish", "Boomerang Fish"), AC("seahorse", "Seahorse"), AC("spined_stickleback", "Spined Stickleback"), AC("moon_strongfish", "Moon Strongfish"), AC("boulder_bass", "Boulder Bass"), AC("grass_snapper", "Grass Snapper"), AC("crystal_wheatfish", "Crystalized Wheatfish", nC), AC("moonstone_pupfish", "Moonstone Pupfish", nC), AC("reedglass_minnow", "Reedglass Minnow"), AC("mangrove_herring", "Mangrove Herring"), AC("mudline_perch", "Mudline Perch"), AC("coastal_mullet", "Coastal Mullet"), AC("reef_sardine", "Reef Sardine"), AC("root_perch", "Root Perch"), AC("driftwood_catfish", "Driftwood Catfish"), AC("aether_minnow", "Aether Minnow"), AC("needlefish", "Tri-Pointed Needlefish"), AC("threadfin_bream", "Threadfin Bream"), AC("mudbelly_tilapia", "Mudbelly Tilapia"), AC("rotslab_eel", "Rotslab Eel"), AC("polarflash_electron", "Polarflash Electron"), AC("mireback_carp", "Mireback Carp"), AC("blackwater_bream", "Blackwater Bream"), AC("stone_grouper", "Stone Grouper"), AC("shadeback_ray", "Shadeback Ray"), AC("glacial_silverfish", "Glacial Silverfish"), AC("hatchetfish", "Hatchetfish"), AC("moonlit_boomerang", "Moonlit Boomerang Fish"), AC("murkborne_ray", "Murkborne Ray"), AC("bamboo_catfish", "Bamboo Catfish"), AC("mossback_arapaima", "Mossback Arapaima"), AC("murk_stingray", "Murk Stingray"), AC("channel_sawfish", "Channel Sawfish"), AC("boned_sturgeon", "Boned Sturgeon"), AC("oarfish", "Oarfish"), AC("snakehead", "Snakehead", nC), AC("eldertide_leviathan", "Eldertide Leviathan", nC), AC("pithead", "Pithead"), AC("electric_eel", "Electric Eel"), AC("shadow_darter", "Shadow Darter"), AC("abyss_carp", "Abyss Carp"), AC("nomai_moray", "Nomai Moray"), AC("silver_dragonfish", "Silver Dragonfish"), AC("giant_moray", "Giant Moray"), AC("coelacanth", "Coelacanth", nC), AC("frost_herring", "Frost Herring"), AC("permafrost_halibut", "Permafrost Halibut"), AC("glacial_lanternfish", "Glacial Lanternfish"), AC("frozen_grenadier", "Frozen Grenadier"), AC("blackfin_icefish", "Blackfin Icefish"), AC("moonfish", "Moonfish"), AC("alpha_strongfish", "Alpha Moon Strongfish"), AC("deep_lanternfish", "Deepwater Lanternfish", nC), AC("pearlescent_moonfish", "Pearlescent Moonfish", nC), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: RC
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: fC
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: fC
      }],
      iC = (new Map(oC.map((XX => [XX.id, XX]))), new Map),
      LC = new Map;
    for (const xo of oC) {
      for (const [XX, RX] of Object.entries(null !== (cC = xo.blocks) && void 0 !== cC ? cC : {})) {
        var cC;
        iC.set(XX, {
          collection: xo,
          amount: RX
        })
      }
      for (const XX of null !== (dC = xo.drops) && void 0 !== dC ? dC : []) {
        var dC;
        LC.set(XX, xo)
      }
    }

    function hC(XX, RX) {
      let CX = 0;
      for (; CX < XX.tiers.length && RX >= XX.tiers[CX].amount;) CX++;
      return CX
    }
    const PC = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function GC(XX) {
      return PC[XX - 1]
    }
    const NC = "skyblockCollectionsView";
    class eC extends iX {
      constructor(XX, RX) {
        let CX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          fX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : XX => XX;
        super(XX, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = RX, this.locale = CX, this.itemName = fX, this.counts = null, this.category = "mining", this.selected = oC[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = XX => {
          this.category = XX, this.selected = this.inCategory(XX)[0].id, this.emit()
        }, this.select = XX => {
          this.selected = XX, this.emit()
        }
      }
      setTranslator(XX, RX, CX) {
        this.translate = XX, this.locale = RX, this.itemName = CX, this.emit()
      }
      ld(XX) {
        if (!this.vG)
          if ("collOpen" !== XX.kind) {
            (XX.collFull || null === this.counts) && (this.counts = new Map);
            for (const [RX, CX] of XX.collCounts) this.counts.set(RX, CX);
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
        var XX;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const RX = this.inCategory(this.category).map((XX => this.collectionView(XX))),
          CX = oC.reduce(((XX, RX) => XX + this.tierOf(RX)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: gR.map((XX => this.categoryView(XX))),
          collections: RX,
          detail: null !== (XX = RX.find((XX => XX.selected))) && void 0 !== XX ? XX : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(CX)
          })
        }
      }
      categoryView(XX) {
        const RX = this.inCategory(XX),
          CX = RX.reduce(((XX, RX) => XX + this.tierOf(RX)), 0),
          fX = RX.reduce(((XX, RX) => XX + RX.tiers.length), 0);
        return {
          id: XX,
          label: this.translate(`skyblockGame:${XX}`),
          icon: eR[XX],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(CX),
            target: this.number(fX)
          }),
          selected: XX === this.category
        }
      }
      collectionView(XX) {
        var RX, CX;
        const fX = null !== (RX = this.counts.get(XX.id)) && void 0 !== RX ? RX : 0,
          aX = hC(XX, fX),
          nX = null !== (CX = XX.tiers[aX]) && void 0 !== CX ? CX : null,
          AX = 0 === aX ? 0 : XX.tiers[aX - 1].amount;
        return {
          id: XX.id,
          name: this.itemName(XX.item),
          icon: XX.item,
          selected: XX.id === this.selected,
          locked: 0 === fX,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(fX)
          }),
          tier: 0 === aX ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(aX),
          percent: null === nX ? 100 : Math.min(100, (fX - AX) / (nX.amount - AX) * 100),
          progress: null === nX ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(fX),
            target: this.number(nX.amount)
          }),
          nextReward: null === nX ? null : this.reward(XX, nX.coins, nX.xp)
        }
      }
      reward(XX, RX, CX) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(RX),
          xp: this.number(CX),
          skill: this.translate(`skyblockGame:${XX.category}`)
        })
      }
      tierLabel(XX) {
        return this.translate("skyblockGame:collectionTier", {
          tier: GC(XX)
        })
      }
      tierOf(XX) {
        var RX;
        return hC(XX, null !== (RX = this.counts.get(XX.id)) && void 0 !== RX ? RX : 0)
      }
      inCategory(XX) {
        return oC.filter((RX => RX.category === XX))
      }
      number(XX) {
        return XX.toLocaleString(this.locale)
      }
    }
    const bC = "skyblockPortalTransitView",
      QC = "skyblockPortalArrival";
    class TC {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.ed = XX, this.storage = RX, this.now = CX, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      ld(XX) {
        const RX = {
          zoneNameKey: XX.transitZoneNameKey,
          variation: XX.transitZoneVariation,
          colour: XX.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(QC, RX), this.show("departure", RX.zoneNameKey, RX.colour, XX.transitDurationMs, XX.transitDurationMs + 1500, (() => {
          this.storage.removeItem(QC)
        }))
      }
      resumeArrival(XX) {
        const RX = this.storage.getItem(QC);
        this.storage.removeItem(QC), null === RX || RX.variation !== XX || this.now() - RX.departedAt > 3e4 || this.show("arrival", RX.zoneNameKey, RX.colour, 3200, 2e4)
      }
      finishArrival(XX) {
        var RX;
        "arrival" === (null === (RX = this.view) || void 0 === RX ? void 0 : RX.phase) && this.view.token === XX && (this.clearTimer(), this.view = null, this.ed(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(XX, RX, CX, fX, aX, nX) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: XX,
          zoneNameKey: RX,
          colour: CX,
          durationMs: fX
        }, this.ed(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.ed(null), null === nX || void 0 === nX || nX()
        }), aX)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const uC = "skyblockDailyRewardView",
      jC = "skyblockDailyRewardCoin";
    class SC {
      constructor(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          iX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.ed = XX, this.isBusy = RX, this.holdQuestPopups = CX, this.onHeldCoinsChanged = fX, this.onCoinLanded = aX, this.onStarted = nX, this.onFinished = AX, this.onItemLanded = oX, this.now = iX, this.ii = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var XX, RX;
        return null !== (XX = null === (RX = this.playing) || void 0 === RX ? void 0 : RX.view) && void 0 !== XX ? XX : null
      }
      getHeldCoins() {
        var XX, RX;
        let CX = 0;
        for (const fX of this.ii) CX += fX.coins;
        return CX - (null !== (XX = null === (RX = this.playing) || void 0 === RX ? void 0 : RX.released) && void 0 !== XX ? XX : 0)
      }
      ld(XX) {
        "dailyRewardClaimed" !== XX.kind ? (this.queue.push(XX), this.Id()) : this.ii.push({
          coins: XX.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Id() {
        const XX = this.now();
        if (null === this.playing) return this.releaseUnshown(XX), void this.startNext(XX);
        const RX = this.playing,
          CX = XX - RX.startedAt,
          fX = RX.view.flyingCoins,
          aX = function(XX, RX) {
            let CX = 0;
            for (; CX < RX && WC(CX, RX) <= XX;) CX++;
            return CX
          }(CX, fX);
        if (aX !== RX.landed) {
          for (let XX = aX - RX.landed > 2 ? aX - 1 : RX.landed; XX < aX; XX++) this.onCoinLanded(XX, fX);
          RX.landed = aX, RX.released = Math.round(RX.view.coins * aX / fX), this.onHeldCoinsChanged()
        }
        for (; RX.itemsLanded < RX.view.items.length && 2e3 + 160 * RX.itemsLanded + 630 <= CX;) this.onItemLanded(RX.itemsLanded), RX.itemsLanded++;
        CX >= RX.view.durationMs && (this.finish(), this.startNext(XX))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.ii = [], this.ed(null)
      }
      startNext(XX) {
        if (0 === this.queue.length || this.isBusy()) return;
        const RX = this.queue.shift();
        this.token++;
        const CX = {
          token: this.token,
          day: RX.dailyRewardDay,
          coins: RX.dailyRewardCoins,
          items: RX.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: RX.dailyRewardDay === ZX ? 24 : 14
        };
        this.playing = {
          view: CX,
          startedAt: XX,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.ed(CX), this.onStarted(CX)
      }
      finish() {
        this.ii.shift(), this.playing = null, this.holdQuestPopups(!1), this.ed(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(XX) {
        if (this.queue.length > 0 || 0 === this.ii.length) return;
        const RX = this.ii.length;
        this.ii = this.ii.filter((RX => XX - RX.receivedAt < 6e4)), this.ii.length !== RX && this.onHeldCoinsChanged()
      }
    }

    function zC(XX, RX) {
      return 450 + 715 * XX / (RX - 1)
    }

    function WC(XX, RX) {
      return zC(XX, RX) + 650
    }
    const ZC = "skyblockMailboxView";
    class JC {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.ed = XX, this.isBusy = RX, this.onStarted = CX, this.now = fX, this.waiting = [], this.playing = null, this.token = 0, this.itemName = XX => XX
      }
      getSnapshot() {
        var XX, RX;
        return null !== (XX = null === (RX = this.playing) || void 0 === RX ? void 0 : RX.view) && void 0 !== XX ? XX : null
      }
      setItemName(XX) {
        this.itemName = XX
      }
      ld(XX) {
        this.waiting.push(...XX.mailLetters), this.Id()
      }
      Id() {
        const XX = this.now();
        null !== this.playing && XX - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.ed(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(XX)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.ed(null)
      }
      start(XX) {
        const RX = this.waiting.slice(0, 3);
        this.token++;
        const CX = {
          token: this.token,
          letters: RX.map((XX => this.toView(XX))),
          more: this.waiting.length - RX.length,
          durationMs: 4500 + 700 * RX.length
        };
        this.waiting = [], this.playing = {
          view: CX,
          startedAt: XX
        }, this.ed(CX), this.onStarted(CX)
      }
      toView(XX) {
        return {
          coins: XX.mailCoins,
          items: XX.mailItems.map((XX => {
            var RX;
            return {
              itemName: XX.mailItemName,
              amount: XX.mailItemAmount,
              label: null !== (RX = XX.mailItemLabel) && void 0 !== RX ? RX : this.itemName(XX.mailItemName)
            }
          })),
          reasonKey: XX.mailReasonKey,
          reasonParams: XX.mailReasonParams
        }
      }
    }
    const pC = "skyblockQuestGraphView",
      BC = "skyblockDevQuestJump";

    function VC(XX) {
      if (0 === XX.length) return "";
      const RX = [`M ${XX[0].x} ${XX[0].y}`];
      for (let fX = 1; fX < XX.length - 1; fX++) {
        const CX = XX[fX + 1];
        RX.push(`Q ${XX[fX].x} ${XX[fX].y} ${(XX[fX].x+CX.x)/2} ${(XX[fX].y+CX.y)/2}`)
      }
      const CX = XX[XX.length - 1];
      return RX.push(`L ${CX.x} ${CX.y}`), RX.join(" ")
    }

    function MC(XX, RX) {
      return XX < RX ? `${XX}|${RX}` : `${RX}|${XX}`
    }
    class UC extends iX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(XX, CX, fX), this.translate = RX, this.requestJump = aX, this.requestArrive = nX, this.storage = AX, this.now = oX, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = XX => {
          XX !== this.hoveredId && (this.hoveredId = XX, this.emit())
        }, this.jump = XX => {
          this.close(), this.requestJump(XX)
        }
      }
      ld(XX) {
        if (!this.vG)
          if ("graph" !== XX.kind) {
            if ("jumping" === XX.kind) {
              const RX = {
                questId: XX.graphQuestId,
                variation: XX.graphVariation,
                completes: XX.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(BC, RX)
            }
          } else {
            const RX = ++this.graphCount;
            CX.e(141).then((() => CX(7367))).then((CX => {
              let {
                default: fX
              } = CX;
              this.vG || RX !== this.graphCount || (this.layout = function(XX, RX, CX) {
                var fX, aX;
                const nX = new XX.graphlib.Graph;
                nX.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), nX.setDefaultEdgeLabel((() => ({})));
                const AX = new Set;
                for (const cX of RX) AX.add(cX.graphQuestId), nX.setNode(cX.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const oX = CX.filter((XX => AX.has(XX.graphFromId) && AX.has(XX.graphToId) && XX.graphFromId !== XX.graphToId)),
                  iX = new Map;
                for (const cX of [...oX].sort(((XX, RX) => Number("awaits" === XX.graphEdgeKind) - Number("awaits" === RX.graphEdgeKind)))) {
                  const XX = MC(cX.graphFromId, cX.graphToId);
                  iX.has(XX) || (iX.set(XX, cX), nX.setEdge(cX.graphFromId, cX.graphToId))
                }
                XX.layout(nX);
                const LX = nX.graph();
                return {
                  width: Math.ceil(null !== (fX = LX.width) && void 0 !== fX ? fX : 0),
                  height: Math.ceil(null !== (aX = LX.height) && void 0 !== aX ? aX : 0),
                  nodes: RX.map((XX => {
                    var RX, CX;
                    const fX = nX.node(XX.graphQuestId);
                    return {
                      node: XX,
                      left: (null !== (RX = fX.x) && void 0 !== RX ? RX : 0) - 95,
                      top: (null !== (CX = fX.y) && void 0 !== CX ? CX : 0) - 26
                    }
                  })),
                  edges: oX.map((XX => {
                    var RX;
                    const CX = iX.get(MC(XX.graphFromId, XX.graphToId)),
                      fX = null !== (RX = nX.edge(CX.graphFromId, CX.graphToId).points) && void 0 !== RX ? RX : [];
                    return {
                      edge: XX,
                      key: `${XX.graphFromId}|${XX.graphToId}|${XX.graphEdgeKind}`,
                      path: VC(CX.graphFromId === XX.graphFromId ? fX : [...fX].reverse())
                    }
                  })),
                  plans: new Map(RX.map((XX => [XX.graphQuestId, new Set([XX.graphQuestId, ...XX.graphPlanIds])])))
                }
              }(fX, XX.graphNodes, XX.graphEdges), this.show())
            })).catch((XX => {
              console.error("The quest graph could not be laid out", XX)
            }))
          }
      }
      resumeJump(XX) {
        const RX = this.storage.getItem(BC);
        this.storage.removeItem(BC), null === RX || RX.variation !== XX || this.now() - RX.departedAt > 6e4 || this.requestArrive(RX.questId, RX.completes)
      }
      setTranslator(XX) {
        this.translate = XX, this.emit()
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
        var XX, RX;
        return null !== (XX = null === this.hoveredId || null === (RX = this.layout) || void 0 === RX ? void 0 : RX.plans.get(this.hoveredId)) && void 0 !== XX ? XX : new Set
      }
      buildSnapshot() {
        const XX = this.layout;
        if (null === XX) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const RX = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: XX.width,
          height: XX.height,
          nodes: XX.nodes.map((XX => {
            let {
              node: CX,
              left: fX,
              top: aX
            } = XX;
            return {
              id: CX.graphQuestId,
              name: this.translate(CX.graphNameKey),
              detail: null === CX.graphGiverName ? CX.graphZoneId : `${CX.graphGiverName} \xb7 ${CX.graphZoneId}`,
              state: CX.graphState,
              left: fX,
              top: aX,
              inPlan: RX.has(CX.graphQuestId),
              hovered: CX.graphQuestId === this.hoveredId
            }
          })),
          edges: XX.edges.map((XX => {
            let {
              edge: CX,
              key: fX,
              path: aX
            } = XX;
            return {
              key: fX,
              kind: CX.graphEdgeKind,
              path: aX,
              inPlan: RX.has(CX.graphFromId) && RX.has(CX.graphToId)
            }
          })),
          planning: RX.size > 0
        }
      }
    }
    var FC = CX(38507);
    const xC = 250,
      yC = 2150,
      kC = -2.8,
      mC = 2.2,
      vC = -27,
      KC = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      qC = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      lC = Math.round(50 + 1e3 * (qC.delay + qC.period / 2)),
      YC = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      DC = Array.from({
        length: 26
      }, ((XX, RX) => {
        const CX = 2.39996 * RX,
          fX = .5 + .618034 * RX % 1 * .23,
          aX = RX % 3 !== 2;
        return {
          rune: aX ? YC[7 * RX % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(CX)*fX).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(CX)*fX).toFixed(3)})`,
            "--spin": 40 * (RX % 5 - 2) + "deg",
            "--size": (aX ? 1 + RX % 4 * .2 : .3 + RX % 2 * .15) + "rem",
            "--duration": `${(1.8+7*RX%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*RX%3).toFixed(2)}s`
          }
        }
      }));

    function IC(XX, RX) {
      return Array.from({
        length: 30 + 3 * XX + (RX ? 10 : 0)
      }, ((XX, RX) => {
        const CX = RX < 4,
          fX = CX ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          aX = CX ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          nX = CX ? 2.2 : .6 + Math.random(),
          AX = CX ? .3 : Math.random() < .5 ? .16 : .24,
          oX = CX ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": fX,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${aX.toFixed(2)}rem`,
          "--length": `${nX.toFixed(2)}rem`,
          "--width": `${AX}rem`,
          "--duration": `${Math.round(oX)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function wC(XX) {
      let {
        zeta: RX,
        period: CX
      } = XX;
      const fX = 2 * Math.PI / CX;
      return {
        w: fX,
        decay: RX * fX / Math.sqrt(1 - RX * RX)
      }
    }
    let HC = !1;

    function sC() {
      if (HC) return;
      HC = !0;
      const XX = document.createElement("style");
      XX.textContent = function() {
        const XX = wC(KC),
          RX = wC(qC),
          CX = RX => Math.exp(-XX.decay * RX) * Math.sin(XX.w * RX),
          fX = CX(Math.atan(XX.w / XX.decay) / XX.w),
          aX = .25,
          nX = 2.15,
          AX = Math.round(215),
          oX = [];
        for (let iX = 0; iX <= AX; iX++) {
          const XX = iX / AX * nX;
          let LX = Math.sin(Math.min(XX, aX) / aX * Math.PI / 2) ** 2,
            cX = 0,
            dX = 1,
            hX = 1 - .2 * LX,
            PX = 1;
          if (XX >= aX) {
            const AX = XX - aX,
              oX = Math.max(0, AX - .05);
            LX = Math.exp(-oX / .05), cX = CX(oX + KC.lead * (1 - Math.exp(-oX / KC.rush))) / fX;
            const iX = oX - qC.delay,
              GX = iX <= 0 ? 0 : 1 - Math.exp(-RX.decay * iX) * (Math.cos(RX.w * iX) + RX.decay / RX.w * Math.sin(RX.w * iX)),
              NX = Math.max(0, (XX - 1.77) / (nX - 1.77));
            dX = (1 + (qC.to - 1) * GX) * (1 + .08 * NX), hX = 1.1 + 1.5 * Math.exp(-AX / .07) + .3 * Math.exp(-(((1e3 * AX - lC) / 100) ** 2)) + .8 * NX, PX = 1 - NX ** 1.5
          }
          const GX = .15 * LX + kC * cX,
            NX = -.1 * LX + mC * cX,
            eX = 3 * LX + vC * cX;
          oX.push(`${(iX/AX*100).toFixed(3)}% { opacity: ${PX.toFixed(3)}; transform: translate(${GX.toFixed(3)}rem, ${NX.toFixed(3)}rem) rotate(${eX.toFixed(2)}deg) scale(${dX.toFixed(3)}); filter: brightness(${hX.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${oX.join(" ")} }`
      }(), document.head.append(XX)
    }
    const OC = "skyblockForgeView",
      gC = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class EC extends iX {
      constructor(XX, RX, CX, fX, aX) {
        super(XX, CX, fX), this.translate = RX, this.requestForge = aX, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (XX, RX) => {
          var CX, fX;
          null !== this.forging || (null !== (CX = this.owned[(0, FC.s)(RX, XX)]) && void 0 !== CX ? CX : 0) <= 0 || (this.selected[XX] = this.selected[XX] === RX ? null : RX, this.status = null, null === (fX = this.onPartSelected) || void 0 === fX || fX.call(this), this.emit())
        }, this.forge = XX => {
          var RX, CX;
          const fX = this.selectedParts();
          if (null === fX || this.isPending() || !this.open) return;
          const aX = (0, FC.r)(fX);
          if (null === aX || aX.coalCost > this.coal) return;
          const nX = this.preview(aX),
            AX = null !== (RX = null === (CX = this.onForgeStarted) || void 0 === CX ? void 0 : CX.call(this, nX.tier, nX.named, XX)) && void 0 !== RX ? RX : () => {};
          if (this.dropArrival(), XX) {
            const XX = {
              id: ++this.forgeId,
              preview: nX,
              timers: [],
              stopSounds: AX,
              landed: !1,
              reply: null
            };
            XX.timers.push(setTimeout((() => {
              XX.landed = !0, null !== XX.reply && (this.apply(XX.reply), XX.reply = null, this.emit())
            }), xC), setTimeout((() => {
              this.finishForge(XX)
            }), yC)), this.forging = XX
          }
          this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestForge(fX)
        }, this.snapshot = this.buildSnapshot()
      }
      ld(XX) {
        var RX;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === XX.forgeMessageKind) return this.dropForge(), this.apply(XX), this.status = null, this.show(), void(null === (RX = this.onOpened) || void 0 === RX || RX.call(this));
        const CX = this.forging;
        if (null !== CX && null !== XX.forgeRefusalKey) this.dropForge();
        else if (null !== CX && !CX.landed) return void(CX.reply = XX);
        this.apply(XX), this.emit()
      }
      apply(XX) {
        if (this.owned = XX.forgeOwnedParts, this.coal = XX.forgeCoalOwned, this.keepSelectionOwned("open" === XX.forgeMessageKind), null !== XX.forgeForgedSwordId) {
          var RX;
          const CX = (0, FC.r)(XX.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (RX = null === CX || void 0 === CX ? void 0 : CX.displayName) && void 0 !== RX ? RX : ""
            }
          }
        } else null !== XX.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: XX.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(XX) {
        this.translate = XX, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(XX) {
        var RX;
        this.forging = null;
        const CX = this.selectedParts(),
          fX = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: XX.id,
          sameSword: null !== CX && (null === (RX = (0, FC.r)(CX)) || void 0 === RX ? void 0 : RX.displayName) === XX.preview.name,
          timer: fX
        }, this.emit()
      }
      dropForge() {
        const XX = this.forging;
        if (null !== XX) {
          this.forging = null;
          for (const RX of XX.timers) clearTimeout(RX);
          XX.stopSounds(), null !== XX.reply && this.apply(XX.reply)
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
        var XX, RX, CX;
        const fX = this.selectedParts(),
          aX = null === fX ? null : (0, FC.r)(fX),
          nX = null !== (XX = null === (RX = this.forging) || void 0 === RX ? void 0 : RX.preview) && void 0 !== XX ? XX : null === aX ? null : this.preview(aX);
        return {
          enabled: this.received,
          open: this.open,
          slots: FC.o.map((XX => ({
            kind: XX,
            label: this.translate(gC[XX]),
            parts: this.partsFor(XX)
          }))),
          coalOwned: this.coal,
          preview: nX,
          unformedSword: FC.m[null !== (CX = this.selected.Blade) && void 0 !== CX ? CX : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((XX => XX > 0)),
          canForge: null !== nX && !nX.coalShort && !this.isPending(),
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
      preview(XX) {
        return {
          name: XX.displayName,
          lore: XX.lore,
          baseSword: XX.baseSword,
          enchantmentTier: XX.enchantmentTier,
          tier: Number(XX.enchantmentTier.slice(-1)),
          named: XX.named,
          stats: this.stats(XX),
          effects: XX.effects,
          coalCost: XX.coalCost,
          coalShort: null === this.forging && XX.coalCost > this.coal
        }
      }
      partsFor(XX) {
        const RX = [];
        for (const fX of FC.i) {
          var CX;
          const aX = (0, FC.s)(fX, XX),
            nX = null !== (CX = this.owned[aX]) && void 0 !== CX ? CX : 0;
          nX > 0 && RX.push({
            material: fX,
            itemName: aX,
            owned: nX,
            selected: this.selected[XX] === fX,
            placeholder: !1
          })
        }
        if (0 === RX.length) {
          const CX = FC.i[0];
          RX.push({
            material: CX,
            itemName: (0, FC.s)(CX, XX),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return RX
      }
      stats(XX) {
        const RX = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${XX.powerMultiplier.toFixed(2)}`,
          better: XX.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${XX.damageMultiplier.toFixed(2)}`,
          better: XX.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/XX.cooldownMultiplier).toFixed(2)}`,
          better: XX.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${XX.knockbackMultiplier.toFixed(2)}`,
          better: XX.knockbackMultiplier > 1
        }];
        return XX.reachBonus > 0 && RX.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${XX.reachBonus.toFixed(1)}`,
          better: !0
        }), XX.damageReduction > 0 && RX.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*XX.damageReduction)}%`,
          better: !0
        }), RX
      }
      selectedParts() {
        const {
          Blade: XX,
          Guard: RX,
          Handle: CX
        } = this.selected;
        return null === XX || null === RX || null === CX ? null : {
          blade: XX,
          guard: RX,
          handle: CX
        }
      }
      keepSelectionOwned(XX) {
        for (const CX of FC.o) {
          var RX;
          const fX = this.selected[CX];
          if (null !== fX && (null !== (RX = this.owned[(0, FC.s)(fX, CX)]) && void 0 !== RX ? RX : 0) > 0) continue;
          if (!XX) {
            this.selected[CX] = null;
            continue
          }
          const aX = [...FC.i].reverse().find((XX => {
            var RX;
            return (null !== (RX = this.owned[(0, FC.s)(XX, CX)]) && void 0 !== RX ? RX : 0) > 0
          }));
          this.selected[CX] = null !== aX && void 0 !== aX ? aX : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), null !== this.pacing && (clearTimeout(this.pacing), this.pacing = null), super.dispose()
      }
    }
    const tC = "skyblockSmugglerView",
      rC = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Xf extends iX {
      constructor(XX, RX, CX, fX, aX) {
        super(XX, CX, fX), this.translate = RX, this.requestBuy = aX, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = XX => XX, this.onBought = null, this.buy = XX => {
          const RX = this.deals[XX];
          void 0 !== RX && !this.isPending() && this.open && !this.soldOut.has(XX) && this.canAfford(RX) && (this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestBuy(this.day, XX))
        }, this.snapshot = this.buildSnapshot()
      }
      ld(XX) {
        if (this.received = !0, this.day = XX.smugglerDay, this.deals = XX.smugglerDeals, this.rivets = XX.smugglerRivetsOwned, this.crests = XX.smugglerCrestsOwned, this.soldOut = new Set(XX.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + XX.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === XX.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = XX.smugglerBoughtSlot, null !== XX.smugglerBoughtSlot) {
          var RX, CX;
          const fX = this.deals[XX.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === fX ? "" : this.dealName(fX),
              amount: String(null !== (RX = null === fX || void 0 === fX ? void 0 : fX.smugglerDealAmount) && void 0 !== RX ? RX : 0)
            }
          }, this.boughtCount++, null === (CX = this.onBought) || void 0 === CX || CX.call(this)
        } else null !== XX.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: XX.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(XX, RX, CX) {
        this.translate = XX, void 0 !== CX && (this.itemName = CX), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(XX) {
        if (null !== XX.smugglerDealUniqueName) return XX.smugglerDealUniqueName;
        const RX = rC[XX.smugglerDealItem];
        return void 0 === RX ? this.itemName(XX.smugglerDealItem) : this.translate(RX)
      }
      canAfford(XX) {
        return XX.smugglerDealRivets <= this.rivets && XX.smugglerDealCrests <= this.crests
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
          deals: this.deals.map(((XX, RX) => ({
            slot: RX,
            itemName: XX.smugglerDealItem,
            displayName: this.dealName(XX),
            enchantmentTier: XX.smugglerDealEnchantmentTier,
            amount: XX.smugglerDealAmount,
            rivets: XX.smugglerDealRivets,
            crests: XX.smugglerDealCrests,
            soldOut: this.soldOut.has(RX),
            justBought: this.boughtSlot === RX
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
    const Rf = "skyblockPassageView",
      Cf = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function ff(XX, RX) {
      return XX(Cf[RX])
    }

    function af(XX, RX, CX, fX) {
      const aX = Math.ceil((CX - fX) / 864e5),
        nX = ff(XX, RX);
      return aX > 1 ? XX("skyblockGame:passageNextDays", {
        phase: nX,
        days: String(aX)
      }) : XX("skyblockGame:passageNextSoon", {
        phase: nX
      })
    }
    class nf extends iX {
      constructor(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(XX, CX, fX), this.translate = RX, this.now = aX, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = XX => XX, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      ld(XX) {
        this.message = XX, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(XX, RX, CX) {
        this.translate = XX, void 0 !== CX && (this.itemName = CX), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(XX) {
        return {
          itemName: XX.passageFish,
          displayName: this.itemName(XX.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(XX.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const XX = this.message;
        return null === XX ? {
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
          phase: XX.passagePhase,
          phaseName: ff(this.translate, XX.passagePhase),
          visitors: XX.passageVisitors.map((XX => this.describe(XX))),
          resting: this.describe(XX.passageResting),
          nextPhase: XX.passageNextPhase,
          next: af(this.translate, XX.passageNextPhase, XX.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    var Af = CX(40117);
    const of = "skyblockKeepersChairView";
    class Lf extends iX {
      constructor(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : new Af.e;
        super(XX, CX, fX), this.translate = RX, this.requestAim = aX, this.now = nX, this.pacer = AX, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.unsubscribePacer = void 0, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = XX => XX, this.aim = XX => {
          !this.awaitingReply && this.open && this.atChair && XX !== this.favoured && (null === XX || this.islands.some((RX => RX.keepersChairIslandId === XX && RX.keepersChairIslandRelit))) && this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestAim(null !== XX && void 0 !== XX ? XX : "none"))
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = AX.subscribe((() => {
          this.emit()
        }))
      }
      ld(XX) {
        var RX, CX;
        this.received = !0;
        const fX = this.favoured,
          aX = this.atChair;
        var nX;
        return this.islands = XX.keepersChairIslands, this.favoured = XX.keepersChairFavoured, this.passage = null !== (RX = XX.keepersChairPassage) && void 0 !== RX ? RX : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (CX = XX.keepersChairAtChair) || void 0 === CX || CX, "place" === XX.keepersChairMessageKind ? (!aX && this.atChair && "refused" === (null === (nX = this.status) || void 0 === nX ? void 0 : nX.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === XX.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== XX.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: XX.keepersChairRefusalKey,
          island: null
        } : this.favoured !== fX && (this.status = null === this.favoured ? {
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
      receivePassage(XX) {
        this.received && (this.passage = XX, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(XX, RX, CX) {
        this.translate = XX, void 0 !== CX && (this.itemName = CX), this.emit()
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
      islandName(XX) {
        const RX = this.islands.find((RX => RX.keepersChairIslandId === XX));
        return void 0 === RX ? XX : this.translate(RX.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const XX = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          RX = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((XX => {
            const RX = XX.keepersChairFeaturedFish;
            return {
              id: XX.keepersChairIslandId,
              name: this.translate(XX.keepersChairIslandNameKey),
              relit: XX.keepersChairIslandRelit,
              featuredFish: null === RX ? null : {
                itemName: RX,
                displayName: this.itemName(RX)
              },
              favoured: XX.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.isPending(),
          status: null === XX ? null : {
            tone: XX.tone,
            text: this.translate(XX.key, null === XX.island ? void 0 : {
              island: this.islandName(XX.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === RX ? null : {
            phase: RX.keepersChairPassagePhase,
            phaseName: ff(this.translate, RX.keepersChairPassagePhase),
            nextPhase: RX.keepersChairPassageNextPhase,
            next: af(this.translate, RX.keepersChairPassageNextPhase, RX.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const df = "skyblockReachLogView",
      hf = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Pf = "Caught Fish",
      Gf = [1, 2, 4];

    function Nf(XX, RX) {
      return XX.map((XX => ({
        ...XX,
        reachLogPageFish: XX.reachLogPageFish.map((XX => ({
          ...XX,
          reachLogFishFresh: RX(XX)
        })))
      })))
    }
    class ef extends iX {
      constructor(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : new Af.e;
        super(XX, CX, fX), this.translate = RX, this.requestOpen = aX, this.pacer = nX, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.unsubscribePacer = void 0, this.itemName = XX => XX, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestOpen()))
        }, this.selectPage = XX => {
          this.pages.some((RX => RX.reachLogIslandId === XX)) && (this.selected = XX, this.emit())
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = nX.subscribe((() => {
          this.emit()
        }))
      }
      ld(XX) {
        if (this.received = !0, "status" === XX.reachLogMessageKind) return !0 === XX.reachLogNews && this.markNews(), this.serverFresh = XX.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const RX = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== XX.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Nf(XX.reachLogPages, (XX => XX.reachLogFishFresh || this.heldFresh.has(XX.reachLogFishItem))), this.letGoShown = XX.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, RX) this.showPages();
          else {
            for (const XX of this.pages)
              for (const RX of XX.reachLogPageFish) RX.reachLogFishFresh && this.heldFresh.add(RX.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(XX, RX, CX) {
        this.translate = XX, this.pageViews = null, void 0 !== CX && (this.itemName = CX), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Nf(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var XX, RX, CX, fX;
        const aX = this.pages.find((XX => XX.reachLogPageFish.some((XX => XX.reachLogFishFresh))));
        if (void 0 !== aX) return aX.reachLogIslandId;
        if (null !== this.selected && this.pages.some((XX => XX.reachLogIslandId === this.selected))) return this.selected;
        return null !== (XX = null !== (RX = null === (CX = this.pages.filter((XX => XX.reachLogIslandAwake)).at(-1)) || void 0 === CX ? void 0 : CX.reachLogIslandId) && void 0 !== RX ? RX : null === (fX = this.pages[0]) || void 0 === fX ? void 0 : fX.reachLogIslandId) && void 0 !== XX ? XX : null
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
        return this.pages.map((XX => {
          var RX;
          return {
            id: XX.reachLogIslandId,
            name: this.translate(XX.reachLogIslandNameKey),
            awake: XX.reachLogIslandAwake,
            gold: XX.reachLogPageGold,
            caught: XX.reachLogPageFish.filter((XX => XX.reachLogFishCaught && !XX.reachLogFishVisitor)).length,
            total: XX.reachLogPageFish.filter((XX => !XX.reachLogFishVisitor)).length,
            fish: XX.reachLogPageFish.map((XX => {
              const RX = XX.reachLogFishBestKg;
              return {
                itemName: XX.reachLogFishItem,
                name: XX.reachLogFishCaught ? this.itemName(XX.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: XX.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / XX.reachLogFishChance))
                }),
                best: XX.reachLogFishCaught ? null === RX ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: RX.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: XX.reachLogFishMarks,
                ribbons: Gf.map((RX => 0 !== (XX.reachLogFishRibbons & RX))),
                glimmer: 0 !== (8 & XX.reachLogFishRibbons),
                halo: 0 !== (32 & XX.reachLogFishRibbons),
                fresh: XX.reachLogFishFresh,
                visitor: XX.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (RX = XX.reachLogPageReturner) && void 0 !== RX ? RX : null)
          }
        }))
      }
      buildReturner(XX) {
        return null === XX ? null : {
          itemName: XX.reachLogReturnerFishItem,
          line: this.translate(XX.reachLogReturnerLineKey, {
            name: this.translate(XX.reachLogReturnerNameKey),
            trinket: this.translate(XX.reachLogReturnerTrinketKey)
          }),
          back: XX.reachLogReturnerBack
        }
      }
      receivePassagePhase(XX) {
        null !== this.passagePhase && this.passagePhase !== XX && (this.pagesCurrent = !1), this.passagePhase = XX
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const bf = "skyblockLampLightView";
    class Qf {
      constructor(XX, RX, CX, fX) {
        this.ed = XX, this.translate = RX, this.requestCommand = CX, this.pacer = fX, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.awaitingTag = null, this.awaitingOff = !1, this.offQueued = !1, this.offTag = null, this.lastTag = 0, this.replyTimeout = null, this.offTimeout = null, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.vG = !1, this.unsubscribePacer = void 0, this.removePriority = void 0, this.getSnapshot = () => this.snapshot, this.setRelease = XX => {
          XX ? this.send("release on") : this.awaitingOff || (this.awaitingOff = !0, this.offQueued = !0, this.sendQueuedOff(), this.emit())
        }, this.buy = XX => {
          this.send(`buy ${XX}`)
        }, this.socket = XX => {
          this.send(`socket ${null!==XX&&void 0!==XX?XX:FX}`)
        }, this.wearTint = XX => {
          this.send(`tint ${null!==XX&&void 0!==XX?XX:FX}`)
        }, this.setSituation = XX => {
          this.situation = XX, this.emit()
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = fX.subscribe((() => {
          this.sendQueuedOff(), this.emit()
        })), this.removePriority = fX.addPriority({
          waiting: () => this.offQueued,
          flush: () => {
            this.sendQueuedOff()
          }
        })
      }
      ld(XX) {
        if (this.message = XX, null !== XX.lampLightShop && (this.shop = XX.lampLightShop), "open" === XX.lampLightKind && (this.refusalKey = null), "reply" === XX.lampLightKind) {
          var RX;
          const aX = null !== (RX = XX.lampLightReplyTag) && void 0 !== RX ? RX : null,
            nX = null !== aX && aX === this.offTag;
          var CX, fX;
          if (nX ? this.settleOff() : null !== aX && aX !== this.awaitingTag || this.settleReply(), this.refusalKey = XX.lampLightRefusalKey, null !== XX.lampLightBought && !nX) this.sparkle = {
            id: XX.lampLightBought,
            count: (null !== (CX = null === (fX = this.sparkle) || void 0 === fX ? void 0 : fX.count) && void 0 !== CX ? CX : 0) + 1
          }
        }
        XX.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === XX.lampLightKind && (this.lastGained = XX.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(XX) {
        XX !== this.atChair && (this.atChair = XX, XX && (this.refusalKey = null), this.emit())
      }
      setTranslator(XX, RX) {
        this.translate = XX, this.locale = null !== RX && void 0 !== RX ? RX : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.clearReplyTimeout(), this.settleOff(), this.unsubscribePacer(), this.removePriority(), this.message = null, this.shop = null, this.emit(), this.vG = !0
      }
      send(XX) {
        var RX;
        if (null !== this.awaitingTag || "ready" !== (null === (RX = this.message) || void 0 === RX ? void 0 : RX.lampLightStatus) || !this.atChair) return;
        if (this.sendQueuedOff(), this.offQueued || !this.pacer.tryStart()) return;
        const CX = this.nextTag();
        this.awaitingTag = CX, this.replyTimeout = setTimeout((() => {
          this.replyTimeout = null, this.awaitingTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-${XX} ${CX}`), this.emit()
      }
      sendQueuedOff() {
        if (!this.offQueued || !this.pacer.canSendPriority()) return;
        this.offQueued = !1;
        const XX = this.nextTag();
        this.offTag = XX, this.pacer.start(), this.offTimeout = setTimeout((() => {
          this.offTimeout = null, this.awaitingOff = !1, this.offTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-release off ${XX}`)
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
        this.vG || (this.snapshot = this.buildSnapshot(), this.ed(this.snapshot))
      }
      formatLight(XX) {
        return Math.floor(XX).toLocaleString(this.locale)
      }
      formatPercent(XX) {
        const RX = 100 * XX;
        return RX >= 10 ? Math.round(RX).toLocaleString(this.locale) : RX.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(XX, RX) {
        if ("bite" === XX) return this.translate("skyblockGame:lampLightBite", {
          seconds: (RX.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === XX) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(RX.lampLightRareChance)
        });
        if ("notice" === XX) return null === RX.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(RX.lampLightNoticeChance)
        });
        const CX = "meter" === XX ? RX.lampLightMeterCatches : RX.lampLightBloomCatches;
        return null === CX ? null : this.translate("meter" === XX ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(CX))
        })
      }
      oddsLines(XX, RX) {
        const CX = (XX, RX) => {
            var CX;
            return null !== (CX = {
              bite: RX.lampLightBiteMs,
              rare: RX.lampLightRareChance,
              meter: RX.lampLightMeterCatches,
              bloom: RX.lampLightBloomCatches,
              notice: RX.lampLightNoticeChance
            } [XX]) && void 0 !== CX ? CX : 0
          },
          fX = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          aX = [];
        for (const nX of ["bite", "rare", "meter", "bloom", "notice"]) {
          const AX = this.formatOdds(nX, XX),
            oX = this.formatOdds(nX, RX);
          if (null === AX || null === oX || "bite" !== nX && "rare" !== nX && AX === oX) continue;
          const iX = CX(nX, RX) - CX(nX, XX),
            LX = fX[nX] ? iX < 0 : iX > 0;
          aX.push({
            label: nX,
            before: AX,
            after: oX,
            tone: AX === oX ? "same" : LX ? "better" : "worse"
          })
        }
        return aX
      }
      charmView(XX, RX, CX) {
        const fX = XX.lampLightCharmId.charAt(0).toUpperCase() + XX.lampLightCharmId.slice(1),
          aX = "bloom" === this.situation;
        return {
          id: XX.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${fX}`),
          effect: this.translate(`skyblockGame:lampLightCharm${fX}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(XX.lampLightCharmCost)
          }),
          owned: XX.lampLightCharmOwned,
          affordable: CX >= XX.lampLightCharmCost,
          socketed: RX.lampLightSocketed === XX.lampLightCharmId,
          lines: this.oddsLines(aX ? RX.lampLightBareBloom : RX.lampLightBareOpen, aX ? XX.lampLightCharmBloom : XX.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var XX, RX, CX, fX;
        const aX = this.message,
          nX = "ready" === (null === aX || void 0 === aX ? void 0 : aX.lampLightStatus) ? this.shop : null,
          AX = null !== (XX = null === aX || void 0 === aX ? void 0 : aX.lampLightBalance) && void 0 !== XX ? XX : 0,
          oX = this.atChair,
          iX = "loading" === (null === aX || void 0 === aX ? void 0 : aX.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === aX || void 0 === aX ? void 0 : aX.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          LX = "ready" !== (null === aX || void 0 === aX ? void 0 : aX.lampLightStatus) || oX ? null !== (RX = this.refusalKey) && void 0 !== RX ? RX : iX : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== aX && "locked" !== aX.lampLightStatus,
          status: null !== (CX = null === aX || void 0 === aX ? void 0 : aX.lampLightStatus) && void 0 !== CX ? CX : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(AX)
          }),
          releasing: null !== (fX = null === aX || void 0 === aX ? void 0 : aX.lampLightReleasing) && void 0 !== fX && fX,
          gained: null === aX || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === aX || void 0 === aX ? void 0 : aX.lampLightStatus) && oX && !this.isPending(),
          situation: this.situation,
          shop: null === nX ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: nX.lampLightOddsRod,
              island: this.translate(nX.lampLightIslandNameKey)
            }),
            heldRod: null !== nX.lampLightHeldRod,
            charms: nX.lampLightCharms.map((XX => this.charmView(XX, nX, AX))),
            tints: nX.lampLightTints.map((XX => {
              const RX = XX.lampLightTintId,
                [CX, fX, aX] = XX.lampLightTintColour;
              return {
                id: RX,
                name: this.translate(`skyblockGame:lampLightTint${RX.charAt(0).toUpperCase()}${RX.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(XX.lampLightTintCost)
                }),
                owned: XX.lampLightTintOwned,
                affordable: AX >= XX.lampLightTintCost,
                wearing: nX.lampLightTint === RX,
                colour: `rgb(${CX}, ${fX}, ${aX})`
              }
            })),
            wearingIslandColours: null === nX.lampLightTint
          },
          notice: null === LX ? null : this.translate(LX),
          sparkle: this.sparkle
        }
      }
    }
    const Tf = "skyblockMagmawardView";
    class uf {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ed = XX, this.now = RX, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = qX.map((() => 0)), this.wornAt = qX.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      ld(XX) {
        var RX, CX;
        const fX = qX.map(((RX, CX) => !0 === XX.magmawardPiecesWorn[CX]));
        if (!fX.includes(!0)) return this.snapshot = null, void this.ed(null);
        const aX = this.now(),
          nX = this.snapshot;
        null === nX && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const AX = XX.magmawardFuelCarried,
          oX = !fX.includes(!1);
        let iX = null !== (RX = null === nX || void 0 === nX ? void 0 : nX.pulse) && void 0 !== RX ? RX : null,
          LX = null !== (CX = null === nX || void 0 === nX ? void 0 : nX.flare) && void 0 !== CX ? CX : null;
        XX.magmawardFuelBurned ? (iX = "burn", LX = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = aX, this.flareAt = aX) : null !== nX && AX > nX.fuel && (iX = "gain", this.pulseToken++, this.pulseAt = aX), oX && null !== nX && !nX.fullSet && (LX = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = aX, this.setLitAt = aX);
        const cX = qX.map(((XX, RX) => (fX[RX] && null !== nX && !nX.pieces[RX].worn && (this.wornTokens[RX]++, this.wornAt[RX] = aX), {
          itemName: XX,
          worn: fX[RX],
          wornToken: this.wornTokens[RX],
          justWorn: fX[RX] && this.isPlaying(this.wornAt[RX], aX)
        })));
        this.snapshot = {
          pieces: cX,
          wornCount: fX.filter(Boolean).length,
          fullSet: oX,
          fuel: AX,
          fuelState: AX <= 0 ? "empty" : AX <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, aX) ? iX : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, aX) ? LX : null,
          flareToken: this.flareToken,
          setLit: oX && this.isPlaying(this.setLitAt, aX),
          setLitToken: this.setLitToken
        }, this.ed(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ed(null)
      }
      isPlaying(XX, RX) {
        return RX - XX < 1200
      }
    }
    const jf = "skyblockGlowtideView";
    class Sf {
      constructor(XX) {
        this.ed = XX, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = XX => {
          this.arrow = XX, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      ld(XX) {
        this.bloom = XX.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.ed(null))
      }
      afterRender(XX, RX) {
        const CX = this.bloom;
        if (null === CX || null === XX) return;
        const fX = CX.glowtideBloomX - XX[0],
          aX = CX.glowtideBloomZ - XX[2],
          nX = Math.hypot(fX, aX),
          AX = this.snapshot,
          oX = null !== AX && void 0 !== AX && AX.inRange ? 1 : 0,
          iX = nX <= 12.5 + oX && XX[1] - CX.glowtideBloomY <= 10 + oX;
        !iX || null !== AX && void 0 !== AX && AX.inRange || this.inRangeToken++;
        const LX = {
          colour: CX.glowtideBloomColour,
          inRange: iX,
          distance: Math.round(nX),
          inRangeToken: this.inRangeToken
        };
        (null === AX || LX.colour !== AX.colour || LX.inRange !== AX.inRange || !iX && LX.distance !== AX.distance) && (this.snapshot = LX, this.ed(LX));
        const cX = dX.e.computeShortestRotation(RX, (0, dX.Wb)([fX, 0, aX]));
        null === this.arrow || Math.abs(cX - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${cX}rad)`, this.arrowTurn = cX)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.ed(null)
      }
    }
    const zf = "skyblockGlowMeterView";
    class Wf {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ed = XX, this.now = RX, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      ld(XX) {
        const RX = this.now(),
          {
            glowMeterFill: CX,
            glowMeterCapacity: fX
          } = XX,
          aX = CX >= fX,
          nX = this.snapshot;
        null !== nX && (aX && !nX.full && (this.fullToken++, this.fullAt = RX), nX.full && !aX ? (this.burstToken++, this.burstAt = RX) : CX > nX.fill && (this.gainToken++, this.gainAt = RX)), this.snapshot = {
          fill: CX,
          dh: fX,
          ratio: Math.min(1, Math.max(0, CX / fX)),
          full: aX,
          rares: XX.glowMeterRares,
          ready: aX && this.isPlaying(this.fullAt, RX),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, RX),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, RX),
          gainToken: this.gainToken
        }, this.ed(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ed(null)
      }
      isPlaying(XX, RX) {
        return RX - XX < 2e3
      }
    }
    const Zf = "skyblockHushWaitView";
    class Jf {
      constructor(XX) {
        this.ed = XX, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      ld(XX) {
        let {
          hushWaitMs: RX,
          hushWaitTotalMs: CX,
          hushWaitLines: fX
        } = XX;
        if (this.clearTimers(), this.token++, 0 === fX.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (RX <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: fX[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const aX = Math.max(null !== CX && void 0 !== CX ? CX : RX, RX),
          nX = aX - RX,
          AX = XX => aX * XX / fX.length,
          oX = XX => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: aX,
              elapsedMs: nX,
              line: fX[XX],
              lineIndex: XX
            })
          };
        let iX = 0;
        for (; iX + 1 < fX.length && AX(iX + 1) <= nX;) iX++;
        oX(iX);
        for (let LX = iX + 1; LX < fX.length; LX++) this.later(AX(LX) - nX, (() => {
          oX(LX)
        }));
        this.later(RX, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(XX) {
        this.snapshot = XX, this.ed(XX)
      }
      later(XX, RX) {
        this.timers.push(setTimeout(RX, XX))
      }
      clearTimers() {
        for (const XX of this.timers) clearTimeout(XX);
        this.timers = []
      }
    }
    const pf = "skyblockTideChartsView",
      Bf = 36e5,
      Vf = 864e5;

    function Mf(XX, RX, CX) {
      const [fX, aX, nX, AX] = XX.tideChartArea, oX = Math.floor(RX), iX = Math.floor(CX);
      return oX >= fX && oX <= nX && iX >= aX && iX <= AX
    }

    function Uf(XX, RX, CX) {
      const [fX, aX, nX, AX] = XX.tideChartWater;
      return function(XX, RX, CX, fX, aX, nX) {
        const AX = 4 - lX(Math.floor(aX) - (XX - CX), CX);
        return 5 * lX(Math.floor(nX) - (RX - fX), fX) + AX
      }(fX, aX, nX, AX, RX, CX)
    }

    function Ff(XX, RX, CX) {
      const fX = XX.tideCharts;
      for (let aX = 0; aX < fX.length; aX++)
        if (Mf(fX[aX], RX, CX)) return fX[aX];
      return null
    }

    function xf(XX, RX, CX) {
      const fX = Math.max(0, RX - CX);
      return fX > Vf ? XX("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(fX / Vf))
      }) : fX > Bf ? XX("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(fX / Bf))
      }) : XX("skyblockGame:tideChartsTurnSoon")
    }
    class yf extends iX {
      constructor(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(XX, CX, fX), this.translate = RX, this.now = aX, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.UP = XX => {
          this.picked = XX, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ld(XX) {
        const RX = this.message;
        if (null !== RX)
          for (const fX of XX.tideCharts) {
            var CX;
            const XX = RX.tideCharts.find((XX => XX.tideChartIsland === fX.tideChartIsland)),
              aX = fX.tideChartLit & ~(null !== (CX = null === XX || void 0 === XX ? void 0 : XX.tideChartLit) && void 0 !== CX ? CX : 0);
            void 0 !== XX && 0 !== aX && (this.pulse = {
              island: fX.tideChartIsland,
              cells: aX,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = XX, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(XX, RX) {
        var CX;
        const fX = null === this.message || Number.isNaN(XX) ? null : Ff(this.message, XX, RX),
          aX = null !== (CX = null === fX || void 0 === fX ? void 0 : fX.tideChartIsland) && void 0 !== CX ? CX : null,
          nX = null === fX ? -1 : function(XX, RX, CX) {
            const [fX, aX, nX, AX] = XX.tideChartWater;
            return function(XX, RX, CX, fX, aX, nX, AX) {
              return ((aX - XX) / (CX + AX)) ** 2 + ((nX - RX) / (fX + AX)) ** 2 <= 1
            }(fX, aX, nX, AX, RX, CX, 2) ? Uf(XX, RX, CX) : -1
          }(fX, XX, RX);
        return (aX !== this.hereIsland || nX !== this.hereCell) && (this.hereIsland = aX, this.hereCell = nX, null !== aX && (this.lastIsland = aX), !0)
      }
      afterRender(XX) {
        if (null === this.message) return;
        this.lastX = null === XX ? Number.NaN : XX[0], this.lastZ = null === XX ? Number.NaN : XX[2];
        const RX = this.locate(this.lastX, this.lastZ),
          CX = this.expirePulses();
        (RX || CX || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const XX = this.now();
        return !(!this.open || XX - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = XX, xf(this.translate, this.message.tideChartTurnsInMs, XX - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(XX, RX) {
        const CX = null === this.message ? null : Ff(this.message, XX, RX);
        if (null === CX) return;
        const fX = Uf(CX, XX, RX);
        0 === (CX.tideChartPreBlank & 1 << fX) && (this.cast = {
          island: CX.tideChartIsland,
          cell: fX,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const XX = this.now();
        let RX = !1;
        return 0 !== this.pulse.cells && XX - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, RX = !0), null !== this.cast && XX - this.cast.atMs >= 1500 && (this.cast = null, RX = !0), RX
      }
      setTranslator(XX) {
        this.translate = XX, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(XX, RX) {
        var CX;
        return null !== (CX = XX.tideCharts.find((XX => XX.tideChartIsland === RX))) && void 0 !== CX ? CX : null
      }
      describe(XX) {
        var RX, CX, fX;
        const aX = XX.tideChartIsland,
          nX = [];
        for (let PX = 0; PX < 25; PX++) {
          const RX = 1 << PX;
          0 !== (XX.tideChartLit & RX) ? nX.push("lit") : 0 !== (XX.tideChartClear & RX) ? nX.push("clear") : 0 !== (XX.tideChartPreBlank & RX) ? nX.push("shore") : nX.push("water")
        }
        const AX = function(XX) {
            let RX = 0;
            for (let CX = XX >>> 0; 0 !== CX; CX &= CX - 1) RX++;
            return RX
          }(XX.tideChartLit),
          oX = XX.tideChartInkCount,
          iX = this.translate(XX.tideChartIslandNameKey),
          LX = this.translate("skyblockGame:tideChartsLit", {
            lit: String(AX),
            ink: String(oX)
          }),
          cX = null === XX.tideChartPictureNameKey ? null : this.translate(XX.tideChartPictureNameKey),
          dX = this.hereIsland === aX && -1 !== this.hereCell ? this.hereCell : null,
          hX = [`${iX}: ${LX}.`];
        if (null !== cX && hX.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: cX
          })), null !== dX) {
          const XX = Math.floor(dX / 5) + 1,
            RX = dX % 5 + 1;
          hX.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(XX),
            column: String(RX)
          }))
        }
        return {
          island: aX,
          islandName: iX,
          cells: nX,
          hereCell: dX,
          lit: AX,
          ink: oX,
          litText: LX,
          pictureName: cX,
          gridLabel: hX.join(" "),
          pulseCells: this.pulse.island === aX ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (RX = this.cast) || void 0 === RX ? void 0 : RX.island) === aX ? this.cast.cell : null,
          castToken: null !== (CX = null === (fX = this.cast) || void 0 === fX ? void 0 : fX.token) && void 0 !== CX ? CX : 0
        }
      }
      buildSnapshot() {
        var XX, RX, CX;
        const fX = this.message;
        if (null === fX || 0 === fX.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const aX = this.findChart(fX, this.hereIsland),
          nX = null !== (XX = null !== (RX = null !== (CX = this.findChart(fX, this.open ? this.picked : null)) && void 0 !== CX ? CX : aX) && void 0 !== RX ? RX : this.findChart(fX, this.lastIsland)) && void 0 !== XX ? XX : fX.tideCharts[0],
          AX = null === aX ? null : this.describe(aX);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: AX,
          card: nX === aX ? AX : this.describe(nX),
          turnsText: xf(this.translate, fX.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(fX.tideChartBookCount)
          }),
          tabs: fX.tideCharts.map((XX => ({
            island: XX.tideChartIsland,
            name: this.translate(XX.tideChartIslandNameKey),
            selected: XX.tideChartIsland === nX.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const kf = "skyblockRegularsView",
      mf = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      vf = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Kf(XX, RX) {
      return "given" === XX ? RX.given : "owed" === XX ? RX.owed : RX.goal
    }
    class qf extends iX {
      constructor(XX, RX, CX, fX) {
        super(XX, CX, fX), this.translate = RX, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = XX => XX, this.openIsland = XX => {
          this.selected = XX, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = XX => {
          this.selected = XX, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ld(XX) {
        this.message = XX, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const XX = this.openedFromReachLog;
        return this.openedFromReachLog = !1, XX
      }
      setTranslator(XX, RX, CX) {
        this.translate = XX, void 0 !== CX && (this.itemName = CX), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(XX, RX, CX) {
        return {
          text: this.translate(Kf(XX, RX), CX),
          given: "given" === XX
        }
      }
      describeRegular(XX, RX) {
        const CX = this.translate,
          fX = null !== XX.regularKg,
          aX = XX.regularMeetings,
          nX = fX ? 0 === aX ? CX("skyblockGame:regularsNotMet") : 1 === aX ? CX("skyblockGame:regularsMeetingsOne") : CX("skyblockGame:regularsMeetings", {
            count: aX
          }) : "";
        return {
          id: XX.regularId,
          name: CX(XX.regularNameKey),
          line: CX(XX.regularLineKey),
          itemName: XX.regularFishItem,
          fishName: this.itemName(XX.regularFishItem),
          tagged: fX,
          size: null === XX.regularKg ? CX("skyblockGame:regularsNotTagged") : CX("skyblockGame:regularsSize", {
            kg: XX.regularKg.toFixed(1)
          }),
          meetings: nX,
          chance: CX("skyblockGame:regularsChance", {
            count: XX.regularOneInCasts
          }),
          resting: XX.regularRestingToday,
          gifts: [{
            text: CX("skyblockGame:regularsGiftFlare"),
            given: aX >= 3
          }, this.describeGift(XX.regularTintGift, mf, {
            tint: CX(XX.regularTintNameKey)
          })],
          history: [...XX.regularHistory].reverse().map((XX => {
            const fX = XX.regularMeetingKg.toFixed(1),
              aX = RX - XX.regularMeetingDay;
            return aX <= 0 ? CX("skyblockGame:regularsToday", {
              kg: fX
            }) : CX("skyblockGame:regularsDaysAgo", {
              days: aX,
              kg: fX
            })
          }))
        }
      }
      describeIsland(XX, RX) {
        return {
          id: XX.regularsIslandId,
          name: this.translate(XX.regularsIslandNameKey),
          charm: this.describeGift(XX.regularsCharmGift, vf, {
            charm: this.translate(XX.regularsCharmNameKey)
          }),
          regulars: XX.regularsList.map((XX => this.describeRegular(XX, RX)))
        }
      }
      buildSnapshot() {
        var XX, RX, CX, fX;
        const aX = this.message;
        if (null === aX) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const nX = aX.regularsIslands.map((XX => this.describeIsland(XX, aX.regularsToday))),
          AX = null !== (XX = null !== (RX = null === (CX = nX.find((XX => XX.id === this.selected))) || void 0 === CX ? void 0 : CX.id) && void 0 !== RX ? RX : null === (fX = nX[0]) || void 0 === fX ? void 0 : fX.id) && void 0 !== XX ? XX : "";
        return {
          enabled: !0,
          open: this.open,
          selected: AX,
          islands: nX
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const lf = "skyblockHiddenWatersView";
    class Yf {
      constructor(XX) {
        this.ed = XX, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      ld(XX) {
        this.snapshot = function(XX) {
          const [RX, CX] = XX.hiddenWatersMapSize, fX = (XX, fX) => ({
            left: 1 - XX / RX,
            top: fX / CX
          }), aX = new Map;
          for (const [AX, oX] of XX.hiddenWatersGlimpses) {
            var nX;
            const XX = null !== (nX = aX.get(AX)) && void 0 !== nX ? nX : [];
            XX.push(oX), aX.set(AX, XX)
          }
          return {
            found: XX.hiddenWatersFound,
            total: XX.hiddenWatersTotal,
            aspect: CX / RX,
            pins: XX.hiddenWatersPins.map((XX => {
              let [RX, CX] = XX;
              return fX(RX, CX)
            })),
            islands: XX.hiddenWatersIslands.map((XX => {
              let [aX, nX, AX, oX] = XX;
              const {
                left: iX,
                top: LX
              } = fX(AX + 1, nX);
              return {
                left: iX,
                top: LX,
                width: (AX + 1 - aX) / RX,
                height: (oX + 1 - nX) / CX
              }
            })),
            glimpses: aX
          }
        }(XX), this.ed(this.snapshot)
      }
    }
    const Df = "skyblockDialogueView";
    class If extends iX {
      constructor(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(XX, CX, fX), this.translate = RX, this.requestDialogue = aX, this.now = nX, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.requestAvailableAt = 0, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.request(), this.show()
        }, this.showQuest = XX => {
          this.selection = {
            kind: "quest",
            questId: XX
          }, this.request(), this.show()
        }, this.selectCharacter = XX => {
          this.selection = {
            kind: "character",
            npcId: XX
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ld(XX) {
        this.received = !0, this.scripts = XX.questDialogueScripts, this.speakers = new Map(XX.questDialogueSpeakers.map((XX => [XX.dialogueSpeakerId, XX]))), this.emit()
      }
      setTranslator(XX) {
        this.translate = XX, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      request() {
        const XX = this.now();
        XX >= this.requestAvailableAt && (this.requestAvailableAt = XX + 3e3, this.requestDialogue())
      }
      buildSnapshot() {
        var XX;
        const RX = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...RX,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const CX = this.selection;
        if ("quest" === CX.kind) {
          const XX = this.scripts.find((XX => XX.dialogueQuestId === CX.questId));
          return {
            ...RX,
            characters: [],
            questFocus: CX.questId,
            conversations: XX ? [this.conversation(XX)] : []
          }
        }
        const fX = [];
        for (let nX = this.scripts.length - 1; nX >= 0; nX--) {
          const XX = this.scripts[nX].dialogueLines;
          for (let RX = XX.length - 1; RX >= 0; RX--) fX.includes(XX[RX].dialogueSpeakerId) || fX.push(XX[RX].dialogueSpeakerId)
        }
        const aX = null !== CX.npcId && fX.includes(CX.npcId) ? CX.npcId : null !== (XX = fX[0]) && void 0 !== XX ? XX : null;
        return {
          ...RX,
          characters: fX.map((XX => {
            var RX, CX;
            return {
              id: XX,
              styling: null !== (RX = null === (CX = this.speakers.get(XX)) || void 0 === CX ? void 0 : CX.dialogueSpeakerStyling) && void 0 !== RX ? RX : XX,
              selected: XX === aX
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((XX => XX.dialogueLines.some((XX => XX.dialogueSpeakerId === aX)))).map((XX => this.conversation(XX))).reverse()
        }
      }
      conversation(XX) {
        let RX = null;
        return {
          questId: XX.dialogueQuestId,
          questName: this.translate(XX.dialogueQuestNameKey),
          completed: XX.dialogueQuestCompleted,
          lines: XX.dialogueLines.map(((XX, CX) => {
            var fX;
            const aX = XX.dialogueSpeakerId === RX || null === (fX = this.speakers.get(XX.dialogueSpeakerId)) || void 0 === fX ? void 0 : fX.dialogueSpeakerStyling;
            return RX = XX.dialogueSpeakerId, {
              key: CX,
              display: {
                line: {
                  translationKey: XX.dialogueLineKey,
                  params: this.params(XX.dialogueLineParams)
                },
                speakerName: aX,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(XX) {
        if (void 0 !== XX) return Object.fromEntries(Object.entries(XX).map((XX => {
          let [RX, CX] = XX;
          return [RX, "string" === typeof CX ? CX : this.translate(CX.translationKey)]
        })))
      }
    }
    var wf = CX(663),
      Hf = CX(1348),
      sf = CX(104);
    const Of = "skyblockAutographsView";

    function gf(XX) {
      const RX = wf.l[XX];
      return {
        label: RX.chatTag.map((XX => XX.str)).join(""),
        icon: RX.icon,
        colour: RX.mainRGB
      }
    }
    class Ef extends iX {
      constructor(XX) {
        let RX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = RX, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      ld(XX) {
        this.signatures = XX.autographSignatures, XX.autographOpen ? this.show() : this.emit()
      }
      setTranslator(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = RX, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var XX;
        const RX = null !== (XX = this.signatures) && void 0 !== XX ? XX : [],
          CX = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          fX = [...RX].sort(((XX, RX) => Number(null !== RX.autographRank) - Number(null !== XX.autographRank) || RX.autographSignedAtMs - XX.autographSignedAtMs)).map((XX => ({
            key: `${XX.autographSignedAtMs}|${XX.autographSignerName}`,
            name: (0, Hf.d)(XX.autographSignerName, !sf.featureFlags.canSeeRealPlayerNames),
            rank: null === XX.autographRank ? null : gf(XX.autographRank),
            signedOn: CX.format(XX.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: fX,
          total: fX.length,
          rankTotal: fX.filter((XX => null !== XX.rank)).length
        }
      }
    }
    const tf = "skyblockHudView",
      rf = () => {},
      Xa = {
        getItem: () => null,
        setItem: rf,
        removeItem: rf
      };
    class Ra {
      constructor(XX) {
        let {
          translate: RX,
          translateWithIcons: CX,
          setMenuOpen: fX = rf,
          dismissMenu: aX = () => {
            fX(!1)
          },
          publishSkills: nX = rf,
          publishQuests: AX = rf,
          publishQuestNotification: oX = rf,
          publishDungeons: iX = rf,
          publishCollections: LX = rf,
          publishMap: dX = rf,
          publishHud: hX = rf,
          publishPortalTransit: PX = rf,
          publishDailyReward: GX = rf,
          publishMailbox: NX = rf,
          publishQuestGraph: eX = rf,
          publishForge: bX = rf,
          publishSmuggler: QX = rf,
          publishKeepersChair: TX = rf,
          publishReachLog: uX = rf,
          publishLampLight: SX = rf,
          publishMagmaward: zX = rf,
          publishGlowtide: WX = rf,
          publishGlowMeter: ZX = rf,
          publishHushWait: JX = rf,
          publishPassage: pX = rf,
          publishTideCharts: BX = rf,
          publishRegulars: VX = rf,
          publishHiddenWaters: MX = rf,
          publishDialogue: UX = rf,
          publishAutographs: FX = rf,
          isLoadingScreenUp: xX = () => !1,
          onDailyRewardCoinLanded: yX = rf,
          onDailyRewardStarted: kX = rf,
          onDailyRewardFinished: mX = rf,
          onDailyRewardItemLanded: vX = rf,
          onMailboxStarted: KX = rf,
          journeyStorage: qX = Xa,
          requestTracking: lX = rf,
          requestTravel: YX = rf,
          requestDungeonEnter: DX = rf,
          requestQuestJump: IX = rf,
          requestQuestArrive: wX = rf,
          requestForge: HX = rf,
          requestSmuggle: sX = rf,
          requestKeepersChairAim: OX = rf,
          requestReachLogOpen: gX = rf,
          requestLampLight: EX = rf,
          requestDialogue: tX = rf
        } = XX;
        this.navigation = void 0, this.map = void 0, this.compass = new jX, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.commandPacer = new Af.e, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = XX => XX, this.close = () => {
          for (const XX of this.panels) XX.close()
        }, this.setMenuOpen = fX, this.publishHud = hX, this.portalTransit = new TC(PX, qX), this.magmaward = new uf(zX), this.glowtide = new Sf(WX), this.glowMeter = new Wf(ZX), this.hushWait = new Jf(JX), this.dailyReward = new SC(GX, (() => xX() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (XX => {
          this.quests.setNotificationsHeld(XX)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), yX, kX, mX, vX);
        const rX = XX => {
          this.panels.some((XX => XX.isOpen())) || (XX ? aX() : this.setMenuOpen(!1))
        };
        this.skills = new qR(nX, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), RX, void 0, void 0, rX), this.quests = new wR(AX, lX, RX, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, rX, oX), this.dungeons = new OR(iX, RX, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, rX, DX), this.collections = new eC(LX, RX, (() => {
          this.beforePanelOpen(this.collections)
        }), rX), this.map = new cX(dX, YX, RX, (() => {
          this.beforePanelOpen(this.map)
        }), rX), this.questGraph = new UC(eX, RX, (() => {
          this.beforePanelOpen(this.questGraph)
        }), rX, IX, wX, qX), this.forge = new EC(bX, RX, (() => {
          this.beforePanelOpen(this.forge)
        }), rX, HX), this.smuggler = new Xf(QX, RX, (() => {
          this.beforePanelOpen(this.smuggler)
        }), rX, sX), this.lampLight = new Qf(SX, RX, EX, this.commandPacer), this.keepersChair = new Lf(TX, RX, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (XX => {
          this.lampLight.onChairClosed(), rX(XX)
        }), OX, Date.now, this.commandPacer), this.reachLog = new ef(uX, RX, (() => {
          this.beforePanelOpen(this.reachLog)
        }), rX, gX, this.commandPacer), this.passage = new nf(pX, RX, (() => {
          this.beforePanelOpen(this.passage)
        }), rX), this.tideCharts = new yf(BX, RX, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), rX), this.regulars = new qf(VX, RX, (() => {
          this.beforePanelOpen(this.regulars)
        }), (XX => {
          this.regulars.takeReturnToReachLog() && !XX && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), rX(XX)
        })), this.hiddenWaters = new Yf(MX), this.dialogue = new If(UX, RX, (() => {
          this.beforePanelOpen(this.dialogue)
        }), rX, tX), this.autographs = new Ef(FX, (() => {
          this.beforePanelOpen(this.autographs)
        }), rX), this.mailbox = new JC(NX, (() => xX() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), KX), this.quests.translateWithIcons = null !== CX && void 0 !== CX ? CX : null, this.skills.onLevelUp = XX => {
          this.quests.notify(XX)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new vR(this.map, this.quests, this.compass, RX)
      }
      getHudSnapshot() {
        const XX = this.hudSnapshot,
          RX = this.dailyReward.getHeldCoins();
        return null === XX || RX <= 0 || !("hudPurseCoins" in XX) ? XX : {
          ...XX,
          hudPurseCoins: Math.max(0, XX.hudPurseCoins - RX)
        }
      }
      receiveHud(XX) {
        this.hudSnapshot = XX, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(XX) {
        this.setMenuOpen(!0);
        const RX = XX === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = XX;
        for (const CX of this.panels) CX === XX || RX && CX === this.reachLog || CX.close();
        this.openingPanel = null
      }
      setTranslator(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RX => this.resolveItemName(RX, XX);
        this.quests.translateWithIcons = null !== CX && void 0 !== CX ? CX : null, this.navigation.setTranslator(XX, RX), this.lampLight.setTranslator(XX, RX), this.mailbox.setItemName(fX);
        for (const aX of this.panels) aX.setTranslator(XX, RX, fX)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose(), this.commandPacer.dispose();
        for (const XX of this.panels) XX.dispose()
      }
    }
    var Ca = CX(1189),
      fa = CX.n(Ca),
      aa = CX(23),
      na = CX(38128),
      Aa = CX(4641),
      oa = CX(2124),
      ia = CX(2113),
      La = CX(35523),
      ca = CX(1275),
      da = CX(1585),
      ha = CX(1373);

    function Pa(XX) {
      let {
        controller: RX,
        minimap: CX,
        children: fX
      } = XX;
      const aX = (0, da.d)(tf, RX.getHudSnapshot()),
        [nX, AX] = (0, zX.useState)(RX.skills.getSnapshot().overallLevel);
      (0, da.c)(KR, (XX => {
        AX(XX.overallLevel)
      }));
      const oX = (0, zX.useRef)(null);
      (0, da.c)(jC, (XX => {
        ! function(XX, RX) {
          if (null === XX || "function" !== typeof XX.animate) return;
          const CX = RX ? 1.35 : 1.15;
          XX.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${CX})`
          }, {
            transform: "scale(1)"
          }], {
            duration: RX ? 320 : 160,
            easing: "ease-out"
          }), XX.classList.toggle("Receiving", !RX), RX && (XX.classList.remove("Shine"), XX.offsetWidth, XX.classList.add("Shine"))
        }(oX.current, XX)
      }));
      const {
        t: iX
      } = (0, ca.E)(), {
        isTouchScreen: LX
      } = (0, aa.n)(["isTouchScreen"]), [cX, hX] = (0, zX.useState)(null);
      return (0, Aa.i)(cX, ".SkyblockRightHud"), null !== aX || CX ? (0, ha.jsx)(na.c, {
        placement: "topRight",
        children: (0, ha.jsxs)("div", {
          className: fa()("SkyblockRightHud", {
            TouchScreen: LX
          }),
          children: [CX, null !== aX && (0, ha.jsxs)("div", {
            ref: hX,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in aX ? (0, ha.jsx)("div", {
              className: "SkyblockHudHelp",
              children: aX.hudHelpText
            }) : (0, ha.jsxs)(ha.Fragment, {
              children: [(0, ha.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, ha.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, ha.jsx)("strong", {
                    style: {
                      color: dX.T.cyanUiText
                    },
                    children: iX(aX.hudZoneNameKey)
                  }), null !== nX && (0, ha.jsx)("span", {
                    style: {
                      color: dX.T.goldUiText
                    },
                    children: iX("skyblockGame:level", {
                      level: (0, La.e)(nX)
                    })
                  })]
                }), (0, ha.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: oX,
                  children: [(0, ha.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, ha.jsx)(oa.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, La.e)(aX.hudPurseCoins)]
                })]
              }), aX.hudClockText.length > 0 && (0, ha.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, ha.jsx)(ia.e, {
                  text: aX.hudClockText
                })
              })]
            }), fX, "hudZoneNameKey" in aX && (0, ha.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Ga = CX(40124);

    function Na(XX) {
      let {
        controller: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)();
      return (0, ha.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: RX.display.mountPlayer,
        title: CX("skyblockGame:mapYouAreHere"),
        children: (0, ha.jsx)(Ga.b, {
          icon: "player"
        })
      })
    }
    const ea = CX(40127),
      ba = Object.fromEntries(ea.keys().map((XX => [XX.replace(/^\.\/(.*)\.png$/, "$1"), ea(XX)])));

    function Qa(XX, RX) {
      var CX;
      return null !== (CX = ba[XX]) && void 0 !== CX ? CX : ba[RX]
    }

    function Ta(XX) {
      let {
        imageKey: RX,
        fallbackImageKey: CX,
        geometryKey: fX,
        alt: aX,
        className: nX
      } = XX;
      const [AX, oX] = (0, zX.useState)((() => function(XX, RX) {
        return [{
          id: 0,
          imageKey: XX,
          geometryKey: RX,
          phase: "shown"
        }]
      }(RX, fX))), iX = function(XX, RX, CX) {
        const fX = XX[XX.length - 1];
        if (fX.imageKey === RX && fX.geometryKey === CX) return XX;
        const aX = {
          id: fX.id + 1,
          imageKey: RX,
          geometryKey: CX,
          phase: "entering"
        };
        return fX.geometryKey === CX ? [{
          ...fX,
          phase: "leaving"
        }, aX] : [aX]
      }(AX, RX, fX);
      return iX !== AX && oX(iX), (0, ha.jsx)(ha.Fragment, {
        children: iX.map((XX => (0, ha.jsx)("img", {
          className: fa()("SkyblockMapTerrainImage", nX, {
            Entering: "entering" === XX.phase,
            Leaving: "leaving" === XX.phase
          }),
          src: Qa(XX.imageKey, CX),
          alt: "leaving" === XX.phase ? "" : aX,
          onAnimationEnd: () => {
            oX((RX => function(XX, RX) {
              return XX.flatMap((XX => XX.id !== RX ? [XX] : "leaving" === XX.phase ? [] : [{
                ...XX,
                phase: "shown"
              }]))
            }(RX, XX.id)))
          }
        }, XX.id)))
      })
    }
    var ua = CX(5233),
      ja = CX(1590);

    function Sa(XX) {
      if ("Tab" !== XX.key) return;
      const RX = Array.from(XX.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        CX = RX.indexOf(document.activeElement);
      var fX;
      if (XX.shiftKey && CX <= 0) XX.preventDefault(), null === (fX = RX.at(-1)) || void 0 === fX || fX.focus();
      else if (!XX.shiftKey && (-1 === CX || CX === RX.length - 1)) {
        var aX;
        XX.preventDefault(), null === (aX = RX[0]) || void 0 === aX || aX.focus()
      }
    }

    function za() {
      const XX = (0, zX.useRef)(null);
      return (0, zX.useCallback)((RX => {
        var CX;
        RX ? (XX.current = document.activeElement, RX.focus()) : null === (CX = XX.current) || void 0 === CX || CX.focus()
      }), [])
    }

    function Wa(XX) {
      let {
        percent: RX,
        label: CX,
        levelUpToken: fX,
        colour: aX
      } = XX;
      return (0, ha.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": CX,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": RX,
        "aria-valuetext": CX,
        children: [(0, ha.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${RX/100})`
          }
        }), null !== fX && void 0 !== fX && (0, ha.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": aX
          }
        }, fX)]
      })
    }

    function Za(XX) {
      let {
        mount: RX
      } = XX;
      return (0, ha.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: RX,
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

    function Ja(XX, RX, CX, fX) {
      (0, zX.useLayoutEffect)((() => {
        const aX = XX.current;
        if (!CX || null === RX || void 0 === RX || !RX.local || !aX) return;
        const nX = Array.from(aX.querySelectorAll(".SkyblockMapNode")),
          AX = [...RX.points, ...RX.portals],
          oX = () => {
            const XX = aX.clientWidth,
              CX = aX.clientHeight,
              oX = nX.map(((aX, nX) => {
                const oX = AX[nX];
                return {
                  id: oX.id,
                  portal: nX >= RX.points.length,
                  x: oX.position[0] * XX / 100,
                  y: oX.position[1] * CX / 100,
                  width: aX.offsetWidth / fX,
                  height: aX.offsetHeight / fX
                }
              })),
              iX = new Map(AX.map(((XX, RX) => [XX.id, nX[RX]])));
            for (const RX of function(XX, RX, CX) {
                const fX = [],
                  aX = [...XX].sort(((XX, RX) => Number(RX.portal) - Number(XX.portal) || XX.id.localeCompare(RX.id)));
                for (const nX of aX) {
                  const XX = XX => Math.max(nX.width / 2, Math.min(RX - nX.width / 2, XX)),
                    aX = XX => Math.max(nX.height / 2, Math.min(CX - nX.height / 2, XX)),
                    AX = [XX(nX.x)],
                    oX = [aX(nX.y)];
                  for (const RX of fX) AX.push(XX(RX.x - (RX.width + nX.width) / 2 - 4), XX(RX.x + (RX.width + nX.width) / 2 + 4)), oX.push(aX(RX.y - (RX.height + nX.height) / 2 - 4), aX(RX.y + (RX.height + nX.height) / 2 + 4));
                  let iX = {
                      ...nX,
                      x: AX[0],
                      y: oX[0]
                    },
                    LX = 1 / 0,
                    cX = 1 / 0;
                  for (const RX of new Set(AX))
                    for (const XX of new Set(oX)) {
                      let CX = 0;
                      for (const AX of fX) CX += Math.max(0, (nX.width + AX.width) / 2 + 4 - Math.abs(RX - AX.x)) * Math.max(0, (nX.height + AX.height) / 2 + 4 - Math.abs(XX - AX.y));
                      const aX = (RX - nX.x) ** 2 + (XX - nX.y) ** 2;
                      (CX < LX || CX === LX && aX < cX) && (iX = {
                        ...nX,
                        x: RX,
                        y: XX
                      }, LX = CX, cX = aX)
                    }
                  fX.push(iX)
                }
                return fX
              }(oX, XX, CX)) {
              const XX = iX.get(RX.id);
              XX.style.left = `${RX.x}px`, XX.style.top = `${RX.y}px`
            }
          };
        oX();
        const iX = new ResizeObserver(oX);
        iX.observe(aX);
        for (const XX of nX) iX.observe(XX);
        return () => {
          iX.disconnect()
        }
      }), [XX, RX, CX, fX])
    }
    var pa = CX(40209),
      Ba = CX(40218);

    function Va(XX) {
      var RX, CX, fX, aX;
      let {
        controller: nX,
        navigation: AX
      } = XX;
      const oX = (0, da.d)(LX, nX.getSnapshot()),
        {
          t: iX
        } = (0, ca.E)(),
        cX = za(),
        dX = oX.presentation,
        hX = (0, zX.useRef)(null),
        PX = (0, zX.useRef)(null),
        GX = Boolean(oX.open && (null === dX || void 0 === dX ? void 0 : dX.local) && dX.background),
        NX = (0, pa.c)(hX, GX, `${oX.open}|${oX.tab}|${null===dX||void 0===dX||null===(RX=dX.background)||void 0===RX?void 0:RX.geometryKey}`, null !== (CX = null === dX || void 0 === dX || null === (fX = dX.background) || void 0 === fX ? void 0 : fX.ratio) && void 0 !== CX ? CX : 2);
      if (Ja(PX, dX, oX.open, NX.view.zoom), !dX || !oX.open) return null;
      const eX = dX.local ? dX.background : null,
        bX = {
          "--map-ratio": String(null !== (aX = null === eX || void 0 === eX ? void 0 : eX.ratio) && void 0 !== aX ? aX : 2),
          backgroundColor: null === eX || void 0 === eX ? void 0 : eX.colour
        },
        QX = {
          "--map-zoom": String(NX.view.zoom),
          transform: `translate(${100*NX.view.x}%, ${100*NX.view.y}%) scale(${NX.view.zoom})`
        };
      return (0, ha.jsx)(ua.b, {
        show: oX.open,
        close: nX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: cX,
          onKeyDown: Sa,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, ha.jsx)("h2", {
                id: "skyblockMapTitle",
                children: iX("skyblockGame:map")
              }), dX.minimap && (0, ha.jsx)("p", {
                children: dX.minimap.caption
              })]
            }), (0, ha.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((XX => (0, ha.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": XX === oX.tab ? "true" : void 0,
                className: fa()({
                  Selected: XX === oX.tab
                }),
                "aria-pressed": XX === oX.tab,
                onClick: () => {
                  nX.selectTab(XX)
                },
                children: iX("local" === XX ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, XX)))
            }), (0, ha.jsx)(ja.j, {
              padIgnore: !0,
              onClick: nX.dismiss
            })]
          }), (0, ha.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, ha.jsxs)("div", {
              ref: hX,
              className: fa()("SkyblockMapCanvas", {
                Local: dX.local,
                Overview: !dX.local,
                Zoomed: NX.view.zoom > 1
              }),
              style: bX,
              children: [(0, ha.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: GX ? QX : void 0,
                children: (0, ha.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: PX,
                  children: [eX && (0, ha.jsx)(Ta, {
                    className: "SkyblockMapTerrain",
                    imageKey: eX.imageKey,
                    fallbackImageKey: eX.fallbackImageKey,
                    geometryKey: eX.geometryKey,
                    alt: eX.label
                  }), dX.local && (0, ha.jsx)(Za, {
                    mount: AX.display.mountMapSearchArea
                  }), !dX.local && (0, ha.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: dX.connections.map((XX => (0, ha.jsx)("line", {
                      className: fa()({
                        Explored: XX.explored
                      }),
                      x1: XX.start[0],
                      y1: XX.start[1],
                      x2: XX.end[0],
                      y2: XX.end[1]
                    }, XX.id)))
                  }), dX.points.map((XX => {
                    const RX = !dX.local && XX.thumbnail ? ba[XX.thumbnail] : void 0;
                    return (0, ha.jsxs)("div", {
                      className: fa()("SkyblockMapNode", {
                        Current: XX.current
                      }),
                      style: {
                        left: `${XX.position[0]}%`,
                        top: `${XX.position[1]}%`
                      },
                      children: [(0, ha.jsxs)(ja.d, {
                        className: fa()("SkyblockMapPin", {
                          Unknown: !XX.visited,
                          Current: XX.current
                        }),
                        disabled: oX.pending,
                        onClick: () => {
                          nX.travel(XX.travelKind, XX.travelId)
                        },
                        children: [RX && (0, ha.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: RX,
                          alt: ""
                        }), !RX && (0, ha.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, ha.jsx)(Ga.b, {
                            icon: XX.icon
                          })
                        }), (0, ha.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: XX.name
                        })]
                      }), XX.current && (0, ha.jsx)("span", {
                        className: fa()("SkyblockMapHereBadge", {
                          Above: XX.position[1] > 50
                        }),
                        children: iX("skyblockGame:mapYouAreHere")
                      })]
                    }, XX.id)
                  })), dX.portals.map((XX => (0, ha.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${XX.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${XX.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, ha.jsxs)(ja.d, {
                      className: "SkyblockMapPin",
                      disabled: oX.pending,
                      onClick: () => {
                        nX.travel(XX.travelKind, XX.travelId)
                      },
                      children: [(0, ha.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: XX.colour
                        },
                        "aria-hidden": "true",
                        children: (0, ha.jsx)(Ga.b, {
                          icon: XX.icon
                        })
                      }), (0, ha.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: XX.name
                      })]
                    })
                  }, XX.id))), dX.local && (0, ha.jsx)(Na, {
                    controller: AX
                  })]
                })
              }), GX && (0, ha.jsx)(Ba.d, {
                zoom: NX,
                zoomInLabel: iX("skyblockGame:mapZoomIn"),
                zoomOutLabel: iX("skyblockGame:mapZoomOut")
              }), (0, ha.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: oX.feedback
              })]
            })
          }), (0, ha.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [dX.progress && (0, ha.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, ha.jsx)("span", {
                children: dX.progress
              }), (0, ha.jsx)(Wa, {
                percent: dX.percent,
                label: dX.progress
              })]
            }), dX.noLandmarks && (0, ha.jsx)("span", {
              children: iX("skyblockGame:mapNoLandmarks")
            }), dX.canTravel && (0, ha.jsx)("span", {
              className: "SkyblockMapHint",
              children: iX("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Ma(XX) {
      let {
        view: RX,
        controller: CX,
        navigation: fX
      } = XX;
      const {
        t: aX
      } = (0, ca.E)(), {
        isTouchScreen: nX
      } = (0, aa.n)(["isTouchScreen"]);
      return (0, ha.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": aX("skyblockGame:mapLocal"),
        children: [nX && (0, ha.jsx)(ja.d, {
          className: "SkyblockMinimapOpen",
          onClick: CX.showLocal,
          children: aX("skyblockGame:map")
        }), (0, ha.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: RX.colour
          },
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: fX.display.mountTerrain,
            style: {
              width: RX.width,
              height: RX.height
            },
            children: [(0, ha.jsx)(Ta, {
              imageKey: RX.imageKey,
              fallbackImageKey: RX.fallbackImageKey,
              geometryKey: RX.geometryKey,
              alt: RX.label
            }), (0, ha.jsx)(Za, {
              mount: fX.display.mountMinimapSearchArea
            }), RX.markers.map((XX => (0, ha.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${XX.position[0]}%`,
                top: `${XX.position[1]}%`,
                color: XX.colour
              },
              title: XX.name,
              children: (0, ha.jsx)(Ga.b, {
                icon: XX.icon
              })
            }, XX.id)))]
          }), (0, ha.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: aX("skyblockGame:mapYouAreHere"),
            children: (0, ha.jsx)(Ga.b, {
              icon: "player"
            })
          })]
        }), (0, ha.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: RX.caption
        })]
      })
    }

    function Ua(XX) {
      let {
        controller: RX
      } = XX;
      return (0, ha.jsxs)("div", {
        className: "SkyblockCompass",
        ref: RX.display.mountCompass,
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

    function Fa(XX) {
      let {
        controller: RX,
        surface: CX
      } = XX;
      const {
        t: fX
      } = (0, ca.E)(), aX = (0, da.d)(KR, RX.getSnapshot()), nX = za();
      return aX.enabled ? (0, ha.jsxs)(ha.Fragment, {
        children: ["hud" === CX && (0, ha.jsx)(na.c, {
          placement: "statBars",
          children: aX.hud && (0, ha.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": aX.hud.colour
            },
            children: [(0, ha.jsx)(Wa, {
              percent: aX.hud.skill.percent,
              label: aX.hud.skill.xp,
              levelUpToken: aX.hud.levelUpToken,
              colour: aX.hud.colour
            }), (0, ha.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, ha.jsxs)("span", {
                children: [aX.hud.skill.label, " \xb7 ", aX.hud.skill.level]
              }), (0, ha.jsx)("span", {
                children: aX.hud.gain
              })]
            })]
          })
        }), "hud" === CX && (0, ha.jsx)(na.c, {
          children: aX.hud && (0, ha.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, ha.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, ha.jsx)("strong", {
                children: aX.hud.skill.label
              }), (0, ha.jsx)("span", {
                children: aX.hud.gain
              })]
            }), (0, ha.jsx)(Wa, {
              percent: aX.hud.skill.percent,
              label: aX.hud.skill.xp,
              levelUpToken: aX.hud.levelUpToken,
              colour: aX.hud.colour
            }), (0, ha.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, ha.jsx)("span", {
                children: aX.hud.skill.level
              }), (0, ha.jsx)("span", {
                children: aX.hud.skill.xp
              })]
            })]
          })
        }), "menu" === CX && (0, ha.jsx)(ua.b, {
          show: aX.open,
          close: RX.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, ha.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: nX,
            onKeyDown: Sa,
            children: [(0, ha.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, ha.jsxs)("div", {
                children: [(0, ha.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: fX("skyblockGame:skills")
                }), (0, ha.jsx)("p", {
                  children: fX("skyblockGame:skillsIntro")
                })]
              }), (0, ha.jsx)(ja.j, {
                padIgnore: !0,
                onClick: RX.dismiss
              })]
            }), (0, ha.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, ha.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: aX.skills.map((XX => (0, ha.jsxs)(ja.d, {
                  className: fa()("SkyblockSkillCard", {
                    Selected: XX.selected
                  }),
                  ariaPressed: XX.selected,
                  onClick: () => {
                    RX.select(XX.id)
                  },
                  children: [(0, ha.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, ha.jsx)(oa.b, {
                      itemName: XX.icon,
                      amount: 0
                    })
                  }), (0, ha.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, ha.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, ha.jsx)("strong", {
                        children: XX.label
                      }), (0, ha.jsx)("span", {
                        children: XX.level
                      })]
                    }), (0, ha.jsx)(Wa, {
                      percent: XX.percent,
                      label: `${XX.label}: ${XX.xp}`
                    }), (0, ha.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: XX.xp
                    })]
                  })]
                }, XX.id)))
              }), aX.detail && (0, ha.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, ha.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, ha.jsx)(oa.b, {
                    itemName: aX.detail.icon,
                    amount: 0
                  })
                }), (0, ha.jsx)("h3", {
                  children: aX.detail.label
                }), (0, ha.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: aX.detail.level
                }), (0, ha.jsx)("p", {
                  children: aX.detail.description
                }), (0, ha.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, ha.jsx)("strong", {
                    children: fX("skyblockGame:currentBenefit")
                  }), (0, ha.jsx)("span", {
                    children: aX.detail.benefit
                  })]
                }), (0, ha.jsx)(Wa, {
                  percent: aX.detail.percent,
                  label: aX.detail.xp
                }), (0, ha.jsx)("p", {
                  children: aX.detail.xp
                }), (0, ha.jsx)("h4", {
                  children: fX("skyblockGame:earnXp")
                }), (0, ha.jsx)("ul", {
                  children: aX.detail.sources.map((XX => (0, ha.jsx)("li", {
                    children: XX
                  }, XX)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var xa = CX(1517),
      ya = CX(5573),
      ka = CX(381);

    function ma(XX) {
      let {
        item: RX
      } = XX;
      return (0, ha.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, ha.jsx)(oa.b, {
          itemName: RX,
          amount: 0
        })
      })
    }

    function va(XX) {
      let {
        name: RX,
        percent: CX,
        progress: fX
      } = XX;
      return (0, ha.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, ha.jsx)(Wa, {
          percent: CX,
          label: `${(0,ka.zb)(RX)}: ${fX}`
        }), (0, ha.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: fX
        })]
      })
    }

    function Ka(XX) {
      let {
        subquests: RX,
        showDescriptions: CX = !1
      } = XX;
      return (0, ha.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: RX.map((XX => {
          const RX = CX && "completed" === XX.status,
            fX = (0, ha.jsxs)("li", {
              className: fa()("SkyblockQuestStep", XX.status, {
                JustFinished: XX.justFinished,
                JustUnlocked: XX.justUnlocked
              }),
              tabIndex: RX ? 0 : void 0,
              children: [null !== XX.iconItem && (0, ha.jsx)(ma, {
                item: XX.iconItem
              }), null === XX.iconItem && (0, ha.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === XX.status ? "\u2713" : "skipped" === XX.status ? "\u2212" : "\u25cb"
              }), (0, ha.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, ha.jsx)("strong", {
                  children: (0, ha.jsx)(ya.c, {
                    text: XX.name
                  })
                }), CX && !RX && (0, ha.jsx)("span", {
                  children: (0, ha.jsx)(ya.c, {
                    text: XX.description
                  })
                }), null !== XX.barPercent && (0, ha.jsx)(va, {
                  name: XX.name,
                  percent: XX.barPercent,
                  progress: XX.progress
                }), null === XX.barPercent && !RX && (0, ha.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: XX.statusLabel
                })]
              })]
            }, XX.id);
          return RX ? (0, ha.jsx)(xa.e, {
            delayShow: 200,
            tooltipInner: (0, ha.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, ha.jsx)("span", {
                children: (0, ha.jsx)(ya.c, {
                  text: XX.description
                })
              }), (0, ha.jsx)("strong", {
                children: XX.statusLabel
              })]
            }),
            children: fX
          }, XX.id) : fX
        }))
      })
    }

    function qa(XX) {
      let {
        quest: RX,
        select: CX
      } = XX;
      const {
        t: fX
      } = (0, ca.E)(), aX = RX.focusStep;
      return (0, ha.jsxs)(ja.d, {
        className: fa()("SkyblockQuestCard", {
          Selected: RX.selected,
          Tracked: RX.tracked
        }),
        onClick: () => {
          CX(RX.id)
        },
        children: [(0, ha.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, ha.jsx)("strong", {
            children: (0, ha.jsx)(ya.c, {
              text: RX.name
            })
          }), RX.tracked && (0, ha.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: fX("skyblockGame:currentQuest")
          })]
        }), aX && (0, ha.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== aX.iconItem && (0, ha.jsx)(ma, {
            item: aX.iconItem
          }), (0, ha.jsx)(va, {
            name: aX.name,
            percent: aX.barPercent,
            progress: aX.progress
          })]
        }), (0, ha.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: RX.progress
        })]
      })
    }

    function la(XX) {
      let {
        controller: RX,
        surface: CX
      } = XX;
      const fX = (0, da.d)(DR, RX.getSnapshot()),
        {
          t: aX
        } = (0, ca.E)(),
        nX = za();
      return fX.enabled ? (0, ha.jsxs)(ha.Fragment, {
        children: ["hud" === CX && (0, ha.jsx)(ha.Fragment, {
          children: fX.tracked && (0, ha.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: YR,
            children: (0, ha.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [fX.trackedStepPulse > 0 && (0, ha.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, fX.trackedStepPulse), (0, ha.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: aX("skyblockGame:currentQuest")
              }), (0, ha.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, ha.jsx)("strong", {
                  children: (0, ha.jsx)(ya.c, {
                    text: fX.tracked.name
                  })
                }), null !== fX.tracked.clock && (0, ha.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: fX.tracked.clock
                })]
              }), (0, ha.jsx)(Ka, {
                subquests: fX.tracked.subquests
              })]
            })
          })
        }), "menu" === CX && (0, ha.jsx)(ua.b, {
          show: fX.open,
          close: RX.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, ha.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: nX,
            onKeyDown: Sa,
            children: [(0, ha.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, ha.jsx)("div", {
                children: (0, ha.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: aX("skyblockGame:quests")
                })
              }), (0, ha.jsx)(ja.j, {
                padIgnore: !0,
                onClick: RX.dismiss
              })]
            }), (0, ha.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, ha.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, ha.jsx)("h3", {
                  children: aX("skyblockGame:current")
                }), 0 === fX.active.length && (0, ha.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: aX("skyblockGame:noActiveQuests")
                }), fX.active.map((XX => (0, ha.jsx)(qa, {
                  quest: XX,
                  select: RX.select
                }, XX.id))), (0, ha.jsx)("h3", {
                  children: (0, ha.jsxs)("button", {
                    type: "button",
                    className: fa()("SkyblockQuestSectionToggle", {
                      Expanded: fX.completedExpanded
                    }),
                    "aria-expanded": fX.completedExpanded,
                    onClick: RX.toggleCompleted,
                    children: [(0, ha.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), aX("skyblockGame:completed"), (0, ha.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: fX.completed.length
                    })]
                  })
                }), fX.completedExpanded && 0 === fX.completed.length && (0, ha.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: aX("skyblockGame:noCompletedQuests")
                }), fX.completedExpanded && fX.completed.map((XX => (0, ha.jsx)(qa, {
                  quest: XX,
                  select: RX.select
                }, XX.id)))]
              }), fX.detail && (0, ha.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [fX.detail.completed && (0, ha.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: aX("skyblockGame:completedQuest")
                }), (0, ha.jsx)("h3", {
                  children: (0, ha.jsx)(ya.c, {
                    text: fX.detail.name
                  })
                }), (0, ha.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, ha.jsx)(ya.c, {
                    text: fX.detail.description
                  })
                }), (0, ha.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [fX.detail.progress, null !== fX.detail.clock && (0, ha.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: fX.detail.clock
                  })]
                }), (0, ha.jsx)(Ka, {
                  subquests: fX.detail.subquests,
                  showDescriptions: !0
                }), fX.detail.tracked && (0, ha.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: fX.detail.trackLabel
                }), !fX.detail.completed && !fX.detail.tracked && (0, ha.jsx)(ja.n, {
                  onClick: RX.trackSelected,
                  disabled: !fX.detail.canTrack,
                  children: fX.detail.trackLabel
                }), fX.detail.canViewDialogue && (0, ha.jsx)(ja.d, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: RX.viewDialogue,
                  children: aX("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ya = CX(1482),
      Da = CX(3727);

    function Ia(XX, RX, CX, fX, aX) {
      const nX = XX => "linear" === aX ? XX : {
          zC: aX,
          point: XX
        },
        AX = {};
      for (const [oX, iX] of fX)
        for (const [RX, CX] of Object.entries(XX(oX, iX, nX))) AX[RX] ??= {
          timeline: []
        }, AX[RX].timeline.push(CX);
      return {
        QC: RX,
        loop: CX,
        uC: AX
      }
    }
    const wa = .547,
      Ha = .022,
      sa = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      Oa = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function ga(XX, RX, CX) {
      const {
        drop: fX = 0,
        shift: aX = 0,
        torso: nX = 0,
        nod: AX = 0,
        tilt: oX = 0,
        legs: iX = [0, 0],
        arms: LX = 0,
        spread: cX = 0
      } = RX, dX = wa * Math.cos(nX) - Ha * Math.sin(nX), hX = wa * Math.sin(nX) + Ha * Math.cos(nX), PX = CX([0, -fX, aX]);
      return {
        LowerBody: {
          timeFraction: XX,
          position: PX,
          rotation: CX([0, 0, 0])
        },
        UpperBody: {
          timeFraction: XX,
          position: PX,
          rotation: CX([nX, 0, oX])
        },
        HeadMesh: {
          timeFraction: XX,
          position: CX([0, dX - wa - fX, hX - Ha + aX]),
          rotation: CX([nX + AX, 0, oX])
        },
        LegLeftMesh: {
          timeFraction: XX,
          rotation: CX([iX[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: XX,
          rotation: CX([iX[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: XX,
          rotation: CX([LX, 0, cX])
        },
        ArmRightMesh: {
          timeFraction: XX,
          rotation: CX([LX, 0, -cX])
        }
      }
    }

    function Ea(XX, RX, CX) {
      return Ia(ga, XX, RX, CX, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function ta(XX) {
      return "number" === typeof XX ? [XX, XX] : XX
    }

    function ra(XX, RX, CX) {
      const {
        rise: fX = 0,
        shift: aX = 0,
        torso: nX = 0,
        twist: AX = 0,
        tilt: oX = 0,
        nod: iX = 0,
        cock: LX = 0,
        arms: cX = 0,
        spread: dX = 0
      } = RX, [hX, PX] = ta(cX), [GX, NX] = ta(dX);
      return {
        TorsoNode: {
          timeFraction: XX,
          position: CX([0, fX, aX]),
          rotation: CX([nX, AX, oX])
        },
        HeadMesh: {
          timeFraction: XX,
          rotation: CX([iX, 0, LX])
        },
        ArmLeftMesh: {
          timeFraction: XX,
          rotation: CX([hX, 0, GX])
        },
        ArmRightMesh: {
          timeFraction: XX,
          rotation: CX([PX, 0, -NX])
        }
      }
    }
    const Xn = [1.0625, -1, 0];

    function Rn(XX) {
      return "number" === typeof XX ? [XX, XX] : XX
    }

    function Cn(XX, RX, CX) {
      const {
        drop: fX = 0,
        shift: aX = 0,
        torso: nX = 0,
        tilt: AX = 0,
        nod: oX = 0,
        cock: iX = 0,
        legs: LX = [0, 0],
        arms: cX = 0,
        spread: dX = 0
      } = RX, [hX, PX] = Rn(cX), [GX, NX] = Rn(dX), eX = -nX, bX = -AX, [QX, TX, uX] = function(XX, RX) {
        const [CX, fX, aX] = [-Xn[0], Xn[1], -Xn[2]], nX = CX * Math.cos(RX) - fX * Math.sin(RX), AX = CX * Math.sin(RX) + fX * Math.cos(RX);
        return [nX - CX, -(AX * Math.cos(XX) - aX * Math.sin(XX) - fX), AX * Math.sin(XX) + aX * Math.cos(XX) - aX]
      }(eX, bX), jX = CX([0, -fX, aX]);
      return {
        TorsoNode: {
          timeFraction: XX,
          position: CX([QX, TX - fX, uX + aX]),
          rotation: CX([eX, 0, bX])
        },
        HeadMesh: {
          timeFraction: XX,
          rotation: CX([-oX, 0, -iX])
        },
        ArmLeftMesh: {
          timeFraction: XX,
          rotation: CX([-hX, 0, -GX])
        },
        ArmRightMesh: {
          timeFraction: XX,
          rotation: CX([-PX, 0, NX])
        },
        LegLeftMesh: {
          timeFraction: XX,
          position: jX,
          rotation: CX([-LX[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: XX,
          position: jX,
          rotation: CX([-LX[1], 0, 0])
        }
      }
    }
    var fn = CX(38622),
      an = CX(39980),
      nn = CX(40226);

    function An(XX, RX, CX) {
      var fX, aX;
      const nX = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return XX + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - XX) * CX
        },
        [AX, oX] = null !== (fX = XX.legs) && void 0 !== fX ? fX : [0, 0],
        [iX, LX] = null !== (aX = RX.legs) && void 0 !== aX ? aX : [0, 0];
      return {
        drop: nX(XX.drop, RX.drop),
        shift: nX(XX.shift, RX.shift),
        torso: nX(XX.torso, RX.torso),
        nod: nX(XX.nod, RX.nod),
        tilt: nX(XX.tilt, RX.tilt),
        legs: [nX(AX, iX), nX(oX, LX)],
        arms: nX(XX.arms, RX.arms),
        spread: nX(XX.spread, RX.spread)
      }
    }
    const Ln = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      cn = Ea(4400, !0, [
        [0, Ln],
        [.16, {
          ...Ln,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, Ln],
        [.44, {
          ...Ln,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, An(Ln, sa, .7)],
        [.66, An(Ln, sa, .78)],
        [.74, An(Ln, Oa, .65)],
        [.86, {
          ...Ln,
          drop: .14
        }],
        [1, Ln]
      ], "catmull-rom-spline"),
      dn = {
        ...Ln,
        drop: .14,
        torso: .3,
        spread: .4
      },
      hn = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      Pn = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Gn = {
        caveGolem: cn,
        magmaGolem: Ea(3600, !0, [
          [0, dn],
          [.12, {
            ...dn,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...dn,
            tilt: -.08
          }],
          [.4, {
            ...dn,
            tilt: .06,
            drop: .11
          }],
          [.52, An(dn, sa, .9)],
          [.62, An(dn, Oa, .8)],
          [.7, An(dn, Oa, .45)],
          [.78, An(dn, Oa, .85)],
          [.9, {
            ...dn,
            drop: .17
          }],
          [1, dn]
        ], "catmull-rom-spline"),
        frostWraith: function(XX, RX, CX) {
          return Ia(ra, XX, RX, CX, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, hn],
          [.14, {
            ...hn,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...hn,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...hn,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...hn,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...hn,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...hn,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...hn,
            rise: .16,
            tilt: -.04
          }],
          [1, hn]
        ], "catmull-rom-spline"),
        tikiTerror: function(XX, RX, CX) {
          return Ia(Cn, XX, RX, CX, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Pn],
          [.16, {
            ...Pn,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Pn],
          [.44, {
            ...Pn,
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
            ...Pn,
            drop: .1
          }],
          [1, Pn]
        ], "catmull-rom-spline")
      },
      Nn = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      en = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      bn = Object.fromEntries(Object.entries(Gn).map((XX => {
        let [RX, CX] = XX;
        return [RX, (0, nn.c)((0, fn.f)(CX), RX)]
      })));

    function Qn(XX) {
      const RX = function(XX) {
        var RX;
        const CX = (0, an.d)(XX).poseRig;
        return null !== (RX = en[XX]) && void 0 !== RX ? RX : void 0 === CX ? null : Nn[CX]
      }(XX);
      return null === RX ? null : bn[RX]
    }

    function Tn(XX) {
      return {
        "--difficulty-colour": XX
      }
    }
    const un = (0, zX.lazy)((() => (0, Da.b)(CX.e(230).then((() => CX(53922))), (XX => XX.MobPreview))));

    function jn(XX) {
      var RX, CX, fX;
      let {
        picker: aX,
        controller: nX
      } = XX;
      const {
        t: AX
      } = (0, ca.E)(), oX = za(), {
        page: iX
      } = aX;
      return (0, ha.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: oX,
        onKeyDown: XX => {
          "ArrowLeft" === XX.key ? (XX.preventDefault(), XX.stopPropagation(), nX.previous()) : "ArrowRight" === XX.key ? (XX.preventDefault(), XX.stopPropagation(), nX.next()) : Sa(XX)
        },
        style: Tn(iX.colour),
        children: [(0, ha.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, ha.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: aX.dungeonName
          }), (0, ha.jsx)(ja.j, {
            padIgnore: !0,
            onClick: nX.dismiss
          })]
        }), (0, ha.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, ha.jsx)(ja.d, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !aX.canPrevious,
              onClick: nX.previous,
              children: (0, ha.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, ha.jsx)(Ya.c, {
                  name: "angle-up"
                })
              })
            }), (0, ha.jsxs)("div", {
              className: fa()("SkyblockBossPickerBoss", {
                Locked: !iX.unlocked
              }),
              children: [null !== iX.bossMobType && (0, ha.jsx)(zX.Suspense, {
                fallback: (0, ha.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, ha.jsx)(un, {
                  className: "SkyblockBossPickerModel",
                  mobType: iX.bossMobType,
                  variation: iX.bossMobVariation,
                  animation: null !== (RX = Qn(iX.bossMobType)) && void 0 !== RX ? RX : void 0
                })
              }), null === iX.bossMobType && (0, ha.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, ha.jsx)(ja.d, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !aX.canNext,
              onClick: nX.next,
              children: (0, ha.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, ha.jsx)(Ya.c, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, ha.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [iX.beaten && (0, ha.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), iX.label]
            }), (0, ha.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (CX = iX.bossName) && void 0 !== CX ? CX : "???"
            }), (0, ha.jsxs)("span", {
              className: fa()("SkyblockBossPickerRecord", {
                Locked: null !== iX.lockedHint
              }),
              children: [null !== iX.lockedHintHighlight && (0, ha.jsxs)(ha.Fragment, {
                children: [iX.lockedHintHighlight.before, (0, ha.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: Tn(iX.lockedHintHighlight.colour),
                  children: [null !== iX.lockedHintHighlight.icon && (0, ha.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, ha.jsx)(oa.b, {
                      itemName: iX.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), iX.lockedHintHighlight.name]
                }), iX.lockedHintHighlight.after]
              }), null === iX.lockedHintHighlight && (null !== (fX = iX.lockedHint) && void 0 !== fX ? fX : iX.summary)]
            })]
          }), (0, ha.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: aX.pages.map((XX => (0, ha.jsx)("span", {
              className: fa()("SkyblockBossPickerDot", {
                Current: XX.current,
                Locked: !XX.unlocked
              }),
              style: Tn(XX.colour)
            }, XX.difficulty)))
          }), (0, ha.jsx)(ja.r, {
            className: "SkyblockBossPickerFight",
            disabled: !iX.unlocked,
            onClick: nX.enter,
            children: AX("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function Sn(XX) {
      let {
        dungeon: RX,
        select: CX
      } = XX;
      return (0, ha.jsxs)(ja.d, {
        className: fa()("SkyblockDungeonCard", {
          Selected: RX.selected
        }),
        onClick: () => {
          CX(RX.id)
        },
        children: [(0, ha.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, ha.jsx)("strong", {
            children: RX.name
          }), (0, ha.jsx)("span", {
            children: RX.beatenSummary
          })]
        }), (0, ha.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: RX.difficulties.map((XX => (0, ha.jsxs)("span", {
            className: fa()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: XX.beaten
            }),
            style: Tn(XX.colour),
            title: XX.summary,
            children: [XX.beaten && (0, ha.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), XX.label]
          }, XX.difficulty)))
        })]
      })
    }

    function zn(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(sR, RX.getSnapshot()),
        {
          t: fX
        } = (0, ca.E)(),
        aX = za();
      return CX.enabled ? (0, ha.jsxs)(ua.b, {
        show: CX.open,
        close: RX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [CX.picker && (0, ha.jsx)(jn, {
          picker: CX.picker,
          controller: RX
        }), !CX.picker && (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: aX,
          onKeyDown: Sa,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: fX("skyblockGame:dungeons")
              }), (0, ha.jsx)("p", {
                children: fX("skyblockGame:dungeonsIntro")
              })]
            }), (0, ha.jsx)(ja.j, {
              padIgnore: !0,
              onClick: RX.dismiss
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, ha.jsx)("div", {
              className: "SkyblockDungeonList",
              children: CX.dungeons.map((XX => (0, ha.jsx)(Sn, {
                dungeon: XX,
                select: RX.select
              }, XX.id)))
            }), CX.detail && (0, ha.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, ha.jsx)("h3", {
                children: CX.detail.name
              }), (0, ha.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: CX.detail.difficulties.map((XX => (0, ha.jsxs)("li", {
                  className: fa()("SkyblockDungeonRecord", {
                    Beaten: XX.beaten
                  }),
                  children: [(0, ha.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: Tn(XX.colour),
                    children: [XX.beaten && (0, ha.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), XX.label]
                  }), (0, ha.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: XX.summary
                  })]
                }, XX.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function Wn(XX) {
      let {
        collection: RX,
        select: CX
      } = XX;
      return (0, ha.jsxs)(ja.d, {
        className: fa()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: RX.selected,
          Locked: RX.locked
        }),
        ariaPressed: RX.selected,
        onClick: () => {
          CX(RX.id)
        },
        children: [(0, ha.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, ha.jsx)(oa.b, {
            itemName: RX.icon,
            amount: 0
          })
        }), (0, ha.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, ha.jsx)("strong", {
              children: RX.name
            }), (0, ha.jsx)("span", {
              children: RX.tier
            })]
          }), (0, ha.jsx)(Wa, {
            percent: RX.percent,
            label: `${RX.name}: ${RX.progress}`
          }), (0, ha.jsx)("span", {
            className: "SkyblockSkillXp",
            children: RX.progress
          })]
        })]
      })
    }

    function Zn(XX) {
      let {
        collection: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)();
      return (0, ha.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, ha.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, ha.jsx)(oa.b, {
            itemName: RX.icon,
            amount: 0
          })
        }), (0, ha.jsx)("h3", {
          children: RX.name
        }), (0, ha.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: RX.tier
        }), (0, ha.jsx)("p", {
          children: RX.locked ? CX("skyblockGame:collectionLocked") : RX.count
        }), null !== RX.nextReward && (0, ha.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, ha.jsx)("strong", {
            children: CX("skyblockGame:collectionNextReward")
          }), (0, ha.jsx)("span", {
            children: RX.nextReward
          })]
        }), (0, ha.jsx)(Wa, {
          percent: RX.percent,
          label: RX.progress
        }), (0, ha.jsx)("p", {
          children: RX.progress
        })]
      })
    }

    function Jn(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(NC, RX.getSnapshot()),
        {
          t: fX
        } = (0, ca.E)(),
        aX = za();
      return CX.enabled ? (0, ha.jsx)(ua.b, {
        show: CX.open,
        close: RX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: aX,
          onKeyDown: Sa,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: fX("skyblockGame:collections")
              }), (0, ha.jsxs)("p", {
                children: [fX("skyblockGame:collectionsIntro"), " ", CX.tiersUnlocked]
              })]
            }), (0, ha.jsx)(ja.j, {
              padIgnore: !0,
              onClick: RX.dismiss
            })]
          }), (0, ha.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: CX.categories.map((XX => (0, ha.jsxs)(ja.d, {
              className: fa()("SkyblockCollectionCategory", {
                Selected: XX.selected
              }),
              ariaPressed: XX.selected,
              padTabSelected: XX.selected,
              onClick: () => {
                RX.selectCategory(XX.id)
              },
              children: [(0, ha.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, ha.jsx)(oa.b, {
                  itemName: XX.icon,
                  amount: 0
                })
              }), (0, ha.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, ha.jsx)("strong", {
                  children: XX.label
                }), (0, ha.jsx)("span", {
                  children: XX.tiers
                })]
              })]
            }, XX.id)))
          }), (0, ha.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, ha.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: CX.collections.map((XX => (0, ha.jsx)(Wn, {
                collection: XX,
                select: RX.select
              }, XX.id)))
            }), CX.detail && (0, ha.jsx)(Zn, {
              collection: CX.detail
            })]
          })]
        })
      }) : null
    }
    const pn = ["completed", "active", "available", "locked"],
      Bn = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function Vn(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(pC, RX.getSnapshot()),
        {
          t: fX
        } = (0, ca.E)(),
        aX = za();
      return CX.enabled ? (0, ha.jsx)(ua.b, {
        show: CX.open,
        close: RX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: aX,
          onKeyDown: Sa,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: fX("skyblockDevQuests:title")
              }), (0, ha.jsx)("p", {
                children: fX("skyblockDevQuests:intro")
              })]
            }), (0, ha.jsx)(ja.j, {
              onClick: RX.dismiss
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [pn.map((XX => (0, ha.jsx)("span", {
              className: fa()("SkyblockQuestGraphLegendState", XX),
              children: fX(`skyblockDevQuests:state_${XX}`)
            }, XX))), Bn.map((XX => (0, ha.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, ha.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, ha.jsx)("line", {
                  className: fa()("SkyblockQuestGraphEdge", XX),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), fX(`skyblockDevQuests:edge_${XX}`)]
            }, XX)))]
          }), (0, ha.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, ha.jsxs)("div", {
              className: fa()("SkyblockQuestGraphCanvas", {
                Planning: CX.planning
              }),
              style: {
                width: CX.width,
                height: CX.height
              },
              children: [(0, ha.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: CX.width,
                height: CX.height,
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
                }), CX.edges.map((XX => (0, ha.jsx)("path", {
                  className: fa()("SkyblockQuestGraphEdge", XX.kind, {
                    InPlan: XX.inPlan
                  }),
                  d: XX.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, XX.key)))]
              }), CX.nodes.map((XX => (0, ha.jsxs)("button", {
                type: "button",
                className: fa()("SkyblockQuestGraphNode", XX.state, {
                  InPlan: XX.inPlan,
                  Hovered: XX.hovered
                }),
                style: {
                  left: XX.left,
                  top: XX.top,
                  width: 190,
                  height: 52
                },
                title: XX.id,
                onMouseEnter: () => {
                  RX.hover(XX.id)
                },
                onMouseLeave: () => {
                  RX.hover(null)
                },
                onFocus: () => {
                  RX.hover(XX.id)
                },
                onBlur: () => {
                  RX.hover(null)
                },
                onClick: () => {
                  RX.jump(XX.id)
                },
                children: [(0, ha.jsx)("strong", {
                  children: XX.name
                }), (0, ha.jsx)("span", {
                  children: XX.detail
                })]
              }, XX.id)))]
            })
          })]
        })
      }) : null
    }
    const Mn = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      Un = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${lC}ms`,
        "--forge-duration": "2150ms"
      },
      Fn = Array.from({
        length: 18
      }, ((XX, RX) => ({
        "--ember-left": `${(4+92*(.618034*RX%1)).toFixed(1)}%`,
        "--ember-size": 3 + RX % 3 * 2 + "px",
        "--ember-drift": 14 * (RX % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*RX%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*RX%8).toFixed(2)}s`
      })));

    function xn(XX) {
      if (XX.style.removeProperty("--part-size"), null === XX.parentElement || "wrap" === getComputedStyle(XX.parentElement).flexWrap) return;
      const RX = [...XX.children],
        CX = getComputedStyle(XX),
        fX = parseFloat(CX.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        aX = (XX.clientHeight - parseFloat(CX.rowGap) * (RX.length - 1)) / RX.length,
        nX = RX.map((XX => {
          const RX = getComputedStyle(XX),
            CX = XX.querySelector("h3"),
            nX = XX.querySelector(".SkyblockForgeParts");
          if (null === CX || null === nX) return fX;
          const AX = aX - parseFloat(RX.paddingTop) - parseFloat(RX.paddingBottom) - CX.offsetHeight - parseFloat(getComputedStyle(CX).marginBottom),
            oX = parseFloat(getComputedStyle(nX).columnGap),
            iX = nX.children.length;
          let LX = 0;
          for (let fX = 1; fX <= iX; fX++) {
            const XX = Math.ceil(iX / fX);
            LX = Math.max(LX, Math.min((nX.clientWidth - oX * (fX - 1)) / fX, (AX - oX * (XX - 1)) / XX))
          }
          return LX
        }));
      XX.style.setProperty("--part-size", `${Math.floor(Math.max(fX,Math.min(...nX)))}px`)
    }

    function yn(XX) {
      var RX, CX, fX, aX, nX;
      let {
        controller: AX
      } = XX;
      const oX = (0, da.d)(OC, AX.getSnapshot()),
        {
          t: iX
        } = (0, ca.E)(),
        LX = za(),
        cX = function() {
          const XX = (0, zX.useRef)(null),
            RX = (0, zX.useRef)(null);
          return (0, zX.useLayoutEffect)((() => {
            null !== XX.current && xn(XX.current)
          })), (0, zX.useCallback)((CX => {
            var fX;
            null === (fX = RX.current) || void 0 === fX || fX.disconnect(), RX.current = null, XX.current = CX, null !== CX && (RX.current = new ResizeObserver((() => {
              xn(CX)
            })), RX.current.observe(CX))
          }), [])
        }(),
        hX = function(XX) {
          const RX = (0, zX.useRef)(null);
          return (0, zX.useLayoutEffect)((() => {
            const XX = RX.current;
            if (null !== XX) {
              XX.style.removeProperty("font-size");
              for (let RX = 1.7; RX > 1.1 && XX.scrollWidth > XX.clientWidth; RX -= .1) XX.style.fontSize = RX - .1 + "rem"
            }
          }), [XX]), (0, zX.useCallback)((XX => {
            RX.current = XX
          }), [])
        }(null === (RX = oX.preview) || void 0 === RX ? void 0 : RX.name),
        PX = (0, zX.useRef)(null),
        GX = (0, zX.useRef)({}),
        NX = oX.forging,
        eX = null !== (CX = null === NX || void 0 === NX ? void 0 : NX.preview.tier) && void 0 !== CX ? CX : 0,
        bX = null !== (fX = null === NX || void 0 === NX ? void 0 : NX.preview.named) && void 0 !== fX && fX,
        QX = (0, zX.useMemo)((() => {
          return null === NX ? null : {
            flames: (XX = eX, RX = bX, Array.from({
              length: 26 + 6 * XX + (RX ? 20 : 0)
            }, ((XX, RX) => {
              const CX = RX < 6,
                fX = Math.random() * Math.PI * 2,
                aX = CX ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                nX = Math.cos(fX) * aX,
                AX = Math.sin(fX) * aX - 2 - 3 * Math.random(),
                oX = Math.random(),
                [iX, LX, cX] = CX ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : oX < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : oX < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [oX < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": iX,
                "--x0": `${(.15*nX).toFixed(2)}rem`,
                "--y0": `${(.15*AX).toFixed(2)}rem`,
                "--x": `${nX.toFixed(2)}rem`,
                "--y": `${AX.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${LX.toFixed(2)}rem`,
                "--duration": `${Math.round(cX)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: IC(eX, bX)
          };
          var XX, RX
        }), [null === NX || void 0 === NX ? void 0 : NX.id]);
      if (!oX.enabled) return null;
      const TX = oX.preview,
        uX = oX.arriving,
        jX = null !== uX && !uX.sameSword,
        SX = null !== TX && (0, ha.jsx)(oa.b, {
          itemName: TX.baseSword,
          amount: 0,
          enchantmentTier: TX.enchantmentTier
        });
      return (0, ha.jsx)(ua.b, {
        show: oX.open,
        close: AX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: LX,
          onKeyDown: Sa,
          children: [(0, ha.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Fn.map(((XX, RX) => (0, ha.jsx)("span", {
              style: XX
            }, RX)))
          }), (0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: iX("skyblockGame:forgeTitle")
              }), (0, ha.jsx)("p", {
                children: iX("skyblockGame:forgeIntro")
              })]
            }), (0, ha.jsx)(ja.j, {
              onClick: AX.dismiss
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, ha.jsx)("div", {
              ref: cX,
              className: fa()("SkyblockForgeSlots", {
                Locked: null !== NX
              }),
              children: oX.slots.map((XX => (0, ha.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, ha.jsx)("h3", {
                  children: XX.label
                }), (0, ha.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: XX.parts.map((RX => (0, ha.jsx)("button", {
                    type: "button",
                    className: fa()("SkyblockForgePart", {
                      Selected: RX.selected,
                      Missing: RX.placeholder
                    }),
                    disabled: RX.placeholder,
                    title: RX.placeholder ? iX("skyblockGame:forgePickParts") : RX.itemName,
                    "aria-pressed": RX.selected,
                    onClick: () => {
                      AX.select(XX.kind, RX.material)
                    },
                    children: (0, ha.jsx)(oa.b, {
                      itemName: RX.itemName,
                      amount: RX.owned
                    })
                  }, RX.material)))
                })]
              }, XX.kind)))
            }), (0, ha.jsxs)("div", {
              className: fa()("SkyblockForgeAnvil", {
                Named: null === TX || void 0 === TX ? void 0 : TX.named
              }),
              style: {
                "--tier": null === TX ? "transparent" : dX.Bb[TX.enchantmentTier]
              },
              children: [(0, ha.jsxs)("div", {
                className: fa()("SkyblockForgeAltar", {
                  Forging: null !== NX
                }),
                style: null === NX ? void 0 : Un,
                children: [(0, ha.jsxs)("div", {
                  className: fa()("SkyblockForgeMount", {
                    Arrive: null !== uX
                  }),
                  children: [null === TX && (0, ha.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, ha.jsx)(oa.b, {
                      itemName: oX.unformedSword,
                      amount: 0
                    })
                  }), null !== TX && (0, ha.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== TX && null === NX && (0, ha.jsx)("div", {
                    ref: PX,
                    className: "SkyblockForgeFloat",
                    children: (0, ha.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: SX
                    })
                  }), null !== TX && (0, ha.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: DC.map(((XX, RX) => (0, ha.jsx)("span", {
                      className: fa()({
                        Rune: "" !== XX.rune
                      }),
                      style: XX.style,
                      children: XX.rune
                    }, RX)))
                  }), null !== NX && null !== QX && (0, ha.jsxs)(ha.Fragment, {
                    children: [(0, ha.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: QX.flames.map(((XX, RX) => (0, ha.jsx)("span", {
                        style: XX
                      }, RX)))
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: GX.current,
                      children: (0, ha.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: SX
                      })
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (eX >= 4 || bX) && (0, ha.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: QX.sparks.map(((XX, RX) => (0, ha.jsx)("span", {
                        style: XX
                      }, RX)))
                    }), (0, ha.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, ha.jsx)("p", {
                  className: fa()("SkyblockForgeStatus", null === (aX = oX.status) || void 0 === aX ? void 0 : aX.tone),
                  children: null === (nX = oX.status) || void 0 === nX ? void 0 : nX.text
                })]
              }), null === TX && (0, ha.jsx)("p", {
                className: fa()("SkyblockForgeName Waiting", {
                  ArriveText: jX
                }),
                children: iX(oX.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== TX && (0, ha.jsx)("h3", {
                ref: hX,
                className: fa()("SkyblockForgeName", {
                  ArriveText: jX
                }),
                title: TX.name,
                children: TX.name
              }), (null === TX || void 0 === TX ? void 0 : TX.named) && (0, ha.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: iX("skyblockGame:forgeSecret")
              }), (0, ha.jsxs)(ja.r, {
                className: "SkyblockForgeButton",
                disabled: !oX.canForge,
                title: null === TX ? void 0 : iX("skyblockGame:forgeCoalOwned", {
                  owned: String(oX.coalOwned)
                }),
                onClick: () => {
                  GX.current = function(XX) {
                    const RX = null === XX ? "none" : getComputedStyle(XX).transform,
                      CX = new DOMMatrixReadOnly("none" === RX ? void 0 : RX);
                    return {
                      "--settle-y": `${CX.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(CX.b,CX.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(PX.current), sC(), AX.forge(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                },
                children: [iX("skyblockGame:forgeButton"), null !== TX && (0, ha.jsxs)("span", {
                  className: fa()("SkyblockForgeCost", {
                    Short: TX.coalShort
                  }),
                  children: [(0, ha.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, ha.jsx)(oa.b, {
                      itemName: FC.e,
                      amount: 0
                    })
                  }), TX.coalCost]
                })]
              })]
            }), (0, ha.jsxs)("div", {
              className: fa()("SkyblockForgeDetails", {
                Named: null === TX || void 0 === TX ? void 0 : TX.named
              }),
              children: [(0, ha.jsx)("p", {
                className: fa()("SkyblockForgeLore", {
                  ArriveText: jX
                }),
                title: null === TX || void 0 === TX ? void 0 : TX.lore,
                children: null === TX || void 0 === TX ? void 0 : TX.lore
              }), (0, ha.jsxs)("dl", {
                className: fa()("SkyblockForgeStats", {
                  ArriveText: jX
                }),
                children: [null === TX && Mn.map((XX => (0, ha.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, ha.jsx)("dt", {
                    children: iX(XX)
                  }), (0, ha.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, XX))), null === TX || void 0 === TX ? void 0 : TX.stats.map((XX => (0, ha.jsxs)("div", {
                  className: fa()("SkyblockForgeStat", {
                    Better: XX.better
                  }),
                  children: [(0, ha.jsx)("dt", {
                    children: XX.label
                  }), (0, ha.jsx)("dd", {
                    children: XX.value
                  })]
                }, XX.label)))]
              }), (0, ha.jsx)("ul", {
                className: fa()("SkyblockForgeEffects", {
                  ArriveText: jX
                }),
                children: null === TX || void 0 === TX ? void 0 : TX.effects.map((XX => (0, ha.jsx)("li", {
                  children: XX
                }, XX)))
              })]
            })]
          })]
        })
      })
    }
    var kn = CX(40234);
    const mn = "Doom Rivet",
      vn = "Doom Crest",
      Kn = {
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

    function qn(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(tC, RX.getSnapshot()),
        fX = za();
      return CX.enabled ? (0, ha.jsx)(kn.e, {
        keys: Kn,
        open: CX.open,
        onDismiss: RX.dismiss,
        wallet: [{
          itemName: mn,
          amount: CX.rivetsOwned
        }, {
          itemName: vn,
          amount: CX.crestsOwned
        }],
        deals: CX.deals.map((XX => ({
          ...XX,
          prices: [{
            itemName: mn,
            amount: XX.rivets,
            owned: CX.rivetsOwned
          }, {
            itemName: vn,
            amount: XX.crests,
            owned: CX.crestsOwned
          }].filter((XX => {
            let {
              amount: RX
            } = XX;
            return RX > 0
          }))
        }))),
        rotatesAtMs: CX.rotatesAtMs,
        status: CX.status,
        pending: CX.pending,
        boughtCount: CX.boughtCount,
        onBuy: RX.buy,
        panelRef: fX,
        onKeyDown: Sa
      }) : null
    }

    function Yn(XX) {
      let {
        phase: RX,
        className: CX
      } = XX;
      return (0, ha.jsx)("span", {
        className: fa()("SkyblockMoon", `Moon-${RX}`, CX),
        "aria-hidden": "true"
      })
    }

    function Dn(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(Rf, RX.getSnapshot()),
        {
          t: fX
        } = (0, ca.E)();
      return CX.enabled ? (0, ha.jsx)(na.c, {
        placement: "statBars",
        children: (0, ha.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: fa()("SkyblockPassageChip", CX.open && "Open"),
          "aria-label": fX("skyblockGame:passageChipLabel", {
            phase: CX.phaseName
          }),
          title: fX("skyblockGame:passageChipLabel", {
            phase: CX.phaseName
          }),
          onMouseDown: XX => {
            XX.preventDefault()
          },
          onClick: RX.toggle,
          children: (0, ha.jsx)(Yn, {
            phase: CX.phase
          }, CX.phase)
        })
      }) : null
    }

    function In(XX) {
      let {
        fish: RX
      } = XX;
      return (0, ha.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, ha.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, ha.jsx)(oa.b, {
            itemName: RX.itemName,
            amount: 0
          })
        }), (0, ha.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: RX.displayName
          }), (0, ha.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: RX.where
          })]
        })]
      })
    }

    function wn(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(Rf, RX.getSnapshot()),
        {
          t: fX
        } = (0, ca.E)(),
        aX = za();
      return CX.enabled ? (0, ha.jsx)(ua.b, {
        show: CX.open,
        close: RX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: aX,
          onKeyDown: Sa,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, ha.jsx)(Yn, {
              phase: CX.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: fX("skyblockGame:passageTitle")
              }), (0, ha.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: CX.phaseName
              })]
            }), (0, ha.jsx)(ja.j, {
              padIgnore: !0,
              onClick: RX.dismiss
            })]
          }), (0, ha.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: fX("skyblockGame:passageIntro")
          }), (0, ha.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, ha.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, ha.jsx)("h3", {
                children: fX("skyblockGame:passageVisiting")
              }), (0, ha.jsx)("ul", {
                className: "SkyblockPassageList",
                children: CX.visitors.map((XX => (0, ha.jsx)(In, {
                  fish: XX
                }, XX.itemName)))
              })]
            }), (0, ha.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== CX.resting && (0, ha.jsxs)(ha.Fragment, {
                children: [(0, ha.jsx)("h3", {
                  children: fX("skyblockGame:passageResting")
                }), (0, ha.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, ha.jsx)(In, {
                    fish: CX.resting
                  })
                })]
              }), (0, ha.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, ha.jsx)(Yn, {
                  phase: CX.nextPhase
                }), (0, ha.jsx)("span", {
                  children: CX.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Hn() {
      return (0, ha.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((XX => (0, ha.jsx)("i", {
          style: {
            "--sparkle-index": XX
          }
        }, XX)))
      })
    }

    function sn(XX) {
      var RX;
      let {
        charm: CX,
        view: fX,
        controller: aX
      } = XX;
      const {
        t: nX
      } = (0, ca.E)(), AX = fX.shop, oX = (null === (RX = fX.sparkle) || void 0 === RX ? void 0 : RX.id) === CX.id;
      return (0, ha.jsxs)("li", {
        className: fa()("SkyblockLampLightCharm", CX.owned && "Owned", CX.socketed && "Socketed"),
        children: [oX && (0, ha.jsx)(Hn, {}, fX.sparkle.count), (0, ha.jsx)("h4", {
          children: CX.name
        }), (0, ha.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: CX.effect
        }), (0, ha.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: CX.lines.map((XX => (0, ha.jsxs)("li", {
            className: fa()("SkyblockLampLightOddsLine", "better" === XX.tone ? "Better" : "worse" === XX.tone ? "Worse" : "Same"),
            children: [(0, ha.jsx)("span", {
              className: "Before",
              children: XX.before
            }), (0, ha.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, ha.jsx)("span", {
              className: "After",
              children: XX.after
            })]
          }, XX.label)))
        }), (0, ha.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: CX.owned ? CX.socketed ? (0, ha.jsxs)(ha.Fragment, {
            children: [(0, ha.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: nX("skyblockGame:lampLightSocketed")
            }), (0, ha.jsx)(ja.R, {
              disabled: !fX.canCommand,
              ariaLabel: nX("skyblockGame:lampLightRemoveLabel", {
                charm: CX.name
              }),
              onClick: () => {
                aX.socket(null)
              },
              children: nX("skyblockGame:lampLightRemove")
            })]
          }) : (0, ha.jsx)(ja.d, {
            disabled: !fX.canCommand || !AX.heldRod,
            ariaLabel: nX("skyblockGame:lampLightSocketLabel", {
              charm: CX.name
            }),
            onClick: () => {
              aX.socket(CX.id)
            },
            children: nX("skyblockGame:lampLightSocket")
          }) : (0, ha.jsx)(ja.d, {
            disabled: !fX.canCommand || !CX.affordable,
            ariaLabel: nX("skyblockGame:lampLightBuyLabel", {
              item: CX.name,
              cost: CX.cost
            }),
            onClick: () => {
              aX.buy(CX.id)
            },
            children: CX.cost
          })
        })]
      })
    }

    function On(XX) {
      var RX;
      let {
        tint: CX,
        view: fX,
        controller: aX
      } = XX;
      const {
        t: nX
      } = (0, ca.E)();
      return (0, ha.jsxs)("li", {
        className: fa()("SkyblockLampLightTint", CX.wearing && "Wearing"),
        style: {
          "--tint-colour": CX.colour
        },
        children: [(null === (RX = fX.sparkle) || void 0 === RX ? void 0 : RX.id) === CX.id && (0, ha.jsx)(Hn, {}, fX.sparkle.count), (0, ha.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, ha.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: CX.name
        }), CX.wearing ? (0, ha.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: nX("skyblockGame:lampLightWearing")
        }) : (0, ha.jsx)(ja.d, {
          disabled: !fX.canCommand || !CX.owned && !CX.affordable,
          ariaLabel: CX.owned ? nX("skyblockGame:lampLightWearLabel", {
            tint: CX.name
          }) : nX("skyblockGame:lampLightBuyLabel", {
            item: CX.name,
            cost: CX.cost
          }),
          onClick: () => {
            CX.owned ? aX.wearTint(CX.id) : aX.buy(CX.id)
          },
          children: CX.owned ? nX("skyblockGame:lampLightWear") : CX.cost
        })]
      })
    }

    function gn(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(bf, RX.getSnapshot()),
        {
          t: fX
        } = (0, ca.E)(),
        aX = CX.shop;
      return (0, ha.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, ha.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: CX.balance
          }), (0, ha.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": CX.releasing,
            className: fa()("SkyblockLampLightSwitch", CX.releasing && "On"),
            disabled: CX.releasing ? "ready" !== CX.status : !CX.canCommand,
            onClick: () => {
              RX.setRelease(!CX.releasing)
            },
            children: [(0, ha.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, ha.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), fX("skyblockGame:lampLightRelease")]
          }), (0, ha.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: fX("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== CX.notice && (0, ha.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: CX.notice
        }), null !== aX && (0, ha.jsxs)(ha.Fragment, {
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, ha.jsx)("h3", {
              children: fX("skyblockGame:lampLightCharms")
            }), (0, ha.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: aX.oddsFor
            }), (0, ha.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((XX => (0, ha.jsx)("button", {
                type: "button",
                "aria-pressed": CX.situation === XX,
                className: fa()("SkyblockLampLightSituation", CX.situation === XX && "Selected"),
                onClick: () => {
                  RX.setSituation(XX)
                },
                children: fX("open" === XX ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, XX)))
            })]
          }), !aX.heldRod && (0, ha.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: fX("skyblockGame:lampLightHoldRod")
          }), (0, ha.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: aX.charms.map((XX => (0, ha.jsx)(sn, {
              charm: XX,
              view: CX,
              controller: RX
            }, XX.id)))
          }), (0, ha.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, ha.jsx)("h3", {
              children: fX("skyblockGame:lampLightTints")
            })
          }), (0, ha.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, ha.jsxs)("li", {
              className: fa()("SkyblockLampLightTint", "Islands", aX.wearingIslandColours && "Wearing"),
              children: [(0, ha.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, ha.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: fX("skyblockGame:lampLightIslandColours")
              }), aX.wearingIslandColours ? (0, ha.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: fX("skyblockGame:lampLightWearing")
              }) : (0, ha.jsx)(ja.d, {
                disabled: !CX.canCommand,
                ariaLabel: fX("skyblockGame:lampLightWearLabel", {
                  tint: fX("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  RX.wearTint(null)
                },
                children: fX("skyblockGame:lampLightWear")
              })]
            }), aX.tints.map((XX => (0, ha.jsx)(On, {
              tint: XX,
              view: CX,
              controller: RX
            }, XX.id)))]
          })]
        })]
      })
    }

    function En(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(bf, RX.getSnapshot()),
        {
          t: fX
        } = (0, ca.E)();
      return CX.releasing ? (0, ha.jsx)(na.c, {
        children: (0, ha.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            RX.setRelease(!1)
          },
          children: [(0, ha.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, ha.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [fX("skyblockGame:lampLightReleasing"), " \xb7 ", CX.balance]
          }), (0, ha.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: fX("skyblockGame:lampLightKeepCatches")
          }), null !== CX.gained && (0, ha.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: CX.gained.text
          }, CX.gained.count)]
        })
      }) : null
    }

    function tn(XX) {
      let {
        island: RX,
        view: CX,
        aim: fX
      } = XX;
      const {
        t: aX
      } = (0, ca.E)(), nX = RX.featuredFish;
      return (0, ha.jsxs)("li", {
        className: fa()("SkyblockKeepersChairIsland", `Island-${RX.id}`, RX.favoured && "Aimed", !RX.relit && "Dark"),
        children: [(0, ha.jsx)("h3", {
          children: RX.name
        }), RX.relit && null !== nX ? (0, ha.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: aX("skyblockGame:keepersChairTideNotice")
          }), (0, ha.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, ha.jsx)(oa.b, {
              itemName: nX.itemName,
              amount: 0
            })
          }), (0, ha.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: nX.displayName
          })]
        }) : (0, ha.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, ha.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: aX("skyblockGame:keepersChairDark")
          })
        }), RX.relit && (RX.favoured ? (0, ha.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: aX("skyblockGame:keepersChairAimed")
        }) : (0, ha.jsx)(ja.d, {
          className: "SkyblockKeepersChairAim",
          disabled: !CX.canAim,
          ariaLabel: aX("skyblockGame:keepersChairAimLabel", {
            island: RX.name
          }),
          onClick: () => {
            fX(RX.id)
          },
          children: aX("skyblockGame:keepersChairAim")
        }))]
      }, RX.favoured ? CX.aimedCount : 0)
    }

    function rn(XX) {
      let {
        controller: RX,
        lampLight: CX
      } = XX;
      const fX = (0, da.d)(of, RX.getSnapshot()),
        aX = (0, da.d)(bf, CX.getSnapshot()),
        [nX, AX] = (0, zX.useState)("lamp"),
        {
          t: oX
        } = (0, ca.E)(),
        iX = za();
      if (!fX.enabled) return null;
      const LX = "light" === nX && aX.enabled;
      return (0, ha.jsx)(ua.b, {
        show: fX.open,
        close: RX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: fa()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", LX && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: iX,
          onKeyDown: Sa,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: oX("skyblockGame:keepersChairTitle")
              }), (0, ha.jsx)("p", {
                children: oX(LX ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, ha.jsx)(ja.j, {
              padIgnore: !0,
              ariaLabel: oX("skyblockGame:keepersChairClose"),
              onClick: RX.dismiss
            })]
          }), aX.enabled && (0, ha.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((XX => (0, ha.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === XX === LX,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === XX === LX ? "true" : void 0,
              className: fa()("SkyblockKeepersChairTab", "light" === XX === LX && "Selected"),
              onClick: () => {
                AX(XX)
              },
              children: [oX("lamp" === XX ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === XX && (0, ha.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: aX.balance
              })]
            }, XX)))
          }), LX ? (0, ha.jsx)(gn, {
            controller: CX
          }) : (0, ha.jsx)(XA, {
            view: fX,
            controller: RX
          })]
        })
      })
    }

    function XA(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, ca.E)();
      return (0, ha.jsxs)(ha.Fragment, {
        children: [(0, ha.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: RX.islands.map((XX => (0, ha.jsx)(tn, {
            island: XX,
            view: RX,
            aim: CX.aim
          }, XX.id)))
        }), null !== RX.almanac && (0, ha.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: fX("skyblockGame:passageTitle")
          }), (0, ha.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, ha.jsx)(Yn, {
              phase: RX.almanac.phase
            }), RX.almanac.phaseName]
          }), (0, ha.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, ha.jsx)(Yn, {
              phase: RX.almanac.nextPhase
            }), RX.almanac.next]
          })]
        }), (0, ha.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: fX("skyblockGame:keepersChairFavour")
          }), RX.aimed && (0, ha.jsx)(ja.R, {
            className: "SkyblockKeepersChairRest",
            disabled: !RX.canAim,
            onClick: () => {
              CX.aim(null)
            },
            children: fX("skyblockGame:keepersChairRest")
          })]
        }), null !== RX.status && (0, ha.jsx)("p", {
          className: fa()("SkyblockKeepersChairStatus", "refused" === RX.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: RX.status.text
        })]
      })
    }

    function RA(XX) {
      let {
        controller: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)(), fX = (0, da.d)(df, RX.getSnapshot());
      if (!fX.enabled) return null;
      const aX = fX.freshCount > 0 ? CX("skyblockGame:reachLogOpenNews", {
        count: fX.freshCount
      }) : CX("skyblockGame:reachLogOpen");
      return (0, ha.jsx)(na.c, {
        placement: "statBars",
        children: (0, ha.jsxs)("button", {
          type: "button",
          className: fa()("SkyblockReachLogButton", fX.freshCount > 0 && "HasNews", fX.pending && "Pending"),
          "aria-label": aX,
          title: aX,
          onClick: RX.ask,
          children: [fX.news && (0, ha.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${fX.newsToken}`), (0, ha.jsx)("span", {
            className: fa()("SkyblockReachLogIcon", fX.news && "Jump"),
            "aria-hidden": "true",
            children: (0, ha.jsx)(oa.b, {
              itemName: Pf,
              amount: 0
            })
          }, `icon:${fX.newsToken}`), fX.freshCount > 0 && (0, ha.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: fX.freshCount
          })]
        })
      })
    }

    function CA(XX) {
      let {
        gift: RX
      } = XX;
      return (0, ha.jsx)("li", {
        className: fa()("SkyblockRegularsGift", RX.given && "Given"),
        children: RX.text
      })
    }

    function fA(XX) {
      let {
        regular: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)();
      return (0, ha.jsxs)("li", {
        className: fa()("SkyblockRegularsCard", RX.tagged ? "Tagged" : "Untagged", RX.resting && "Resting"),
        children: [(0, ha.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: RX.fishName,
            children: (0, ha.jsx)(oa.b, {
              itemName: RX.itemName,
              amount: 0
            })
          }), (0, ha.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, ha.jsx)("h3", {
              children: RX.name
            }), (0, ha.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: RX.fishName
            })]
          })]
        }), (0, ha.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: RX.line
        }), (0, ha.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: RX.size
          }), RX.tagged && (0, ha.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: RX.resting ? CX("skyblockGame:regularsResting") : RX.meetings
          })]
        }), (0, ha.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: RX.chance
        }), (0, ha.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: RX.gifts.map((XX => (0, ha.jsx)(CA, {
            gift: XX
          }, XX.text)))
        }), RX.history.length > 0 && (0, ha.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: RX.history.map(((XX, RX) => (0, ha.jsx)("li", {
            children: XX
          }, RX)))
        })]
      })
    }

    function aA(XX) {
      let {
        controller: RX,
        island: CX
      } = XX;
      const {
        t: fX
      } = (0, ca.E)(), aX = (0, da.d)(kf, RX.getSnapshot()), nX = aX.islands.find((XX => XX.id === CX));
      if (!aX.enabled || void 0 === nX) return null;
      const AX = fX("skyblockGame:regularsOpen");
      return (0, ha.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": AX,
        title: AX,
        onClick: () => {
          RX.openIsland(CX)
        },
        children: [(0, ha.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: fX("skyblockGame:regularsTitle")
        }), nX.regulars.map((XX => (0, ha.jsx)("span", {
          className: fa()("SkyblockRegularsStripIcon", XX.tagged && "Tagged"),
          title: XX.name,
          children: (0, ha.jsx)(oa.b, {
            itemName: XX.itemName,
            amount: 0
          })
        }, XX.id)))]
      })
    }

    function nA(XX) {
      var RX;
      let {
        controller: CX
      } = XX;
      const fX = (0, da.d)(kf, CX.getSnapshot()),
        {
          t: aX
        } = (0, ca.E)(),
        nX = za();
      if (!fX.enabled) return null;
      const AX = null !== (RX = fX.islands.find((XX => XX.id === fX.selected))) && void 0 !== RX ? RX : null;
      return (0, ha.jsx)(ua.b, {
        show: fX.open,
        close: CX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: nX,
          onKeyDown: Sa,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: aX("skyblockGame:regularsTitle")
              }), (0, ha.jsx)("p", {
                children: aX("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, ha.jsx)(ja.j, {
              padIgnore: !0,
              onClick: CX.dismiss
            })]
          }), (0, ha.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: fX.islands.map((XX => {
              const RX = XX.id === fX.selected;
              return (0, ha.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": RX,
                "data-pad-tab": !0,
                "data-pad-selected": RX ? "true" : void 0,
                className: fa()("SkyblockReachLogTab", `Island-${XX.id}`, RX && "Selected", XX.charm.given && "GoldPage"),
                onClick: () => {
                  CX.selectIsland(XX.id)
                },
                children: (0, ha.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: XX.name
                })
              }, XX.id)
            }))
          }), (0, ha.jsxs)("div", {
            className: fa()("SkyblockRegularsPage", null !== AX && `Island-${AX.id}`),
            role: "tabpanel",
            children: [(0, ha.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: aX("skyblockGame:regularsHow")
            }), null !== AX && (0, ha.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: AX.regulars.map((XX => (0, ha.jsx)(fA, {
                regular: XX
              }, XX.id)))
            })]
          }), null !== AX && (0, ha.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, ha.jsx)("span", {
              className: fa()("SkyblockRegularsCharm", AX.charm.given && "Given"),
              children: AX.charm.text
            })
          })]
        })
      })
    }
    const AA = [{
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
      oA = Array.from({
        length: 6
      }, ((XX, RX) => ({
        "--x": `${(88*(.618034*RX%1)).toFixed(1)}%`,
        "--y": `${(10+37*RX%70).toFixed(1)}%`,
        "--size": 7 + RX % 3 * 3 + "rem",
        "--drift-x": 3 * (RX % 3 - 1) + "rem",
        "--drift-y": 2 * (RX % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + RX % 4 * 3 + "s",
        "--delay": 2.5 * -RX + "s"
      }))),
      iA = Array.from({
        length: 14
      }, ((XX, RX) => ({
        "--left": `${(3+94*((.618034*RX+.3)%1)).toFixed(1)}%`,
        "--size": 4 + RX % 4 * 2 + "px",
        "--sway": RX % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*RX%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*RX%12).toFixed(2)}s`
      }))),
      LA = (0, zX.memo)((function(XX) {
        let {
          island: RX
        } = XX;
        return (0, ha.jsxs)("div", {
          className: fa()("SkyblockReachLogDepths", null !== RX && `Island-${RX}`),
          "aria-hidden": "true",
          children: [AA.map(((XX, RX) => (0, ha.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: XX
          }, `shaft${RX}`))), oA.map(((XX, RX) => (0, ha.jsx)("span", {
            className: fa()("SkyblockReachLogMote", RX % 2 === 1 && "Violet"),
            style: XX
          }, `mote${RX}`))), iA.map(((XX, RX) => (0, ha.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: XX
          }, `bubble${RX}`)))]
        })
      })),
      cA = 100;

    function dA(XX) {
      let {
        view: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)();
      if (null === RX || 0 === RX.total) return null;
      const fX = cA * RX.aspect,
        aX = CX("skyblockGame:hiddenWatersCount", {
          found: RX.found,
          total: RX.total
        });
      return (0, ha.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${CX("skyblockGame:hiddenWatersTitle")}: ${aX}`,
        children: [(0, ha.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${fX}`,
          "aria-hidden": "true",
          children: [RX.islands.map(((XX, RX) => (0, ha.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (XX.left + XX.width / 2) * cA,
            cy: (XX.top + XX.height / 2) * fX,
            rx: XX.width / 2 * cA,
            ry: XX.height / 2 * fX
          }, RX))), RX.pins.map(((XX, RX) => (0, ha.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: XX.left * cA,
            cy: XX.top * fX,
            r: 13
          }, RX)))]
        }), (0, ha.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, ha.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: CX("skyblockGame:hiddenWatersTitle")
          }), (0, ha.jsx)("span", {
            className: RX.found === RX.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: aX
          })]
        })]
      })
    }

    function hA(XX) {
      let {
        view: RX,
        island: CX
      } = XX;
      const {
        t: fX
      } = (0, ca.E)(), aX = null === RX || void 0 === RX ? void 0 : RX.glimpses.get(CX);
      return void 0 === aX || 0 === aX.length ? null : (0, ha.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, ha.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: fX("skyblockGame:hiddenWatersGlimpsed")
        }), (0, ha.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: aX.map((XX => (0, ha.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, ha.jsx)(oa.b, {
              itemName: XX,
              amount: 0
            })
          }, XX)))
        })]
      })
    }
    const PA = ["Bronze", "Silver", "Gold"],
      GA = [{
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
      NA = GA.slice(0, 2);

    function eA(XX) {
      return XX ? GA : NA
    }

    function bA(XX) {
      let {
        fish: RX,
        letGoShown: CX
      } = XX;
      const {
        t: fX
      } = (0, ca.E)();
      return (0, ha.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [PA.map(((XX, CX) => {
          const aX = CX < RX.marks;
          return (0, ha.jsx)("span", {
            className: fa()("SkyblockReachLogPip", XX, aX && "Earned", aX && RX.fresh && CX === RX.marks - 1 && "Newest"),
            title: fX(hf[CX])
          }, XX)
        })), (0, ha.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), eA(CX).map(((XX, CX) => (0, ha.jsx)("span", {
          className: fa()("SkyblockReachLogRibbon", XX.className, !0 === RX.ribbons[CX] && "Earned"),
          title: fX(XX.titleKey)
        }, XX.className)))]
      })
    }

    function QA(XX) {
      let {
        letGoShown: RX,
        haloShown: CX
      } = XX;
      const {
        t: fX
      } = (0, ca.E)();
      return (0, ha.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, ha.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: fX("skyblockGame:reachLogMarks"),
          children: [(0, ha.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), fX("skyblockGame:reachLogLegendMarks")]
        }), eA(RX).map((XX => (0, ha.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: fX(XX.titleKey),
          children: [(0, ha.jsx)("span", {
            className: fa()("SkyblockReachLogRibbon", XX.className, "Earned")
          }), fX(XX.legendKey)]
        }, XX.className))), (0, ha.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: fX("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, ha.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), fX("skyblockGame:reachLogLegendGlimmer")]
        }), CX && (0, ha.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: fX("skyblockGame:reachLogHaloTitle"),
          children: [(0, ha.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), fX("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function TA(XX) {
      let {
        returner: RX
      } = XX;
      return (0, ha.jsxs)("div", {
        className: fa()("SkyblockReachLogReturner", RX.back && "Back"),
        children: [(0, ha.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, ha.jsx)(oa.b, {
            itemName: RX.itemName,
            amount: 0
          })
        }), (0, ha.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: RX.line
        })]
      })
    }

    function uA(XX) {
      let {
        fish: RX,
        letGoShown: CX
      } = XX;
      const {
        t: fX
      } = (0, ca.E)();
      return (0, ha.jsxs)("li", {
        className: fa()("SkyblockReachLogCard", RX.caught ? "Caught" : "Unknown", RX.marks >= 3 && "GoldCard", RX.fresh && "Fresh", RX.visitor && "Visitor"),
        children: [RX.visitor && (0, ha.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: fX("skyblockGame:reachLogVisitor")
        }), RX.fresh && Array.from({
          length: 4
        }, ((XX, RX) => (0, ha.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, RX))), (0, ha.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [RX.halo && (0, ha.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: fX("skyblockGame:reachLogHaloTitle")
          }), (0, ha.jsx)(oa.b, {
            itemName: RX.itemName,
            amount: 0
          }), RX.glimmer && (0, ha.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: fX("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, ha.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: RX.name
        }), (0, ha.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: RX.chance
        }), (0, ha.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: RX.best
        }), (0, ha.jsx)(bA, {
          fish: RX,
          letGoShown: CX
        })]
      })
    }

    function jA(XX) {
      let {
        page: RX,
        letGoShown: CX,
        hiddenWaters: fX
      } = XX;
      const {
        t: aX
      } = (0, ca.E)();
      return RX.awake ? (0, ha.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: RX.fish.map((XX => (0, ha.jsx)(uA, {
          fish: XX,
          letGoShown: CX
        }, XX.itemName)))
      }) : (0, ha.jsxs)(ha.Fragment, {
        children: [(0, ha.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: aX("skyblockGame:reachLogAsleep")
        }), (0, ha.jsx)(hA, {
          view: fX,
          island: RX.id
        })]
      })
    }

    function SA(XX) {
      var RX, CX;
      let {
        controller: fX,
        regulars: aX,
        hiddenWaters: nX
      } = XX;
      const AX = (0, da.d)(df, fX.getSnapshot()),
        oX = function(XX) {
          return (0, da.d)(lf, XX.getSnapshot())
        }(nX),
        iX = (0, da.d)(kf, aX.getSnapshot()),
        {
          t: LX
        } = (0, ca.E)(),
        cX = za();
      if (!AX.enabled) return null;
      const dX = null !== (RX = AX.pages.find((XX => XX.id === AX.selected))) && void 0 !== RX ? RX : null;
      return (0, ha.jsx)(ua.b, {
        show: AX.open,
        close: fX.dismiss,
        togglePointerLock: !1,
        className: fa()("SkyblockSkillsOverlay", iX.open && "SkyblockReachLogUnderLedger"),
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: cX,
          onKeyDown: Sa,
          children: [(0, ha.jsx)(LA, {
            island: null !== (CX = null === dX || void 0 === dX ? void 0 : dX.id) && void 0 !== CX ? CX : null
          }), (0, ha.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: LX("skyblockGame:reachLogTitle")
              }), (0, ha.jsx)("p", {
                children: LX("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, ha.jsx)(dA, {
              view: oX
            }), (0, ha.jsx)(ja.j, {
              padIgnore: !0,
              onClick: fX.dismiss
            })]
          }), (0, ha.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: AX.pages.map((XX => {
              const RX = XX.id === AX.selected,
                CX = XX.fish.some((XX => XX.fresh));
              return (0, ha.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": RX,
                "data-pad-tab": !0,
                "data-pad-selected": RX ? "true" : void 0,
                className: fa()("SkyblockReachLogTab", `Island-${XX.id}`, RX && "Selected", !XX.awake && "Asleep", XX.gold && "GoldPage", CX && "HasNews"),
                onClick: () => {
                  fX.selectPage(XX.id)
                },
                children: [(0, ha.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: XX.name
                }), XX.awake && (0, ha.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: LX("skyblockGame:reachLogCaughtCount", {
                    caught: XX.caught,
                    total: XX.total
                  })
                })]
              }, XX.id)
            }))
          }), (0, ha.jsxs)("div", {
            className: fa()("SkyblockReachLogPage", null !== dX && `Island-${dX.id}`),
            role: "tabpanel",
            children: [null !== dX && (0, ha.jsx)(jA, {
              page: dX,
              letGoShown: AX.letGoShown,
              hiddenWaters: oX
            }), !0 === (null === dX || void 0 === dX ? void 0 : dX.awake) && null !== dX.returner && (0, ha.jsx)(TA, {
              returner: dX.returner
            }), !0 === (null === dX || void 0 === dX ? void 0 : dX.awake) && (0, ha.jsx)(aA, {
              controller: aX,
              island: dX.id
            })]
          }), (0, ha.jsx)("footer", {
            className: fa()("SkyblockReachLogFooter", null !== dX && `Island-${dX.id}`, !0 === (null === dX || void 0 === dX ? void 0 : dX.gold) && "GoldPage"),
            children: !0 === (null === dX || void 0 === dX ? void 0 : dX.gold) ? (0, ha.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: LX("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, ha.jsxs)(ha.Fragment, {
              children: [(0, ha.jsx)(QA, {
                letGoShown: AX.letGoShown,
                haloShown: !0 === (null === dX || void 0 === dX ? void 0 : dX.fish.some((XX => XX.halo)))
              }), (0, ha.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: LX("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var zA = CX(5571);

    function WA(XX) {
      let {
        conversation: RX,
        completedLabel: CX
      } = XX;
      return (0, ha.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, ha.jsxs)("header", {
          children: [(0, ha.jsx)("h3", {
            children: RX.questName
          }), RX.completed && (0, ha.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: CX
          })]
        }), RX.lines.map((XX => (0, ha.jsx)(zA.e, {
          display: XX.display
        }, XX.key)))]
      })
    }

    function ZA(XX) {
      let {
        controller: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)(), fX = (0, da.d)(Df, RX.getSnapshot()), aX = za();
      if (!fX.enabled) return null;
      const nX = !fX.loading && 0 === fX.conversations.length;
      return (0, ha.jsx)(ua.b, {
        show: fX.open,
        close: RX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: aX,
          onKeyDown: Sa,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: CX("skyblockDialogue:title")
              }), (0, ha.jsx)("p", {
                children: CX("skyblockDialogue:intro")
              })]
            }), (0, ha.jsx)(ja.j, {
              padIgnore: !0,
              onClick: RX.dismiss
            })]
          }), (0, ha.jsxs)("div", {
            className: fa()("SkyblockDialogueBody", {
              SingleColumn: null !== fX.questFocus || 0 === fX.characters.length
            }),
            children: [null === fX.questFocus && fX.characters.length > 0 && (0, ha.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: fX.characters.map((XX => (0, ha.jsx)(ja.d, {
                className: fa()("SkyblockDialogueCharacter", {
                  Selected: XX.selected
                }),
                onClick: () => {
                  RX.selectCharacter(XX.id)
                },
                children: (0, ha.jsx)(ia.e, {
                  text: XX.styling
                })
              }, XX.id)))
            }), (0, ha.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== fX.questFocus && (0, ha.jsx)(ja.d, {
                className: "SkyblockDialogueBack",
                onClick: RX.showCharacters,
                children: CX("skyblockDialogue:allCharacters")
              }), fX.loading && (0, ha.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: CX("skyblockDialogue:loading")
              }), nX && (0, ha.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: CX(null === fX.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), fX.conversations.map((XX => (0, ha.jsx)(WA, {
                conversation: XX,
                completedLabel: fX.completedLabel
              }, XX.questId)))]
            })]
          })]
        })
      })
    }

    function JA(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(Of, RX.getSnapshot()),
        {
          t: fX
        } = (0, ca.E)(),
        aX = za();
      return CX.enabled ? (0, ha.jsx)(ua.b, {
        show: CX.open,
        close: RX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: aX,
          onKeyDown: Sa,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: fX("skyblockGame:autographBook")
              }), (0, ha.jsx)("p", {
                children: fX("skyblockGame:autographBookIntro")
              })]
            }), (0, ha.jsx)(ja.j, {
              padIgnore: !0,
              onClick: RX.dismiss
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, ha.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, ha.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, ha.jsx)("strong", {
                  children: CX.total
                }), (0, ha.jsx)("span", {
                  children: fX("skyblockGame:autographTotal")
                })]
              }), (0, ha.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, ha.jsx)("strong", {
                  children: CX.rankTotal
                }), (0, ha.jsx)("span", {
                  children: fX("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === CX.entries.length ? (0, ha.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: fX("skyblockGame:autographBookEmpty")
            }) : (0, ha.jsx)("ul", {
              className: "SkyblockAutographList",
              children: CX.entries.map((XX => (0, ha.jsxs)("li", {
                className: fa()("SkyblockAutograph", {
                  Ranked: null !== XX.rank
                }),
                style: null === XX.rank ? void 0 : {
                  color: XX.rank.colour
                },
                children: [null !== XX.rank && (0, ha.jsx)(Ya.c, {
                  className: "SkyblockAutographRankIcon",
                  name: XX.rank.icon,
                  kit: (0, Ya.e)(XX.rank.icon)
                }), (0, ha.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, ha.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: XX.name
                  }), (0, ha.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== XX.rank && (0, ha.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: XX.rank.label
                    }), (0, ha.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: XX.signedOn
                    })]
                  })]
                })]
              }, XX.key)))
            })]
          })]
        })
      }) : null
    }
    const pA = (0, zX.memo)((function(XX) {
        let {
          controller: RX
        } = XX;
        return (0, ha.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: RX.display.mountWaypoint,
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
      BA = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function VA(XX) {
      return "next" === XX.phase ? "\u2192" : BA[XX.kind]
    }
    const MA = (0, zX.memo)((function(XX) {
      let {
        controller: RX,
        display: CX
      } = XX;
      const fX = (0, da.d)(IR, RX.getNotificationSnapshot()),
        [aX, nX] = (0, zX.useState)(!1);
      return (0, da.c)("qteStateUpdated", (XX => {
        nX(XX.isActive)
      })), (0, ha.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (aX ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [fX && (0, ha.jsxs)("div", {
          className: `SkyblockQuestNotification ${fX.kind} ${fX.phase}`,
          style: {
            "--quest-notification-duration": `${fX.durationMs}ms`,
            ...fX.accent && {
              "--quest-notification-accent": fX.accent
            }
          },
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (fX.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, ha.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: VA(fX)
            }), fX.iconItem && (0, ha.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, ha.jsx)(oa.b, {
                itemName: fX.iconItem,
                amount: 0
              })
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, ha.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: fX.title
            }), (0, ha.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, ha.jsx)(ya.c, {
                text: fX.name
              })
            }), fX.description && (0, ha.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, ha.jsx)(ya.c, {
                text: fX.description
              })
            }), fX.reward && (0, ha.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, ha.jsx)(ya.c, {
                text: fX.reward
              })
            })]
          })]
        }, fX.token), (null === fX || void 0 === fX ? void 0 : fX.waypointNameKey) && (0, ha.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": fX.waypointNameKey,
          "data-notification-token": fX.token,
          ref: CX.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${fX.token}`)]
      })
    }));

    function UA(XX) {
      const RX = parseInt(XX.replace("#", ""), 16);
      return `${RX>>16&255}, ${RX>>8&255}, ${255&RX}`
    }
    const FA = (0, zX.memo)((function(XX) {
      let {
        controller: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)(), fX = (0, da.d)(bC, RX.getSnapshot());
      if (!fX) return null;
      const aX = "arrival" === fX.phase;
      return (0, ha.jsxs)("div", {
        className: fa()("SkyblockPortalTransit", {
          Departure: !aX,
          Arrival: aX
        }),
        style: {
          "--portal-rgb": UA(fX.colour),
          "--portal-duration": `${fX.durationMs}ms`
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
            RX.finishArrival(fX.token)
          }
        }), (0, ha.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, ha.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !aX && (0, ha.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: CX("skyblockGame:portalTransitHeading")
          }), (0, ha.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: CX(fX.zoneNameKey)
          })]
        })]
      }, fX.token)
    }));

    function xA() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    }

    function yA() {
      const XX = document.querySelector(".SkyblockHudCoins"),
        RX = null === XX || void 0 === XX ? void 0 : XX.getBoundingClientRect();
      return RX && RX.width > 0 ? {
        x: RX.left + Math.min(RX.width, 24) / 2,
        y: RX.top + RX.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function kA(XX) {
      return {
        x: XX.left + XX.width / 2,
        y: XX.top + XX.height / 2
      }
    }

    function mA() {
      var XX;
      const RX = null === (XX = document.querySelector(".HotBar")) || void 0 === XX ? void 0 : XX.getBoundingClientRect();
      return RX && RX.width > 0 ? kA(RX) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function vA(XX) {
      let {
        items: RX,
        origins: CX,
        target: fX
      } = XX;
      return (0, ha.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: RX.map(((XX, RX) => {
          const aX = CX[RX];
          return (0, ha.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${aX.x}px`,
              top: `${aX.y}px`,
              "--item-dx": fX.x - aX.x + "px",
              "--item-dy": fX.y - aX.y + "px",
              "--item-delay": 2e3 + 160 * RX + "ms",
              "--item-flight": "700ms"
            },
            children: (0, ha.jsx)(oa.b, {
              itemName: XX.dailyRewardItemName,
              amount: 0
            })
          }, XX.dailyRewardItemName)
        }))
      })
    }

    function KA(XX, RX) {
      const CX = -Math.PI / 2 + 1.25 * (XX / (RX - 1) * 2 - 1),
        fX = 70 + XX % 3 * 22;
      return {
        x: Math.cos(CX) * fX,
        y: Math.sin(CX) * fX * .7
      }
    }

    function qA(XX) {
      let {
        origin: RX,
        target: CX,
        count: fX
      } = XX;
      const aX = [];
      for (let nX = 0; nX < fX; nX++) {
        const XX = KA(nX, fX);
        aX.push((0, ha.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${RX.x}px`,
            top: `${RX.y}px`,
            "--coin-bx": `${XX.x}px`,
            "--coin-by": `${XX.y}px`,
            "--coin-dx": CX.x - RX.x + "px",
            "--coin-dy": CX.y - RX.y + "px",
            "--coin-delay": `${zC(nX,fX)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, ha.jsx)(oa.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, nX))
      }
      return (0, ha.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: aX
      })
    }

    function lA(XX) {
      let {
        day: RX
      } = XX;
      const CX = WX[RX - 1];
      return (0, ha.jsxs)(ha.Fragment, {
        children: [(0, ha.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, ha.jsx)(oa.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, La.e)(CX.dailyRewardCoins)]
        }), CX.dailyRewardItems.map((XX => (0, ha.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, ha.jsx)(oa.b, {
            itemName: XX.dailyRewardItemName,
            amount: 0
          }), "\xd7", XX.dailyRewardItemAmount]
        }, XX.dailyRewardItemName)))]
      })
    }

    function YA(XX) {
      let {
        day: RX
      } = XX;
      const CX = JX(RX);
      return (0, ha.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: WX.map(((XX, fX) => {
          const aX = fX + 1;
          return (0, ha.jsxs)("li", {
            className: fa()("SkyblockDailyRewardTile", {
              Claimed: aX < RX && aX !== CX,
              Today: aX === RX,
              Tomorrow: aX === CX,
              Jackpot: aX === ZX
            }),
            children: [(0, ha.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: aX
            }), (0, ha.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, ha.jsx)(oa.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, La.e)(XX.dailyRewardCoins)]
            }), XX.dailyRewardItems.map((XX => (0, ha.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, ha.jsx)(oa.b, {
                itemName: XX.dailyRewardItemName,
                amount: 0
              }), "\xd7", XX.dailyRewardItemAmount]
            }, XX.dailyRewardItemName)))]
          }, aX)
        }))
      })
    }

    function DA(XX) {
      let {
        view: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)(), fX = (0, zX.useRef)(null), aX = (0, zX.useRef)(null), [nX, AX] = (0, zX.useState)(null);
      (0, zX.useLayoutEffect)((() => {
        var XX;
        const RX = null === (XX = fX.current) || void 0 === XX ? void 0 : XX.getBoundingClientRect();
        if (RX) {
          var CX, nX;
          const XX = Array.from(null !== (CX = null === (nX = aX.current) || void 0 === nX ? void 0 : nX.children) && void 0 !== CX ? CX : [], (XX => kA(XX.getBoundingClientRect())));
          AX({
            origin: kA(RX),
            target: yA(),
            itemOrigins: XX,
            itemTarget: mA()
          })
        }
      }), []);
      const oX = JX(RX.day),
        iX = function(XX, RX) {
          const [CX, fX] = (0, zX.useState)((() => xA() ? XX : 0));
          return (0, zX.useEffect)((() => {
            if (xA()) return;
            const CX = performance.now();
            let aX = 0;
            const nX = AX => {
              const oX = Math.min(Math.max((AX - CX) / RX, 0), 1);
              fX(Math.round(XX * (1 - (1 - oX) ** 3))), oX < 1 && (aX = requestAnimationFrame(nX))
            };
            return aX = requestAnimationFrame(nX), () => {
              cancelAnimationFrame(aX)
            }
          }), [XX, RX]), CX
        }(RX.coins, 450);
      return (0, ha.jsxs)("div", {
        className: fa()("SkyblockDailyReward", {
          Jackpot: RX.day === ZX
        }),
        style: {
          "--daily-duration": `${RX.durationMs}ms`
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
              children: CX("skyblockGame:dailyRewardTitle")
            }), (0, ha.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: CX("skyblockGame:dailyRewardDay", {
                day: String(RX.day)
              })
            })]
          }), (0, ha.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: fX,
            children: [(0, ha.jsx)(oa.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, ha.jsxs)("span", {
              children: ["+", (0, La.e)(iX)]
            })]
          }), RX.items.length > 0 && (0, ha.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: aX,
            children: RX.items.map((XX => (0, ha.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, ha.jsx)(oa.b, {
                itemName: XX.dailyRewardItemName,
                amount: 0
              }), "\xd7", XX.dailyRewardItemAmount]
            }, XX.dailyRewardItemName)))
          }), (0, ha.jsx)(YA, {
            day: RX.day
          }), (0, ha.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [CX("skyblockGame:dailyRewardComeBack"), (0, ha.jsx)(lA, {
              day: oX
            })]
          })]
        }), null !== nX && (0, ha.jsx)(qA, {
          origin: nX.origin,
          target: nX.target,
          count: RX.flyingCoins
        }), null !== nX && nX.itemOrigins.length === RX.items.length && (0, ha.jsx)(vA, {
          items: RX.items,
          origins: nX.itemOrigins,
          target: nX.itemTarget
        })]
      })
    }
    const IA = (0, zX.memo)((function(XX) {
        let {
          controller: RX
        } = XX;
        const CX = (0, da.d)(uC, RX.getSnapshot());
        return CX ? (0, ha.jsx)(DA, {
          view: CX
        }, CX.token) : null
      })),
      wA = "Gold Coin";

    function HA(XX) {
      return 650 + 220 * XX
    }

    function sA(XX) {
      return {
        "--letter-delay": `${HA(XX)}ms`,
        "--letter-land": `${HA(XX)+300}ms`
      }
    }

    function OA(XX) {
      let {
        letterCount: RX
      } = XX;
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
          length: RX
        }, ((XX, RX) => (0, ha.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: sA(RX),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, RX)))]
      })
    }

    function gA(XX) {
      var RX, CX, fX;
      let {
        letter: aX,
        index: nX
      } = XX;
      const {
        t: AX
      } = (0, ca.E)(), oX = null !== (RX = null === (CX = aX.items[0]) || void 0 === CX ? void 0 : CX.itemName) && void 0 !== RX ? RX : wA;
      return (0, ha.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: sA(nX),
        children: [(0, ha.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, ha.jsx)(oa.b, {
            itemName: oX,
            amount: 0
          })
        }), (0, ha.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: AX(aX.reasonKey, null !== (fX = aX.reasonParams) && void 0 !== fX ? fX : void 0)
        }), (0, ha.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [aX.coins > 0 && (0, ha.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, ha.jsx)(oa.b, {
              itemName: wA,
              amount: 0
            }), "+", (0, La.e)(aX.coins)]
          }), aX.items.map(((XX, RX) => (0, ha.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, ha.jsx)(oa.b, {
              itemName: XX.itemName,
              amount: 0
            }), XX.label, " \xd7", XX.amount]
          }, RX)))]
        })]
      })
    }

    function EA(XX) {
      let {
        view: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)();
      return (0, ha.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${RX.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${HA(RX.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, ha.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, ha.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, ha.jsx)(OA, {
              letterCount: RX.letters.length
            }), (0, ha.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: CX("skyblockGame:mailboxTitle")
            })]
          }), (0, ha.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: RX.letters.map(((XX, RX) => (0, ha.jsx)(gA, {
              letter: XX,
              index: RX
            }, RX)))
          }), RX.more > 0 && (0, ha.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: CX("skyblockGame:mailboxMore", {
              count: String(RX.more)
            })
          })]
        })
      })
    }
    const tA = (0, zX.memo)((function(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(ZC, RX.getSnapshot());
      return CX ? (0, ha.jsx)(EA, {
        view: CX
      }, CX.token) : null
    }));

    function rA(XX) {
      let {
        controller: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)(), fX = (0, da.d)(Tf, RX.getSnapshot());
      if (null === fX) return null;
      const aX = fX.fullSet ? "empty" === fX.fuelState ? {
        text: CX("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: CX("skyblockGame:magmawardHudFullSet", {
          worn: String(fX.wornCount)
        }),
        tone: "partial"
      };
      return (0, ha.jsx)(na.c, {
        placement: "statBars",
        children: (0, ha.jsxs)("div", {
          className: fa()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${fX.fuelState}`, {
            "SkyblockMagmawardHud-partial": !fX.fullSet,
            "SkyblockMagmawardHud-armed": fX.fullSet && "empty" !== fX.fuelState
          }),
          children: [null !== fX.flare && (0, ha.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${fX.flare}`
          }, `flare:${fX.flareToken}`), (0, ha.jsx)("div", {
            className: fa()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: fX.setLit
            }),
            children: fX.pieces.map(((XX, RX) => (0, ha.jsx)("div", {
              className: fa()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: XX.worn,
                SkyblockMagmawardPieceJustWorn: XX.justWorn
              }),
              children: (0, ha.jsx)(oa.b, {
                itemName: XX.itemName,
                amount: 0
              })
            }, `${RX}:${XX.wornToken}`)))
          }, `pieces:${fX.setLitToken}`), (0, ha.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, ha.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, ha.jsxs)("div", {
              className: fa()("SkyblockMagmawardFuelCounter", fX.pulse && `SkyblockMagmawardFuelCounter-${fX.pulse}`),
              children: [(0, ha.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, ha.jsx)(oa.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, ha.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: fX.fuel
              })]
            }, `counter:${fX.pulseToken}`), "burn" === fX.pulse && (0, ha.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${fX.pulseToken}`)]
          }), aX && (0, ha.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${aX.tone} SmallTextBold`,
            children: aX.text
          })]
        })
      })
    }

    function Xo(XX) {
      let {
        controller: RX
      } = XX;
      const {
        t: CX,
        selectedLanguage: fX
      } = (0, ca.E)(), aX = (0, da.d)(jf, RX.getSnapshot());
      return null === aX ? null : (0, ha.jsx)(na.c, {
        placement: "statBars",
        children: (0, ha.jsxs)("div", {
          className: fa()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: aX.inRange
          }),
          style: {
            "--glowtide-colour": aX.colour
          },
          "aria-label": CX("skyblockGame:glowtideChipLabel"),
          children: [(0, ha.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), aX.inRange ? (0, ha.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: CX("skyblockGame:glowtideChipInRange")
          }, `call:${aX.inRangeToken}`) : (0, ha.jsxs)(ha.Fragment, {
            children: [(0, ha.jsx)("div", {
              ref: RX.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, ha.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: CX("skyblockGame:waypointDistance", {
                distance: uX(aX.distance, fX.code)
              })
            })]
          })]
        })
      })
    }

    function Ro(XX) {
      let {
        controller: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)(), fX = (0, da.d)(zf, RX.getSnapshot());
      return null === fX ? null : (0, ha.jsx)(na.c, {
        placement: "statBars",
        children: (0, ha.jsxs)("div", {
          className: fa()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: fX.full
          }),
          "aria-label": CX("skyblockGame:glowMeterLabel", {
            fill: String(fX.fill),
            dh: String(fX.dh)
          }),
          children: [fX.burst && (0, ha.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${fX.burstToken}`), (0, ha.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, ha.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${fX.ratio})`
              }
            }), fX.gained && (0, ha.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${fX.gainToken}`), fX.full && Array.from({
              length: 5
            }, ((XX, RX) => (0, ha.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, RX)))]
          }), fX.full && fX.rares.map((XX => (0, ha.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, ha.jsx)(oa.b, {
              itemName: XX,
              amount: 0
            })
          }, XX))), fX.ready && (0, ha.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, ha.jsx)("span", {
              children: CX("skyblockGame:glowMeterReady")
            })
          }, `ready:${fX.fullToken}`)]
        })
      })
    }

    function Co(XX) {
      let {
        controller: RX
      } = XX;
      const {
        t: CX
      } = (0, ca.E)(), fX = (0, da.d)(Zf, RX.getSnapshot());
      if (null === fX) return null;
      const aX = "waiting" === fX.phase,
        nX = {
          animationDuration: `${fX.waitMs}ms`,
          animationDelay: -fX.elapsedMs + "ms"
        },
        AX = aX ? void 0 : {
          animationDuration: `${fX.waitMs}ms`
        };
      return (0, ha.jsxs)("div", {
        className: aX ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [aX && (0, ha.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((XX, RX) => (0, ha.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, RX))), (0, ha.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: nX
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
              style: nX
            })]
          }), (0, ha.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, ha.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: AX,
          children: CX(fX.line)
        }, fX.lineIndex)]
      }, fX.token)
    }

    function fo(XX) {
      let {
        chart: RX,
        showHere: CX,
        className: fX
      } = XX;
      return (0, ha.jsx)("div", {
        className: fa()("SkyblockTideChartGrid", fX, null !== RX.pictureName && "Complete"),
        "aria-hidden": "true",
        children: RX.cells.map(((XX, fX) => {
          const aX = 0 !== (RX.pulseCells & 1 << fX),
            nX = RX.castCell === fX;
          return (0, ha.jsx)("span", {
            className: fa()("SkyblockTideChartCell", `Cell-${XX}`, aX && "Pulse", nX && "Cast", CX && RX.hereCell === fX && "Here")
          }, `${fX}:${aX?`p${RX.pulseToken}`:""}:${nX?`c${RX.castToken}`:""}`)
        }))
      })
    }

    function ao(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(pf, RX.getSnapshot()),
        {
          t: fX
        } = (0, ca.E)(),
        aX = CX.chip;
      if (!CX.enabled || null === aX) return null;
      const nX = fX("skyblockGame:tideChartsChipLabel", {
        island: aX.islandName,
        lit: String(aX.lit),
        ink: String(aX.ink)
      });
      return (0, ha.jsx)(na.c, {
        placement: "statBars",
        children: (0, ha.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: fa()("SkyblockTideChartsChip", CX.open && "Open", null !== aX.pictureName && "Complete"),
          "aria-label": nX,
          title: nX,
          onMouseDown: XX => {
            XX.preventDefault()
          },
          onClick: RX.toggle,
          children: [(0, ha.jsx)(fo, {
            chart: aX,
            showHere: !1,
            className: "Mini"
          }), (0, ha.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [aX.lit, "/", aX.ink]
          })]
        })
      })
    }

    function no(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, da.d)(pf, RX.getSnapshot()),
        {
          t: fX
        } = (0, ca.E)(),
        aX = za(),
        nX = CX.card;
      return CX.enabled && null !== nX ? (0, ha.jsx)(ua.b, {
        show: CX.open,
        close: RX.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, ha.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: aX,
          onKeyDown: Sa,
          children: [(0, ha.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, ha.jsxs)("div", {
              children: [(0, ha.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: fX("skyblockGame:tideChartsTitle")
              }), (0, ha.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: fX("skyblockGame:tideChartsIntro")
              })]
            }), (0, ha.jsx)(ja.j, {
              padIgnore: !0,
              ariaLabel: fX("skyblockGame:tideChartsClose"),
              onClick: RX.dismiss
            })]
          }), CX.tabs.length > 1 && (0, ha.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": fX("skyblockGame:tideChartsIslands"),
            children: CX.tabs.map((XX => (0, ha.jsx)("button", {
              type: "button",
              className: fa()("SkyblockTideChartsTab", XX.selected && "Selected"),
              "aria-pressed": XX.selected,
              onClick: () => {
                RX.UP(XX.island)
              },
              children: XX.name
            }, XX.island)))
          }), (0, ha.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, ha.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": nX.gridLabel,
              children: (0, ha.jsx)(fo, {
                chart: nX,
                showHere: !0,
                className: "Large"
              })
            }), (0, ha.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, ha.jsx)("h3", {
                children: nX.islandName
              }), (0, ha.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: nX.litText
              }), null === nX.pictureName ? (0, ha.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: fX("skyblockGame:tideChartsPictureHidden")
              }) : (0, ha.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: fX("skyblockGame:tideChartsPictureRevealed", {
                  picture: nX.pictureName
                })
              }, nX.pictureName), (0, ha.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, ha.jsxs)("li", {
                  children: [(0, ha.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), fX("skyblockGame:tideChartsLegendLit")]
                }), (0, ha.jsxs)("li", {
                  children: [(0, ha.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), fX("skyblockGame:tideChartsLegendClear")]
                }), null !== nX.hereCell && (0, ha.jsxs)("li", {
                  children: [(0, ha.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), fX("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, ha.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, ha.jsx)("span", {
                  children: CX.turnsText
                }), (0, ha.jsx)("span", {
                  children: CX.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Ao(XX) {
      var RX;
      let {
        controller: CX
      } = XX;
      const {
        selectedLanguage: fX
      } = (0, ca.E)(), aX = fX.code;
      (0, zX.useEffect)((() => {
        CX.setTranslator(((XX, RX) => (0, ca.z)(aX, XX, RX)), aX, ((XX, RX) => (0, ca.r)(aX, XX, RX)))
      }), [CX, aX]);
      const nX = (0, da.d)(LX, CX.map.getSnapshot()),
        {
          openInGameMenuName: AX
        } = (0, aa.n)(["openInGameMenuName"]);
      return (0, ha.jsxs)(ha.Fragment, {
        children: [(0, ha.jsx)(MA, {
          controller: CX.quests,
          display: CX.navigation.display
        }), nX.enabled && !AX && (0, ha.jsx)(Ua, {
          controller: CX.navigation
        }), (0, ha.jsx)(Pa, {
          controller: CX,
          minimap: nX.enabled && (null === (RX = nX.presentation) || void 0 === RX ? void 0 : RX.minimap) && (0, ha.jsx)(Ma, {
            view: nX.presentation.minimap,
            navigation: CX.navigation,
            controller: CX.map
          }),
          children: (0, ha.jsx)(la, {
            controller: CX.quests,
            surface: "hud"
          })
        }), (0, ha.jsx)(pA, {
          controller: CX.navigation
        }), (0, ha.jsx)(FA, {
          controller: CX.portalTransit
        }), (0, ha.jsx)(IA, {
          controller: CX.dailyReward
        }), (0, ha.jsx)(tA, {
          controller: CX.mailbox
        }), (0, ha.jsx)(rA, {
          controller: CX.magmaward
        }), (0, ha.jsx)(Xo, {
          controller: CX.glowtide
        }), (0, ha.jsx)(Dn, {
          controller: CX.passage
        }), (0, ha.jsx)(ao, {
          controller: CX.tideCharts
        }), (0, ha.jsx)(Ro, {
          controller: CX.glowMeter
        }), (0, ha.jsx)(RA, {
          controller: CX.reachLog
        }), (0, ha.jsx)(Co, {
          controller: CX.hushWait
        }), (0, ha.jsx)(En, {
          controller: CX.lampLight
        }), (0, ha.jsx)(Fa, {
          controller: CX.skills,
          surface: "hud"
        })]
      })
    }

    function oo(XX) {
      let {
        controller: RX
      } = XX;
      return (0, ha.jsxs)(ha.Fragment, {
        children: [(0, ha.jsx)(Va, {
          controller: RX.map,
          navigation: RX.navigation
        }), (0, ha.jsx)(Fa, {
          controller: RX.skills,
          surface: "menu"
        }), (0, ha.jsx)(la, {
          controller: RX.quests,
          surface: "menu"
        }), (0, ha.jsx)(zn, {
          controller: RX.dungeons
        }), (0, ha.jsx)(Jn, {
          controller: RX.collections
        }), (0, ha.jsx)(Vn, {
          controller: RX.questGraph
        }), (0, ha.jsx)(yn, {
          controller: RX.forge
        }), (0, ha.jsx)(qn, {
          controller: RX.smuggler
        }), (0, ha.jsx)(rn, {
          controller: RX.keepersChair,
          lampLight: RX.lampLight
        }), (0, ha.jsx)(SA, {
          controller: RX.reachLog,
          regulars: RX.regulars,
          hiddenWaters: RX.hiddenWaters
        }), (0, ha.jsx)(nA, {
          controller: RX.regulars
        }), (0, ha.jsx)(wn, {
          controller: RX.passage
        }), (0, ha.jsx)(no, {
          controller: RX.tideCharts
        }), (0, ha.jsx)(ZA, {
          controller: RX.dialogue
        }), (0, ha.jsx)(JA, {
          controller: RX.autographs
        })]
      })
    }
    var io = CX(37839);
    const Lo = xC + lC;

    function co(XX, RX) {
      const CX = [{
        sound: "rpgKnifeSlice1",
        beat: xC,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: xC,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: xC,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: xC,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: xC,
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
        UP: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: Lo + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        UP: !0,
        beat: Lo + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: Lo + 60,
        lead: 180,
        volume: .5 + .06 * XX,
        rate: .82 + .07 * XX
      }];
      return XX >= 4 && CX.push({
        sound: "exp_levelup",
        beat: Lo + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), RX && CX.push({
        sound: "trumpetFlare",
        beat: Lo + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), CX.push({
        sound: "harp_pling",
        beat: yC,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), CX
    }
    class ho {
      constructor(XX) {
        this.deps = XX, this.pending = new Map, this.localHook = null
      }
      hookWaiting(XX, RX) {
        this.pending.delete(XX);
        const CX = this.deps.now();
        if (null === RX) {
          var fX;
          if ((null === (fX = this.localHook) || void 0 === fX ? void 0 : fX.hookId) === XX) {
            const XX = CX >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(XX)
          }
          return
        }
        const aX = CX + RX;
        this.settle(XX, aX) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(XX, {
          untilMs: CX + 1e3,
          biteAtMs: aX
        }))
      }
      getLocalHook() {
        var XX, RX;
        return null !== (XX = null === (RX = this.localHook) || void 0 === RX ? void 0 : RX.hookId) && void 0 !== XX ? XX : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const XX = this.deps.now();
        for (const [RX, {
            untilMs: CX,
            biteAtMs: fX
          }] of this.pending)(this.settle(RX, fX) || XX > CX) && this.pending.delete(RX)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(XX, RX) {
        const CX = this.deps.getLineOwner(XX);
        if (null === CX) return !1;
        if (!this.deps.isLocalPlayer(CX)) return !0;
        if (this.localHook = {
            hookId: XX,
            biteAtMs: RX
          }, !this.deps.isHushWaiting()) {
          const [RX, CX] = this.deps.getHookPosition(XX);
          this.deps.onCastLanded(RX, CX)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var Po = CX(3047);
    const Go = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      No = {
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
    class eo {
      constructor(XX) {
        this.deps = XX, this.tell = null
      }
      receiveTell(XX) {
        let {
          biteTellTier: RX
        } = XX;
        this.tell = {
          tier: RX,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(XX) {
        const RX = this.tell;
        if (this.tell = null, !XX) return;
        const CX = null !== RX && this.deps.now() - RX.atMs <= 3e3 ? RX.tier : 0;
        this.deps.vibrate(Go[CX])
      }
      burstAtHook() {
        const XX = this.tell,
          RX = this.deps.getLocalHookPosition();
        null === XX || XX.burst || null === RX || (XX.burst = !0, this.deps.playParticles(function(XX, RX) {
          let [CX, fX, aX] = RX;
          const {
            count: nX,
            rise: AX,
            colour: oX
          } = No[XX], [iX, LX, cX] = oX;
          return {
            texture: "glint",
            pos1: [CX - .3, fX, aX - .3],
            pos2: [CX + .3, fX + .2, aX + .3],
            dir1: [-.6, AX, -.6],
            dir2: [.6, 1.4 * AX, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: nX,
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
              minColor: [iX, LX, cX, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [iX, LX, cX, 0],
              maxColor: [iX, LX, cX, 0]
            }],
            blendMode: Po.g.Add,
            hideDist: 48
          }
        }(XX.tier, RX)))
      }
    }
    var bo = CX(1335),
      Qo = CX(2148),
      To = CX(34),
      uo = CX(40242),
      jo = CX(210);
    const So = jo.d.Nb * jo.d.playerEyeToHeightRatio;
    class zo {
      constructor(XX) {
        this.host = XX, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      ld(XX) {
        this.lava = XX, this.nextUpdateAt = 0
      }
      Id() {
        var XX;
        const RX = this.host.now();
        if (RX < this.nextUpdateAt) return;
        this.nextUpdateAt = RX + 250;
        const CX = this.host.playerPosition(),
          fX = CX && this.findNearest([CX[0], CX[1] + So, CX[2]]);
        if (!fX || fX.distance >= 40) return void this.stop();
        const aX = .5 * Math.min(1, (40 - fX.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(aX) : this.loop = this.host.play("lavaFlow", aX, fX.position, 40 + So, 9, !0), null === (XX = this.loop) || void 0 === XX || XX.setPosition(fX.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var XX;
        null === (XX = this.loop) || void 0 === XX || XX.stop(), this.loop = null
      }
      findNearest(XX) {
        let RX = -1,
          CX = 1 / 0;
        for (let fX = 0; fX < this.lava.length; fX += 3) {
          const aX = this.lava[fX] - XX[0],
            nX = this.lava[fX + 1] - XX[1],
            AX = this.lava[fX + 2] - XX[2],
            oX = aX * aX + nX * nX + AX * AX;
          oX < CX && (CX = oX, RX = fX)
        }
        return RX < 0 ? null : {
          position: [this.lava[RX], this.lava[RX + 1], this.lava[RX + 2]],
          distance: Math.sqrt(CX)
        }
      }
    }
    var Wo = CX(2122),
      Zo = CX(40251);
    const Jo = {
      "Grey Portal": "Gray"
    };
    for (const xo of dX.ed) Jo[`${xo} Portal`] = xo;
    const po = Object.keys(Jo),
      Bo = Object.fromEntries(po.map((XX => [XX, (0, dX.hb)(dX.T[`${(0,dX.df)(Jo[XX])}Team`])])));
    Object.fromEntries(po.map((XX => [XX, dX.T[`${(0,dX.df)(Jo[XX])}UiText`]])));
    class Vo {
      constructor(XX, RX) {
        this.presentation = XX, this.portal = RX, this.unlocked = void 0
      }
      ld(XX) {
        const RX = !1 === this.unlocked && XX;
        this.unlocked = XX, this.Id();
        const {
          min: CX,
          max: fX,
          unlockedBlock: aX
        } = this.portal;
        if (RX && this.presentation.hasChunk(...CX)) {
          const [XX, RX, nX] = Bo[aX];
          this.presentation.playParticles({
            pos1: [...CX],
            pos2: fX.map((XX => XX + 1)),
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
              minColor: [XX, RX, nX, 1],
              maxColor: [Math.min(255, XX + 55), Math.min(255, RX + 55), Math.min(255, nX + 90), 1]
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
      Id() {
        var XX;
        const RX = this.unlocked ? this.portal.unlockedBlock : null !== (XX = this.portal.lockedBlock) && void 0 !== XX ? XX : "Light Gray Portal",
          {
            min: CX,
            max: fX
          } = this.portal;
        for (let aX = CX[0]; aX <= fX[0]; aX++)
          for (let XX = CX[1]; XX <= fX[1]; XX++)
            for (let nX = CX[2]; nX <= fX[2]; nX++) this.presentation.hasChunk(aX, XX, nX) && this.presentation.Yz(aX, XX, nX) !== RX && this.presentation.jU(aX, XX, nX, RX)
      }
    }
    var Mo = CX(40108);
    CX(40091);
    const Uo = {
        farming_1: {
          raises: XX => "NPC" === XX.type && "chef" === XX.variation,
          rise: .4
        },
        fishing_1: {
          raises: XX => "Draugr Warper" === XX.type,
          rise: .4
        }
      },
      Fo = (XX, RX, CX, aX) => {
        let {
          localPlayerId: nX
        } = aX;
        const AX = new Ra({
          translate: (XX, RX) => (0, ca.z)(bo.d.get().getCurrentLanguageCode(), XX, RX),
          translateWithIcons: (XX, RX) => (0, ca.r)(bo.d.get().getCurrentLanguageCode(), XX, RX),
          setMenuOpen: XX => {
            XX ? (0, IX.x)() : (0, IX.h)()
          },
          dismissMenu: IX.i,
          publishSkills: XX => {
            wX.j.ed(KR, XX, !0)
          },
          publishQuests: XX => {
            wX.j.ed(DR, XX, !0)
          },
          publishQuestNotification: XX => {
            wX.j.ed(IR, XX, !0)
          },
          publishDungeons: XX => {
            wX.j.ed(sR, XX, !0)
          },
          publishCollections: XX => {
            wX.j.ed(NC, XX, !0)
          },
          publishMap: XX => {
            wX.j.ed(LX, XX, !0)
          },
          publishHud: XX => {
            wX.j.ed(tf, XX, !0)
          },
          publishPortalTransit: XX => {
            wX.j.ed(bC, XX, !0)
          },
          isLoadingScreenUp: () => aa.d.get("loadingOverlayVisible"),
          publishDailyReward: XX => {
            wX.j.ed(uC, XX, !0)
          },
          publishMailbox: XX => {
            wX.j.ed(ZC, XX, !0)
          },
          publishQuestGraph: XX => {
            wX.j.ed(pC, XX, !0)
          },
          publishForge: XX => {
            wX.j.ed(OC, XX, !0)
          },
          publishSmuggler: XX => {
            wX.j.ed(tC, XX, !0)
          },
          publishKeepersChair: XX => {
            wX.j.ed(of, XX, !0)
          },
          publishReachLog: XX => {
            wX.j.ed(df, XX, !0)
          },
          publishLampLight: XX => {
            wX.j.ed(bf, XX, !0)
          },
          publishMagmaward: XX => {
            wX.j.ed(Tf, XX, !0)
          },
          publishGlowtide: XX => {
            wX.j.ed(jf, XX, !0)
          },
          publishGlowMeter: XX => {
            wX.j.ed(zf, XX, !0)
          },
          publishHushWait: XX => {
            wX.j.ed(Zf, XX, !0)
          },
          publishPassage: XX => {
            wX.j.ed(Rf, XX, !0)
          },
          publishTideCharts: XX => {
            wX.j.ed(pf, XX, !0)
          },
          publishRegulars: XX => {
            wX.j.ed(kf, XX, !0)
          },
          publishHiddenWaters: XX => {
            wX.j.ed(lf, XX, !0)
          },
          publishDialogue: XX => {
            wX.j.ed(Df, XX, !0)
          },
          publishAutographs: XX => {
            wX.j.ed(Of, XX, !0)
          },
          onDailyRewardStarted: XX => {
            MX.playSound(nX, XX.day === ZX ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (XX, RX) => {
            MX.playSound(nX, "exp_collect", .35, 1 + .6 * XX / (RX - 1)), wX.j.ed(jC, XX === RX - 1)
          },
          onDailyRewardItemLanded: XX => {
            MX.playSound(nX, "pickUp", .6, 1 + .15 * XX)
          },
          onMailboxStarted: () => {
            MX.playSound(nX, "rpgMetalClick", .6, 1), MX.playSound(nX, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            MX.sendCommand("skyblockDailyRewardDone")
          },
          journeyStorage: To.m,
          requestTracking: XX => {
            MX.sendCommand(`quests track ${XX}`)
          },
          requestDungeonEnter: (XX, RX) => {
            MX.sendCommand(`dungeonEnter ${XX} ${RX}`)
          },
          requestQuestJump: XX => {
            MX.sendCommand(`${UX} jump ${XX}`)
          },
          requestQuestArrive: (XX, RX) => {
            const CX = `${UX} arrive ${XX}`;
            MX.sendCommand(RX ? `${CX} complete` : CX)
          },
          requestForge: XX => {
            let {
              blade: RX,
              guard: CX,
              handle: fX
            } = XX;
            MX.sendCommand(`forge ${RX} ${CX} ${fX}`)
          },
          requestDialogue: () => {
            MX.sendCommand("quests dialogue")
          },
          requestSmuggle: (XX, RX) => {
            MX.sendCommand(`smuggle ${XX} ${RX}`)
          },
          requestKeepersChairAim: XX => {
            MX.sendCommand(`keeperschair-aim ${XX}`)
          },
          requestReachLogOpen: () => {
            MX.sendCommand("reachlog-open")
          },
          requestLampLight: XX => {
            MX.sendCommand(`${XX}`)
          },
          requestTravel: XX => {
            MX.sendCommand(`map travel ${XX.kind} ${XX.id} ${XX.requestId}`)
          }
        });
        let oX, iX, cX, hX, PX, QX, TX, uX, jX, WX, JX, BX, VX, MX, FX = null;
        const mX = Uo[null !== CX && void 0 !== CX ? CX : ""],
          qX = (XX, RX) => {
            null !== mX && void 0 !== mX && mX.raises(RX) && MX.setNametagOffset(XX, mX.rise)
          },
          lX = new eo({
            getLocalHookPosition: () => {
              const XX = sX.getLocalHook();
              return null !== XX && MX.checkValid(XX) ? MX.iW(XX) : null
            },
            playParticles: XX => {
              MX.playParticleEffect(XX)
            },
            vibrate: XX => {
              HX.f.play("fishBite", XX)
            },
            now: () => performance.now()
          }),
          sX = new ho({
            getLineOwner: XX => MX.checkValid(XX) ? MX.getLineOwner(XX) : null,
            isLocalPlayer: XX => MX.isLocalPlayer(XX),
            getHookPosition: XX => {
              const [RX, , CX] = MX.iW(XX);
              return [RX, CX]
            },
            isHushWaiting: () => {
              var XX;
              return "waiting" === (null === (XX = AX.hushWait.getSnapshot()) || void 0 === XX ? void 0 : XX.phase)
            },
            onCastLanded: (XX, RX) => {
              AX.tideCharts.castLanded(XX, RX)
            },
            onLocalHookSettled: () => {
              lX.onLocalHookSettled()
            },
            onLocalWaitEnded: XX => {
              lX.onLocalWaitEnded(XX)
            },
            now: () => performance.now()
          }),
          OX = new zo({
            now: () => performance.now(),
            playerPosition: () => MX.checkValid(nX) ? MX.iW(nX) : null,
            play: (XX, RX, CX, fX, aX, AX) => MX.playSound(nX, XX, RX, 1, {
              tC: CX,
              maxHearDist: fX,
              refDistance: aX
            }, AX)
          }),
          gX = new Map;
        let EX;
        return {
          onCreate: XX => {
            if (MX = XX, FX = new Zo.SkyblockEntityFacing(XX, mX ? qX : null), AX.portalTransit.resumeArrival(null !== CX && void 0 !== CX ? CX : null), (null !== CX && void 0 !== CX ? CX : fX) === fX) {
              let XX = -1 / 0;
              EX = wX.j.subscribe("toggleMenu", (RX => {
                const CX = performance.now();
                "inventory|Workbench" !== RX || "cross_to_hub" !== AX.quests.getTrackedQuestId() || CX - XX < 1e4 || (XX = CX, MX.sendCommand("skyblockWorkbenchOpened"))
              }))
            }
            for (const [fX, aX] of Object.entries(null !== (RX = xX[null !== CX && void 0 !== CX ? CX : ""]) && void 0 !== RX ? RX : {})) {
              var RX;
              gX.set(fX, new Vo({
                hasChunk: (RX, CX, fX) => XX.isBlockInLoadedChunk(RX, CX, fX),
                Yz: (RX, CX, fX) => XX.blockIdToBlockName(XX.getBlockId(RX, CX, fX)),
                jU: (RX, CX, fX, aX) => {
                  XX.jU(RX, CX, fX, aX)
                },
                playParticles: RX => {
                  XX.playParticleEffect(RX)
                }
              }, aX))
            }
            VX = (0, Wo.d)((XX => (0, WR.g)(XX) ? (0, WR.d)(XX) : null)), AX.resolveItemName = (RX, CX) => {
              const fX = XX.getItemStat(nX, RX, "displayName");
              return fX && "object" === typeof fX && "translationKey" in fX ? CX(fX.translationKey, (0, ca.q)(fX.params, Qo.d.shown)) : "string" === typeof fX ? CX(fX) : RX
            }, AX.quests.notifications.onShown = XX => {
              "quest" === XX ? MX.playSound(nX, "magicAccent1", 1, 1) : "skillLevel" === XX ? MX.playSound(nX, "magicAccent1", 1, .6) : "landmark" === XX ? MX.playSound(nX, "trumpetFlare", 1, .6) : "npcNote" === XX ? MX.playSound(nX, "magicAccent2", .8, 1.1) : "started" === XX ? MX.playSound(nX, (0, io.f)("bigDrumSwish"), 1, 1) : MX.playSound(nX, (0, io.f)("rpgHandleSmallLeather"), 1, 1)
            }, AX.forge.onPartSelected = () => {
              MX.playSound(nX, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, AX.forge.onOpened = () => {
              ! function(XX) {
                XX.preloadSounds(co(4, !0).map((XX => XX.sound)))
              }(XX)
            }, AX.forge.onForgeStarted = (RX, CX, fX) => function(XX, RX, CX, fX, aX) {
              const nX = [],
                AX = [],
                oX = CX => {
                  const fX = XX.playSound(RX, CX.UP ? (0, io.f)(CX.sound) : CX.sound, CX.volume, CX.rate);
                  fX && (AX.push(fX), void 0 !== CX.cutAfter && nX.push(setTimeout((() => {
                    fX.fade(fX.getVolume(), 0, 300)
                  }), CX.cutAfter)))
                };
              for (const iX of co(CX, fX)) aX ? nX.push(setTimeout((() => {
                oX(iX)
              }), Math.max(0, iX.beat - iX.lead / iX.rate))) : iX.beat !== xC && "magicAccent2" !== iX.sound && "trumpetFlare" !== iX.sound || oX(iX);
              return () => {
                for (const XX of nX) clearTimeout(XX);
                for (const XX of AX) XX.fade(XX.getVolume(), 0, 120)
              }
            }(XX, nX, RX, CX, fX), AX.smuggler.onBought = () => {
              (0, uo.d)(MX, nX)
            }, AX.compass.register(new GX(AX.map, !0)), AX.compass.register(new GX(AX.map, !1)), AX.compass.register(new eX(AX.map)), AX.compass.register(new bX((() => AX.quests.getSnapshot().compassTarget)));
            for (const CX of ["enemy", "npc"]) AX.compass.register(new NX(AX.map, CX, (RX => XX.checkValid(RX) ? XX.iW(RX) : void 0), (RX => XX.isAlive(RX))))
          },
          onAfterRender: (XX, RX) => {
            const CX = MX.checkValid(nX) ? MX.iW(nX) : null;
            AX.navigation.afterRender(CX, performance.now(), RX), AX.glowtide.afterRender(CX, RX.cameraHeading), AX.tideCharts.afterRender(CX), sX.afterRender()
          },
          onClose: () => {
            var XX, RX, CX, fX, aX, nX, LX, dX, GX, NX, eX, bX, QX, SX, zX;
            EX && wX.j.unsubscribe(EX), null === (XX = VX) || void 0 === XX || XX(), OX.dispose(), null === (RX = FX) || void 0 === RX || RX.dispose(), sX.dispose(), AX.dispose(), null === (CX = oX) || void 0 === CX || CX(), null === (fX = iX) || void 0 === fX || fX(), null === (aX = cX) || void 0 === aX || aX(), null === (nX = hX) || void 0 === nX || nX(), null === (LX = PX) || void 0 === LX || LX(), null === (dX = TX) || void 0 === dX || dX(), null === (GX = undefined) || void 0 === GX || GX(), null === (NX = uX) || void 0 === NX || NX(), null === (eX = jX) || void 0 === eX || eX(), null === (bX = WX) || void 0 === bX || bX(), null === (QX = JX) || void 0 === QX || QX(), null === (SX = undefined) || void 0 === SX || SX(), null === (zX = BX) || void 0 === zX || zX()
          },
          onPlayerChangeBlock: (XX, RX, fX, aX, oX, iX) => {
            if (XX === nX && "Air" === iX) {
              const XX = MX.getClientOption(nX, "creative");
              AX.skills.predictBlock([RX, fX, aX], oX, XX);
              const iX = function(XX, RX) {
                  if ("hub" === RX || "farming_1" === RX || "mining_1" === RX) return !vX.has(XX) || "hub" !== RX && "mining_1" !== RX ? Object.hasOwn(kX, XX) ? kX[XX] : void 0 : yX
                }(oX, CX),
                LX = ("hub" === CX || "mining_1" === CX) && (dX.Wd.some((XX => XX === oX)) || Object.hasOwn(KX, oX) || "mining_1" === CX && "Block of Coal" === oX);
              XX || void 0 === iX && !LX || MX.jU(RX, fX, aX, null !== iX && void 0 !== iX ? iX : yX)
            }
          },
          onPlayerAttackEntity: (XX, RX) => {
            if (XX !== nX || "Player" !== MX.getEntityType(RX)) return;
            const [CX, fX, aX] = MX.iW(RX);
            MX.burstParticlePreset("critical", [CX, fX + 1, aX], 10)
          },
          onChangeBlockFail: XX => {
            for (const {
                cR: RX
              }
              of XX) AX.skills.rejectBlock(RX)
          },
          onReceivedMessageFromServer: (XX, RX) => {
            if ("skyblockGatedPortal" === XX) {
              var CX;
              const [XX, fX] = RX;
              return void(null === (CX = gX.get(XX)) || void 0 === CX || CX.ld(fX))
            }
            if ("skyblockDailyReward" === XX) return void AX.dailyReward.ld(RX);
            if ("skyblockMailbox" === XX) return void AX.mailbox.ld(RX);
            if ("skyblockPortalTransit" === XX) return void AX.portalTransit.ld(RX);
            if ("skyblockLava" === XX) return void OX.ld(RX);
            if ("skyblockForge" === XX) return void AX.forge.ld(RX);
            if ("skyblockMagmaward" === XX) return void AX.magmaward.ld(RX);
            if ("skyblockGlowtide" === XX) return void AX.glowtide.ld(RX);
            if ("skyblockGlowMeter" === XX) return void AX.glowMeter.ld(RX);
            if ("skyblockHushWait" === XX) return void AX.hushWait.ld(RX);
            if ("skyblockPassage" === XX) {
              const XX = RX;
              return AX.passage.ld(XX), AX.reachLog.receivePassagePhase(XX.passagePhase), WX ??= (0, SX.y)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: AX.passage.show
              }), void AX.keepersChair.receivePassage({
                keepersChairPassagePhase: XX.passagePhase,
                keepersChairPassageNextPhase: XX.passageNextPhase,
                keepersChairPassageTurnsInMs: XX.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === XX) {
              const XX = RX;
              return AX.tideCharts.ld(XX), void(XX.tideCharts.length > 0 && (JX ??= (0, SX.y)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: AX.tideCharts.show
              })))
            }
            if (XX === YX.z) {
              var fX;
              const {
                hookId: XX,
                waiting: CX
              } = RX;
              return void sX.hookWaiting(XX, null !== (fX = null === CX || void 0 === CX ? void 0 : CX.remainingMs) && void 0 !== fX ? fX : null)
            }
            if ("skyblockBiteTell" === XX) return void lX.receiveTell(RX);
            if ("skyblockSmuggler" === XX) return void AX.smuggler.ld(RX);
            if ("skyblockKeepersChair" === XX) return AX.keepersChair.ld(RX), void AX.lampLight.setAtChair(AX.keepersChair.isAtChair());
            if ("skyblockLampLight" === XX) {
              const XX = RX;
              var aX;
              if (AX.lampLight.ld(XX), XX.lampLightReleasing) jX ??= (0, SX.y)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  AX.lampLight.setRelease(!1)
                }
              });
              else null === (aX = jX) || void 0 === aX || aX(), jX = void 0;
              return
            }
            if ("skyblockRegulars" === XX) return void AX.regulars.ld(RX);
            if ("skyblockHiddenWaters" === XX) return void AX.hiddenWaters.ld(RX);
            if ("skyblockReachLog" === XX) return AX.reachLog.ld(RX), void(uX ??= (0, SX.y)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Pf
              },
              onClick: AX.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === XX) {
              for (const [XX, CX, fX, aX] of RX) MX.jU(XX, CX, fX, aX);
              return
            }
            if ("skyblockHud" === XX) AX.receiveHud(RX);
            else if ("skyblockMap" === XX) AX.map.ld(RX);
            else if (XX === DX.f) AX.skills.ld(RX);
            else if (XX === pX && "dialogue" === RX.kind) AX.dialogue.ld(RX);
            else if (XX === pX) AX.quests.ld(RX);
            else if ("skyblockDungeons" === XX) AX.dungeons.ld(RX);
            else if ("sbCollections" === XX) AX.collections.ld(RX);
            else if ("skyblockQuestGraph" === XX) AX.questGraph.ld(RX);
            else {
              if ("skyblockAutographs" !== XX) return;
              AX.autographs.ld(RX)
            }
            if (!iX && AX.map.getSnapshot().enabled) {
              const XX = (0, SX.y)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: AX.map.show
                }),
                RX = (0, IX.D)(AX.map.show);
              iX = () => {
                XX(), RX()
              }
            }!cX && AX.skills.getSnapshot().enabled && (cX = (0, SX.y)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: AX.skills.show
            })), !TX && AX.collections.getSnapshot().enabled && (TX = (0, SX.y)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: AX.collections.show
            })), !hX && AX.quests.getSnapshot().enabled && (hX = (0, SX.y)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: AX.quests.show
            })), !BX && AX.autographs.getSnapshot().enabled && (BX = (0, SX.y)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: AX.autographs.show
            }));
            const nX = AX.dungeons.getSnapshot().enabled;
            var LX;
            (cX || hX || nX) && QX !== nX && (QX = nX, null === (LX = PX) || void 0 === LX || LX(), PX = (0, SX.y)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Mo
              },
              disabled: !nX,
              panel: !0,
              onClick: AX.dungeons.show
            }));
            oX || (oX = (0, IX.J)((0, zX.createElement)(Ao, {
              controller: AX
            }), {
              content: (0, zX.createElement)(oo, {
                controller: AX
              }),
              onClose: AX.close
            }))
          },
          Id: () => {
            var XX;
            for (const RX of gX.values()) RX.Id();
            OX.Id(), null === (XX = FX) || void 0 === XX || XX.Id(), AX.skills.Id(), AX.quests.Id(), AX.dailyReward.Id(), AX.mailbox.Id(), AX.map.Id()
          }
        }
      }
  },
  40071: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => aX
    });
    var fX = CX(395);
    const aX = (0, fX.Wb)([0, 0, -1]),
      nX = [{
        name: "S",
        bearing: (0, fX.Wb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, fX.Wb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: aX
      }, {
        name: "W",
        bearing: (0, fX.Wb)([1, 0, 0])
      }]
  },
  40062: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => nX
    });
    var fX = CX(40071);

    function aX(XX, RX, CX) {
      return [100 * (CX.mapMaxX - XX) / (CX.mapMaxX - CX.mapMinX), 100 * (RX - CX.mapMinZ) / (CX.mapMaxZ - CX.mapMinZ)]
    }

    function nX(XX, RX, CX, nX) {
      const [AX, oX] = aX(XX, RX, nX), iX = fX.g - CX;
      return {
        rotation: iX,
        transform: `rotate(${iX}rad) translate(-${AX}%, -${oX}%)`
      }
    }
  },
  37787: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX,
      f: () => fX
    });
    const fX = "skyblockSkills",
      aX = "skills_test_gym"
  },
  40127: (XX, RX, CX) => {
    var fX = {
      "./combat_1.png": 40130,
      "./dungeon_crumbling_crypt.png": 40136,
      "./dungeon_frozen_hollow.png": 40142,
      "./dungeon_wildwood_grove.png": 40150,
      "./dungeons.png": 40157,
      "./farming_1.png": 40165,
      "./fishing_1.png": 40168,
      "./hub.png": 40174,
      "./island.png": 40177,
      "./mining_1.png": 40181,
      "./mining_1_bridge.png": 40187,
      "./mining_1_gallery.png": 40196,
      "./mining_1_hollow.png": 40199,
      "./mining_1_village.png": 40207
    };

    function aX(XX) {
      var RX = nX(XX);
      return CX(RX)
    }

    function nX(XX) {
      if (!CX.o(fX, XX)) {
        var RX = new Error("Cannot find module '" + XX + "'");
        throw RX.code = "MODULE_NOT_FOUND", RX
      }
      return fX[XX]
    }
    aX.keys = function() {
      return Object.keys(fX)
    }, aX.resolve = nX, XX.exports = aX, aX.id = 40127
  },
  40130: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  40136: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  40142: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  40150: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  40157: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  40165: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  40168: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  40174: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  40177: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  40181: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  40187: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  40196: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  40199: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  40207: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);