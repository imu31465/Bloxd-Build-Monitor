export const id = 249;
export const ids = [60, 249];
export const modules = {
  40206: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      f: () => nJ
    });
    const eJ = new WeakMap;

    function sJ(JJ, ZJ) {
      return eJ.set(JJ, ZJ), JJ
    }

    function nJ(JJ) {
      var ZJ;
      return null !== (ZJ = eJ.get(JJ)) && void 0 !== ZJ ? ZJ : null
    }
  },
  40052: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ, cJ) {
        this.ph = JJ, this.beforeOpen = ZJ, this.afterClose = cJ, this.open = !1, this.KC = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.KC && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(JJ) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(JJ)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.KC = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.KC || (this.snapshot = this.buildSnapshot(), this.ph(this.snapshot))
      }
    }
  },
  40224: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      SkyblockEntityFacing: () => PJ,
      needsSkyblockEntityFacing: () => WJ
    });
    var eJ = cJ(638),
      sJ = cJ(3034),
      nJ = cJ(40227);

    function WJ(JJ, ZJ) {
      if (JJ.metaInfo === eJ.c || "Iron Guardian" === JJ.type || "Gold Guardian" === JJ.type) return !0;
      if ("Pig" === JJ.type) return "sitting" === JJ.pose;
      if ("Person" !== JJ.meshKind || void 0 === JJ.meshOpts) return !1;
      let cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.get(JJ.meshOpts);
      if (void 0 === cJ) {
        var nJ, WJ;
        const eJ = (0, sJ.j)(JJ);
        cJ = !1, "pig_napoleon" === (null === eJ || void 0 === eJ || null === (nJ = eJ.opts.textures) || void 0 === nJ ? void 0 : nJ.head) ? cJ = !0 : "npc_pig_head" === (null === eJ || void 0 === eJ || null === (WJ = eJ.opts.textures) || void 0 === WJ ? void 0 : WJ.head) && (cJ = "sitting" === eJ.opts.pose || "sitting"), ZJ && (ZJ.size >= 256 && ZJ.clear(), ZJ.set(JJ.meshOpts, cJ))
      }
      return "sitting" === cJ ? "sitting" === JJ.pose : cJ
    }(0, nJ.e)("skyblock", ((JJ, ZJ) => {
      ZJ.setFacingTolerance(WJ(JJ) ? 0 : null)
    }));
    class PJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = JJ, this.alsoVisit = ZJ, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = JJ => {
          var ZJ;
          const cJ = this.api.getEntityInfo(JJ);
          cJ && (WJ(cJ, this.meshFacingCache) && (this.api.setFacingTolerance(JJ, 0), this.nextFacing.add(JJ)), null === (ZJ = this.alsoVisit) || void 0 === ZJ || ZJ.call(this, JJ, cJ))
        }
      }
      rh() {
        const {
          api: JJ
        } = this, ZJ = this.nextFacing;
        JJ.forEachEntity(this.visit);
        for (const cJ of this.facing) ZJ.has(cJ) || JJ.setFacingTolerance(cJ, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ZJ
      }
      dispose() {
        for (const JJ of this.facing) this.api.setFacingTolerance(JJ, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  40029: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => VP
    });
    const eJ = "island";
    var sJ = cJ(40035);

    function nJ(JJ, ZJ, cJ) {
      const nJ = "local" === ZJ,
        PJ = JJ.background,
        xJ = ZJ => PJ ? (0, sJ.d)(ZJ[0] - JJ.mapOrigin[0], ZJ[2] - JJ.mapOrigin[2], PJ.bounds) : [50, 50],
        FJ = (JJ.insideDungeon ? [] : JJ.landmarks).map((JJ => {
          var ZJ, eJ;
          return {
            id: JJ.id,
            name: cJ(JJ.visited && JJ.nameKey ? null !== (ZJ = JJ.mapLabelKey) && void 0 !== ZJ ? ZJ : JJ.nameKey : "skyblockGame:mapUnknown"),
            icon: JJ.visited && null !== (eJ = JJ.icon) && void 0 !== eJ ? eJ : "unknown",
            visited: JJ.visited,
            current: !1,
            position: xJ(JJ.position),
            travelKind: "landmark",
            travelId: JJ.id
          }
        })),
        iJ = JJ.zones.map((ZJ => {
          var eJ;
          return {
            id: ZJ.id,
            name: cJ(ZJ.visited && ZJ.nameKey ? ZJ.nameKey : "skyblockGame:mapUnknown"),
            icon: ZJ.visited && null !== (eJ = ZJ.icon) && void 0 !== eJ ? eJ : "unknown",
            visited: ZJ.visited,
            current: ZJ.id === JJ.zoneId,
            position: ZJ.position,
            thumbnail: ZJ.visited ? ZJ.id : void 0,
            travelKind: "zone",
            travelId: ZJ.id
          }
        })),
        hJ = JJ.insideDungeon || !PJ ? [] : JJ.portals.map((JJ => {
          var ZJ;
          return {
            id: JJ.id,
            name: cJ(null !== (ZJ = JJ.nameKey) && void 0 !== ZJ ? ZJ : "skyblockGame:mapUnknown"),
            icon: JJ.visited ? "dungeons" === JJ.destination ? "portal_orange" : "portal" : "unknown",
            visited: JJ.visited,
            current: !1,
            position: xJ(JJ.position),
            colour: JJ.colour,
            travelKind: "zone",
            travelId: JJ.destination
          }
        })),
        SJ = nJ ? FJ : iJ,
        RJ = SJ.filter((JJ => JJ.visited)).length,
        CJ = PJ ? (PJ.bounds.mapMaxX - PJ.bounds.mapMinX) / (PJ.bounds.mapMaxZ - PJ.bounds.mapMinZ) : 2,
        tJ = PJ ? JSON.stringify([PJ.bounds, JJ.mapOrigin]) : "";
      return {
        local: nJ,
        points: SJ,
        portals: nJ ? hJ : [],
        progress: SJ.length ? cJ("skyblockGame:mapDiscovered", {
          current: String(RJ),
          total: String(SJ.length)
        }) : null,
        percent: SJ.length ? 100 * RJ / SJ.length : 0,
        canTravel: [...SJ, ...nJ ? hJ : []].some((JJ => JJ.visited && !JJ.current)),
        noLandmarks: nJ && !JJ.insideDungeon && 0 === FJ.length,
        background: PJ ? {
          imageKey: PJ.imageKey,
          fallbackImageKey: JJ.zoneId,
          geometryKey: tJ,
          label: cJ(PJ.labelKey),
          colour: PJ.backgroundColour,
          ratio: CJ
        } : null,
        connections: WJ(JJ.zones),
        minimap: PJ ? {
          imageKey: PJ.imageKey,
          fallbackImageKey: JJ.zoneId,
          geometryKey: tJ,
          label: cJ(PJ.labelKey),
          colour: PJ.backgroundColour,
          caption: cJ(JJ.zoneId === eJ ? "skyblockGame:zoneIsland" : PJ.labelKey),
          width: (PJ.bounds.mapMaxX - PJ.bounds.mapMinX) / PJ.minimapSpan * 100 + "%",
          height: (PJ.bounds.mapMaxZ - PJ.bounds.mapMinZ) / PJ.minimapSpan * 100 + "%",
          markers: [...FJ, ...hJ]
        } : null
      }
    }

    function WJ(JJ) {
      const ZJ = new Set;
      return JJ.flatMap((cJ => cJ.connections.flatMap((eJ => {
        const sJ = JJ.find((JJ => JJ.id === eJ)),
          nJ = [cJ.id, eJ].sort().join("|");
        return !sJ || ZJ.has(nJ) ? [] : (ZJ.add(nJ), [{
          id: `${cJ.id}-${eJ}`,
          start: cJ.position,
          end: sJ.position,
          explored: cJ.visited && sJ.visited
        }])
      }))))
    }
    var PJ = cJ(40052);
    class xJ extends PJ.b {}
    const FJ = "skyblockMapView";
    class iJ extends xJ {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(JJ, eJ, sJ), this.requestTravel = ZJ, this.translate = cJ, this.now = nJ, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = JJ => {
          this.tab = JJ, this.feedbackKey = "", this.emit()
        }, this.travel = (JJ, ZJ) => {
          if (!this.map || this.pending || this.KC) return;
          const cJ = ("zone" === JJ ? this.map.zones : this.map.landmarks).find((JJ => JJ.id === ZJ));
          if (cJ) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in cJ && !cJ.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (cJ.visited)
              if ("zone" === JJ && ZJ === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const cJ = ++this.nextRequestId;
                this.pending = {
                  requestId: cJ,
                  expiresAt: this.now() + 1e4
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  kind: JJ,
                  id: ZJ,
                  requestId: cJ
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
      setTranslator(JJ) {
        this.translate = JJ, this.emit()
      }
      yh(JJ) {
        var ZJ;
        if (!this.KC)
          if ("entities" !== JJ.kind)
            if ("open" !== JJ.kind) {
              var cJ, eJ;
              if ("snapshot" === JJ.kind)(null === (cJ = JJ.snapshot) || void 0 === cJ ? void 0 : cJ.zoneId) !== (null === (eJ = this.map) || void 0 === eJ ? void 0 : eJ.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = JJ.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === JJ.kind) {
                var sJ;
                JJ.requestId === (null === (sJ = this.pending) || void 0 === sJ ? void 0 : sJ.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (JJ.requestId === (null === (ZJ = this.pending) || void 0 === ZJ ? void 0 : ZJ.requestId)) {
                var nJ;
                this.pending = null, this.feedbackKey = null !== (nJ = JJ.errorKey) && void 0 !== nJ ? nJ : "", null === JJ.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = JJ.entities
      }
      rh() {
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
          presentation: this.map ? nJ(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var hJ = cJ(378);
    const SJ = 67.5 * Math.PI / 180;

    function RJ(JJ, ZJ) {
      const cJ = Math.abs(JJ);
      if (cJ > SJ || ZJ.trackHalfWidth <= 0) return null;
      const eJ = ZJ.trackHalfWidth,
        sJ = ZJ.screenHalfWidth / (ZJ.tanHalfFovX * Math.max(.5, Math.cos(ZJ.pitch))),
        nJ = Math.min(Math.atan(.6 * eJ / sJ), .75 * SJ),
        WJ = sJ * Math.tan(nJ);
      let PJ;
      if (cJ <= nJ) PJ = sJ * Math.tan(cJ);
      else {
        const JJ = SJ - nJ,
          ZJ = Math.max(0, sJ * JJ / (Math.cos(nJ) ** 2 * (eJ - WJ)) - 1),
          xJ = (cJ - nJ) / JJ;
        PJ = WJ + (eJ - WJ) * (1 + ZJ) * xJ / (1 + ZJ * xJ)
      }
      return 50 + Math.sign(JJ) * PJ * 50 / eJ
    }
    class CJ {
      constructor(JJ, ZJ) {
        this.map = JJ, this.visited = ZJ, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = ZJ ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const JJ = this.map.getSnapshot().map;
        return !JJ || JJ.insideDungeon ? [] : JJ.landmarks.filter((JJ => JJ.visited === this.visited)).map((JJ => {
          var ZJ, cJ;
          return {
            id: `landmark:${JJ.id}`,
            position: JJ.position,
            icon: null !== (ZJ = JJ.icon) && void 0 !== ZJ ? ZJ : "unknown",
            nameKey: null !== (cJ = JJ.nameKey) && void 0 !== cJ ? cJ : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class tJ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.map = JJ, this.kind = ZJ, this.position = cJ, this.alive = eJ, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = ZJ, this.range = "enemy" === ZJ ? 48 : 64, this.limit = 12
      }
      vI(JJ) {
        if ("enemy" !== this.kind || this.alive(JJ.Pc)) return this.position(JJ.Pc)
      }
      getPoints() {
        const JJ = [];
        for (const eJ of this.map.getEntities()) {
          if (eJ.kind !== this.kind || "enemy" === this.kind && !this.alive(eJ.compassEntityId)) continue;
          const sJ = this.position(eJ.compassEntityId);
          var ZJ, cJ;
          if (sJ) JJ.push({
            id: `${this.kind}:${eJ.compassEntityId}`,
            Pc: eJ.compassEntityId,
            kind: this.kind,
            icon: null !== (ZJ = eJ.icon) && void 0 !== ZJ ? ZJ : eJ.npcSkin ? `npc_${eJ.npcSkin}` : this.kind,
            displayName: eJ.displayName,
            position: sJ,
            nameKey: null !== (cJ = eJ.nameKey) && void 0 !== cJ ? cJ : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return JJ
      }
    }
    class gJ {
      constructor(JJ) {
        this.map = JJ, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const JJ = this.map.getSnapshot().map;
        return !JJ || JJ.insideDungeon ? [] : JJ.portals.map((JJ => {
          var ZJ;
          return {
            id: "portal:" + JJ.id,
            kind: "portal",
            position: JJ.position,
            nameKey: null !== (ZJ = JJ.nameKey) && void 0 !== ZJ ? ZJ : "skyblockGame:compassUnvisitedZone",
            icon: JJ.visited ? "dungeons" === JJ.destination ? "portal_orange" : "portal" : "unknown",
            colour: JJ.colour
          }
        }))
      }
    }
    class pJ {
      constructor(JJ) {
        this.target = JJ, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const JJ = this.target();
        return JJ ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: JJ.position,
          nameKey: JJ.nameKey
        }] : []
      }
    }

    function qJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ.position;
      const sJ = eJ[0] - ZJ[0],
        nJ = eJ[2] - ZJ[2];
      return {
        ...JJ,
        position: eJ,
        offset: hJ.e.computeShortestRotation(cJ, (0, hJ.Pb)([sJ, 0, nJ])),
        distance: Math.hypot(sJ, eJ[1] - ZJ[1], nJ)
      }
    }
    let jJ;

    function IJ(JJ, ZJ) {
      var cJ;
      return (null === (cJ = jJ) || void 0 === cJ ? void 0 : cJ.locale) !== ZJ && (jJ = {
        locale: ZJ,
        near: new Intl.NumberFormat(ZJ, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(ZJ, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (JJ < 10 ? jJ.near : jJ.far).format(JJ)
    }
    class wJ {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(JJ) {
        return this.providers.set(JJ.id, JJ), this.refreshAt = 0, () => {
          this.providers.get(JJ.id) === JJ && (this.providers.delete(JJ.id), this.refreshAt = 0)
        }
      }
      frame(JJ, ZJ, cJ) {
        if (cJ >= this.refreshAt) {
          this.refreshAt = cJ + 200, this.candidates = [];
          for (const ZJ of this.providers.values()) {
            if (!ZJ.enabled) continue;
            const cJ = ZJ.getPoints().map((ZJ => {
              const cJ = ZJ.position;
              return {
                point: ZJ,
                distance: Math.hypot(cJ[0] - JJ[0], cJ[1] - JJ[1], cJ[2] - JJ[2])
              }
            })).filter((JJ => JJ.distance <= ZJ.range)).sort(((JJ, ZJ) => JJ.distance - ZJ.distance)).slice(0, ZJ.limit);
            for (const {
                point: JJ
              }
              of cJ) this.candidates.push({
              provider: ZJ,
              point: JJ
            })
          }
        }
        const eJ = [];
        for (const {
            point: sJ,
            provider: nJ
          }
          of this.candidates) {
          if (!nJ.enabled) continue;
          const cJ = nJ.vI ? nJ.vI(sJ) : sJ.position;
          if (cJ) {
            const nJ = qJ(sJ, JJ, ZJ, cJ);
            Math.abs(nJ.offset) <= SJ && eJ.push(nJ)
          }
        }
        return eJ
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var LJ = cJ(3516),
      AJ = cJ(45);
    const bJ = [{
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
      EJ = bJ.length;

    function HJ(JJ) {
      return JJ >= EJ ? 1 : JJ + 1
    }
    const aJ = "skyblockQuests",
      vJ = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      zJ = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function QJ(JJ) {
      let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const cJ = Math.max(0, Math.floor(JJ)),
        eJ = Math.floor(cJ % 1e3 / 100),
        sJ = Math.floor(cJ / 1e3),
        nJ = sJ % 60,
        WJ = Math.floor(sJ / 60),
        PJ = WJ % 60,
        xJ = Math.floor(WJ / 60),
        FJ = JJ => JJ < 10 ? `0${JJ}` : String(JJ),
        iJ = ZJ ? `.${eJ}` : "";
      return xJ > 0 ? `${xJ}:${FJ(PJ)}:${FJ(nJ)}${iJ}` : `${PJ}:${FJ(nJ)}${iJ}`
    }
    const VJ = "devquests",
      GJ = "none",
      kJ = {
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
      dJ = "Compressed Messy Stone",
      MJ = {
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
      YJ = ["Stone", "Diorite", "Andesite", "Granite"],
      uJ = new Set(YJ),
      OJ = (Object.keys(MJ), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const KJ = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function lJ(JJ, ZJ) {
      const cJ = Math.floor(5 * JJ / (2 * ZJ + 1));
      return Math.min(4, Math.max(0, cJ))
    }
    var NJ = cJ(1266);
    var yJ = cJ(37838);
    var DJ = cJ(3511),
      BJ = cJ(18),
      rJ = cJ(10185);
    const mJ = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      fJ = 1e3;

    function XJ(JJ) {
      return Math.max(0, JJ)
    }

    function UJ(JJ) {
      return 1 + .01 * XJ(JJ)
    }

    function TJ(JJ) {
      return 1 + .005 * XJ(JJ)
    }

    function oJ(JJ) {
      return 1 + .005 * XJ(JJ)
    }

    function JZ(JJ) {
      return .01 * XJ(JJ)
    }

    function ZZ(JJ) {
      return 150 / (150 + XJ(JJ))
    }

    function cZ(JJ) {
      return 1 + .002 * XJ(JJ)
    }

    function eZ(JJ) {
      return Math.round(10 * JJ) / 10
    }

    function sZ(JJ, ZJ) {
      switch (JJ) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: eZ(100 * (TJ(ZJ) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: eZ(100 * (UJ(ZJ) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: eZ(100 * (oJ(ZJ) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: eZ(100 * JZ(ZJ))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: eZ(100 * (1 - ZZ(ZJ)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: eZ(100 * (cZ(ZJ) - 1))
          }
      }
    }

    function nZ(JJ) {
      return "farming" === JJ ? 200 : 100
    }

    function WZ(JJ, ZJ) {
      if (!Number.isSafeInteger(JJ) || JJ < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const cJ = nZ(ZJ),
        eJ = JJ => function(JJ, ZJ) {
          return nZ(JJ) * ZJ * (ZJ + 1) / 2
        }(ZJ, JJ);
      let sJ = Math.min(fJ, Math.floor((Math.sqrt(8 * JJ / cJ + 1) - 1) / 2));
      return sJ < fJ && eJ(sJ + 1) <= JJ ? sJ++ : eJ(sJ) > JJ && sJ--, {
        totalXp: JJ,
        level: sJ,
        xpIntoLevel: JJ - eJ(sJ),
        xpForNextLevel: sJ === fJ ? null : cJ * (sJ + 1)
      }
    }
    const PZ = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function xZ(JJ) {
      return PZ.has(JJ)
    }
    const FZ = new Set(hJ.zb);

    function iZ(JJ) {
      return FZ.has(JJ)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const hZ = {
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
      SZ = {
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
      RZ = {
        ...SZ,
        ...Object.fromEntries(Object.entries(OJ).map((JJ => {
          let [ZJ, cJ] = JJ;
          return [ZJ, 9 * SZ[cJ]]
        })))
      },
      CZ = {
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
      tZ = {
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
    const gZ = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      pZ = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function qZ(JJ) {
      return `rgb(${pZ[JJ].join(", ")})`
    }

    function jZ(JJ, ZJ, cJ) {
      if (!cJ) return JJ(ZJ);
      const eJ = {};
      for (const [sJ, nJ] of Object.entries(cJ)) eJ[sJ] = "string" === typeof nJ ? nJ : JJ(nJ.translationKey);
      return JJ(ZJ, eJ)
    }
    class IZ {
      constructor(JJ, ZJ) {
        this.now = JJ, this.getJournal = ZJ, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.xx = !1, this.onShown = () => {}
      }
      enqueue(JJ) {
        const ZJ = wZ(JJ);
        if (ZJ) this.pending.push(JJ);
        else {
          const ZJ = this.pending.findIndex(wZ);
          this.pending.splice(-1 === ZJ ? this.pending.length : ZJ, 0, JJ)
        }
        return (null === this.current || null !== this.followUp && !ZJ) && (this.advance(), !0)
      }
      setHeld(JJ) {
        return this.xx = JJ, !JJ && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      rh() {
        const JJ = this.getJournal(),
          ZJ = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === ZJ ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.kind) && JJ && JJ.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.kind)) {
          const JJ = this.findFollowUp(this.current);
          if ("step" !== (null === JJ || void 0 === JJ ? void 0 : JJ.kind) || JJ.questId !== ZJ.questId || JJ.step.id !== ZJ.step.id) return this.showFollowUp(JJ, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(JJ, ZJ, cJ) {
        var eJ, sJ, nJ, WJ;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, JJ, cJ);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, JJ);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, JJ, ZJ);
        const {
          questCompletionKind: PJ,
          questCompletionNameKey: xJ
        } = this.current, FJ = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, iJ = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, hJ = "step" === (null === (eJ = this.followUp) || void 0 === eJ ? void 0 : eJ.kind) ? this.followUp : null, SJ = "explore" === (null === (sJ = this.followUp) || void 0 === sJ ? void 0 : sJ.kind);
        let RJ;
        return RJ = SJ ? JJ("skyblockGame:questExploreTitle") : null !== hJ ? "quest" === PJ ? JJ("skyblockGame:questNextQuestTitle", {
          quest: JJ(hJ.questNameKey)
        }) : JJ("skyblockGame:questNextStepTitle") : JJ("started" === PJ ? "skyblockGame:questStartedTitle" : "quest" === PJ ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? PJ : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: RJ,
          name: SJ ? ZJ("skyblockGame:questExploreName") : null !== hJ ? jZ(ZJ, hJ.step.nameKey, hJ.step.nameParams) : jZ(ZJ, xJ, FJ),
          description: SJ ? ZJ("skyblockGame:questExploreDescription") : null === hJ ? null : jZ(ZJ, hJ.step.descriptionKey, hJ.step.descriptionParams),
          reward: null === this.followUp && iJ > 0 ? ZJ("skyblockGame:questCoinRewardSuffix", {
            amount: iJ.toLocaleString(cJ)
          }) : null,
          iconItem: null !== (nJ = null === hJ || void 0 === hJ ? void 0 : hJ.step.questIconItem) && void 0 !== nJ ? nJ : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== hJ && (null === (WJ = this.getJournal()) || void 0 === WJ ? void 0 : WJ.trackedQuestId) === hJ.questId ? hJ.step.nameKey : null
        }
      }
      getSkillLevelView(JJ, ZJ, cJ) {
        let {
          skill: eJ,
          beforeLevel: sJ,
          level: nJ
        } = JJ;
        const WJ = sZ(eJ, sJ),
          PJ = sZ(eJ, nJ);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: ZJ(`skyblockGame:${eJ}`),
          name: ZJ("skyblockGame:skillLevelUp", {
            to: nJ.toLocaleString(cJ)
          }),
          description: WJ.percent === PJ.percent ? null : ZJ(`${PJ.translationKey}Change`, {
            before: WJ.percent.toLocaleString(cJ),
            after: PJ.percent.toLocaleString(cJ)
          }),
          reward: null,
          iconItem: gZ[eJ],
          accent: qZ(eJ),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(JJ, ZJ) {
        let {
          landmarkNameKey: cJ
        } = JJ;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: ZJ("skyblockGame:landmarkDiscovered"),
          name: ZJ(cJ),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(JJ, ZJ, cJ) {
        let {
          titleKey: eJ,
          textKey: sJ,
          params: nJ = {},
          nameKeys: WJ = {},
          iconItem: PJ = null
        } = JJ;
        const xJ = {
          ...nJ
        };
        for (const [FJ, iJ] of Object.entries(WJ)) xJ[FJ] = ZJ(iJ);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: ZJ(eJ),
          name: cJ(sJ, xJ),
          description: null,
          reward: null,
          iconItem: PJ,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var JJ;
        if (null !== this.followUp) return 5600;
        switch (null === (JJ = this.current) || void 0 === JJ ? void 0 : JJ.questCompletionKind) {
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
      showFollowUp(JJ, ZJ) {
        null === JJ || this.xx ? this.advance() : (this.followUp = JJ, this.token++, this.shownAt = this.now(), this.expiresAt = null !== ZJ && void 0 !== ZJ ? ZJ : this.shownAt + this.durationMs())
      }
      findFollowUp(JJ) {
        var ZJ;
        const cJ = this.getJournal();
        if (!cJ || this.hasPendingQuestPopup() || wZ(JJ)) return null;
        const eJ = "started" === JJ.questCompletionKind ? cJ.active.some((ZJ => ZJ.id === JJ.questCompletionQuestId)) : "quest" === JJ.questCompletionKind ? cJ.completed.some((ZJ => ZJ.id === JJ.questCompletionQuestId)) : [...cJ.active, ...cJ.completed].some((ZJ => ZJ.id === JJ.questCompletionQuestId && ZJ.subquests.some((ZJ => ZJ.id === JJ.questCompletionStepId && "completed" === ZJ.status))));
        if (!eJ) return null;
        if ("quest" === JJ.questCompletionKind && 0 === cJ.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const sJ = cJ.active.find((JJ => JJ.id === cJ.trackedQuestId)),
          nJ = null !== (ZJ = null === sJ || void 0 === sJ ? void 0 : sJ.subquests.find((JJ => "ready" === JJ.status))) && void 0 !== ZJ ? ZJ : null === sJ || void 0 === sJ ? void 0 : sJ.subquests.find((JJ => "active" === JJ.status));
        return nJ ? {
          kind: "step",
          questId: sJ.id,
          questNameKey: sJ.nameKey,
          step: nJ
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((JJ => !wZ(JJ)))
      }
      advance() {
        var JJ;
        this.current = this.xx ? null : null !== (JJ = this.pending.shift()) && void 0 !== JJ ? JJ : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function wZ(JJ) {
      return LZ(JJ.questCompletionKind)
    }

    function LZ(JJ) {
      return "skillLevel" === JJ || "landmark" === JJ || "npcNote" === JJ
    }
    var AZ = cJ(40054),
      bZ = cJ(40061),
      EZ = cJ(40017),
      HZ = cJ(3056);
    const aZ = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function vZ(JJ) {
      const ZJ = new HZ.h(JJ);
      return {
        radius: 45,
        squareness: 3,
        wobbles: aZ.map((JJ => {
          let {
            lobes: cJ,
            amount: eJ
          } = JJ;
          return {
            lobes: cJ[Math.floor(ZJ.next() * cJ.length)],
            amount: eJ[0] + ZJ.next() * (eJ[1] - eJ[0]),
            phase: 2 * ZJ.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function zZ(JJ) {
      let {
        radius: ZJ,
        squareness: cJ,
        wobbles: eJ,
        samples: sJ
      } = JJ;
      const nJ = [];
      for (let WJ = 0; WJ < sJ; WJ++) {
        const JJ = 2 * Math.PI * WJ / sJ,
          PJ = Math.cos(JJ),
          xJ = Math.sin(JJ),
          FJ = ZJ * (Math.abs(PJ) ** cJ + Math.abs(xJ) ** cJ) ** (-1 / cJ) * eJ.reduce(((ZJ, cJ) => {
            let {
              lobes: eJ,
              amount: sJ,
              phase: nJ
            } = cJ;
            return ZJ + sJ * Math.sin(eJ * JJ + nJ)
          }), 1);
        nJ.push(`${(50+FJ*PJ).toFixed(2)} ${(50+FJ*xJ).toFixed(2)}`)
      }
      return `M${nJ.join("L")}Z`
    }
    const QZ = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class VZ {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.KC = !1, this.mountCompass = JJ => {
          var ZJ;
          if (null === (ZJ = this.stopLayout) || void 0 === ZJ || ZJ.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !JJ || this.KC) return;
          const cJ = JJ.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: JJ,
            track: cJ,
            label: JJ.querySelector(".SkyblockCompassLabel")
          }, cJ.replaceChildren();
          for (let sJ = 0; sJ < 4; sJ++) {
            const JJ = document.createElement("span");
            JJ.className = "SkyblockCompassCardinal", cJ.appendChild(JJ), this.cardinals.push(JJ)
          }
          const eJ = (0, EZ.e)(QZ, [JJ], this.layout);
          this.stopLayout = () => {
            eJ(), cJ.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = JJ => {
          this.terrain = this.KC ? null : JJ, this.render(this.frame)
        }, this.mountMinimapSearchArea = JJ => {
          this.mountSearchArea("minimap", JJ)
        }, this.mountMapSearchArea = JJ => {
          this.mountSearchArea("map", JJ)
        }, this.mountPlayer = JJ => {
          this.player = this.KC ? null : JJ, this.render(this.frame)
        }, this.mountWaypoint = JJ => {
          var ZJ, cJ;
          if (null === (ZJ = this.stopWaypoint) || void 0 === ZJ || ZJ.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !JJ || this.KC) return;
          const eJ = JJ.querySelector(".SkyblockQuestWaypointMarker");
          eJ.replaceChildren((0, bZ.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: JJ,
            marker: eJ,
            clip: JJ.querySelector(".SkyblockQuestWaypointTextClip"),
            text: JJ.querySelector(".SkyblockQuestWaypointText"),
            label: JJ.querySelector(".SkyblockQuestWaypointLabel"),
            distance: JJ.querySelector(".SkyblockQuestWaypointDistance"),
            hint: JJ.querySelector(".SkyblockQuestWaypointHint")
          };
          const sJ = () => {
              this.waypointMarkerSize = {
                width: eJ.offsetWidth,
                height: eJ.offsetHeight
              }, this.waypointInset = {
                x: eJ.offsetWidth / 2 + 8,
                top: eJ.offsetHeight + 8,
                bottom: 8
              }
            },
            nJ = new ResizeObserver((() => {
              sJ(), this.render(this.frame)
            }));
          nJ.observe(eJ, {
            box: "border-box"
          });
          const WJ = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", WJ), null === (cJ = window.visualViewport) || void 0 === cJ || cJ.addEventListener("resize", WJ), this.stopWaypoint = () => {
            var JJ;
            nJ.disconnect(), window.removeEventListener("resize", WJ), null === (JJ = window.visualViewport) || void 0 === JJ || JJ.removeEventListener("resize", WJ)
          }, WJ(), sJ(), this.render(this.frame)
        }, this.mountWaypointOrigin = JJ => {
          var ZJ;
          if (null === (ZJ = this.stopWaypointOrigin) || void 0 === ZJ || ZJ.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = JJ && !this.KC ? Number(JJ.dataset.notificationToken) : null, JJ && !this.KC && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const ZJ = {
              nameKey: JJ.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = ZJ;
            const cJ = () => {
                const cJ = JJ.getBoundingClientRect();
                ZJ.x = (cJ.left + cJ.width / 2) / window.innerWidth * 100, ZJ.y = (cJ.top + cJ.height / 2) / window.innerHeight * 100
              },
              eJ = new ResizeObserver(cJ);
            eJ.observe(JJ.parentElement), eJ.observe(JJ), window.addEventListener("resize", cJ), this.stopWaypointOrigin = () => {
              eJ.disconnect(), window.removeEventListener("resize", cJ)
            }, cJ()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const JJ = this.compass.root,
            ZJ = getComputedStyle(JJ),
            cJ = getComputedStyle(document.documentElement),
            eJ = parseFloat(cJ.fontSize),
            sJ = parseFloat(ZJ.getPropertyValue("--compass-icon-size")) * eJ,
            nJ = "1" === ZJ.getPropertyValue("--compass-fit-top").trim(),
            WJ = nJ ? 1 : 8,
            PJ = Array.from(document.querySelectorAll(QZ), (JJ => {
              var ZJ;
              return (null !== (ZJ = JJ.querySelector(".MiddleTextTop")) && void 0 !== ZJ ? ZJ : JJ).getBoundingClientRect()
            })).filter((JJ => JJ.width > 0 && JJ.height > 0));
          let xJ = (parseFloat(cJ.getPropertyValue("--notchTop")) || 0) + WJ,
            FJ = "";
          if (nJ) {
            const ZJ = window.innerWidth / 2,
              cJ = JJ.getBoundingClientRect().height,
              nJ = [xJ, ...PJ.map((JJ => Math.max(xJ, JJ.bottom + WJ)))].sort(((JJ, ZJ) => JJ - ZJ));
            for (const JJ of nJ) {
              let nJ = ZJ - 8;
              for (const eJ of PJ) eJ.bottom + WJ <= JJ || eJ.top >= JJ + cJ + WJ || (nJ = Math.min(nJ, eJ.right <= ZJ ? ZJ - eJ.right - 8 : eJ.left - ZJ - 8));
              const iJ = 2 * nJ - sJ;
              if (iJ >= 16 * eJ) {
                FJ = `${iJ}px`, xJ = JJ;
                break
              }
            }
          }
          JJ.style.maxWidth !== FJ && (JJ.style.maxWidth = FJ);
          const iJ = JJ.getBoundingClientRect(),
            hJ = this.compassSize.trackHalfWidth;
          if (iJ.width > 0) {
            const JJ = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: JJ.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * sJ / JJ.width
          }
          if (!FJ)
            for (const SJ of PJ) SJ.right > iJ.left - 8 && SJ.left < iJ.right + 8 && (xJ = Math.max(xJ, SJ.bottom + WJ));
          JJ.style.top = `${xJ}px`, this.compassSize.trackHalfWidth !== hJ && this.render(this.frame)
        }
      }
      mountSearchArea(JJ, ZJ) {
        this.searchAreas[JJ] = this.KC ? null : ZJ, this.render(this.frame)
      }
      render(JJ) {
        if (this.KC) return;
        if (this.frame = JJ, this.compass && (GZ(this.compass.root, !JJ), JJ)) {
          const ZJ = this.compassSize.trackHalfWidth / 50;
          JJ.compass.cardinals.forEach(((JJ, cJ) => {
            const eJ = this.cardinals[cJ];
            eJ.textContent !== JJ.name && (eJ.textContent = JJ.name), GZ(eJ, JJ.hidden), eJ.style.translate = JJ.left * ZJ + "px"
          }));
          const cJ = new Set;
          JJ.compass.markers.forEach(((eJ, sJ) => {
            var nJ;
            cJ.add(eJ.id);
            let WJ = this.markers.get(eJ.id);
            WJ || (WJ = document.createElement("span"), WJ.className = "SkyblockCompassMarker", this.markers.set(eJ.id, WJ), this.compass.track.appendChild(WJ)), WJ.dataset.icon !== eJ.icon && (WJ.dataset.icon = eJ.icon, WJ.replaceChildren((0, bZ.d)(eJ.icon))), WJ.style.color = null !== (nJ = eJ.colour) && void 0 !== nJ ? nJ : "", WJ.style.translate = eJ.left * ZJ + "px", WJ.style.zIndex = String(JJ.compass.markers.length - sJ), WJ.title !== eJ.name && (WJ.title = eJ.name)
          }));
          for (const [JJ, eJ] of this.markers) cJ.has(JJ) || (eJ.remove(), this.markers.delete(JJ));
          this.compass.label.textContent !== JJ.compass.label && (this.compass.label.textContent = JJ.compass.label)
        }
        this.terrain && (GZ(this.terrain, !(null !== JJ && void 0 !== JJ && JJ.minimap)), null !== JJ && void 0 !== JJ && JJ.minimap && (this.terrain.style.transform = JJ.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", JJ.minimap.iconRotation)));
        const ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.searchArea;
        for (const cJ of [this.searchAreas.minimap, this.searchAreas.map])
          if (cJ && (GZ(cJ, !ZJ), ZJ)) {
            if (this.searchAreaPath.seed !== ZJ.shapeSeed && (this.searchAreaPath = {
                seed: ZJ.shapeSeed,
                d: zZ(vZ(ZJ.shapeSeed))
              }), cJ.dataset.shapeSeed !== ZJ.shapeSeed) {
              cJ.dataset.shapeSeed = ZJ.shapeSeed;
              for (const JJ of cJ.querySelectorAll("path")) JJ.setAttribute("d", this.searchAreaPath.d)
            }
            cJ.style.left = `${ZJ.left}%`, cJ.style.top = `${ZJ.top}%`, cJ.style.width = `${ZJ.width}%`, cJ.style.height = `${ZJ.height}%`
          } if (this.player && (GZ(this.player, !(null !== JJ && void 0 !== JJ && JJ.player) || JJ.player.hidden), null !== JJ && void 0 !== JJ && JJ.player && (this.player.style.left = `${JJ.player.left}%`, this.player.style.top = `${JJ.player.top}%`, this.player.style.setProperty("--map-player-rotation", JJ.player.rotation))), this.waypoint) {
          const {
            root: ZJ,
            marker: cJ,
            clip: eJ,
            text: sJ,
            label: nJ,
            distance: WJ,
            hint: PJ
          } = this.waypoint, xJ = !(null !== JJ && void 0 !== JJ && JJ.waypoint) || null !== JJ.waypoint.popupToken && JJ.waypoint.popupToken !== this.waypointOriginToken;
          GZ(ZJ, xJ);
          let FJ = 1;
          const iJ = this.waypointLaunch;
          if (!xJ && iJ && JJ.waypoint.nameKey === iJ.nameKey) {
            const JJ = performance.now();
            iJ.startedAt ??= JJ, FJ = Math.min(1, Math.max(0, (JJ - iJ.startedAt - 450) / 1e3)), cJ.style.opacity = String(Math.min(1, (JJ - iJ.startedAt) / 150)), 1 === FJ && (this.waypointLaunch = null)
          } else cJ.style.opacity = "", iJ && null !== iJ.startedAt && (this.waypointLaunch = null);
          if (ZJ.classList.toggle("Launching", FJ < 1), null !== JJ && void 0 !== JJ && JJ.waypoint) {
            const ZJ = this.waypointInset,
              xJ = "quest_talk" === JJ.waypoint.markerIcon ? function(JJ, ZJ, cJ) {
                if (!JJ.text || null === JJ.blockHeight || 0 === JJ.nearness) return JJ;
                const eJ = JJ.blockHeight / 100 * cJ.height,
                  sJ = -JJ.nearness * (kZ * eJ + ZJ.width / 2),
                  nJ = JJ.nearness * (dZ * eJ + ZJ.height / 2);
                return {
                  ...JJ,
                  text: {
                    x: JJ.text.x + sJ / cJ.width * 100,
                    y: JJ.text.y + nJ / cJ.height * 100
                  }
                }
              }(JJ.waypoint, this.waypointMarkerSize, this.viewport) : JJ.waypoint,
              hJ = (0, AZ.d)(xJ, ZJ, this.viewport),
              SJ = FJ * FJ * (3 - 2 * FJ),
              RJ = FJ < 1 ? iJ.x + (hJ.x - iJ.x) * SJ : hJ.x,
              CJ = FJ < 1 ? iJ.y + (hJ.y - iJ.y) * SJ : hJ.y;
            cJ.style.translate = `${RJ}vw ${CJ}vh`, eJ.style.clipPath = `inset(${ZJ.top}px ${ZJ.x}px ${ZJ.bottom}px)`, GZ(sJ, FJ < 1 || !JJ.waypoint.text), sJ.style.opacity = String(1 - JJ.waypoint.nearness), JJ.waypoint.text && (sJ.style.translate = `${JJ.waypoint.text.x}vw ${JJ.waypoint.text.y}vh`), nJ.textContent !== JJ.waypoint.name && (nJ.textContent = JJ.waypoint.name), this.markerIcon !== JJ.waypoint.markerIcon && (this.markerIcon = JJ.waypoint.markerIcon, cJ.replaceChildren((0, bZ.d)(this.markerIcon))), WJ.textContent !== JJ.waypoint.distance && (WJ.textContent = JJ.waypoint.distance), GZ(PJ, null === JJ.waypoint.hint), null !== JJ.waypoint.hint && PJ.textContent !== JJ.waypoint.hint && (PJ.textContent = JJ.waypoint.hint)
          }
        }
      }
      dispose() {
        var JJ, ZJ;
        this.mountWaypointOrigin(null), this.render(null), null === (JJ = this.stopLayout) || void 0 === JJ || JJ.call(this), this.stopLayout = null, null === (ZJ = this.stopWaypoint) || void 0 === ZJ || ZJ.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.KC = !0
      }
    }

    function GZ(JJ, ZJ) {
      JJ.hidden !== ZJ && (JJ.hidden = ZJ)
    }
    const kZ = .55,
      dZ = .6;
    var MZ = cJ(40043);
    const YZ = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class uZ {
      constructor(JJ, ZJ, cJ, eJ) {
        this.map = JJ, this.quests = ZJ, this.compass = cJ, this.display = new VZ, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.KC = !1, this.snapshot = null, this.texts = new Map, this.translate = eJ
      }
      setTranslator(JJ, ZJ) {
        this.translate = JJ, this.locale = ZJ, this.metresFormat = new Intl.NumberFormat(ZJ), this.texts.clear()
      }
      translateCached(JJ, ZJ) {
        const cJ = void 0 === ZJ ? JJ : `${JJ} ${ZJ}`;
        let eJ = this.texts.get(cJ);
        return void 0 === eJ && (this.texts.size >= 500 && this.texts.clear(), eJ = this.translate(JJ, void 0 === ZJ ? void 0 : {
          distance: ZJ
        }), this.texts.set(cJ, eJ)), eJ
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(JJ, ZJ, cJ) {
        if (this.KC) return;
        if (!JJ) return this.snapshot = null, void this.display.render(null);
        const eJ = this.map.getSnapshot().map,
          nJ = cJ.cameraHeading,
          WJ = {
            ...this.display.compassSize,
            tanHalfFovX: cJ.tanHalfFovX,
            pitch: cJ.cameraPitch
          },
          PJ = [];
        if (eJ)
          for (const sJ of this.compass.frame(JJ, nJ, ZJ)) {
            const JJ = RJ(sJ.offset, WJ);
            null !== JJ && PJ.push({
              ...sJ,
              left: JJ
            })
          }
        const xJ = function(JJ, ZJ) {
            const cJ = [],
              eJ = JJ => "quest" === JJ.kind ? JJ.distance - 1 : JJ.distance,
              sJ = [...JJ].sort(((JJ, ZJ) => eJ(JJ) - eJ(ZJ) || JJ.id.localeCompare(ZJ.id)));
            for (const nJ of sJ) {
              let JJ = !1;
              if ("quest" !== nJ.kind)
                for (const eJ of cJ)
                  if (Math.abs(eJ.left - nJ.left) < ZJ) {
                    JJ = !0;
                    break
                  } JJ || cJ.push(nJ)
            }
            return cJ
          }(PJ, this.display.compassSpacing),
          FJ = function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              cJ = null;
            for (const eJ of JJ) Math.abs(eJ.offset) <= ZJ && (!cJ || eJ.distance < cJ.distance || eJ.distance === cJ.distance && Math.abs(eJ.offset) < Math.abs(cJ.offset)) && (cJ = eJ);
            return cJ
          }(xJ),
          iJ = JJ => {
            var ZJ;
            return null !== (ZJ = JJ.displayName) && void 0 !== ZJ ? ZJ : this.translateCached(JJ.nameKey)
          },
          SJ = {
            compass: {
              markers: xJ.map((JJ => ({
                id: JJ.id,
                icon: JJ.icon,
                colour: JJ.colour,
                name: iJ(JJ),
                left: JJ.left
              }))),
              cardinals: MZ.c.map((JJ => {
                let {
                  name: ZJ,
                  bearing: cJ
                } = JJ;
                const eJ = RJ(hJ.e.computeShortestRotation(nJ, cJ), WJ);
                return {
                  name: ZJ,
                  left: null !== eJ && void 0 !== eJ ? eJ : 0,
                  hidden: null === eJ
                }
              })),
              label: FJ ? `${iJ(FJ)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",IJ(FJ.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== eJ && void 0 !== eJ && eJ.background) {
          const ZJ = JJ[0] - eJ.mapOrigin[0],
            cJ = JJ[2] - eJ.mapOrigin[2],
            {
              rotation: WJ,
              transform: PJ
            } = (0, sJ.h)(ZJ, cJ, nJ, eJ.background.bounds);
          SJ.minimap = {
            transform: PJ,
            iconRotation: -WJ + "rad"
          };
          const [xJ, FJ] = (0, sJ.d)(ZJ, cJ, eJ.background.bounds);
          SJ.player = {
            left: xJ,
            top: FJ,
            hidden: xJ < 0 || FJ < 0 || xJ > 100 || FJ > 100,
            rotation: -WJ + "rad"
          }
        }
        const {
          waypoint: CJ
        } = this.quests.getSnapshot();
        if ("search" === (null === CJ || void 0 === CJ ? void 0 : CJ.questMarkerIcon) && null !== eJ && void 0 !== eJ && eJ.background) {
          const {
            bounds: JJ
          } = eJ.background, [ZJ, cJ] = (0, sJ.d)(CJ.position[0] - eJ.mapOrigin[0], CJ.position[2] - eJ.mapOrigin[2], JJ);
          SJ.searchArea = {
            left: ZJ,
            top: cJ,
            width: 6400 / (JJ.mapMaxX - JJ.mapMinX),
            height: 6400 / (JJ.mapMaxZ - JJ.mapMinZ),
            shapeSeed: CJ.nameKey
          }
        }
        const tJ = this.quests.getNotificationSnapshot(),
          gJ = "completion" === (null === tJ || void 0 === tJ ? void 0 : tJ.phase) && !LZ(tJ.kind);
        if (CJ && !gJ) {
          const ZJ = Math.hypot(...CJ.position.map(((ZJ, cJ) => ZJ - JJ[cJ]))),
            eJ = Math.round(ZJ),
            sJ = "talk" === CJ.questMarkerIcon ? Math.min(1, Math.max(0, (10 - ZJ) / 5)) : 0,
            nJ = cJ.projectWorldPosToViewport(CJ.position),
            WJ = nJ && cJ.projectWorldPosToViewport([CJ.position[0], CJ.position[1] - 1, CJ.position[2]]);
          SJ.waypoint = {
            ...cJ.projectWorldPosToScreenPos(CJ.position),
            text: nJ,
            nearness: sJ * sJ * (3 - 2 * sJ),
            blockHeight: nJ && WJ ? WJ.y - nJ.y : null,
            name: this.translateCached(CJ.nameKey),
            nameKey: CJ.nameKey,
            markerIcon: CJ.questMarkerIcon ? YZ[CJ.questMarkerIcon] : "quest",
            popupToken: (null === tJ || void 0 === tJ ? void 0 : tJ.waypointNameKey) === CJ.nameKey ? tJ.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(eJ)),
            hint: "search" === CJ.questMarkerIcon && Math.hypot(CJ.position[0] - JJ[0], CJ.position[2] - JJ[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = SJ, this.display.render(SJ)
      }
      dispose() {
        this.KC = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const OZ = "skyblockSkillsView";
    class KZ extends xJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          cJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JJ => JJ,
          eJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          sJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : JJ => JJ;
        super(JJ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = ZJ, this.translate = cJ, this.locale = eJ, this.itemName = sJ, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = JJ => {
          this.selected = JJ, this.emit()
        }
      }
      setTranslator(JJ, ZJ, cJ) {
        this.translate = JJ, this.locale = ZJ, this.itemName = cJ, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(JJ) {
        let ZJ = this.skillText.get(JJ);
        return ZJ || (ZJ = {
          label: this.translate(`skyblockGame:${JJ}`),
          description: this.translate(`skyblockGame:${JJ}Description`)
        }, this.skillText.set(JJ, ZJ)), ZJ
      }
      sources(JJ) {
        if ("mining" === JJ || "fishing" === JJ) return this.buildSources(JJ);
        let ZJ = this.sourceText.get(JJ);
        return ZJ || (ZJ = this.buildSources(JJ), this.sourceText.set(JJ, ZJ)), ZJ
      }
      buildSources(JJ) {
        const ZJ = this.translate;
        return "exploration" === JJ ? [ZJ("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), ZJ("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === JJ ? [ZJ("skyblockGame:logSource", {
          xp: this.number(hZ["Maple Log"])
        })] : "combat" === JJ ? [ZJ("skyblockGame:creatureKillSource"), ZJ("skyblockGame:noEnvironmentalXp")] : "farming" === JJ ? [ZJ("skyblockGame:cropSource", {
          xp: this.number(CZ["Wheat|FreshlyGrown"])
        }), ZJ("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), ZJ("skyblockGame:noYoungCropXp")] : Object.entries("mining" === JJ ? RZ : tZ).map((JJ => {
          let [cJ, eJ] = JJ;
          return ZJ("skyblockGame:itemXpSource", {
            item: this.itemName(cJ),
            xp: this.number(eJ)
          })
        }))
      }
      number(JJ) {
        return JJ.toLocaleString(this.locale)
      }
      benefit(JJ, ZJ) {
        const cJ = sZ(JJ, ZJ);
        return this.translate(cJ.translationKey, {
          bonus: this.number(cJ.percent)
        })
      }
      yh(JJ) {
        if (!this.KC) {
          if ("snapshot" === JJ.kind) this.progress = JJ.progress, this.pending.clear(), this.recent = null;
          else if ("award" === JJ.kind && this.progress) {
            const {
              award: ZJ
            } = JJ;
            this.progress = {
              ...this.progress,
              [ZJ.skill]: ZJ.after
            };
            for (const [JJ, eJ] of this.pending) eJ.skill === ZJ.skill && this.pending.delete(JJ);
            const cJ = ZJ.after.level > ZJ.before.level;
            this.recordGain(ZJ.skill, ZJ.amount, cJ ? ++this.nextLevelUpToken : null), cJ && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: ZJ.skill,
              beforeLevel: ZJ.before.level,
              level: ZJ.after.level
            })
          } else {
            if ("rejectBlock" === JJ.kind) return void this.rejectBlock(JJ.position);
            if ("open" === JJ.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(JJ, ZJ, cJ) {
        if (!this.progress || this.KC || cJ) return;
        const eJ = function(JJ, ZJ) {
          const cJ = JJ.split("|")[0];
          return "Air" === ZJ || ZJ === `Barkless ${JJ}` ? Object.hasOwn(hZ, cJ) ? {
            skill: "foraging",
            amount: hZ[cJ]
          } : "Air" !== ZJ ? null : Object.hasOwn(RZ, JJ) ? {
            skill: "mining",
            amount: RZ[JJ]
          } : xZ(JJ) ? {
            skill: "farming",
            amount: 10
          } : iZ(JJ) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(CZ, JJ) ? {
            skill: "farming",
            amount: CZ[JJ]
          } : Object.hasOwn(MJ, JJ) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(ZJ, "Air");
        if (!eJ) return;
        const sJ = JJ.join(",");
        if (this.pending.has(sJ)) return;
        const nJ = this.predictedProgress(eJ.skill).totalXp + eJ.amount;
        Number.isSafeInteger(nJ) && (this.pending.set(sJ, {
          ...eJ,
          expires: this.now() + 2e3
        }), this.recordGain(eJ.skill, 0), this.emit())
      }
      rejectBlock(JJ) {
        this.pending.delete(JJ.join(",")) && this.emit()
      }
      rh() {
        if (this.KC) return;
        let JJ = !1;
        for (const [ZJ, cJ] of this.pending) cJ.expires <= this.now() && (this.pending.delete(ZJ), JJ = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, JJ = !0), JJ && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(JJ, ZJ) {
        var cJ, eJ;
        let sJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const nJ = (null === (cJ = this.recent) || void 0 === cJ ? void 0 : cJ.skill) === JJ && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          WJ = (null === (eJ = this.recent) || void 0 === eJ ? void 0 : eJ.skill) === JJ && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: JJ,
          confirmed: nJ + ZJ,
          expires: this.now() + 3e3,
          levelUpToken: null !== sJ && void 0 !== sJ ? sJ : WJ
        }
      }
      pendingXp(JJ) {
        let ZJ = 0;
        for (const cJ of this.pending.values()) cJ.skill === JJ && (ZJ += cJ.amount);
        return ZJ
      }
      predictedProgress(JJ) {
        const ZJ = this.progress[JJ],
          cJ = this.pendingXp(JJ);
        return cJ ? WZ(ZJ.totalXp + cJ, JJ) : ZJ
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var JJ, ZJ, cJ;
        const eJ = this.progress ? mJ.map((JJ => {
            const ZJ = this.predictedProgress(JJ);
            return {
              ...this.text(JJ),
              icon: gZ[JJ],
              benefit: this.benefit(JJ, ZJ.level),
              sources: this.sources(JJ),
              id: JJ,
              selected: JJ === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(ZJ.level)
              }),
              xp: null === ZJ.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(ZJ.xpIntoLevel),
                target: this.number(ZJ.xpForNextLevel)
              }),
              percent: null === ZJ.xpForNextLevel ? 100 : Math.min(100, ZJ.xpIntoLevel / ZJ.xpForNextLevel * 100)
            }
          })) : [],
          sJ = eJ.find((JJ => {
            var ZJ;
            return JJ.id === (null === (ZJ = this.recent) || void 0 === ZJ ? void 0 : ZJ.skill)
          })),
          nJ = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: eJ,
          detail: null !== (JJ = eJ.find((JJ => JJ.selected))) && void 0 !== JJ ? JJ : null,
          overallLevel: this.progress ? mJ.reduce(((JJ, ZJ) => JJ + this.predictedProgress(ZJ).level), 0) : null,
          hud: sJ && nJ > 0 ? {
            skill: sJ,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(nJ)
            }),
            levelUpToken: null !== (ZJ = null === (cJ = this.recent) || void 0 === cJ ? void 0 : cJ.levelUpToken) && void 0 !== ZJ ? ZJ : null,
            colour: qZ(sJ.id)
          } : null
        }
      }
    }
    const lZ = Math.max(1600, 600, 950) + 400,
      NZ = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      yZ = "skyblockQuestsView",
      DZ = "skyblockQuestNotificationView";
    class BZ extends xJ {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          WJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(JJ, eJ, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = ZJ, this.translate = cJ, this.now = sJ, this.locale = nJ, this.publishNotification = WJ, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var JJ, ZJ;
          this.selected = null !== (JJ = null === (ZJ = this.authoritative) || void 0 === ZJ ? void 0 : ZJ.trackedQuestId) && void 0 !== JJ ? JJ : null, this.show()
        }, this.select = JJ => {
          this.selected = JJ, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const JJ = this.snapshot.detail;
          !this.KC && null !== JJ && void 0 !== JJ && JJ.canTrack && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = this.now() + 2500, this.waitingForTrack = !0, this.requestTracking(JJ.id), this.emit())
        }, this.viewDialogue = () => {
          const JJ = this.snapshot.detail;
          var ZJ;
          JJ && (null === (ZJ = this.onViewDialogue) || void 0 === ZJ || ZJ.call(this, JJ.id))
        }, this.notifications = new IZ(sJ, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.authoritative) || void 0 === ZJ ? void 0 : ZJ.trackedQuestId) && void 0 !== JJ ? JJ : null
      }
      notify(JJ) {
        !this.KC && this.notifications.enqueue(JJ) && this.emitNotification()
      }
      setNotificationsHeld(JJ) {
        (this.notifications.setHeld(JJ) || JJ) && this.emitNotification()
      }
      rh() {
        var JJ, ZJ;
        if (this.KC) return;
        this.notifications.rh() && this.emitNotification();
        let cJ = !1;
        this.trackAvailableAt && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = 0, this.waitingForTrack = !1, cJ = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, cJ = !0);
        const eJ = rZ(this.authoritative);
        null !== eJ && void 0 !== eJ && null !== (JJ = eJ.questClock) && void 0 !== JJ && JJ.running && this.clockText(eJ) !== (null === (ZJ = this.snapshot.tracked) || void 0 === ZJ ? void 0 : ZJ.clock) && (cJ = !0), cJ && this.emit()
      }
      setTranslator(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = JJ, this.locale = ZJ, this.emitNotification(), this.emit()
      }
      yh(JJ) {
        if (!this.KC)
          if ("completion" === JJ.kind) this.notify(JJ.questCompletion);
          else if ("landmark" === JJ.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: JJ.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === JJ.kind) {
          var ZJ, cJ, eJ;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: JJ.npcNoteTitleKey,
            textKey: JJ.npcNoteTextKey,
            params: null !== (ZJ = JJ.npcNoteParams) && void 0 !== ZJ ? ZJ : {},
            nameKeys: null !== (cJ = JJ.npcNoteNameKeys) && void 0 !== cJ ? cJ : {},
            iconItem: null !== (eJ = JJ.npcNoteIconItem) && void 0 !== eJ ? eJ : null
          })
        } else if ("open" === JJ.kind) this.show();
        else if ("guidance" === JJ.kind) this.waypoint = JJ.waypoint, this.compassTarget = JJ.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === JJ.kind) {
          this.authoritative = JJ.snapshot, this.notifications.rh() && this.emitNotification(), this.receivedAt = this.now(), this.waitingForTrack = !1;
          const ZJ = this.trackedStepPulse;
          this.updateTrackedStepPulse(JJ.snapshot), this.emit(), this.trackedStepPulse > ZJ && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.KC || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var JJ;
        return null !== (JJ = this.translateWithIcons) && void 0 !== JJ ? JJ : this.translate
      }
      clockText(JJ) {
        const ZJ = JJ.questClock;
        if (!ZJ) return null;
        const cJ = ZJ.elapsedMs + (ZJ.running ? this.now() - this.receivedAt : 0);
        return void 0 === ZJ.countdownFromMs ? QJ(cJ, !1) : QJ(1e3 * Math.ceil(Math.max(0, ZJ.countdownFromMs - cJ) / 1e3), !1)
      }
      updateTrackedStepPulse(JJ) {
        var ZJ, cJ, eJ;
        const sJ = rZ(JJ);
        if (!sJ) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const nJ = JJ => sJ.subquests.filter((ZJ => JJ(ZJ.status))).map((JJ => JJ.id)),
          WJ = nJ((JJ => "completed" === JJ || "skipped" === JJ)),
          PJ = nJ((JJ => "locked" !== JJ)),
          xJ = (null === (ZJ = this.trackedSteps) || void 0 === ZJ ? void 0 : ZJ.questId) === sJ.id && sJ.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (xJ) {
          const JJ = WJ.filter((JJ => !xJ.finished.has(JJ))),
            ZJ = nJ((JJ => "active" === JJ || "ready" === JJ)).filter((JJ => !xJ.unlocked.has(JJ)));
          JJ.length > 0 && this.trackedStepPulse++, (JJ.length > 0 || ZJ.length > 0) && (this.trackedChange = {
            finished: new Set(JJ),
            unlocked: new Set(ZJ),
            expiresAt: this.now() + lZ
          })
        } else {
          var FJ;
          this.trackedStepPulse = (null === (FJ = this.trackedSteps) || void 0 === FJ ? void 0 : FJ.questId) === sJ.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: sJ.id,
          progress: sJ.progress,
          finished: new Set([...null !== (cJ = null === xJ || void 0 === xJ ? void 0 : xJ.finished) && void 0 !== cJ ? cJ : [], ...WJ]),
          unlocked: new Set([...null !== (eJ = null === xJ || void 0 === xJ ? void 0 : xJ.unlocked) && void 0 !== eJ ? eJ : [], ...PJ])
        }
      }
      entry(JJ, ZJ) {
        var cJ, eJ;
        const sJ = JJ.id === (null === (cJ = this.authoritative) || void 0 === cJ ? void 0 : cJ.trackedQuestId),
          nJ = this.now() < this.trackAvailableAt,
          WJ = this.questTextTranslator(),
          PJ = JJ.subquests.map((ZJ => {
            var cJ, eJ, nJ, PJ, xJ, FJ;
            const iJ = null !== (cJ = ZJ.handInNpcName) && void 0 !== cJ ? cJ : JJ.giverName,
              hJ = this.translate("skyblockGame:progress", {
                current: ZJ.progress.toLocaleString(this.locale),
                target: ZJ.target.toLocaleString(this.locale)
              }),
              SJ = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: iJ ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [ZJ.status],
              RJ = "active" === ZJ.status || "ready" === ZJ.status;
            return {
              id: ZJ.id,
              name: jZ(WJ, ZJ.nameKey, ZJ.nameParams),
              description: jZ(WJ, ZJ.descriptionKey, ZJ.descriptionParams),
              progress: hJ,
              status: ZJ.status,
              statusLabel: SJ ? this.translate(SJ, {
                npc: iJ
              }) : hJ,
              iconItem: RJ && null !== (eJ = ZJ.questIconItem) && void 0 !== eJ ? eJ : null,
              barPercent: "active" === ZJ.status && ZJ.showsProgressBar ? Math.min(100, 100 * ZJ.progress / ZJ.target) : null,
              justFinished: sJ && null !== (nJ = null === (PJ = this.trackedChange) || void 0 === PJ ? void 0 : PJ.finished.has(ZJ.id)) && void 0 !== nJ && nJ,
              justUnlocked: sJ && null !== (xJ = null === (FJ = this.trackedChange) || void 0 === FJ ? void 0 : FJ.unlocked.has(ZJ.id)) && void 0 !== xJ && xJ
            }
          }));
        return {
          id: JJ.id,
          name: jZ(WJ, JJ.nameKey, JJ.nameParams),
          description: jZ(WJ, JJ.descriptionKey, JJ.descriptionParams),
          progress: ZJ ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: JJ.progress.toLocaleString(this.locale),
            target: JJ.target.toLocaleString(this.locale)
          }),
          completed: ZJ,
          tracked: sJ,
          selected: JJ.id === this.selected,
          canTrack: !ZJ && !sJ && !nJ,
          trackLabel: this.translate(sJ ? "skyblockGame:trackingQuest" : this.waitingForTrack ? "skyblockGame:updating" : nJ ? "skyblockGame:pleaseWait" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== JJ.id,
          subquests: PJ,
          focusStep: null !== (eJ = PJ.find((JJ => null !== JJ.barPercent))) && void 0 !== eJ ? eJ : null,
          clock: this.clockText(JJ)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ;
        const iJ = [...null !== (JJ = null === (ZJ = this.authoritative) || void 0 === ZJ ? void 0 : ZJ.active) && void 0 !== JJ ? JJ : [], ...null !== (cJ = null === (eJ = this.authoritative) || void 0 === eJ ? void 0 : eJ.completed) && void 0 !== cJ ? cJ : []];
        var hJ, SJ, RJ, CJ;
        iJ.some((JJ => JJ.id === this.selected)) || (this.selected = null !== (hJ = null !== (SJ = null === (RJ = this.authoritative) || void 0 === RJ ? void 0 : RJ.trackedQuestId) && void 0 !== SJ ? SJ : null === (CJ = iJ[0]) || void 0 === CJ ? void 0 : CJ.id) && void 0 !== hJ ? hJ : null);
        const tJ = null !== (sJ = null === (nJ = this.authoritative) || void 0 === nJ ? void 0 : nJ.active.map((JJ => this.entry(JJ, !1)))) && void 0 !== sJ ? sJ : [];
        tJ.sort(((JJ, ZJ) => Number(ZJ.tracked) - Number(JJ.tracked)));
        const gJ = null !== (WJ = null === (PJ = this.authoritative) || void 0 === PJ ? void 0 : PJ.completed.map((JJ => this.entry(JJ, !0)))) && void 0 !== WJ ? WJ : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: tJ,
          completed: gJ,
          completedExpanded: this.completedExpanded,
          detail: null !== (xJ = [...tJ, ...gJ].find((JJ => JJ.selected))) && void 0 !== xJ ? xJ : null,
          tracked: null !== (FJ = tJ.find((JJ => JJ.tracked))) && void 0 !== FJ ? FJ : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function rZ(JJ) {
      var ZJ;
      return null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.active.find((ZJ => ZJ.id === JJ.trackedQuestId))) && void 0 !== ZJ ? ZJ : null
    }
    const mZ = "skyblockDungeonsView";
    class fZ extends xJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          eJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(JJ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = ZJ, this.locale = cJ, this.requestEnter = eJ, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = JJ => {
          this.selected = JJ, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const JJ = this.pickerEntry(),
            ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.difficulties[this.pageIndex];
          void 0 !== ZJ && null !== ZJ.unlockedBoss && (this.close(), this.requestEnter(JJ.id, ZJ.difficulty))
        }
      }
      setTranslator(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = JJ, this.locale = ZJ, this.emit()
      }
      yh(JJ) {
        var ZJ, cJ;
        if (!this.KC) return "open" === JJ.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== JJ.kind ? "snapshot" === JJ.kind && (this.authoritative = JJ.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (ZJ = null === (cJ = this.pickerEntry()) || void 0 === cJ ? void 0 : cJ.difficulties.length) && void 0 !== ZJ ? ZJ : 1) - 1)), null === JJ.snapshot && this.open ? this.close() : this.emit()) : this.choose(JJ.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(JJ) {
        var ZJ;
        const cJ = null === (ZJ = this.authoritative) || void 0 === ZJ ? void 0 : ZJ.dungeons.find((ZJ => ZJ.id === JJ));
        void 0 !== cJ ? this.open && this.pickerDungeonId === JJ || (this.pickerDungeonId = JJ, this.pageIndex = Math.max(0, cJ.difficulties.findLastIndex((JJ => null !== JJ.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${JJ}`)
      }
      turnTo(JJ) {
        var ZJ, cJ;
        const eJ = null !== (ZJ = null === (cJ = this.pickerEntry()) || void 0 === cJ ? void 0 : cJ.difficulties.length) && void 0 !== ZJ ? ZJ : 0;
        JJ < 0 || JJ >= eJ || JJ === this.pageIndex || (this.pageIndex = JJ, this.emit())
      }
      pickerEntry() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.authoritative) || void 0 === ZJ ? void 0 : ZJ.dungeons.find((JJ => JJ.id === this.pickerDungeonId))) && void 0 !== JJ ? JJ : null
      }
      difficulty(JJ) {
        const ZJ = JJ.completions > 0,
          cJ = null === JJ.bestMs ? null : QJ(JJ.bestMs);
        return {
          difficulty: JJ.difficulty,
          label: this.translate(vJ[JJ.difficulty]),
          colour: zJ[JJ.difficulty],
          beaten: ZJ,
          bestTime: cJ,
          completions: JJ.completions,
          summary: ZJ ? [null === cJ ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: cJ
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: JJ.completions.toLocaleString(this.locale)
          })].filter((JJ => null !== JJ)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(JJ) {
        const ZJ = JJ.difficulties.map((JJ => this.difficulty(JJ))),
          cJ = ZJ.filter((JJ => JJ.beaten)).length;
        return {
          id: JJ.id,
          name: this.translate(JJ.nameKey),
          selected: JJ.id === this.selected,
          beatenSummary: `${cJ} / ${ZJ.length}`,
          difficulties: ZJ
        }
      }
      picker() {
        const JJ = this.pickerEntry();
        if (null === JJ || 0 === JJ.difficulties.length) return null;
        const ZJ = JJ.difficulties.map(((ZJ, cJ) => {
          var eJ, sJ, nJ, WJ;
          const PJ = ZJ.unlockedBoss,
            xJ = null === PJ ? this.lockedHint(JJ, cJ) : null;
          return {
            ...this.difficulty(ZJ),
            unlocked: null !== PJ,
            bossName: null === PJ ? null : this.translate(PJ.bossNameKey),
            bossMobType: null !== (eJ = null === PJ || void 0 === PJ ? void 0 : PJ.bossMobType) && void 0 !== eJ ? eJ : null,
            bossMobVariation: null !== (sJ = null === PJ || void 0 === PJ ? void 0 : PJ.bossMobVariation) && void 0 !== sJ ? sJ : null,
            lockedHint: null !== (nJ = null === xJ || void 0 === xJ ? void 0 : xJ.text) && void 0 !== nJ ? nJ : null,
            lockedHintHighlight: null !== (WJ = null === xJ || void 0 === xJ ? void 0 : xJ.highlight) && void 0 !== WJ ? WJ : null,
            current: cJ === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(JJ.nameKey),
          pages: ZJ,
          page: ZJ[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < ZJ.length - 1
        }
      }
      lockedHint(JJ, ZJ) {
        var cJ, eJ, sJ;
        if (0 === ZJ && "number" === typeof JJ.combatLevelLock) {
          const ZJ = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: JJ.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: ZJ,
            colour: qZ("combat"),
            icon: gZ.combat
          })
        }
        const nJ = null !== (cJ = null === (eJ = this.authoritative) || void 0 === eJ ? void 0 : eJ.dungeons) && void 0 !== cJ ? cJ : [],
          WJ = ZJ > 0 ? JJ : null !== (sJ = nJ[nJ.indexOf(JJ) - 1]) && void 0 !== sJ ? sJ : null,
          PJ = ZJ > 0 ? JJ.difficulties[ZJ - 1] : null === WJ || void 0 === WJ ? void 0 : WJ.difficulties[0];
        if (null === WJ || void 0 === PJ) return null;
        const xJ = this.translate(WJ.nameKey);
        if (null === PJ.unlockedBoss) return WJ === JJ ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, PJ.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: xJ
        }, PJ.difficulty);
        const FJ = this.translate(PJ.unlockedBoss.bossNameKey);
        return WJ === JJ ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: FJ
        }, PJ.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: FJ,
            dungeon: xJ
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(JJ, ZJ, cJ) {
        return this.hintHighlighting(JJ, ZJ, "difficulty", {
          name: this.translate(vJ[cJ]),
          colour: zJ[cJ],
          icon: null
        })
      }
      hintHighlighting(JJ, ZJ, cJ, eJ) {
        let {
          name: sJ,
          colour: nJ,
          icon: WJ
        } = eJ;
        const PJ = this.translate(JJ, {
          ...ZJ,
          [cJ]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(JJ, {
            ...ZJ,
            [cJ]: sJ
          }),
          highlight: 2 === PJ.length ? {
            before: PJ[0],
            name: sJ,
            after: PJ[1],
            colour: nJ,
            icon: WJ
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var JJ, ZJ, cJ;
        const eJ = null !== (JJ = null === (ZJ = this.authoritative) || void 0 === ZJ ? void 0 : ZJ.dungeons) && void 0 !== JJ ? JJ : [];
        var sJ, nJ;
        eJ.some((JJ => JJ.id === this.selected)) || (this.selected = null !== (sJ = null === (nJ = eJ[0]) || void 0 === nJ ? void 0 : nJ.id) && void 0 !== sJ ? sJ : null);
        const WJ = eJ.map((JJ => this.entry(JJ)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: WJ,
          detail: null !== (cJ = WJ.find((JJ => JJ.selected))) && void 0 !== cJ ? cJ : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const XZ = ["mining", "farming", "foraging", "fishing", "combat"],
      UZ = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      TZ = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function oZ() {
      for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
      return ZJ.map(((JJ, ZJ) => ({
        amount: JJ,
        coins: UZ[ZJ],
        xp: TZ[ZJ]
      })))
    }
    const Jc = oZ(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Zc = oZ(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      cc = oZ(50, 100, 250, 500, 1e3, 2500, 5e3),
      ec = oZ(25, 50, 100, 250, 500, 1e3),
      sc = oZ(10, 25, 50, 100, 250, 500, 1e3),
      nc = oZ(1, 5, 10, 25, 50);

    function Wc(JJ, ZJ) {
      return {
        id: JJ,
        category: "fishing",
        item: ZJ,
        drops: [ZJ],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sc
      }
    }
    const Pc = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Zc
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: cc
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: cc
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: ec
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: ec
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Zc
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Jc
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Jc
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Jc
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: cc
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Zc
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Zc
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Zc
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: cc
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: cc
      }, Wc("wheatfish", "Wheatfish"), Wc("darter", "Darter"), Wc("sunset_minnow", "Sunset Minnow"), Wc("root_flounder", "Root Flounder"), Wc("greenfin_loach", "Greenfin Loach"), Wc("red_strongfish", "Red Strongfish"), Wc("green_strongfish", "Green Strongfish"), Wc("boomerang_fish", "Boomerang Fish"), Wc("seahorse", "Seahorse"), Wc("spined_stickleback", "Spined Stickleback"), Wc("moon_strongfish", "Moon Strongfish"), Wc("boulder_bass", "Boulder Bass"), Wc("grass_snapper", "Grass Snapper"), Wc("crystal_wheatfish", "Crystalized Wheatfish", nc), Wc("moonstone_pupfish", "Moonstone Pupfish", nc), Wc("reedglass_minnow", "Reedglass Minnow"), Wc("mangrove_herring", "Mangrove Herring"), Wc("mudline_perch", "Mudline Perch"), Wc("coastal_mullet", "Coastal Mullet"), Wc("reef_sardine", "Reef Sardine"), Wc("root_perch", "Root Perch"), Wc("driftwood_catfish", "Driftwood Catfish"), Wc("aether_minnow", "Aether Minnow"), Wc("needlefish", "Tri-Pointed Needlefish"), Wc("threadfin_bream", "Threadfin Bream"), Wc("mudbelly_tilapia", "Mudbelly Tilapia"), Wc("rotslab_eel", "Rotslab Eel"), Wc("polarflash_electron", "Polarflash Electron"), Wc("mireback_carp", "Mireback Carp"), Wc("blackwater_bream", "Blackwater Bream"), Wc("stone_grouper", "Stone Grouper"), Wc("shadeback_ray", "Shadeback Ray"), Wc("glacial_silverfish", "Glacial Silverfish"), Wc("hatchetfish", "Hatchetfish"), Wc("moonlit_boomerang", "Moonlit Boomerang Fish"), Wc("murkborne_ray", "Murkborne Ray"), Wc("bamboo_catfish", "Bamboo Catfish"), Wc("mossback_arapaima", "Mossback Arapaima"), Wc("murk_stingray", "Murk Stingray"), Wc("channel_sawfish", "Channel Sawfish"), Wc("boned_sturgeon", "Boned Sturgeon"), Wc("oarfish", "Oarfish"), Wc("snakehead", "Snakehead", nc), Wc("eldertide_leviathan", "Eldertide Leviathan", nc), Wc("pithead", "Pithead"), Wc("electric_eel", "Electric Eel"), Wc("shadow_darter", "Shadow Darter"), Wc("abyss_carp", "Abyss Carp"), Wc("nomai_moray", "Nomai Moray"), Wc("silver_dragonfish", "Silver Dragonfish"), Wc("giant_moray", "Giant Moray"), Wc("coelacanth", "Coelacanth", nc), Wc("frost_herring", "Frost Herring"), Wc("permafrost_halibut", "Permafrost Halibut"), Wc("glacial_lanternfish", "Glacial Lanternfish"), Wc("frozen_grenadier", "Frozen Grenadier"), Wc("blackfin_icefish", "Blackfin Icefish"), Wc("moonfish", "Moonfish"), Wc("alpha_strongfish", "Alpha Moon Strongfish"), Wc("deep_lanternfish", "Deepwater Lanternfish", nc), Wc("pearlescent_moonfish", "Pearlescent Moonfish", nc), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Zc
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: ec
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: ec
      }],
      xc = (new Map(Pc.map((JJ => [JJ.id, JJ]))), new Map),
      Fc = new Map;
    for (const GP of Pc) {
      for (const [JJ, ZJ] of Object.entries(null !== (ic = GP.blocks) && void 0 !== ic ? ic : {})) {
        var ic;
        xc.set(JJ, {
          collection: GP,
          amount: ZJ
        })
      }
      for (const JJ of null !== (hc = GP.drops) && void 0 !== hc ? hc : []) {
        var hc;
        Fc.set(JJ, GP)
      }
    }

    function Sc(JJ, ZJ) {
      let cJ = 0;
      for (; cJ < JJ.tiers.length && ZJ >= JJ.tiers[cJ].amount;) cJ++;
      return cJ
    }
    const Rc = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Cc(JJ) {
      return Rc[JJ - 1]
    }
    const tc = "skyblockCollectionsView";
    class gc extends xJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          eJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : JJ => JJ;
        super(JJ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = ZJ, this.locale = cJ, this.itemName = eJ, this.counts = null, this.category = "mining", this.selected = Pc[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = JJ => {
          this.category = JJ, this.selected = this.inCategory(JJ)[0].id, this.emit()
        }, this.select = JJ => {
          this.selected = JJ, this.emit()
        }
      }
      setTranslator(JJ, ZJ, cJ) {
        this.translate = JJ, this.locale = ZJ, this.itemName = cJ, this.emit()
      }
      yh(JJ) {
        if (!this.KC)
          if ("collOpen" !== JJ.kind) {
            (JJ.collFull || null === this.counts) && (this.counts = new Map);
            for (const [ZJ, cJ] of JJ.collCounts) this.counts.set(ZJ, cJ);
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
        var JJ;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const ZJ = this.inCategory(this.category).map((JJ => this.collectionView(JJ))),
          cJ = Pc.reduce(((JJ, ZJ) => JJ + this.tierOf(ZJ)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: XZ.map((JJ => this.categoryView(JJ))),
          collections: ZJ,
          detail: null !== (JJ = ZJ.find((JJ => JJ.selected))) && void 0 !== JJ ? JJ : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(cJ)
          })
        }
      }
      categoryView(JJ) {
        const ZJ = this.inCategory(JJ),
          cJ = ZJ.reduce(((JJ, ZJ) => JJ + this.tierOf(ZJ)), 0),
          eJ = ZJ.reduce(((JJ, ZJ) => JJ + ZJ.tiers.length), 0);
        return {
          id: JJ,
          label: this.translate(`skyblockGame:${JJ}`),
          icon: gZ[JJ],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(cJ),
            target: this.number(eJ)
          }),
          selected: JJ === this.category
        }
      }
      collectionView(JJ) {
        var ZJ, cJ;
        const eJ = null !== (ZJ = this.counts.get(JJ.id)) && void 0 !== ZJ ? ZJ : 0,
          sJ = Sc(JJ, eJ),
          nJ = null !== (cJ = JJ.tiers[sJ]) && void 0 !== cJ ? cJ : null,
          WJ = 0 === sJ ? 0 : JJ.tiers[sJ - 1].amount;
        return {
          id: JJ.id,
          name: this.itemName(JJ.item),
          icon: JJ.item,
          selected: JJ.id === this.selected,
          locked: 0 === eJ,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(eJ)
          }),
          tier: 0 === sJ ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(sJ),
          percent: null === nJ ? 100 : Math.min(100, (eJ - WJ) / (nJ.amount - WJ) * 100),
          progress: null === nJ ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(eJ),
            target: this.number(nJ.amount)
          }),
          nextReward: null === nJ ? null : this.reward(JJ, nJ.coins, nJ.xp)
        }
      }
      reward(JJ, ZJ, cJ) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(ZJ),
          xp: this.number(cJ),
          skill: this.translate(`skyblockGame:${JJ.category}`)
        })
      }
      tierLabel(JJ) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Cc(JJ)
        })
      }
      tierOf(JJ) {
        var ZJ;
        return Sc(JJ, null !== (ZJ = this.counts.get(JJ.id)) && void 0 !== ZJ ? ZJ : 0)
      }
      inCategory(JJ) {
        return Pc.filter((ZJ => ZJ.category === JJ))
      }
      number(JJ) {
        return JJ.toLocaleString(this.locale)
      }
    }
    const pc = "skyblockPortalTransitView",
      qc = "skyblockPortalArrival";
    class jc {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.ph = JJ, this.storage = ZJ, this.now = cJ, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      yh(JJ) {
        const ZJ = {
          zoneNameKey: JJ.transitZoneNameKey,
          variation: JJ.transitZoneVariation,
          colour: JJ.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(qc, ZJ), this.show("departure", ZJ.zoneNameKey, ZJ.colour, JJ.transitDurationMs, JJ.transitDurationMs + 1500, (() => {
          this.storage.removeItem(qc)
        }))
      }
      resumeArrival(JJ) {
        const ZJ = this.storage.getItem(qc);
        this.storage.removeItem(qc), null === ZJ || ZJ.variation !== JJ || this.now() - ZJ.departedAt > 3e4 || this.show("arrival", ZJ.zoneNameKey, ZJ.colour, 3200, 2e4)
      }
      finishArrival(JJ) {
        var ZJ;
        "arrival" === (null === (ZJ = this.view) || void 0 === ZJ ? void 0 : ZJ.phase) && this.view.token === JJ && (this.clearTimer(), this.view = null, this.ph(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(JJ, ZJ, cJ, eJ, sJ, nJ) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: JJ,
          zoneNameKey: ZJ,
          colour: cJ,
          durationMs: eJ
        }, this.ph(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.ph(null), null === nJ || void 0 === nJ || nJ()
        }), sJ)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const Ic = "skyblockDailyRewardView",
      wc = "skyblockDailyRewardCoin";
    class Lc {
      constructor(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          xJ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.ph = JJ, this.isBusy = ZJ, this.holdQuestPopups = cJ, this.onHeldCoinsChanged = eJ, this.onCoinLanded = sJ, this.onStarted = nJ, this.onFinished = WJ, this.onItemLanded = PJ, this.now = xJ, this.xx = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.playing) || void 0 === ZJ ? void 0 : ZJ.view) && void 0 !== JJ ? JJ : null
      }
      getHeldCoins() {
        var JJ, ZJ;
        let cJ = 0;
        for (const eJ of this.xx) cJ += eJ.coins;
        return cJ - (null !== (JJ = null === (ZJ = this.playing) || void 0 === ZJ ? void 0 : ZJ.released) && void 0 !== JJ ? JJ : 0)
      }
      yh(JJ) {
        "dailyRewardClaimed" !== JJ.kind ? (this.queue.push(JJ), this.rh()) : this.xx.push({
          coins: JJ.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      rh() {
        const JJ = this.now();
        if (null === this.playing) return this.releaseUnshown(JJ), void this.startNext(JJ);
        const ZJ = this.playing,
          cJ = JJ - ZJ.startedAt,
          eJ = ZJ.view.flyingCoins,
          sJ = function(JJ, ZJ) {
            let cJ = 0;
            for (; cJ < ZJ && bc(cJ, ZJ) <= JJ;) cJ++;
            return cJ
          }(cJ, eJ);
        if (sJ !== ZJ.landed) {
          for (let JJ = sJ - ZJ.landed > 2 ? sJ - 1 : ZJ.landed; JJ < sJ; JJ++) this.onCoinLanded(JJ, eJ);
          ZJ.landed = sJ, ZJ.released = Math.round(ZJ.view.coins * sJ / eJ), this.onHeldCoinsChanged()
        }
        for (; ZJ.itemsLanded < ZJ.view.items.length && 2e3 + 160 * ZJ.itemsLanded + 630 <= cJ;) this.onItemLanded(ZJ.itemsLanded), ZJ.itemsLanded++;
        cJ >= ZJ.view.durationMs && (this.finish(), this.startNext(JJ))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.xx = [], this.ph(null)
      }
      startNext(JJ) {
        if (0 === this.queue.length || this.isBusy()) return;
        const ZJ = this.queue.shift();
        this.token++;
        const cJ = {
          token: this.token,
          day: ZJ.dailyRewardDay,
          coins: ZJ.dailyRewardCoins,
          items: ZJ.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: ZJ.dailyRewardDay === EJ ? 24 : 14
        };
        this.playing = {
          view: cJ,
          startedAt: JJ,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.ph(cJ), this.onStarted(cJ)
      }
      finish() {
        this.xx.shift(), this.playing = null, this.holdQuestPopups(!1), this.ph(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(JJ) {
        if (this.queue.length > 0 || 0 === this.xx.length) return;
        const ZJ = this.xx.length;
        this.xx = this.xx.filter((ZJ => JJ - ZJ.receivedAt < 6e4)), this.xx.length !== ZJ && this.onHeldCoinsChanged()
      }
    }

    function Ac(JJ, ZJ) {
      return 450 + 715 * JJ / (ZJ - 1)
    }

    function bc(JJ, ZJ) {
      return Ac(JJ, ZJ) + 650
    }
    const Ec = "skyblockMailboxView";
    class Hc {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.ph = JJ, this.isBusy = ZJ, this.onStarted = cJ, this.now = eJ, this.waiting = [], this.playing = null, this.token = 0, this.itemName = JJ => JJ
      }
      getSnapshot() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.playing) || void 0 === ZJ ? void 0 : ZJ.view) && void 0 !== JJ ? JJ : null
      }
      setItemName(JJ) {
        this.itemName = JJ
      }
      yh(JJ) {
        this.waiting.push(...JJ.mailLetters), this.rh()
      }
      rh() {
        const JJ = this.now();
        null !== this.playing && JJ - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.ph(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(JJ)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.ph(null)
      }
      start(JJ) {
        const ZJ = this.waiting.slice(0, 3);
        this.token++;
        const cJ = {
          token: this.token,
          letters: ZJ.map((JJ => this.toView(JJ))),
          more: this.waiting.length - ZJ.length,
          durationMs: 4500 + 700 * ZJ.length
        };
        this.waiting = [], this.playing = {
          view: cJ,
          startedAt: JJ
        }, this.ph(cJ), this.onStarted(cJ)
      }
      toView(JJ) {
        return {
          coins: JJ.mailCoins,
          items: JJ.mailItems.map((JJ => {
            var ZJ;
            return {
              itemName: JJ.mailItemName,
              amount: JJ.mailItemAmount,
              label: null !== (ZJ = JJ.mailItemLabel) && void 0 !== ZJ ? ZJ : this.itemName(JJ.mailItemName)
            }
          })),
          reasonKey: JJ.mailReasonKey,
          reasonParams: JJ.mailReasonParams
        }
      }
    }
    const ac = "skyblockQuestGraphView",
      vc = "skyblockDevQuestJump";

    function zc(JJ) {
      if (0 === JJ.length) return "";
      const ZJ = [`M ${JJ[0].x} ${JJ[0].y}`];
      for (let eJ = 1; eJ < JJ.length - 1; eJ++) {
        const cJ = JJ[eJ + 1];
        ZJ.push(`Q ${JJ[eJ].x} ${JJ[eJ].y} ${(JJ[eJ].x+cJ.x)/2} ${(JJ[eJ].y+cJ.y)/2}`)
      }
      const cJ = JJ[JJ.length - 1];
      return ZJ.push(`L ${cJ.x} ${cJ.y}`), ZJ.join(" ")
    }

    function Qc(JJ, ZJ) {
      return JJ < ZJ ? `${JJ}|${ZJ}` : `${ZJ}|${JJ}`
    }
    class Vc extends xJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          PJ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(JJ, cJ, eJ), this.translate = ZJ, this.requestJump = sJ, this.requestArrive = nJ, this.storage = WJ, this.now = PJ, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = JJ => {
          JJ !== this.hoveredId && (this.hoveredId = JJ, this.emit())
        }, this.jump = JJ => {
          this.close(), this.requestJump(JJ)
        }
      }
      yh(JJ) {
        if (!this.KC)
          if ("graph" !== JJ.kind) {
            if ("jumping" === JJ.kind) {
              const ZJ = {
                questId: JJ.graphQuestId,
                variation: JJ.graphVariation,
                completes: JJ.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(vc, ZJ)
            }
          } else {
            const ZJ = ++this.graphCount;
            cJ.e(141).then((() => cJ(7505))).then((cJ => {
              let {
                default: eJ
              } = cJ;
              this.KC || ZJ !== this.graphCount || (this.layout = function(JJ, ZJ, cJ) {
                var eJ, sJ;
                const nJ = new JJ.graphlib.Graph;
                nJ.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), nJ.setDefaultEdgeLabel((() => ({})));
                const WJ = new Set;
                for (const iJ of ZJ) WJ.add(iJ.graphQuestId), nJ.setNode(iJ.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const PJ = cJ.filter((JJ => WJ.has(JJ.graphFromId) && WJ.has(JJ.graphToId) && JJ.graphFromId !== JJ.graphToId)),
                  xJ = new Map;
                for (const iJ of [...PJ].sort(((JJ, ZJ) => Number("awaits" === JJ.graphEdgeKind) - Number("awaits" === ZJ.graphEdgeKind)))) {
                  const JJ = Qc(iJ.graphFromId, iJ.graphToId);
                  xJ.has(JJ) || (xJ.set(JJ, iJ), nJ.setEdge(iJ.graphFromId, iJ.graphToId))
                }
                JJ.layout(nJ);
                const FJ = nJ.graph();
                return {
                  width: Math.ceil(null !== (eJ = FJ.width) && void 0 !== eJ ? eJ : 0),
                  height: Math.ceil(null !== (sJ = FJ.height) && void 0 !== sJ ? sJ : 0),
                  nodes: ZJ.map((JJ => {
                    var ZJ, cJ;
                    const eJ = nJ.node(JJ.graphQuestId);
                    return {
                      node: JJ,
                      left: (null !== (ZJ = eJ.x) && void 0 !== ZJ ? ZJ : 0) - 95,
                      top: (null !== (cJ = eJ.y) && void 0 !== cJ ? cJ : 0) - 26
                    }
                  })),
                  edges: PJ.map((JJ => {
                    var ZJ;
                    const cJ = xJ.get(Qc(JJ.graphFromId, JJ.graphToId)),
                      eJ = null !== (ZJ = nJ.edge(cJ.graphFromId, cJ.graphToId).points) && void 0 !== ZJ ? ZJ : [];
                    return {
                      edge: JJ,
                      key: `${JJ.graphFromId}|${JJ.graphToId}|${JJ.graphEdgeKind}`,
                      path: zc(cJ.graphFromId === JJ.graphFromId ? eJ : [...eJ].reverse())
                    }
                  })),
                  plans: new Map(ZJ.map((JJ => [JJ.graphQuestId, new Set([JJ.graphQuestId, ...JJ.graphPlanIds])])))
                }
              }(eJ, JJ.graphNodes, JJ.graphEdges), this.show())
            })).catch((JJ => {
              console.error("The quest graph could not be laid out", JJ)
            }))
          }
      }
      resumeJump(JJ) {
        const ZJ = this.storage.getItem(vc);
        this.storage.removeItem(vc), null === ZJ || ZJ.variation !== JJ || this.now() - ZJ.departedAt > 6e4 || this.requestArrive(ZJ.questId, ZJ.completes)
      }
      setTranslator(JJ) {
        this.translate = JJ, this.emit()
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
        var JJ, ZJ;
        return null !== (JJ = null === this.hoveredId || null === (ZJ = this.layout) || void 0 === ZJ ? void 0 : ZJ.plans.get(this.hoveredId)) && void 0 !== JJ ? JJ : new Set
      }
      buildSnapshot() {
        const JJ = this.layout;
        if (null === JJ) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const ZJ = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: JJ.width,
          height: JJ.height,
          nodes: JJ.nodes.map((JJ => {
            let {
              node: cJ,
              left: eJ,
              top: sJ
            } = JJ;
            return {
              id: cJ.graphQuestId,
              name: this.translate(cJ.graphNameKey),
              detail: null === cJ.graphGiverName ? cJ.graphZoneId : `${cJ.graphGiverName} \xb7 ${cJ.graphZoneId}`,
              state: cJ.graphState,
              left: eJ,
              top: sJ,
              inPlan: ZJ.has(cJ.graphQuestId),
              hovered: cJ.graphQuestId === this.hoveredId
            }
          })),
          edges: JJ.edges.map((JJ => {
            let {
              edge: cJ,
              key: eJ,
              path: sJ
            } = JJ;
            return {
              key: eJ,
              kind: cJ.graphEdgeKind,
              path: sJ,
              inPlan: ZJ.has(cJ.graphFromId) && ZJ.has(cJ.graphToId)
            }
          })),
          planning: ZJ.size > 0
        }
      }
    }
    var Gc = cJ(38551);
    const kc = 250,
      dc = 2150,
      Mc = -2.8,
      Yc = 2.2,
      uc = -27,
      Oc = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Kc = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      lc = Math.round(50 + 1e3 * (Kc.delay + Kc.period / 2)),
      Nc = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      yc = Array.from({
        length: 26
      }, ((JJ, ZJ) => {
        const cJ = 2.39996 * ZJ,
          eJ = .5 + .618034 * ZJ % 1 * .23,
          sJ = ZJ % 3 !== 2;
        return {
          rune: sJ ? Nc[7 * ZJ % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(cJ)*eJ).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(cJ)*eJ).toFixed(3)})`,
            "--spin": 40 * (ZJ % 5 - 2) + "deg",
            "--size": (sJ ? 1 + ZJ % 4 * .2 : .3 + ZJ % 2 * .15) + "rem",
            "--duration": `${(1.8+7*ZJ%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*ZJ%3).toFixed(2)}s`
          }
        }
      }));

    function Dc(JJ, ZJ) {
      return Array.from({
        length: 30 + 3 * JJ + (ZJ ? 10 : 0)
      }, ((JJ, ZJ) => {
        const cJ = ZJ < 4,
          eJ = cJ ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          sJ = cJ ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          nJ = cJ ? 2.2 : .6 + Math.random(),
          WJ = cJ ? .3 : Math.random() < .5 ? .16 : .24,
          PJ = cJ ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": eJ,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${sJ.toFixed(2)}rem`,
          "--length": `${nJ.toFixed(2)}rem`,
          "--width": `${WJ}rem`,
          "--duration": `${Math.round(PJ)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Bc(JJ) {
      let {
        zeta: ZJ,
        period: cJ
      } = JJ;
      const eJ = 2 * Math.PI / cJ;
      return {
        w: eJ,
        decay: ZJ * eJ / Math.sqrt(1 - ZJ * ZJ)
      }
    }
    let rc = !1;

    function mc() {
      if (rc) return;
      rc = !0;
      const JJ = document.createElement("style");
      JJ.textContent = function() {
        const JJ = Bc(Oc),
          ZJ = Bc(Kc),
          cJ = ZJ => Math.exp(-JJ.decay * ZJ) * Math.sin(JJ.w * ZJ),
          eJ = cJ(Math.atan(JJ.w / JJ.decay) / JJ.w),
          sJ = .25,
          nJ = 2.15,
          WJ = Math.round(215),
          PJ = [];
        for (let xJ = 0; xJ <= WJ; xJ++) {
          const JJ = xJ / WJ * nJ;
          let FJ = Math.sin(Math.min(JJ, sJ) / sJ * Math.PI / 2) ** 2,
            iJ = 0,
            hJ = 1,
            SJ = 1 - .2 * FJ,
            RJ = 1;
          if (JJ >= sJ) {
            const WJ = JJ - sJ,
              PJ = Math.max(0, WJ - .05);
            FJ = Math.exp(-PJ / .05), iJ = cJ(PJ + Oc.lead * (1 - Math.exp(-PJ / Oc.rush))) / eJ;
            const xJ = PJ - Kc.delay,
              CJ = xJ <= 0 ? 0 : 1 - Math.exp(-ZJ.decay * xJ) * (Math.cos(ZJ.w * xJ) + ZJ.decay / ZJ.w * Math.sin(ZJ.w * xJ)),
              tJ = Math.max(0, (JJ - 1.77) / (nJ - 1.77));
            hJ = (1 + (Kc.to - 1) * CJ) * (1 + .08 * tJ), SJ = 1.1 + 1.5 * Math.exp(-WJ / .07) + .3 * Math.exp(-(((1e3 * WJ - lc) / 100) ** 2)) + .8 * tJ, RJ = 1 - tJ ** 1.5
          }
          const CJ = .15 * FJ + Mc * iJ,
            tJ = -.1 * FJ + Yc * iJ,
            gJ = 3 * FJ + uc * iJ;
          PJ.push(`${(xJ/WJ*100).toFixed(3)}% { opacity: ${RJ.toFixed(3)}; transform: translate(${CJ.toFixed(3)}rem, ${tJ.toFixed(3)}rem) rotate(${gJ.toFixed(2)}deg) scale(${hJ.toFixed(3)}); filter: brightness(${SJ.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${PJ.join(" ")} }`
      }(), document.head.append(JJ)
    }
    const fc = "skyblockForgeView",
      Xc = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class Uc extends xJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        super(JJ, cJ, eJ), this.translate = ZJ, this.requestForge = sJ, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (JJ, ZJ) => {
          var cJ, eJ;
          null !== this.forging || (null !== (cJ = this.owned[(0, Gc.o)(ZJ, JJ)]) && void 0 !== cJ ? cJ : 0) <= 0 || (this.selected[JJ] = this.selected[JJ] === ZJ ? null : ZJ, this.status = null, null === (eJ = this.onPartSelected) || void 0 === eJ || eJ.call(this), this.emit())
        }, this.forge = JJ => {
          var ZJ, cJ;
          const eJ = this.selectedParts();
          if (null === eJ || this.isPending() || !this.open) return;
          const sJ = (0, Gc.k)(eJ);
          if (null === sJ || sJ.coalCost > this.coal) return;
          const nJ = this.preview(sJ),
            WJ = null !== (ZJ = null === (cJ = this.onForgeStarted) || void 0 === cJ ? void 0 : cJ.call(this, nJ.tier, nJ.named, JJ)) && void 0 !== ZJ ? ZJ : () => {};
          if (this.dropArrival(), JJ) {
            const JJ = {
              id: ++this.forgeId,
              preview: nJ,
              timers: [],
              stopSounds: WJ,
              landed: !1,
              reply: null
            };
            JJ.timers.push(setTimeout((() => {
              JJ.landed = !0, null !== JJ.reply && (this.apply(JJ.reply), JJ.reply = null, this.emit())
            }), kc), setTimeout((() => {
              this.finishForge(JJ)
            }), dc)), this.forging = JJ
          }
          this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestForge(eJ)
        }, this.snapshot = this.buildSnapshot()
      }
      yh(JJ) {
        var ZJ;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === JJ.forgeMessageKind) return this.dropForge(), this.apply(JJ), this.status = null, this.show(), void(null === (ZJ = this.onOpened) || void 0 === ZJ || ZJ.call(this));
        const cJ = this.forging;
        if (null !== cJ && null !== JJ.forgeRefusalKey) this.dropForge();
        else if (null !== cJ && !cJ.landed) return void(cJ.reply = JJ);
        this.apply(JJ), this.emit()
      }
      apply(JJ) {
        if (this.owned = JJ.forgeOwnedParts, this.coal = JJ.forgeCoalOwned, this.keepSelectionOwned("open" === JJ.forgeMessageKind), null !== JJ.forgeForgedSwordId) {
          var ZJ;
          const cJ = (0, Gc.k)(JJ.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.displayName) && void 0 !== ZJ ? ZJ : ""
            }
          }
        } else null !== JJ.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: JJ.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(JJ) {
        this.translate = JJ, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(JJ) {
        var ZJ;
        this.forging = null;
        const cJ = this.selectedParts(),
          eJ = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: JJ.id,
          sameSword: null !== cJ && (null === (ZJ = (0, Gc.k)(cJ)) || void 0 === ZJ ? void 0 : ZJ.displayName) === JJ.preview.name,
          timer: eJ
        }, this.emit()
      }
      dropForge() {
        const JJ = this.forging;
        if (null !== JJ) {
          this.forging = null;
          for (const ZJ of JJ.timers) clearTimeout(ZJ);
          JJ.stopSounds(), null !== JJ.reply && this.apply(JJ.reply)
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
        var JJ, ZJ, cJ;
        const eJ = this.selectedParts(),
          sJ = null === eJ ? null : (0, Gc.k)(eJ),
          nJ = null !== (JJ = null === (ZJ = this.forging) || void 0 === ZJ ? void 0 : ZJ.preview) && void 0 !== JJ ? JJ : null === sJ ? null : this.preview(sJ);
        return {
          enabled: this.received,
          open: this.open,
          slots: Gc.i.map((JJ => ({
            kind: JJ,
            label: this.translate(Xc[JJ]),
            parts: this.partsFor(JJ)
          }))),
          coalOwned: this.coal,
          preview: nJ,
          unformedSword: Gc.h[null !== (cJ = this.selected.Blade) && void 0 !== cJ ? cJ : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((JJ => JJ > 0)),
          canForge: null !== nJ && !nJ.coalShort && !this.isPending(),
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
      preview(JJ) {
        return {
          name: JJ.displayName,
          lore: JJ.lore,
          baseSword: JJ.baseSword,
          enchantmentTier: JJ.enchantmentTier,
          tier: Number(JJ.enchantmentTier.slice(-1)),
          named: JJ.named,
          stats: this.stats(JJ),
          effects: JJ.effects,
          coalCost: JJ.coalCost,
          coalShort: null === this.forging && JJ.coalCost > this.coal
        }
      }
      partsFor(JJ) {
        const ZJ = [];
        for (const eJ of Gc.g) {
          var cJ;
          const sJ = (0, Gc.o)(eJ, JJ),
            nJ = null !== (cJ = this.owned[sJ]) && void 0 !== cJ ? cJ : 0;
          nJ > 0 && ZJ.push({
            material: eJ,
            itemName: sJ,
            owned: nJ,
            selected: this.selected[JJ] === eJ,
            placeholder: !1
          })
        }
        if (0 === ZJ.length) {
          const cJ = Gc.g[0];
          ZJ.push({
            material: cJ,
            itemName: (0, Gc.o)(cJ, JJ),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return ZJ
      }
      stats(JJ) {
        const ZJ = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${JJ.powerMultiplier.toFixed(2)}`,
          better: JJ.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${JJ.damageMultiplier.toFixed(2)}`,
          better: JJ.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/JJ.cooldownMultiplier).toFixed(2)}`,
          better: JJ.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${JJ.knockbackMultiplier.toFixed(2)}`,
          better: JJ.knockbackMultiplier > 1
        }];
        return JJ.reachBonus > 0 && ZJ.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${JJ.reachBonus.toFixed(1)}`,
          better: !0
        }), JJ.damageReduction > 0 && ZJ.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*JJ.damageReduction)}%`,
          better: !0
        }), ZJ
      }
      selectedParts() {
        const {
          Blade: JJ,
          Guard: ZJ,
          Handle: cJ
        } = this.selected;
        return null === JJ || null === ZJ || null === cJ ? null : {
          blade: JJ,
          guard: ZJ,
          handle: cJ
        }
      }
      keepSelectionOwned(JJ) {
        for (const cJ of Gc.i) {
          var ZJ;
          const eJ = this.selected[cJ];
          if (null !== eJ && (null !== (ZJ = this.owned[(0, Gc.o)(eJ, cJ)]) && void 0 !== ZJ ? ZJ : 0) > 0) continue;
          if (!JJ) {
            this.selected[cJ] = null;
            continue
          }
          const sJ = [...Gc.g].reverse().find((JJ => {
            var ZJ;
            return (null !== (ZJ = this.owned[(0, Gc.o)(JJ, cJ)]) && void 0 !== ZJ ? ZJ : 0) > 0
          }));
          this.selected[cJ] = null !== sJ && void 0 !== sJ ? sJ : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), null !== this.pacing && (clearTimeout(this.pacing), this.pacing = null), super.dispose()
      }
    }
    const Tc = "skyblockSmugglerView",
      oc = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Je extends xJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        super(JJ, cJ, eJ), this.translate = ZJ, this.requestBuy = sJ, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = JJ => JJ, this.onBought = null, this.buy = JJ => {
          const ZJ = this.deals[JJ];
          void 0 !== ZJ && !this.isPending() && this.open && !this.soldOut.has(JJ) && this.canAfford(ZJ) && (this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestBuy(this.day, JJ))
        }, this.snapshot = this.buildSnapshot()
      }
      yh(JJ) {
        if (this.received = !0, this.day = JJ.smugglerDay, this.deals = JJ.smugglerDeals, this.rivets = JJ.smugglerRivetsOwned, this.crests = JJ.smugglerCrestsOwned, this.soldOut = new Set(JJ.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + JJ.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === JJ.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = JJ.smugglerBoughtSlot, null !== JJ.smugglerBoughtSlot) {
          var ZJ, cJ;
          const eJ = this.deals[JJ.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === eJ ? "" : this.dealName(eJ),
              amount: String(null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.smugglerDealAmount) && void 0 !== ZJ ? ZJ : 0)
            }
          }, this.boughtCount++, null === (cJ = this.onBought) || void 0 === cJ || cJ.call(this)
        } else null !== JJ.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: JJ.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(JJ, ZJ, cJ) {
        this.translate = JJ, void 0 !== cJ && (this.itemName = cJ), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(JJ) {
        if (null !== JJ.smugglerDealUniqueName) return JJ.smugglerDealUniqueName;
        const ZJ = oc[JJ.smugglerDealItem];
        return void 0 === ZJ ? this.itemName(JJ.smugglerDealItem) : this.translate(ZJ)
      }
      canAfford(JJ) {
        return JJ.smugglerDealRivets <= this.rivets && JJ.smugglerDealCrests <= this.crests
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
          deals: this.deals.map(((JJ, ZJ) => ({
            slot: ZJ,
            itemName: JJ.smugglerDealItem,
            displayName: this.dealName(JJ),
            enchantmentTier: JJ.smugglerDealEnchantmentTier,
            amount: JJ.smugglerDealAmount,
            rivets: JJ.smugglerDealRivets,
            crests: JJ.smugglerDealCrests,
            soldOut: this.soldOut.has(ZJ),
            justBought: this.boughtSlot === ZJ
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
    const Ze = "skyblockPassageView",
      ce = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function ee(JJ, ZJ) {
      return JJ(ce[ZJ])
    }

    function se(JJ, ZJ, cJ, eJ) {
      const sJ = Math.ceil((cJ - eJ) / 864e5),
        nJ = ee(JJ, ZJ);
      return sJ > 1 ? JJ("skyblockGame:passageNextDays", {
        phase: nJ,
        days: String(sJ)
      }) : JJ("skyblockGame:passageNextSoon", {
        phase: nJ
      })
    }
    class ne extends xJ {
      constructor(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(JJ, cJ, eJ), this.translate = ZJ, this.now = sJ, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = JJ => JJ, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      yh(JJ) {
        this.message = JJ, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(JJ, ZJ, cJ) {
        this.translate = JJ, void 0 !== cJ && (this.itemName = cJ), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(JJ) {
        return {
          itemName: JJ.passageFish,
          displayName: this.itemName(JJ.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(JJ.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const JJ = this.message;
        return null === JJ ? {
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
          phase: JJ.passagePhase,
          phaseName: ee(this.translate, JJ.passagePhase),
          visitors: JJ.passageVisitors.map((JJ => this.describe(JJ))),
          resting: this.describe(JJ.passageResting),
          nextPhase: JJ.passageNextPhase,
          next: se(this.translate, JJ.passageNextPhase, JJ.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    var We = cJ(40090);
    const Pe = "skyblockKeepersChairView";
    class xe extends xJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : new We.b;
        super(JJ, cJ, eJ), this.translate = ZJ, this.requestAim = sJ, this.now = nJ, this.pacer = WJ, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.unsubscribePacer = void 0, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = JJ => JJ, this.aim = JJ => {
          !this.awaitingReply && this.open && this.atChair && JJ !== this.favoured && (null === JJ || this.islands.some((ZJ => ZJ.keepersChairIslandId === JJ && ZJ.keepersChairIslandRelit))) && this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestAim(null !== JJ && void 0 !== JJ ? JJ : "none"))
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = WJ.subscribe((() => {
          this.emit()
        }))
      }
      yh(JJ) {
        var ZJ, cJ;
        this.received = !0;
        const eJ = this.favoured,
          sJ = this.atChair;
        var nJ;
        return this.islands = JJ.keepersChairIslands, this.favoured = JJ.keepersChairFavoured, this.passage = null !== (ZJ = JJ.keepersChairPassage) && void 0 !== ZJ ? ZJ : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (cJ = JJ.keepersChairAtChair) || void 0 === cJ || cJ, "place" === JJ.keepersChairMessageKind ? (!sJ && this.atChair && "refused" === (null === (nJ = this.status) || void 0 === nJ ? void 0 : nJ.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === JJ.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== JJ.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: JJ.keepersChairRefusalKey,
          island: null
        } : this.favoured !== eJ && (this.status = null === this.favoured ? {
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
      receivePassage(JJ) {
        this.received && (this.passage = JJ, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(JJ, ZJ, cJ) {
        this.translate = JJ, void 0 !== cJ && (this.itemName = cJ), this.emit()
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
      islandName(JJ) {
        const ZJ = this.islands.find((ZJ => ZJ.keepersChairIslandId === JJ));
        return void 0 === ZJ ? JJ : this.translate(ZJ.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const JJ = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          ZJ = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((JJ => {
            const ZJ = JJ.keepersChairFeaturedFish;
            return {
              id: JJ.keepersChairIslandId,
              name: this.translate(JJ.keepersChairIslandNameKey),
              relit: JJ.keepersChairIslandRelit,
              featuredFish: null === ZJ ? null : {
                itemName: ZJ,
                displayName: this.itemName(ZJ)
              },
              favoured: JJ.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.isPending(),
          status: null === JJ ? null : {
            tone: JJ.tone,
            text: this.translate(JJ.key, null === JJ.island ? void 0 : {
              island: this.islandName(JJ.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === ZJ ? null : {
            phase: ZJ.keepersChairPassagePhase,
            phaseName: ee(this.translate, ZJ.keepersChairPassagePhase),
            nextPhase: ZJ.keepersChairPassageNextPhase,
            next: se(this.translate, ZJ.keepersChairPassageNextPhase, ZJ.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const Fe = "skyblockReachLogView",
      ie = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      he = "Caught Fish",
      Se = [1, 2, 4];

    function Re(JJ, ZJ) {
      return JJ.map((JJ => ({
        ...JJ,
        reachLogPageFish: JJ.reachLogPageFish.map((JJ => ({
          ...JJ,
          reachLogFishFresh: ZJ(JJ)
        })))
      })))
    }
    class Ce extends xJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : new We.b;
        super(JJ, cJ, eJ), this.translate = ZJ, this.requestOpen = sJ, this.pacer = nJ, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.unsubscribePacer = void 0, this.itemName = JJ => JJ, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestOpen()))
        }, this.selectPage = JJ => {
          this.pages.some((ZJ => ZJ.reachLogIslandId === JJ)) && (this.selected = JJ, this.emit())
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = nJ.subscribe((() => {
          this.emit()
        }))
      }
      yh(JJ) {
        if (this.received = !0, "status" === JJ.reachLogMessageKind) return !0 === JJ.reachLogNews && this.markNews(), this.serverFresh = JJ.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const ZJ = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== JJ.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Re(JJ.reachLogPages, (JJ => JJ.reachLogFishFresh || this.heldFresh.has(JJ.reachLogFishItem))), this.letGoShown = JJ.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, ZJ) this.showPages();
          else {
            for (const JJ of this.pages)
              for (const ZJ of JJ.reachLogPageFish) ZJ.reachLogFishFresh && this.heldFresh.add(ZJ.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(JJ, ZJ, cJ) {
        this.translate = JJ, this.pageViews = null, void 0 !== cJ && (this.itemName = cJ), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Re(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var JJ, ZJ, cJ, eJ;
        const sJ = this.pages.find((JJ => JJ.reachLogPageFish.some((JJ => JJ.reachLogFishFresh))));
        if (void 0 !== sJ) return sJ.reachLogIslandId;
        if (null !== this.selected && this.pages.some((JJ => JJ.reachLogIslandId === this.selected))) return this.selected;
        return null !== (JJ = null !== (ZJ = null === (cJ = this.pages.filter((JJ => JJ.reachLogIslandAwake)).at(-1)) || void 0 === cJ ? void 0 : cJ.reachLogIslandId) && void 0 !== ZJ ? ZJ : null === (eJ = this.pages[0]) || void 0 === eJ ? void 0 : eJ.reachLogIslandId) && void 0 !== JJ ? JJ : null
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
        return this.pages.map((JJ => {
          var ZJ;
          return {
            id: JJ.reachLogIslandId,
            name: this.translate(JJ.reachLogIslandNameKey),
            awake: JJ.reachLogIslandAwake,
            gold: JJ.reachLogPageGold,
            caught: JJ.reachLogPageFish.filter((JJ => JJ.reachLogFishCaught && !JJ.reachLogFishVisitor)).length,
            total: JJ.reachLogPageFish.filter((JJ => !JJ.reachLogFishVisitor)).length,
            fish: JJ.reachLogPageFish.map((JJ => {
              const ZJ = JJ.reachLogFishBestKg;
              return {
                itemName: JJ.reachLogFishItem,
                name: JJ.reachLogFishCaught ? this.itemName(JJ.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: JJ.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / JJ.reachLogFishChance))
                }),
                best: JJ.reachLogFishCaught ? null === ZJ ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: ZJ.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: JJ.reachLogFishMarks,
                ribbons: Se.map((ZJ => 0 !== (JJ.reachLogFishRibbons & ZJ))),
                glimmer: 0 !== (8 & JJ.reachLogFishRibbons),
                halo: 0 !== (32 & JJ.reachLogFishRibbons),
                fresh: JJ.reachLogFishFresh,
                visitor: JJ.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (ZJ = JJ.reachLogPageReturner) && void 0 !== ZJ ? ZJ : null)
          }
        }))
      }
      buildReturner(JJ) {
        return null === JJ ? null : {
          itemName: JJ.reachLogReturnerFishItem,
          line: this.translate(JJ.reachLogReturnerLineKey, {
            name: this.translate(JJ.reachLogReturnerNameKey),
            trinket: this.translate(JJ.reachLogReturnerTrinketKey)
          }),
          back: JJ.reachLogReturnerBack
        }
      }
      receivePassagePhase(JJ) {
        null !== this.passagePhase && this.passagePhase !== JJ && (this.pagesCurrent = !1), this.passagePhase = JJ
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const te = "skyblockLampLightView";
    class ge {
      constructor(JJ, ZJ, cJ, eJ) {
        this.ph = JJ, this.translate = ZJ, this.requestCommand = cJ, this.pacer = eJ, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.awaitingTag = null, this.awaitingOff = !1, this.offQueued = !1, this.offTag = null, this.lastTag = 0, this.replyTimeout = null, this.offTimeout = null, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.KC = !1, this.unsubscribePacer = void 0, this.removePriority = void 0, this.getSnapshot = () => this.snapshot, this.setRelease = JJ => {
          JJ ? this.send("release on") : this.awaitingOff || (this.awaitingOff = !0, this.offQueued = !0, this.sendQueuedOff(), this.emit())
        }, this.buy = JJ => {
          this.send(`buy ${JJ}`)
        }, this.socket = JJ => {
          this.send(`socket ${null!==JJ&&void 0!==JJ?JJ:GJ}`)
        }, this.wearTint = JJ => {
          this.send(`tint ${null!==JJ&&void 0!==JJ?JJ:GJ}`)
        }, this.setSituation = JJ => {
          this.situation = JJ, this.emit()
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = eJ.subscribe((() => {
          this.sendQueuedOff(), this.emit()
        })), this.removePriority = eJ.addPriority({
          waiting: () => this.offQueued,
          flush: () => {
            this.sendQueuedOff()
          }
        })
      }
      yh(JJ) {
        if (this.message = JJ, null !== JJ.lampLightShop && (this.shop = JJ.lampLightShop), "open" === JJ.lampLightKind && (this.refusalKey = null), "reply" === JJ.lampLightKind) {
          var ZJ;
          const sJ = null !== (ZJ = JJ.lampLightReplyTag) && void 0 !== ZJ ? ZJ : null,
            nJ = null !== sJ && sJ === this.offTag;
          var cJ, eJ;
          if (nJ ? this.settleOff() : null !== sJ && sJ !== this.awaitingTag || this.settleReply(), this.refusalKey = JJ.lampLightRefusalKey, null !== JJ.lampLightBought && !nJ) this.sparkle = {
            id: JJ.lampLightBought,
            count: (null !== (cJ = null === (eJ = this.sparkle) || void 0 === eJ ? void 0 : eJ.count) && void 0 !== cJ ? cJ : 0) + 1
          }
        }
        JJ.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === JJ.lampLightKind && (this.lastGained = JJ.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(JJ) {
        JJ !== this.atChair && (this.atChair = JJ, JJ && (this.refusalKey = null), this.emit())
      }
      setTranslator(JJ, ZJ) {
        this.translate = JJ, this.locale = null !== ZJ && void 0 !== ZJ ? ZJ : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.clearReplyTimeout(), this.settleOff(), this.unsubscribePacer(), this.removePriority(), this.message = null, this.shop = null, this.emit(), this.KC = !0
      }
      send(JJ) {
        var ZJ;
        if (null !== this.awaitingTag || "ready" !== (null === (ZJ = this.message) || void 0 === ZJ ? void 0 : ZJ.lampLightStatus) || !this.atChair) return;
        if (this.sendQueuedOff(), this.offQueued || !this.pacer.tryStart()) return;
        const cJ = this.nextTag();
        this.awaitingTag = cJ, this.replyTimeout = setTimeout((() => {
          this.replyTimeout = null, this.awaitingTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-${JJ} ${cJ}`), this.emit()
      }
      sendQueuedOff() {
        if (!this.offQueued || !this.pacer.canSendPriority()) return;
        this.offQueued = !1;
        const JJ = this.nextTag();
        this.offTag = JJ, this.pacer.start(), this.offTimeout = setTimeout((() => {
          this.offTimeout = null, this.awaitingOff = !1, this.offTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-release off ${JJ}`)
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
        this.KC || (this.snapshot = this.buildSnapshot(), this.ph(this.snapshot))
      }
      formatLight(JJ) {
        return Math.floor(JJ).toLocaleString(this.locale)
      }
      formatPercent(JJ) {
        const ZJ = 100 * JJ;
        return ZJ >= 10 ? Math.round(ZJ).toLocaleString(this.locale) : ZJ.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(JJ, ZJ) {
        if ("bite" === JJ) return this.translate("skyblockGame:lampLightBite", {
          seconds: (ZJ.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === JJ) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(ZJ.lampLightRareChance)
        });
        if ("notice" === JJ) return null === ZJ.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(ZJ.lampLightNoticeChance)
        });
        const cJ = "meter" === JJ ? ZJ.lampLightMeterCatches : ZJ.lampLightBloomCatches;
        return null === cJ ? null : this.translate("meter" === JJ ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(cJ))
        })
      }
      oddsLines(JJ, ZJ) {
        const cJ = (JJ, ZJ) => {
            var cJ;
            return null !== (cJ = {
              bite: ZJ.lampLightBiteMs,
              rare: ZJ.lampLightRareChance,
              meter: ZJ.lampLightMeterCatches,
              bloom: ZJ.lampLightBloomCatches,
              notice: ZJ.lampLightNoticeChance
            } [JJ]) && void 0 !== cJ ? cJ : 0
          },
          eJ = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          sJ = [];
        for (const nJ of ["bite", "rare", "meter", "bloom", "notice"]) {
          const WJ = this.formatOdds(nJ, JJ),
            PJ = this.formatOdds(nJ, ZJ);
          if (null === WJ || null === PJ || "bite" !== nJ && "rare" !== nJ && WJ === PJ) continue;
          const xJ = cJ(nJ, ZJ) - cJ(nJ, JJ),
            FJ = eJ[nJ] ? xJ < 0 : xJ > 0;
          sJ.push({
            label: nJ,
            before: WJ,
            after: PJ,
            tone: WJ === PJ ? "same" : FJ ? "better" : "worse"
          })
        }
        return sJ
      }
      charmView(JJ, ZJ, cJ) {
        const eJ = JJ.lampLightCharmId.charAt(0).toUpperCase() + JJ.lampLightCharmId.slice(1),
          sJ = "bloom" === this.situation;
        return {
          id: JJ.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${eJ}`),
          effect: this.translate(`skyblockGame:lampLightCharm${eJ}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(JJ.lampLightCharmCost)
          }),
          owned: JJ.lampLightCharmOwned,
          affordable: cJ >= JJ.lampLightCharmCost,
          socketed: ZJ.lampLightSocketed === JJ.lampLightCharmId,
          lines: this.oddsLines(sJ ? ZJ.lampLightBareBloom : ZJ.lampLightBareOpen, sJ ? JJ.lampLightCharmBloom : JJ.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var JJ, ZJ, cJ, eJ;
        const sJ = this.message,
          nJ = "ready" === (null === sJ || void 0 === sJ ? void 0 : sJ.lampLightStatus) ? this.shop : null,
          WJ = null !== (JJ = null === sJ || void 0 === sJ ? void 0 : sJ.lampLightBalance) && void 0 !== JJ ? JJ : 0,
          PJ = this.atChair,
          xJ = "loading" === (null === sJ || void 0 === sJ ? void 0 : sJ.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === sJ || void 0 === sJ ? void 0 : sJ.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          FJ = "ready" !== (null === sJ || void 0 === sJ ? void 0 : sJ.lampLightStatus) || PJ ? null !== (ZJ = this.refusalKey) && void 0 !== ZJ ? ZJ : xJ : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== sJ && "locked" !== sJ.lampLightStatus,
          status: null !== (cJ = null === sJ || void 0 === sJ ? void 0 : sJ.lampLightStatus) && void 0 !== cJ ? cJ : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(WJ)
          }),
          releasing: null !== (eJ = null === sJ || void 0 === sJ ? void 0 : sJ.lampLightReleasing) && void 0 !== eJ && eJ,
          gained: null === sJ || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === sJ || void 0 === sJ ? void 0 : sJ.lampLightStatus) && PJ && !this.isPending(),
          situation: this.situation,
          shop: null === nJ ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: nJ.lampLightOddsRod,
              island: this.translate(nJ.lampLightIslandNameKey)
            }),
            heldRod: null !== nJ.lampLightHeldRod,
            charms: nJ.lampLightCharms.map((JJ => this.charmView(JJ, nJ, WJ))),
            tints: nJ.lampLightTints.map((JJ => {
              const ZJ = JJ.lampLightTintId,
                [cJ, eJ, sJ] = JJ.lampLightTintColour;
              return {
                id: ZJ,
                name: this.translate(`skyblockGame:lampLightTint${ZJ.charAt(0).toUpperCase()}${ZJ.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(JJ.lampLightTintCost)
                }),
                owned: JJ.lampLightTintOwned,
                affordable: WJ >= JJ.lampLightTintCost,
                wearing: nJ.lampLightTint === ZJ,
                colour: `rgb(${cJ}, ${eJ}, ${sJ})`
              }
            })),
            wearingIslandColours: null === nJ.lampLightTint
          },
          notice: null === FJ ? null : this.translate(FJ),
          sparkle: this.sparkle
        }
      }
    }
    const pe = "skyblockMagmawardView";
    class qe {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ph = JJ, this.now = ZJ, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = KJ.map((() => 0)), this.wornAt = KJ.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      yh(JJ) {
        var ZJ, cJ;
        const eJ = KJ.map(((ZJ, cJ) => !0 === JJ.magmawardPiecesWorn[cJ]));
        if (!eJ.includes(!0)) return this.snapshot = null, void this.ph(null);
        const sJ = this.now(),
          nJ = this.snapshot;
        null === nJ && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const WJ = JJ.magmawardFuelCarried,
          PJ = !eJ.includes(!1);
        let xJ = null !== (ZJ = null === nJ || void 0 === nJ ? void 0 : nJ.pulse) && void 0 !== ZJ ? ZJ : null,
          FJ = null !== (cJ = null === nJ || void 0 === nJ ? void 0 : nJ.flare) && void 0 !== cJ ? cJ : null;
        JJ.magmawardFuelBurned ? (xJ = "burn", FJ = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = sJ, this.flareAt = sJ) : null !== nJ && WJ > nJ.fuel && (xJ = "gain", this.pulseToken++, this.pulseAt = sJ), PJ && null !== nJ && !nJ.fullSet && (FJ = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = sJ, this.setLitAt = sJ);
        const iJ = KJ.map(((JJ, ZJ) => (eJ[ZJ] && null !== nJ && !nJ.pieces[ZJ].worn && (this.wornTokens[ZJ]++, this.wornAt[ZJ] = sJ), {
          itemName: JJ,
          worn: eJ[ZJ],
          wornToken: this.wornTokens[ZJ],
          justWorn: eJ[ZJ] && this.isPlaying(this.wornAt[ZJ], sJ)
        })));
        this.snapshot = {
          pieces: iJ,
          wornCount: eJ.filter(Boolean).length,
          fullSet: PJ,
          fuel: WJ,
          fuelState: WJ <= 0 ? "empty" : WJ <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, sJ) ? xJ : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, sJ) ? FJ : null,
          flareToken: this.flareToken,
          setLit: PJ && this.isPlaying(this.setLitAt, sJ),
          setLitToken: this.setLitToken
        }, this.ph(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ph(null)
      }
      isPlaying(JJ, ZJ) {
        return ZJ - JJ < 1200
      }
    }
    const je = "skyblockGlowtideView";
    class Ie {
      constructor(JJ) {
        this.ph = JJ, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = JJ => {
          this.arrow = JJ, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      yh(JJ) {
        this.bloom = JJ.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.ph(null))
      }
      afterRender(JJ, ZJ) {
        const cJ = this.bloom;
        if (null === cJ || null === JJ) return;
        const eJ = cJ.glowtideBloomX - JJ[0],
          sJ = cJ.glowtideBloomZ - JJ[2],
          nJ = Math.hypot(eJ, sJ),
          WJ = this.snapshot,
          PJ = null !== WJ && void 0 !== WJ && WJ.inRange ? 1 : 0,
          xJ = nJ <= 12.5 + PJ && JJ[1] - cJ.glowtideBloomY <= 10 + PJ;
        !xJ || null !== WJ && void 0 !== WJ && WJ.inRange || this.inRangeToken++;
        const FJ = {
          colour: cJ.glowtideBloomColour,
          inRange: xJ,
          distance: Math.round(nJ),
          inRangeToken: this.inRangeToken
        };
        (null === WJ || FJ.colour !== WJ.colour || FJ.inRange !== WJ.inRange || !xJ && FJ.distance !== WJ.distance) && (this.snapshot = FJ, this.ph(FJ));
        const iJ = hJ.e.computeShortestRotation(ZJ, (0, hJ.Pb)([eJ, 0, sJ]));
        null === this.arrow || Math.abs(iJ - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${iJ}rad)`, this.arrowTurn = iJ)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.ph(null)
      }
    }
    const we = "skyblockGlowMeterView";
    class Le {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ph = JJ, this.now = ZJ, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      yh(JJ) {
        const ZJ = this.now(),
          {
            glowMeterFill: cJ,
            glowMeterCapacity: eJ
          } = JJ,
          sJ = cJ >= eJ,
          nJ = this.snapshot;
        null !== nJ && (sJ && !nJ.full && (this.fullToken++, this.fullAt = ZJ), nJ.full && !sJ ? (this.burstToken++, this.burstAt = ZJ) : cJ > nJ.fill && (this.gainToken++, this.gainAt = ZJ)), this.snapshot = {
          fill: cJ,
          tS: eJ,
          ratio: Math.min(1, Math.max(0, cJ / eJ)),
          full: sJ,
          rares: JJ.glowMeterRares,
          ready: sJ && this.isPlaying(this.fullAt, ZJ),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, ZJ),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, ZJ),
          gainToken: this.gainToken
        }, this.ph(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ph(null)
      }
      isPlaying(JJ, ZJ) {
        return ZJ - JJ < 2e3
      }
    }
    const Ae = "skyblockHushWaitView";
    class be {
      constructor(JJ) {
        this.ph = JJ, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      yh(JJ) {
        let {
          hushWaitMs: ZJ,
          hushWaitTotalMs: cJ,
          hushWaitLines: eJ
        } = JJ;
        if (this.clearTimers(), this.token++, 0 === eJ.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (ZJ <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: eJ[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const sJ = Math.max(null !== cJ && void 0 !== cJ ? cJ : ZJ, ZJ),
          nJ = sJ - ZJ,
          WJ = JJ => sJ * JJ / eJ.length,
          PJ = JJ => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: sJ,
              elapsedMs: nJ,
              line: eJ[JJ],
              lineIndex: JJ
            })
          };
        let xJ = 0;
        for (; xJ + 1 < eJ.length && WJ(xJ + 1) <= nJ;) xJ++;
        PJ(xJ);
        for (let FJ = xJ + 1; FJ < eJ.length; FJ++) this.later(WJ(FJ) - nJ, (() => {
          PJ(FJ)
        }));
        this.later(ZJ, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(JJ) {
        this.snapshot = JJ, this.ph(JJ)
      }
      later(JJ, ZJ) {
        this.timers.push(setTimeout(ZJ, JJ))
      }
      clearTimers() {
        for (const JJ of this.timers) clearTimeout(JJ);
        this.timers = []
      }
    }
    const Ee = "skyblockTideChartsView",
      He = 36e5,
      ae = 864e5;

    function ve(JJ, ZJ, cJ) {
      const [eJ, sJ, nJ, WJ] = JJ.tideChartArea, PJ = Math.floor(ZJ), xJ = Math.floor(cJ);
      return PJ >= eJ && PJ <= nJ && xJ >= sJ && xJ <= WJ
    }

    function ze(JJ, ZJ, cJ) {
      const [eJ, sJ, nJ, WJ] = JJ.tideChartWater;
      return function(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = 4 - lJ(Math.floor(sJ) - (JJ - cJ), cJ);
        return 5 * lJ(Math.floor(nJ) - (ZJ - eJ), eJ) + WJ
      }(eJ, sJ, nJ, WJ, ZJ, cJ)
    }

    function Qe(JJ, ZJ, cJ) {
      const eJ = JJ.tideCharts;
      for (let sJ = 0; sJ < eJ.length; sJ++)
        if (ve(eJ[sJ], ZJ, cJ)) return eJ[sJ];
      return null
    }

    function Ve(JJ, ZJ, cJ) {
      const eJ = Math.max(0, ZJ - cJ);
      return eJ > ae ? JJ("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(eJ / ae))
      }) : eJ > He ? JJ("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(eJ / He))
      }) : JJ("skyblockGame:tideChartsTurnSoon")
    }
    class Ge extends xJ {
      constructor(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(JJ, cJ, eJ), this.translate = ZJ, this.now = sJ, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.GR = JJ => {
          this.picked = JJ, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      yh(JJ) {
        const ZJ = this.message;
        if (null !== ZJ)
          for (const eJ of JJ.tideCharts) {
            var cJ;
            const JJ = ZJ.tideCharts.find((JJ => JJ.tideChartIsland === eJ.tideChartIsland)),
              sJ = eJ.tideChartLit & ~(null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.tideChartLit) && void 0 !== cJ ? cJ : 0);
            void 0 !== JJ && 0 !== sJ && (this.pulse = {
              island: eJ.tideChartIsland,
              cells: sJ,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = JJ, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(JJ, ZJ) {
        var cJ;
        const eJ = null === this.message || Number.isNaN(JJ) ? null : Qe(this.message, JJ, ZJ),
          sJ = null !== (cJ = null === eJ || void 0 === eJ ? void 0 : eJ.tideChartIsland) && void 0 !== cJ ? cJ : null,
          nJ = null === eJ ? -1 : function(JJ, ZJ, cJ) {
            const [eJ, sJ, nJ, WJ] = JJ.tideChartWater;
            return function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ) {
              return ((sJ - JJ) / (cJ + WJ)) ** 2 + ((nJ - ZJ) / (eJ + WJ)) ** 2 <= 1
            }(eJ, sJ, nJ, WJ, ZJ, cJ, 2) ? ze(JJ, ZJ, cJ) : -1
          }(eJ, JJ, ZJ);
        return (sJ !== this.hereIsland || nJ !== this.hereCell) && (this.hereIsland = sJ, this.hereCell = nJ, null !== sJ && (this.lastIsland = sJ), !0)
      }
      afterRender(JJ) {
        if (null === this.message) return;
        this.lastX = null === JJ ? Number.NaN : JJ[0], this.lastZ = null === JJ ? Number.NaN : JJ[2];
        const ZJ = this.locate(this.lastX, this.lastZ),
          cJ = this.expirePulses();
        (ZJ || cJ || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const JJ = this.now();
        return !(!this.open || JJ - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = JJ, Ve(this.translate, this.message.tideChartTurnsInMs, JJ - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(JJ, ZJ) {
        const cJ = null === this.message ? null : Qe(this.message, JJ, ZJ);
        if (null === cJ) return;
        const eJ = ze(cJ, JJ, ZJ);
        0 === (cJ.tideChartPreBlank & 1 << eJ) && (this.cast = {
          island: cJ.tideChartIsland,
          cell: eJ,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const JJ = this.now();
        let ZJ = !1;
        return 0 !== this.pulse.cells && JJ - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, ZJ = !0), null !== this.cast && JJ - this.cast.atMs >= 1500 && (this.cast = null, ZJ = !0), ZJ
      }
      setTranslator(JJ) {
        this.translate = JJ, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(JJ, ZJ) {
        var cJ;
        return null !== (cJ = JJ.tideCharts.find((JJ => JJ.tideChartIsland === ZJ))) && void 0 !== cJ ? cJ : null
      }
      describe(JJ) {
        var ZJ, cJ, eJ;
        const sJ = JJ.tideChartIsland,
          nJ = [];
        for (let RJ = 0; RJ < 25; RJ++) {
          const ZJ = 1 << RJ;
          0 !== (JJ.tideChartLit & ZJ) ? nJ.push("lit") : 0 !== (JJ.tideChartClear & ZJ) ? nJ.push("clear") : 0 !== (JJ.tideChartPreBlank & ZJ) ? nJ.push("shore") : nJ.push("water")
        }
        const WJ = function(JJ) {
            let ZJ = 0;
            for (let cJ = JJ >>> 0; 0 !== cJ; cJ &= cJ - 1) ZJ++;
            return ZJ
          }(JJ.tideChartLit),
          PJ = JJ.tideChartInkCount,
          xJ = this.translate(JJ.tideChartIslandNameKey),
          FJ = this.translate("skyblockGame:tideChartsLit", {
            lit: String(WJ),
            ink: String(PJ)
          }),
          iJ = null === JJ.tideChartPictureNameKey ? null : this.translate(JJ.tideChartPictureNameKey),
          hJ = this.hereIsland === sJ && -1 !== this.hereCell ? this.hereCell : null,
          SJ = [`${xJ}: ${FJ}.`];
        if (null !== iJ && SJ.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: iJ
          })), null !== hJ) {
          const JJ = Math.floor(hJ / 5) + 1,
            ZJ = hJ % 5 + 1;
          SJ.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(JJ),
            column: String(ZJ)
          }))
        }
        return {
          island: sJ,
          islandName: xJ,
          cells: nJ,
          hereCell: hJ,
          lit: WJ,
          ink: PJ,
          litText: FJ,
          pictureName: iJ,
          gridLabel: SJ.join(" "),
          pulseCells: this.pulse.island === sJ ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (ZJ = this.cast) || void 0 === ZJ ? void 0 : ZJ.island) === sJ ? this.cast.cell : null,
          castToken: null !== (cJ = null === (eJ = this.cast) || void 0 === eJ ? void 0 : eJ.token) && void 0 !== cJ ? cJ : 0
        }
      }
      buildSnapshot() {
        var JJ, ZJ, cJ;
        const eJ = this.message;
        if (null === eJ || 0 === eJ.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const sJ = this.findChart(eJ, this.hereIsland),
          nJ = null !== (JJ = null !== (ZJ = null !== (cJ = this.findChart(eJ, this.open ? this.picked : null)) && void 0 !== cJ ? cJ : sJ) && void 0 !== ZJ ? ZJ : this.findChart(eJ, this.lastIsland)) && void 0 !== JJ ? JJ : eJ.tideCharts[0],
          WJ = null === sJ ? null : this.describe(sJ);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: WJ,
          card: nJ === sJ ? WJ : this.describe(nJ),
          turnsText: Ve(this.translate, eJ.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(eJ.tideChartBookCount)
          }),
          tabs: eJ.tideCharts.map((JJ => ({
            island: JJ.tideChartIsland,
            name: this.translate(JJ.tideChartIslandNameKey),
            selected: JJ.tideChartIsland === nJ.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const ke = "skyblockRegularsView",
      de = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Me = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Ye(JJ, ZJ) {
      return "given" === JJ ? ZJ.given : "owed" === JJ ? ZJ.owed : ZJ.goal
    }
    class ue extends xJ {
      constructor(JJ, ZJ, cJ, eJ) {
        super(JJ, cJ, eJ), this.translate = ZJ, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = JJ => JJ, this.openIsland = JJ => {
          this.selected = JJ, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = JJ => {
          this.selected = JJ, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      yh(JJ) {
        this.message = JJ, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const JJ = this.openedFromReachLog;
        return this.openedFromReachLog = !1, JJ
      }
      setTranslator(JJ, ZJ, cJ) {
        this.translate = JJ, void 0 !== cJ && (this.itemName = cJ), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(JJ, ZJ, cJ) {
        return {
          text: this.translate(Ye(JJ, ZJ), cJ),
          given: "given" === JJ
        }
      }
      describeRegular(JJ, ZJ) {
        const cJ = this.translate,
          eJ = null !== JJ.regularKg,
          sJ = JJ.regularMeetings,
          nJ = eJ ? 0 === sJ ? cJ("skyblockGame:regularsNotMet") : 1 === sJ ? cJ("skyblockGame:regularsMeetingsOne") : cJ("skyblockGame:regularsMeetings", {
            count: sJ
          }) : "";
        return {
          id: JJ.regularId,
          name: cJ(JJ.regularNameKey),
          line: cJ(JJ.regularLineKey),
          itemName: JJ.regularFishItem,
          fishName: this.itemName(JJ.regularFishItem),
          tagged: eJ,
          size: null === JJ.regularKg ? cJ("skyblockGame:regularsNotTagged") : cJ("skyblockGame:regularsSize", {
            kg: JJ.regularKg.toFixed(1)
          }),
          meetings: nJ,
          chance: cJ("skyblockGame:regularsChance", {
            count: JJ.regularOneInCasts
          }),
          resting: JJ.regularRestingToday,
          gifts: [{
            text: cJ("skyblockGame:regularsGiftFlare"),
            given: sJ >= 3
          }, this.describeGift(JJ.regularTintGift, de, {
            tint: cJ(JJ.regularTintNameKey)
          })],
          history: [...JJ.regularHistory].reverse().map((JJ => {
            const eJ = JJ.regularMeetingKg.toFixed(1),
              sJ = ZJ - JJ.regularMeetingDay;
            return sJ <= 0 ? cJ("skyblockGame:regularsToday", {
              kg: eJ
            }) : cJ("skyblockGame:regularsDaysAgo", {
              days: sJ,
              kg: eJ
            })
          }))
        }
      }
      describeIsland(JJ, ZJ) {
        return {
          id: JJ.regularsIslandId,
          name: this.translate(JJ.regularsIslandNameKey),
          charm: this.describeGift(JJ.regularsCharmGift, Me, {
            charm: this.translate(JJ.regularsCharmNameKey)
          }),
          regulars: JJ.regularsList.map((JJ => this.describeRegular(JJ, ZJ)))
        }
      }
      buildSnapshot() {
        var JJ, ZJ, cJ, eJ;
        const sJ = this.message;
        if (null === sJ) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const nJ = sJ.regularsIslands.map((JJ => this.describeIsland(JJ, sJ.regularsToday))),
          WJ = null !== (JJ = null !== (ZJ = null === (cJ = nJ.find((JJ => JJ.id === this.selected))) || void 0 === cJ ? void 0 : cJ.id) && void 0 !== ZJ ? ZJ : null === (eJ = nJ[0]) || void 0 === eJ ? void 0 : eJ.id) && void 0 !== JJ ? JJ : "";
        return {
          enabled: !0,
          open: this.open,
          selected: WJ,
          islands: nJ
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Oe = "skyblockHiddenWatersView";
    class Ke {
      constructor(JJ) {
        this.ph = JJ, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      yh(JJ) {
        this.snapshot = function(JJ) {
          const [ZJ, cJ] = JJ.hiddenWatersMapSize, eJ = (JJ, eJ) => ({
            left: 1 - JJ / ZJ,
            top: eJ / cJ
          }), sJ = new Map;
          for (const [WJ, PJ] of JJ.hiddenWatersGlimpses) {
            var nJ;
            const JJ = null !== (nJ = sJ.get(WJ)) && void 0 !== nJ ? nJ : [];
            JJ.push(PJ), sJ.set(WJ, JJ)
          }
          return {
            found: JJ.hiddenWatersFound,
            total: JJ.hiddenWatersTotal,
            aspect: cJ / ZJ,
            pins: JJ.hiddenWatersPins.map((JJ => {
              let [ZJ, cJ] = JJ;
              return eJ(ZJ, cJ)
            })),
            islands: JJ.hiddenWatersIslands.map((JJ => {
              let [sJ, nJ, WJ, PJ] = JJ;
              const {
                left: xJ,
                top: FJ
              } = eJ(WJ + 1, nJ);
              return {
                left: xJ,
                top: FJ,
                width: (WJ + 1 - sJ) / ZJ,
                height: (PJ + 1 - nJ) / cJ
              }
            })),
            glimpses: sJ
          }
        }(JJ), this.ph(this.snapshot)
      }
    }
    const le = "skyblockDialogueView";
    class Ne extends xJ {
      constructor(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(JJ, cJ, eJ), this.translate = ZJ, this.requestDialogue = sJ, this.now = nJ, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.requestAvailableAt = 0, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.request(), this.show()
        }, this.showQuest = JJ => {
          this.selection = {
            kind: "quest",
            questId: JJ
          }, this.request(), this.show()
        }, this.selectCharacter = JJ => {
          this.selection = {
            kind: "character",
            npcId: JJ
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      yh(JJ) {
        this.received = !0, this.scripts = JJ.questDialogueScripts, this.speakers = new Map(JJ.questDialogueSpeakers.map((JJ => [JJ.dialogueSpeakerId, JJ]))), this.emit()
      }
      setTranslator(JJ) {
        this.translate = JJ, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      request() {
        const JJ = this.now();
        JJ >= this.requestAvailableAt && (this.requestAvailableAt = JJ + 3e3, this.requestDialogue())
      }
      buildSnapshot() {
        var JJ;
        const ZJ = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...ZJ,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const cJ = this.selection;
        if ("quest" === cJ.kind) {
          const JJ = this.scripts.find((JJ => JJ.dialogueQuestId === cJ.questId));
          return {
            ...ZJ,
            characters: [],
            questFocus: cJ.questId,
            conversations: JJ ? [this.conversation(JJ)] : []
          }
        }
        const eJ = [];
        for (let nJ = this.scripts.length - 1; nJ >= 0; nJ--) {
          const JJ = this.scripts[nJ].dialogueLines;
          for (let ZJ = JJ.length - 1; ZJ >= 0; ZJ--) eJ.includes(JJ[ZJ].dialogueSpeakerId) || eJ.push(JJ[ZJ].dialogueSpeakerId)
        }
        const sJ = null !== cJ.npcId && eJ.includes(cJ.npcId) ? cJ.npcId : null !== (JJ = eJ[0]) && void 0 !== JJ ? JJ : null;
        return {
          ...ZJ,
          characters: eJ.map((JJ => {
            var ZJ, cJ;
            return {
              id: JJ,
              styling: null !== (ZJ = null === (cJ = this.speakers.get(JJ)) || void 0 === cJ ? void 0 : cJ.dialogueSpeakerStyling) && void 0 !== ZJ ? ZJ : JJ,
              selected: JJ === sJ
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((JJ => JJ.dialogueLines.some((JJ => JJ.dialogueSpeakerId === sJ)))).map((JJ => this.conversation(JJ))).reverse()
        }
      }
      conversation(JJ) {
        let ZJ = null;
        return {
          questId: JJ.dialogueQuestId,
          questName: this.translate(JJ.dialogueQuestNameKey),
          completed: JJ.dialogueQuestCompleted,
          lines: JJ.dialogueLines.map(((JJ, cJ) => {
            var eJ;
            const sJ = JJ.dialogueSpeakerId === ZJ || null === (eJ = this.speakers.get(JJ.dialogueSpeakerId)) || void 0 === eJ ? void 0 : eJ.dialogueSpeakerStyling;
            return ZJ = JJ.dialogueSpeakerId, {
              key: cJ,
              display: {
                line: {
                  translationKey: JJ.dialogueLineKey,
                  params: this.params(JJ.dialogueLineParams)
                },
                speakerName: sJ,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(JJ) {
        if (void 0 !== JJ) return Object.fromEntries(Object.entries(JJ).map((JJ => {
          let [ZJ, cJ] = JJ;
          return [ZJ, "string" === typeof cJ ? cJ : this.translate(cJ.translationKey)]
        })))
      }
    }
    var ye = cJ(631),
      De = cJ(1297),
      Be = cJ(80);
    const re = "skyblockAutographsView";

    function me(JJ) {
      const ZJ = ye.l[JJ];
      return {
        label: ZJ.chatTag.map((JJ => JJ.str)).join(""),
        icon: ZJ.icon,
        colour: ZJ.mainRGB
      }
    }
    class fe extends xJ {
      constructor(JJ) {
        let ZJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = ZJ, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      yh(JJ) {
        this.signatures = JJ.autographSignatures, JJ.autographOpen ? this.show() : this.emit()
      }
      setTranslator(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = ZJ, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var JJ;
        const ZJ = null !== (JJ = this.signatures) && void 0 !== JJ ? JJ : [],
          cJ = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          eJ = [...ZJ].sort(((JJ, ZJ) => Number(null !== ZJ.autographRank) - Number(null !== JJ.autographRank) || ZJ.autographSignedAtMs - JJ.autographSignedAtMs)).map((JJ => ({
            key: `${JJ.autographSignedAtMs}|${JJ.autographSignerName}`,
            name: (0, De.e)(JJ.autographSignerName, !Be.featureFlags.canSeeRealPlayerNames),
            rank: null === JJ.autographRank ? null : me(JJ.autographRank),
            signedOn: cJ.format(JJ.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: eJ,
          total: eJ.length,
          rankTotal: eJ.filter((JJ => null !== JJ.rank)).length
        }
      }
    }
    const Xe = "skyblockHudView",
      Ue = () => {},
      Te = {
        getItem: () => null,
        setItem: Ue,
        removeItem: Ue
      };
    class oe {
      constructor(JJ) {
        let {
          translate: ZJ,
          translateWithIcons: cJ,
          setMenuOpen: eJ = Ue,
          dismissMenu: sJ = () => {
            eJ(!1)
          },
          publishSkills: nJ = Ue,
          publishQuests: WJ = Ue,
          publishQuestNotification: PJ = Ue,
          publishDungeons: xJ = Ue,
          publishCollections: FJ = Ue,
          publishMap: hJ = Ue,
          publishHud: SJ = Ue,
          publishPortalTransit: RJ = Ue,
          publishDailyReward: CJ = Ue,
          publishMailbox: tJ = Ue,
          publishQuestGraph: gJ = Ue,
          publishForge: pJ = Ue,
          publishSmuggler: qJ = Ue,
          publishKeepersChair: jJ = Ue,
          publishReachLog: IJ = Ue,
          publishLampLight: LJ = Ue,
          publishMagmaward: AJ = Ue,
          publishGlowtide: bJ = Ue,
          publishGlowMeter: EJ = Ue,
          publishHushWait: HJ = Ue,
          publishPassage: aJ = Ue,
          publishTideCharts: vJ = Ue,
          publishRegulars: zJ = Ue,
          publishHiddenWaters: QJ = Ue,
          publishDialogue: VJ = Ue,
          publishAutographs: GJ = Ue,
          isLoadingScreenUp: kJ = () => !1,
          onDailyRewardCoinLanded: dJ = Ue,
          onDailyRewardStarted: MJ = Ue,
          onDailyRewardFinished: YJ = Ue,
          onDailyRewardItemLanded: uJ = Ue,
          onMailboxStarted: OJ = Ue,
          journeyStorage: KJ = Te,
          requestTracking: lJ = Ue,
          requestTravel: NJ = Ue,
          requestDungeonEnter: yJ = Ue,
          requestQuestJump: DJ = Ue,
          requestQuestArrive: BJ = Ue,
          requestForge: rJ = Ue,
          requestSmuggle: mJ = Ue,
          requestKeepersChairAim: fJ = Ue,
          requestReachLogOpen: XJ = Ue,
          requestLampLight: UJ = Ue,
          requestDialogue: TJ = Ue
        } = JJ;
        this.navigation = void 0, this.map = void 0, this.compass = new wJ, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.commandPacer = new We.b, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = JJ => JJ, this.close = () => {
          for (const JJ of this.panels) JJ.close()
        }, this.setMenuOpen = eJ, this.publishHud = SJ, this.portalTransit = new jc(RJ, KJ), this.magmaward = new qe(AJ), this.glowtide = new Ie(bJ), this.glowMeter = new Le(EJ), this.hushWait = new be(HJ), this.dailyReward = new Lc(CJ, (() => kJ() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (JJ => {
          this.quests.setNotificationsHeld(JJ)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), dJ, MJ, YJ, uJ);
        const oJ = JJ => {
          this.panels.some((JJ => JJ.isOpen())) || (JJ ? sJ() : this.setMenuOpen(!1))
        };
        this.skills = new KZ(nJ, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), ZJ, void 0, void 0, oJ), this.quests = new BZ(WJ, lJ, ZJ, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, oJ, PJ), this.dungeons = new fZ(xJ, ZJ, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, oJ, yJ), this.collections = new gc(FJ, ZJ, (() => {
          this.beforePanelOpen(this.collections)
        }), oJ), this.map = new iJ(hJ, NJ, ZJ, (() => {
          this.beforePanelOpen(this.map)
        }), oJ), this.questGraph = new Vc(gJ, ZJ, (() => {
          this.beforePanelOpen(this.questGraph)
        }), oJ, DJ, BJ, KJ), this.forge = new Uc(pJ, ZJ, (() => {
          this.beforePanelOpen(this.forge)
        }), oJ, rJ), this.smuggler = new Je(qJ, ZJ, (() => {
          this.beforePanelOpen(this.smuggler)
        }), oJ, mJ), this.lampLight = new ge(LJ, ZJ, UJ, this.commandPacer), this.keepersChair = new xe(jJ, ZJ, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (JJ => {
          this.lampLight.onChairClosed(), oJ(JJ)
        }), fJ, Date.now, this.commandPacer), this.reachLog = new Ce(IJ, ZJ, (() => {
          this.beforePanelOpen(this.reachLog)
        }), oJ, XJ, this.commandPacer), this.passage = new ne(aJ, ZJ, (() => {
          this.beforePanelOpen(this.passage)
        }), oJ), this.tideCharts = new Ge(vJ, ZJ, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), oJ), this.regulars = new ue(zJ, ZJ, (() => {
          this.beforePanelOpen(this.regulars)
        }), (JJ => {
          this.regulars.takeReturnToReachLog() && !JJ && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), oJ(JJ)
        })), this.hiddenWaters = new Ke(QJ), this.dialogue = new Ne(VJ, ZJ, (() => {
          this.beforePanelOpen(this.dialogue)
        }), oJ, TJ), this.autographs = new fe(GJ, (() => {
          this.beforePanelOpen(this.autographs)
        }), oJ), this.mailbox = new Hc(tJ, (() => kJ() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), OJ), this.quests.translateWithIcons = null !== cJ && void 0 !== cJ ? cJ : null, this.skills.onLevelUp = JJ => {
          this.quests.notify(JJ)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new uZ(this.map, this.quests, this.compass, ZJ)
      }
      getHudSnapshot() {
        const JJ = this.hudSnapshot,
          ZJ = this.dailyReward.getHeldCoins();
        return null === JJ || ZJ <= 0 || !("hudPurseCoins" in JJ) ? JJ : {
          ...JJ,
          hudPurseCoins: Math.max(0, JJ.hudPurseCoins - ZJ)
        }
      }
      receiveHud(JJ) {
        this.hudSnapshot = JJ, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(JJ) {
        this.setMenuOpen(!0);
        const ZJ = JJ === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = JJ;
        for (const cJ of this.panels) cJ === JJ || ZJ && cJ === this.reachLog || cJ.close();
        this.openingPanel = null
      }
      setTranslator(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZJ => this.resolveItemName(ZJ, JJ);
        this.quests.translateWithIcons = null !== cJ && void 0 !== cJ ? cJ : null, this.navigation.setTranslator(JJ, ZJ), this.lampLight.setTranslator(JJ, ZJ), this.mailbox.setItemName(eJ);
        for (const sJ of this.panels) sJ.setTranslator(JJ, ZJ, eJ)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose(), this.commandPacer.dispose();
        for (const JJ of this.panels) JJ.dispose()
      }
    }
    var Zs = cJ(1116),
      cs = cJ.n(Zs),
      es = cJ(16),
      ss = cJ(38177),
      ns = cJ(4731),
      Ws = cJ(2072),
      Ps = cJ(2046),
      xs = cJ(35497),
      Fs = cJ(1201),
      is = cJ(1532),
      hs = cJ(1317);

    function Ss(JJ) {
      let {
        controller: ZJ,
        minimap: cJ,
        children: eJ
      } = JJ;
      const sJ = (0, is.h)(Xe, ZJ.getHudSnapshot()),
        [nJ, WJ] = (0, AJ.useState)(ZJ.skills.getSnapshot().overallLevel);
      (0, is.f)(OZ, (JJ => {
        WJ(JJ.overallLevel)
      }));
      const PJ = (0, AJ.useRef)(null);
      (0, is.f)(wc, (JJ => {
        ! function(JJ, ZJ) {
          if (null === JJ || "function" !== typeof JJ.animate) return;
          const cJ = ZJ ? 1.35 : 1.15;
          JJ.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${cJ})`
          }, {
            transform: "scale(1)"
          }], {
            duration: ZJ ? 320 : 160,
            easing: "ease-out"
          }), JJ.classList.toggle("Receiving", !ZJ), ZJ && (JJ.classList.remove("Shine"), JJ.offsetWidth, JJ.classList.add("Shine"))
        }(PJ.current, JJ)
      }));
      const {
        t: xJ
      } = (0, Fs.y)(), {
        isTouchScreen: FJ
      } = (0, es.n)(["isTouchScreen"]), [iJ, SJ] = (0, AJ.useState)(null);
      return (0, ns.j)(iJ, ".SkyblockRightHud"), null !== sJ || cJ ? (0, hs.jsx)(ss.g, {
        placement: "topRight",
        children: (0, hs.jsxs)("div", {
          className: cs()("SkyblockRightHud", {
            TouchScreen: FJ
          }),
          children: [cJ, null !== sJ && (0, hs.jsxs)("div", {
            ref: SJ,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in sJ ? (0, hs.jsx)("div", {
              className: "SkyblockHudHelp",
              children: sJ.hudHelpText
            }) : (0, hs.jsxs)(hs.Fragment, {
              children: [(0, hs.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, hs.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, hs.jsx)("strong", {
                    style: {
                      color: hJ.L.cyanUiText
                    },
                    children: xJ(sJ.hudZoneNameKey)
                  }), null !== nJ && (0, hs.jsx)("span", {
                    style: {
                      color: hJ.L.goldUiText
                    },
                    children: xJ("skyblockGame:level", {
                      level: (0, xs.g)(nJ)
                    })
                  })]
                }), (0, hs.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: PJ,
                  children: [(0, hs.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, hs.jsx)(Ws.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, xs.g)(sJ.hudPurseCoins)]
                })]
              }), sJ.hudClockText.length > 0 && (0, hs.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, hs.jsx)(Ps.b, {
                  text: sJ.hudClockText
                })
              })]
            }), eJ, "hudZoneNameKey" in sJ && (0, hs.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Rs = cJ(40098);

    function Cs(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)();
      return (0, hs.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: ZJ.display.mountPlayer,
        title: cJ("skyblockGame:mapYouAreHere"),
        children: (0, hs.jsx)(Rs.d, {
          icon: "player"
        })
      })
    }
    const ts = cJ(40105),
      gs = Object.fromEntries(ts.keys().map((JJ => [JJ.replace(/^\.\/(.*)\.png$/, "$1"), ts(JJ)])));

    function ps(JJ, ZJ) {
      var cJ;
      return null !== (cJ = gs[JJ]) && void 0 !== cJ ? cJ : gs[ZJ]
    }

    function qs(JJ) {
      let {
        imageKey: ZJ,
        fallbackImageKey: cJ,
        geometryKey: eJ,
        alt: sJ,
        className: nJ
      } = JJ;
      const [WJ, PJ] = (0, AJ.useState)((() => function(JJ, ZJ) {
        return [{
          id: 0,
          imageKey: JJ,
          geometryKey: ZJ,
          phase: "shown"
        }]
      }(ZJ, eJ))), xJ = function(JJ, ZJ, cJ) {
        const eJ = JJ[JJ.length - 1];
        if (eJ.imageKey === ZJ && eJ.geometryKey === cJ) return JJ;
        const sJ = {
          id: eJ.id + 1,
          imageKey: ZJ,
          geometryKey: cJ,
          phase: "entering"
        };
        return eJ.geometryKey === cJ ? [{
          ...eJ,
          phase: "leaving"
        }, sJ] : [sJ]
      }(WJ, ZJ, eJ);
      return xJ !== WJ && PJ(xJ), (0, hs.jsx)(hs.Fragment, {
        children: xJ.map((JJ => (0, hs.jsx)("img", {
          className: cs()("SkyblockMapTerrainImage", nJ, {
            Entering: "entering" === JJ.phase,
            Leaving: "leaving" === JJ.phase
          }),
          src: ps(JJ.imageKey, cJ),
          alt: "leaving" === JJ.phase ? "" : sJ,
          onAnimationEnd: () => {
            PJ((ZJ => function(JJ, ZJ) {
              return JJ.flatMap((JJ => JJ.id !== ZJ ? [JJ] : "leaving" === JJ.phase ? [] : [{
                ...JJ,
                phase: "shown"
              }]))
            }(ZJ, JJ.id)))
          }
        }, JJ.id)))
      })
    }
    var Is = cJ(5337),
      ws = cJ(1536);

    function Ls(JJ) {
      if ("Tab" !== JJ.key) return;
      const ZJ = Array.from(JJ.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        cJ = ZJ.indexOf(document.activeElement);
      var eJ;
      if (JJ.shiftKey && cJ <= 0) JJ.preventDefault(), null === (eJ = ZJ.at(-1)) || void 0 === eJ || eJ.focus();
      else if (!JJ.shiftKey && (-1 === cJ || cJ === ZJ.length - 1)) {
        var sJ;
        JJ.preventDefault(), null === (sJ = ZJ[0]) || void 0 === sJ || sJ.focus()
      }
    }

    function As() {
      const JJ = (0, AJ.useRef)(null);
      return (0, AJ.useCallback)((ZJ => {
        var cJ;
        ZJ ? (JJ.current = document.activeElement, ZJ.focus()) : null === (cJ = JJ.current) || void 0 === cJ || cJ.focus()
      }), [])
    }

    function bs(JJ) {
      let {
        percent: ZJ,
        label: cJ,
        levelUpToken: eJ,
        colour: sJ
      } = JJ;
      return (0, hs.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": cJ,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": ZJ,
        "aria-valuetext": cJ,
        children: [(0, hs.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${ZJ/100})`
          }
        }), null !== eJ && void 0 !== eJ && (0, hs.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": sJ
          }
        }, eJ)]
      })
    }

    function Es(JJ) {
      let {
        mount: ZJ
      } = JJ;
      return (0, hs.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: ZJ,
        hidden: !0,
        children: (0, hs.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, hs.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, hs.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Hs(JJ, ZJ, cJ, eJ) {
      (0, AJ.useLayoutEffect)((() => {
        const sJ = JJ.current;
        if (!cJ || null === ZJ || void 0 === ZJ || !ZJ.local || !sJ) return;
        const nJ = Array.from(sJ.querySelectorAll(".SkyblockMapNode")),
          WJ = [...ZJ.points, ...ZJ.portals],
          PJ = () => {
            const JJ = sJ.clientWidth,
              cJ = sJ.clientHeight,
              PJ = nJ.map(((sJ, nJ) => {
                const PJ = WJ[nJ];
                return {
                  id: PJ.id,
                  portal: nJ >= ZJ.points.length,
                  x: PJ.position[0] * JJ / 100,
                  y: PJ.position[1] * cJ / 100,
                  width: sJ.offsetWidth / eJ,
                  height: sJ.offsetHeight / eJ
                }
              })),
              xJ = new Map(WJ.map(((JJ, ZJ) => [JJ.id, nJ[ZJ]])));
            for (const ZJ of function(JJ, ZJ, cJ) {
                const eJ = [],
                  sJ = [...JJ].sort(((JJ, ZJ) => Number(ZJ.portal) - Number(JJ.portal) || JJ.id.localeCompare(ZJ.id)));
                for (const nJ of sJ) {
                  const JJ = JJ => Math.max(nJ.width / 2, Math.min(ZJ - nJ.width / 2, JJ)),
                    sJ = JJ => Math.max(nJ.height / 2, Math.min(cJ - nJ.height / 2, JJ)),
                    WJ = [JJ(nJ.x)],
                    PJ = [sJ(nJ.y)];
                  for (const ZJ of eJ) WJ.push(JJ(ZJ.x - (ZJ.width + nJ.width) / 2 - 4), JJ(ZJ.x + (ZJ.width + nJ.width) / 2 + 4)), PJ.push(sJ(ZJ.y - (ZJ.height + nJ.height) / 2 - 4), sJ(ZJ.y + (ZJ.height + nJ.height) / 2 + 4));
                  let xJ = {
                      ...nJ,
                      x: WJ[0],
                      y: PJ[0]
                    },
                    FJ = 1 / 0,
                    iJ = 1 / 0;
                  for (const ZJ of new Set(WJ))
                    for (const JJ of new Set(PJ)) {
                      let cJ = 0;
                      for (const WJ of eJ) cJ += Math.max(0, (nJ.width + WJ.width) / 2 + 4 - Math.abs(ZJ - WJ.x)) * Math.max(0, (nJ.height + WJ.height) / 2 + 4 - Math.abs(JJ - WJ.y));
                      const sJ = (ZJ - nJ.x) ** 2 + (JJ - nJ.y) ** 2;
                      (cJ < FJ || cJ === FJ && sJ < iJ) && (xJ = {
                        ...nJ,
                        x: ZJ,
                        y: JJ
                      }, FJ = cJ, iJ = sJ)
                    }
                  eJ.push(xJ)
                }
                return eJ
              }(PJ, JJ, cJ)) {
              const JJ = xJ.get(ZJ.id);
              JJ.style.left = `${ZJ.x}px`, JJ.style.top = `${ZJ.y}px`
            }
          };
        PJ();
        const xJ = new ResizeObserver(PJ);
        xJ.observe(sJ);
        for (const JJ of nJ) xJ.observe(JJ);
        return () => {
          xJ.disconnect()
        }
      }), [JJ, ZJ, cJ, eJ])
    }
    var as = cJ(40184),
      vs = cJ(40200);

    function zs(JJ) {
      var ZJ, cJ, eJ, sJ;
      let {
        controller: nJ,
        navigation: WJ
      } = JJ;
      const PJ = (0, is.h)(FJ, nJ.getSnapshot()),
        {
          t: xJ
        } = (0, Fs.y)(),
        iJ = As(),
        hJ = PJ.presentation,
        SJ = (0, AJ.useRef)(null),
        RJ = (0, AJ.useRef)(null),
        CJ = Boolean(PJ.open && (null === hJ || void 0 === hJ ? void 0 : hJ.local) && hJ.background),
        tJ = (0, as.e)(SJ, CJ, `${PJ.open}|${PJ.tab}|${null===hJ||void 0===hJ||null===(ZJ=hJ.background)||void 0===ZJ?void 0:ZJ.geometryKey}`, null !== (cJ = null === hJ || void 0 === hJ || null === (eJ = hJ.background) || void 0 === eJ ? void 0 : eJ.ratio) && void 0 !== cJ ? cJ : 2);
      if (Hs(RJ, hJ, PJ.open, tJ.view.zoom), !hJ || !PJ.open) return null;
      const gJ = hJ.local ? hJ.background : null,
        pJ = {
          "--map-ratio": String(null !== (sJ = null === gJ || void 0 === gJ ? void 0 : gJ.ratio) && void 0 !== sJ ? sJ : 2),
          backgroundColor: null === gJ || void 0 === gJ ? void 0 : gJ.colour
        },
        qJ = {
          "--map-zoom": String(tJ.view.zoom),
          transform: `translate(${100*tJ.view.x}%, ${100*tJ.view.y}%) scale(${tJ.view.zoom})`
        };
      return (0, hs.jsx)(Is.e, {
        show: PJ.open,
        close: nJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: iJ,
          onKeyDown: Ls,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, hs.jsx)("h2", {
                id: "skyblockMapTitle",
                children: xJ("skyblockGame:map")
              }), hJ.minimap && (0, hs.jsx)("p", {
                children: hJ.minimap.caption
              })]
            }), (0, hs.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((JJ => (0, hs.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": JJ === PJ.tab ? "true" : void 0,
                className: cs()({
                  Selected: JJ === PJ.tab
                }),
                "aria-pressed": JJ === PJ.tab,
                onClick: () => {
                  nJ.selectTab(JJ)
                },
                children: xJ("local" === JJ ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, JJ)))
            }), (0, hs.jsx)(ws.m, {
              padIgnore: !0,
              onClick: nJ.dismiss
            })]
          }), (0, hs.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, hs.jsxs)("div", {
              ref: SJ,
              className: cs()("SkyblockMapCanvas", {
                Local: hJ.local,
                Overview: !hJ.local,
                Zoomed: tJ.view.zoom > 1
              }),
              style: pJ,
              children: [(0, hs.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: CJ ? qJ : void 0,
                children: (0, hs.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: RJ,
                  children: [gJ && (0, hs.jsx)(qs, {
                    className: "SkyblockMapTerrain",
                    imageKey: gJ.imageKey,
                    fallbackImageKey: gJ.fallbackImageKey,
                    geometryKey: gJ.geometryKey,
                    alt: gJ.label
                  }), hJ.local && (0, hs.jsx)(Es, {
                    mount: WJ.display.mountMapSearchArea
                  }), !hJ.local && (0, hs.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: hJ.connections.map((JJ => (0, hs.jsx)("line", {
                      className: cs()({
                        Explored: JJ.explored
                      }),
                      x1: JJ.start[0],
                      y1: JJ.start[1],
                      x2: JJ.end[0],
                      y2: JJ.end[1]
                    }, JJ.id)))
                  }), hJ.points.map((JJ => {
                    const ZJ = !hJ.local && JJ.thumbnail ? gs[JJ.thumbnail] : void 0;
                    return (0, hs.jsxs)("div", {
                      className: cs()("SkyblockMapNode", {
                        Current: JJ.current
                      }),
                      style: {
                        left: `${JJ.position[0]}%`,
                        top: `${JJ.position[1]}%`
                      },
                      children: [(0, hs.jsxs)(ws.e, {
                        className: cs()("SkyblockMapPin", {
                          Unknown: !JJ.visited,
                          Current: JJ.current
                        }),
                        disabled: PJ.pending,
                        onClick: () => {
                          nJ.travel(JJ.travelKind, JJ.travelId)
                        },
                        children: [ZJ && (0, hs.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: ZJ,
                          alt: ""
                        }), !ZJ && (0, hs.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, hs.jsx)(Rs.d, {
                            icon: JJ.icon
                          })
                        }), (0, hs.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: JJ.name
                        })]
                      }), JJ.current && (0, hs.jsx)("span", {
                        className: cs()("SkyblockMapHereBadge", {
                          Above: JJ.position[1] > 50
                        }),
                        children: xJ("skyblockGame:mapYouAreHere")
                      })]
                    }, JJ.id)
                  })), hJ.portals.map((JJ => (0, hs.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${JJ.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${JJ.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, hs.jsxs)(ws.e, {
                      className: "SkyblockMapPin",
                      disabled: PJ.pending,
                      onClick: () => {
                        nJ.travel(JJ.travelKind, JJ.travelId)
                      },
                      children: [(0, hs.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: JJ.colour
                        },
                        "aria-hidden": "true",
                        children: (0, hs.jsx)(Rs.d, {
                          icon: JJ.icon
                        })
                      }), (0, hs.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: JJ.name
                      })]
                    })
                  }, JJ.id))), hJ.local && (0, hs.jsx)(Cs, {
                    controller: WJ
                  })]
                })
              }), CJ && (0, hs.jsx)(vs.d, {
                zoom: tJ,
                zoomInLabel: xJ("skyblockGame:mapZoomIn"),
                zoomOutLabel: xJ("skyblockGame:mapZoomOut")
              }), (0, hs.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: PJ.feedback
              })]
            })
          }), (0, hs.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [hJ.progress && (0, hs.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, hs.jsx)("span", {
                children: hJ.progress
              }), (0, hs.jsx)(bs, {
                percent: hJ.percent,
                label: hJ.progress
              })]
            }), hJ.noLandmarks && (0, hs.jsx)("span", {
              children: xJ("skyblockGame:mapNoLandmarks")
            }), hJ.canTravel && (0, hs.jsx)("span", {
              className: "SkyblockMapHint",
              children: xJ("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Qs(JJ) {
      let {
        view: ZJ,
        controller: cJ,
        navigation: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Fs.y)(), {
        isTouchScreen: nJ
      } = (0, es.n)(["isTouchScreen"]);
      return (0, hs.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": sJ("skyblockGame:mapLocal"),
        children: [nJ && (0, hs.jsx)(ws.e, {
          className: "SkyblockMinimapOpen",
          onClick: cJ.showLocal,
          children: sJ("skyblockGame:map")
        }), (0, hs.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: ZJ.colour
          },
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: eJ.display.mountTerrain,
            style: {
              width: ZJ.width,
              height: ZJ.height
            },
            children: [(0, hs.jsx)(qs, {
              imageKey: ZJ.imageKey,
              fallbackImageKey: ZJ.fallbackImageKey,
              geometryKey: ZJ.geometryKey,
              alt: ZJ.label
            }), (0, hs.jsx)(Es, {
              mount: eJ.display.mountMinimapSearchArea
            }), ZJ.markers.map((JJ => (0, hs.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${JJ.position[0]}%`,
                top: `${JJ.position[1]}%`,
                color: JJ.colour
              },
              title: JJ.name,
              children: (0, hs.jsx)(Rs.d, {
                icon: JJ.icon
              })
            }, JJ.id)))]
          }), (0, hs.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: sJ("skyblockGame:mapYouAreHere"),
            children: (0, hs.jsx)(Rs.d, {
              icon: "player"
            })
          })]
        }), (0, hs.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: ZJ.caption
        })]
      })
    }

    function Vs(JJ) {
      let {
        controller: ZJ
      } = JJ;
      return (0, hs.jsxs)("div", {
        className: "SkyblockCompass",
        ref: ZJ.display.mountCompass,
        children: [(0, hs.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, hs.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, hs.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Gs(JJ) {
      let {
        controller: ZJ,
        surface: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Fs.y)(), sJ = (0, is.h)(OZ, ZJ.getSnapshot()), nJ = As();
      return sJ.enabled ? (0, hs.jsxs)(hs.Fragment, {
        children: ["hud" === cJ && (0, hs.jsx)(ss.g, {
          placement: "statBars",
          children: sJ.hud && (0, hs.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": sJ.hud.colour
            },
            children: [(0, hs.jsx)(bs, {
              percent: sJ.hud.skill.percent,
              label: sJ.hud.skill.xp,
              levelUpToken: sJ.hud.levelUpToken,
              colour: sJ.hud.colour
            }), (0, hs.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, hs.jsxs)("span", {
                children: [sJ.hud.skill.label, " \xb7 ", sJ.hud.skill.level]
              }), (0, hs.jsx)("span", {
                children: sJ.hud.gain
              })]
            })]
          })
        }), "hud" === cJ && (0, hs.jsx)(ss.g, {
          children: sJ.hud && (0, hs.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, hs.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, hs.jsx)("strong", {
                children: sJ.hud.skill.label
              }), (0, hs.jsx)("span", {
                children: sJ.hud.gain
              })]
            }), (0, hs.jsx)(bs, {
              percent: sJ.hud.skill.percent,
              label: sJ.hud.skill.xp,
              levelUpToken: sJ.hud.levelUpToken,
              colour: sJ.hud.colour
            }), (0, hs.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, hs.jsx)("span", {
                children: sJ.hud.skill.level
              }), (0, hs.jsx)("span", {
                children: sJ.hud.skill.xp
              })]
            })]
          })
        }), "menu" === cJ && (0, hs.jsx)(Is.e, {
          show: sJ.open,
          close: ZJ.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, hs.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: nJ,
            onKeyDown: Ls,
            children: [(0, hs.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, hs.jsxs)("div", {
                children: [(0, hs.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: eJ("skyblockGame:skills")
                }), (0, hs.jsx)("p", {
                  children: eJ("skyblockGame:skillsIntro")
                })]
              }), (0, hs.jsx)(ws.m, {
                padIgnore: !0,
                onClick: ZJ.dismiss
              })]
            }), (0, hs.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, hs.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: sJ.skills.map((JJ => (0, hs.jsxs)(ws.e, {
                  className: cs()("SkyblockSkillCard", {
                    Selected: JJ.selected
                  }),
                  ariaPressed: JJ.selected,
                  onClick: () => {
                    ZJ.select(JJ.id)
                  },
                  children: [(0, hs.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, hs.jsx)(Ws.b, {
                      itemName: JJ.icon,
                      amount: 0
                    })
                  }), (0, hs.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, hs.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, hs.jsx)("strong", {
                        children: JJ.label
                      }), (0, hs.jsx)("span", {
                        children: JJ.level
                      })]
                    }), (0, hs.jsx)(bs, {
                      percent: JJ.percent,
                      label: `${JJ.label}: ${JJ.xp}`
                    }), (0, hs.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: JJ.xp
                    })]
                  })]
                }, JJ.id)))
              }), sJ.detail && (0, hs.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, hs.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, hs.jsx)(Ws.b, {
                    itemName: sJ.detail.icon,
                    amount: 0
                  })
                }), (0, hs.jsx)("h3", {
                  children: sJ.detail.label
                }), (0, hs.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: sJ.detail.level
                }), (0, hs.jsx)("p", {
                  children: sJ.detail.description
                }), (0, hs.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, hs.jsx)("strong", {
                    children: eJ("skyblockGame:currentBenefit")
                  }), (0, hs.jsx)("span", {
                    children: sJ.detail.benefit
                  })]
                }), (0, hs.jsx)(bs, {
                  percent: sJ.detail.percent,
                  label: sJ.detail.xp
                }), (0, hs.jsx)("p", {
                  children: sJ.detail.xp
                }), (0, hs.jsx)("h4", {
                  children: eJ("skyblockGame:earnXp")
                }), (0, hs.jsx)("ul", {
                  children: sJ.detail.sources.map((JJ => (0, hs.jsx)("li", {
                    children: JJ
                  }, JJ)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var ks = cJ(1440),
      ds = cJ(5711),
      Ms = cJ(365);

    function Ys(JJ) {
      let {
        item: ZJ
      } = JJ;
      return (0, hs.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, hs.jsx)(Ws.b, {
          itemName: ZJ,
          amount: 0
        })
      })
    }

    function us(JJ) {
      let {
        name: ZJ,
        percent: cJ,
        progress: eJ
      } = JJ;
      return (0, hs.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, hs.jsx)(bs, {
          percent: cJ,
          label: `${(0,Ms.ub)(ZJ)}: ${eJ}`
        }), (0, hs.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: eJ
        })]
      })
    }

    function Os(JJ) {
      let {
        subquests: ZJ,
        showDescriptions: cJ = !1
      } = JJ;
      return (0, hs.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: ZJ.map((JJ => {
          const ZJ = cJ && "completed" === JJ.status,
            eJ = (0, hs.jsxs)("li", {
              className: cs()("SkyblockQuestStep", JJ.status, {
                JustFinished: JJ.justFinished,
                JustUnlocked: JJ.justUnlocked
              }),
              tabIndex: ZJ ? 0 : void 0,
              children: [null !== JJ.iconItem && (0, hs.jsx)(Ys, {
                item: JJ.iconItem
              }), null === JJ.iconItem && (0, hs.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === JJ.status ? "\u2713" : "skipped" === JJ.status ? "\u2212" : "\u25cb"
              }), (0, hs.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, hs.jsx)("strong", {
                  children: (0, hs.jsx)(ds.c, {
                    text: JJ.name
                  })
                }), cJ && !ZJ && (0, hs.jsx)("span", {
                  children: (0, hs.jsx)(ds.c, {
                    text: JJ.description
                  })
                }), null !== JJ.barPercent && (0, hs.jsx)(us, {
                  name: JJ.name,
                  percent: JJ.barPercent,
                  progress: JJ.progress
                }), null === JJ.barPercent && !ZJ && (0, hs.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: JJ.statusLabel
                })]
              })]
            }, JJ.id);
          return ZJ ? (0, hs.jsx)(ks.e, {
            delayShow: 200,
            tooltipInner: (0, hs.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, hs.jsx)("span", {
                children: (0, hs.jsx)(ds.c, {
                  text: JJ.description
                })
              }), (0, hs.jsx)("strong", {
                children: JJ.statusLabel
              })]
            }),
            children: eJ
          }, JJ.id) : eJ
        }))
      })
    }

    function Ks(JJ) {
      let {
        quest: ZJ,
        select: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Fs.y)(), sJ = ZJ.focusStep;
      return (0, hs.jsxs)(ws.e, {
        className: cs()("SkyblockQuestCard", {
          Selected: ZJ.selected,
          Tracked: ZJ.tracked
        }),
        onClick: () => {
          cJ(ZJ.id)
        },
        children: [(0, hs.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, hs.jsx)("strong", {
            children: (0, hs.jsx)(ds.c, {
              text: ZJ.name
            })
          }), ZJ.tracked && (0, hs.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: eJ("skyblockGame:currentQuest")
          })]
        }), sJ && (0, hs.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== sJ.iconItem && (0, hs.jsx)(Ys, {
            item: sJ.iconItem
          }), (0, hs.jsx)(us, {
            name: sJ.name,
            percent: sJ.barPercent,
            progress: sJ.progress
          })]
        }), (0, hs.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: ZJ.progress
        })]
      })
    }

    function ls(JJ) {
      let {
        controller: ZJ,
        surface: cJ
      } = JJ;
      const eJ = (0, is.h)(yZ, ZJ.getSnapshot()),
        {
          t: sJ
        } = (0, Fs.y)(),
        nJ = As();
      return eJ.enabled ? (0, hs.jsxs)(hs.Fragment, {
        children: ["hud" === cJ && (0, hs.jsx)(hs.Fragment, {
          children: eJ.tracked && (0, hs.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: NZ,
            children: (0, hs.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [eJ.trackedStepPulse > 0 && (0, hs.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, eJ.trackedStepPulse), (0, hs.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: sJ("skyblockGame:currentQuest")
              }), (0, hs.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, hs.jsx)("strong", {
                  children: (0, hs.jsx)(ds.c, {
                    text: eJ.tracked.name
                  })
                }), null !== eJ.tracked.clock && (0, hs.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: eJ.tracked.clock
                })]
              }), (0, hs.jsx)(Os, {
                subquests: eJ.tracked.subquests
              })]
            })
          })
        }), "menu" === cJ && (0, hs.jsx)(Is.e, {
          show: eJ.open,
          close: ZJ.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, hs.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: nJ,
            onKeyDown: Ls,
            children: [(0, hs.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, hs.jsx)("div", {
                children: (0, hs.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: sJ("skyblockGame:quests")
                })
              }), (0, hs.jsx)(ws.m, {
                padIgnore: !0,
                onClick: ZJ.dismiss
              })]
            }), (0, hs.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, hs.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, hs.jsx)("h3", {
                  children: sJ("skyblockGame:current")
                }), 0 === eJ.active.length && (0, hs.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: sJ("skyblockGame:noActiveQuests")
                }), eJ.active.map((JJ => (0, hs.jsx)(Ks, {
                  quest: JJ,
                  select: ZJ.select
                }, JJ.id))), (0, hs.jsx)("h3", {
                  children: (0, hs.jsxs)("button", {
                    type: "button",
                    className: cs()("SkyblockQuestSectionToggle", {
                      Expanded: eJ.completedExpanded
                    }),
                    "aria-expanded": eJ.completedExpanded,
                    onClick: ZJ.toggleCompleted,
                    children: [(0, hs.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), sJ("skyblockGame:completed"), (0, hs.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: eJ.completed.length
                    })]
                  })
                }), eJ.completedExpanded && 0 === eJ.completed.length && (0, hs.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: sJ("skyblockGame:noCompletedQuests")
                }), eJ.completedExpanded && eJ.completed.map((JJ => (0, hs.jsx)(Ks, {
                  quest: JJ,
                  select: ZJ.select
                }, JJ.id)))]
              }), eJ.detail && (0, hs.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [eJ.detail.completed && (0, hs.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: sJ("skyblockGame:completedQuest")
                }), (0, hs.jsx)("h3", {
                  children: (0, hs.jsx)(ds.c, {
                    text: eJ.detail.name
                  })
                }), (0, hs.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, hs.jsx)(ds.c, {
                    text: eJ.detail.description
                  })
                }), (0, hs.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [eJ.detail.progress, null !== eJ.detail.clock && (0, hs.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: eJ.detail.clock
                  })]
                }), (0, hs.jsx)(Os, {
                  subquests: eJ.detail.subquests,
                  showDescriptions: !0
                }), eJ.detail.tracked && (0, hs.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: eJ.detail.trackLabel
                }), !eJ.detail.completed && !eJ.detail.tracked && (0, hs.jsx)(ws.o, {
                  onClick: ZJ.trackSelected,
                  disabled: !eJ.detail.canTrack,
                  children: eJ.detail.trackLabel
                }), eJ.detail.canViewDialogue && (0, hs.jsx)(ws.e, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: ZJ.viewDialogue,
                  children: sJ("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ns = cJ(1409),
      ys = cJ(3800);

    function Ds(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = JJ => "linear" === sJ ? JJ : {
          wc: sJ,
          point: JJ
        },
        WJ = {};
      for (const [PJ, xJ] of eJ)
        for (const [ZJ, cJ] of Object.entries(JJ(PJ, xJ, nJ))) WJ[ZJ] ??= {
          timeline: []
        }, WJ[ZJ].timeline.push(cJ);
      return {
        tc: ZJ,
        loop: cJ,
        qc: WJ
      }
    }
    const Bs = .547,
      rs = .022,
      ms = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      fs = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function Xs(JJ, ZJ, cJ) {
      const {
        drop: eJ = 0,
        shift: sJ = 0,
        torso: nJ = 0,
        nod: WJ = 0,
        tilt: PJ = 0,
        legs: xJ = [0, 0],
        arms: FJ = 0,
        spread: iJ = 0
      } = ZJ, hJ = Bs * Math.cos(nJ) - rs * Math.sin(nJ), SJ = Bs * Math.sin(nJ) + rs * Math.cos(nJ), RJ = cJ([0, -eJ, sJ]);
      return {
        LowerBody: {
          timeFraction: JJ,
          position: RJ,
          rotation: cJ([0, 0, 0])
        },
        UpperBody: {
          timeFraction: JJ,
          position: RJ,
          rotation: cJ([nJ, 0, PJ])
        },
        HeadMesh: {
          timeFraction: JJ,
          position: cJ([0, hJ - Bs - eJ, SJ - rs + sJ]),
          rotation: cJ([nJ + WJ, 0, PJ])
        },
        LegLeftMesh: {
          timeFraction: JJ,
          rotation: cJ([xJ[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: JJ,
          rotation: cJ([xJ[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: JJ,
          rotation: cJ([FJ, 0, iJ])
        },
        ArmRightMesh: {
          timeFraction: JJ,
          rotation: cJ([FJ, 0, -iJ])
        }
      }
    }

    function Us(JJ, ZJ, cJ) {
      return Ds(Xs, JJ, ZJ, cJ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function Ts(JJ) {
      return "number" === typeof JJ ? [JJ, JJ] : JJ
    }

    function os(JJ, ZJ, cJ) {
      const {
        rise: eJ = 0,
        shift: sJ = 0,
        torso: nJ = 0,
        twist: WJ = 0,
        tilt: PJ = 0,
        nod: xJ = 0,
        cock: FJ = 0,
        arms: iJ = 0,
        spread: hJ = 0
      } = ZJ, [SJ, RJ] = Ts(iJ), [CJ, tJ] = Ts(hJ);
      return {
        TorsoNode: {
          timeFraction: JJ,
          position: cJ([0, eJ, sJ]),
          rotation: cJ([nJ, WJ, PJ])
        },
        HeadMesh: {
          timeFraction: JJ,
          rotation: cJ([xJ, 0, FJ])
        },
        ArmLeftMesh: {
          timeFraction: JJ,
          rotation: cJ([SJ, 0, CJ])
        },
        ArmRightMesh: {
          timeFraction: JJ,
          rotation: cJ([RJ, 0, -tJ])
        }
      }
    }
    const Jn = [1.0625, -1, 0];

    function Zn(JJ) {
      return "number" === typeof JJ ? [JJ, JJ] : JJ
    }

    function cn(JJ, ZJ, cJ) {
      const {
        drop: eJ = 0,
        shift: sJ = 0,
        torso: nJ = 0,
        tilt: WJ = 0,
        nod: PJ = 0,
        cock: xJ = 0,
        legs: FJ = [0, 0],
        arms: iJ = 0,
        spread: hJ = 0
      } = ZJ, [SJ, RJ] = Zn(iJ), [CJ, tJ] = Zn(hJ), gJ = -nJ, pJ = -WJ, [qJ, jJ, IJ] = function(JJ, ZJ) {
        const [cJ, eJ, sJ] = [-Jn[0], Jn[1], -Jn[2]], nJ = cJ * Math.cos(ZJ) - eJ * Math.sin(ZJ), WJ = cJ * Math.sin(ZJ) + eJ * Math.cos(ZJ);
        return [nJ - cJ, -(WJ * Math.cos(JJ) - sJ * Math.sin(JJ) - eJ), WJ * Math.sin(JJ) + sJ * Math.cos(JJ) - sJ]
      }(gJ, pJ), wJ = cJ([0, -eJ, sJ]);
      return {
        TorsoNode: {
          timeFraction: JJ,
          position: cJ([qJ, jJ - eJ, IJ + sJ]),
          rotation: cJ([gJ, 0, pJ])
        },
        HeadMesh: {
          timeFraction: JJ,
          rotation: cJ([-PJ, 0, -xJ])
        },
        ArmLeftMesh: {
          timeFraction: JJ,
          rotation: cJ([-SJ, 0, -CJ])
        },
        ArmRightMesh: {
          timeFraction: JJ,
          rotation: cJ([-RJ, 0, tJ])
        },
        LegLeftMesh: {
          timeFraction: JJ,
          position: wJ,
          rotation: cJ([-FJ[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: JJ,
          position: wJ,
          rotation: cJ([-FJ[1], 0, 0])
        }
      }
    }
    var en = cJ(38655),
      sn = cJ(39962),
      nn = cJ(40206);

    function Wn(JJ, ZJ, cJ) {
      var eJ, sJ;
      const nJ = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return JJ + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - JJ) * cJ
        },
        [WJ, PJ] = null !== (eJ = JJ.legs) && void 0 !== eJ ? eJ : [0, 0],
        [xJ, FJ] = null !== (sJ = ZJ.legs) && void 0 !== sJ ? sJ : [0, 0];
      return {
        drop: nJ(JJ.drop, ZJ.drop),
        shift: nJ(JJ.shift, ZJ.shift),
        torso: nJ(JJ.torso, ZJ.torso),
        nod: nJ(JJ.nod, ZJ.nod),
        tilt: nJ(JJ.tilt, ZJ.tilt),
        legs: [nJ(WJ, xJ), nJ(PJ, FJ)],
        arms: nJ(JJ.arms, ZJ.arms),
        spread: nJ(JJ.spread, ZJ.spread)
      }
    }
    const Pn = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      xn = Us(4400, !0, [
        [0, Pn],
        [.16, {
          ...Pn,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, Pn],
        [.44, {
          ...Pn,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Wn(Pn, ms, .7)],
        [.66, Wn(Pn, ms, .78)],
        [.74, Wn(Pn, fs, .65)],
        [.86, {
          ...Pn,
          drop: .14
        }],
        [1, Pn]
      ], "catmull-rom-spline"),
      Fn = {
        ...Pn,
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
      Sn = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Rn = {
        caveGolem: xn,
        magmaGolem: Us(3600, !0, [
          [0, Fn],
          [.12, {
            ...Fn,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...Fn,
            tilt: -.08
          }],
          [.4, {
            ...Fn,
            tilt: .06,
            drop: .11
          }],
          [.52, Wn(Fn, ms, .9)],
          [.62, Wn(Fn, fs, .8)],
          [.7, Wn(Fn, fs, .45)],
          [.78, Wn(Fn, fs, .85)],
          [.9, {
            ...Fn,
            drop: .17
          }],
          [1, Fn]
        ], "catmull-rom-spline"),
        frostWraith: function(JJ, ZJ, cJ) {
          return Ds(os, JJ, ZJ, cJ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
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
        tikiTerror: function(JJ, ZJ, cJ) {
          return Ds(cn, JJ, ZJ, cJ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, Sn],
          [.16, {
            ...Sn,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, Sn],
          [.44, {
            ...Sn,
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
            ...Sn,
            drop: .1
          }],
          [1, Sn]
        ], "catmull-rom-spline")
      },
      Cn = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      tn = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      gn = Object.fromEntries(Object.entries(Rn).map((JJ => {
        let [ZJ, cJ] = JJ;
        return [ZJ, (0, nn.b)((0, en.i)(cJ), ZJ)]
      })));

    function pn(JJ) {
      const ZJ = function(JJ) {
        var ZJ;
        const cJ = (0, sn.b)(JJ).poseRig;
        return null !== (ZJ = tn[JJ]) && void 0 !== ZJ ? ZJ : void 0 === cJ ? null : Cn[cJ]
      }(JJ);
      return null === ZJ ? null : gn[ZJ]
    }

    function qn(JJ) {
      return {
        "--difficulty-colour": JJ
      }
    }
    const jn = (0, AJ.lazy)((() => (0, ys.e)(cJ.e(230).then((() => cJ(54112))), (JJ => JJ.MobPreview))));

    function In(JJ) {
      var ZJ, cJ, eJ;
      let {
        picker: sJ,
        controller: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, Fs.y)(), PJ = As(), {
        page: xJ
      } = sJ;
      return (0, hs.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: PJ,
        onKeyDown: JJ => {
          "ArrowLeft" === JJ.key ? (JJ.preventDefault(), JJ.stopPropagation(), nJ.previous()) : "ArrowRight" === JJ.key ? (JJ.preventDefault(), JJ.stopPropagation(), nJ.next()) : Ls(JJ)
        },
        style: qn(xJ.colour),
        children: [(0, hs.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, hs.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: sJ.dungeonName
          }), (0, hs.jsx)(ws.m, {
            padIgnore: !0,
            onClick: nJ.dismiss
          })]
        }), (0, hs.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, hs.jsx)(ws.e, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !sJ.canPrevious,
              onClick: nJ.previous,
              children: (0, hs.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, hs.jsx)(Ns.e, {
                  name: "angle-up"
                })
              })
            }), (0, hs.jsxs)("div", {
              className: cs()("SkyblockBossPickerBoss", {
                Locked: !xJ.unlocked
              }),
              children: [null !== xJ.bossMobType && (0, hs.jsx)(AJ.Suspense, {
                fallback: (0, hs.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, hs.jsx)(jn, {
                  className: "SkyblockBossPickerModel",
                  mobType: xJ.bossMobType,
                  variation: xJ.bossMobVariation,
                  animation: null !== (ZJ = pn(xJ.bossMobType)) && void 0 !== ZJ ? ZJ : void 0
                })
              }), null === xJ.bossMobType && (0, hs.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, hs.jsx)(ws.e, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !sJ.canNext,
              onClick: nJ.next,
              children: (0, hs.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, hs.jsx)(Ns.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, hs.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [xJ.beaten && (0, hs.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), xJ.label]
            }), (0, hs.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (cJ = xJ.bossName) && void 0 !== cJ ? cJ : "???"
            }), (0, hs.jsxs)("span", {
              className: cs()("SkyblockBossPickerRecord", {
                Locked: null !== xJ.lockedHint
              }),
              children: [null !== xJ.lockedHintHighlight && (0, hs.jsxs)(hs.Fragment, {
                children: [xJ.lockedHintHighlight.before, (0, hs.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: qn(xJ.lockedHintHighlight.colour),
                  children: [null !== xJ.lockedHintHighlight.icon && (0, hs.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, hs.jsx)(Ws.b, {
                      itemName: xJ.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), xJ.lockedHintHighlight.name]
                }), xJ.lockedHintHighlight.after]
              }), null === xJ.lockedHintHighlight && (null !== (eJ = xJ.lockedHint) && void 0 !== eJ ? eJ : xJ.summary)]
            })]
          }), (0, hs.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: sJ.pages.map((JJ => (0, hs.jsx)("span", {
              className: cs()("SkyblockBossPickerDot", {
                Current: JJ.current,
                Locked: !JJ.unlocked
              }),
              style: qn(JJ.colour)
            }, JJ.difficulty)))
          }), (0, hs.jsx)(ws.u, {
            className: "SkyblockBossPickerFight",
            disabled: !xJ.unlocked,
            onClick: nJ.enter,
            children: WJ("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function wn(JJ) {
      let {
        dungeon: ZJ,
        select: cJ
      } = JJ;
      return (0, hs.jsxs)(ws.e, {
        className: cs()("SkyblockDungeonCard", {
          Selected: ZJ.selected
        }),
        onClick: () => {
          cJ(ZJ.id)
        },
        children: [(0, hs.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, hs.jsx)("strong", {
            children: ZJ.name
          }), (0, hs.jsx)("span", {
            children: ZJ.beatenSummary
          })]
        }), (0, hs.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: ZJ.difficulties.map((JJ => (0, hs.jsxs)("span", {
            className: cs()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: JJ.beaten
            }),
            style: qn(JJ.colour),
            title: JJ.summary,
            children: [JJ.beaten && (0, hs.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), JJ.label]
          }, JJ.difficulty)))
        })]
      })
    }

    function Ln(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(mZ, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, Fs.y)(),
        sJ = As();
      return cJ.enabled ? (0, hs.jsxs)(Is.e, {
        show: cJ.open,
        close: ZJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [cJ.picker && (0, hs.jsx)(In, {
          picker: cJ.picker,
          controller: ZJ
        }), !cJ.picker && (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: sJ,
          onKeyDown: Ls,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: eJ("skyblockGame:dungeons")
              }), (0, hs.jsx)("p", {
                children: eJ("skyblockGame:dungeonsIntro")
              })]
            }), (0, hs.jsx)(ws.m, {
              padIgnore: !0,
              onClick: ZJ.dismiss
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, hs.jsx)("div", {
              className: "SkyblockDungeonList",
              children: cJ.dungeons.map((JJ => (0, hs.jsx)(wn, {
                dungeon: JJ,
                select: ZJ.select
              }, JJ.id)))
            }), cJ.detail && (0, hs.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, hs.jsx)("h3", {
                children: cJ.detail.name
              }), (0, hs.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: cJ.detail.difficulties.map((JJ => (0, hs.jsxs)("li", {
                  className: cs()("SkyblockDungeonRecord", {
                    Beaten: JJ.beaten
                  }),
                  children: [(0, hs.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: qn(JJ.colour),
                    children: [JJ.beaten && (0, hs.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), JJ.label]
                  }), (0, hs.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: JJ.summary
                  })]
                }, JJ.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function An(JJ) {
      let {
        collection: ZJ,
        select: cJ
      } = JJ;
      return (0, hs.jsxs)(ws.e, {
        className: cs()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: ZJ.selected,
          Locked: ZJ.locked
        }),
        ariaPressed: ZJ.selected,
        onClick: () => {
          cJ(ZJ.id)
        },
        children: [(0, hs.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, hs.jsx)(Ws.b, {
            itemName: ZJ.icon,
            amount: 0
          })
        }), (0, hs.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, hs.jsx)("strong", {
              children: ZJ.name
            }), (0, hs.jsx)("span", {
              children: ZJ.tier
            })]
          }), (0, hs.jsx)(bs, {
            percent: ZJ.percent,
            label: `${ZJ.name}: ${ZJ.progress}`
          }), (0, hs.jsx)("span", {
            className: "SkyblockSkillXp",
            children: ZJ.progress
          })]
        })]
      })
    }

    function bn(JJ) {
      let {
        collection: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)();
      return (0, hs.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, hs.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, hs.jsx)(Ws.b, {
            itemName: ZJ.icon,
            amount: 0
          })
        }), (0, hs.jsx)("h3", {
          children: ZJ.name
        }), (0, hs.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: ZJ.tier
        }), (0, hs.jsx)("p", {
          children: ZJ.locked ? cJ("skyblockGame:collectionLocked") : ZJ.count
        }), null !== ZJ.nextReward && (0, hs.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, hs.jsx)("strong", {
            children: cJ("skyblockGame:collectionNextReward")
          }), (0, hs.jsx)("span", {
            children: ZJ.nextReward
          })]
        }), (0, hs.jsx)(bs, {
          percent: ZJ.percent,
          label: ZJ.progress
        }), (0, hs.jsx)("p", {
          children: ZJ.progress
        })]
      })
    }

    function En(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(tc, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, Fs.y)(),
        sJ = As();
      return cJ.enabled ? (0, hs.jsx)(Is.e, {
        show: cJ.open,
        close: ZJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: sJ,
          onKeyDown: Ls,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: eJ("skyblockGame:collections")
              }), (0, hs.jsxs)("p", {
                children: [eJ("skyblockGame:collectionsIntro"), " ", cJ.tiersUnlocked]
              })]
            }), (0, hs.jsx)(ws.m, {
              padIgnore: !0,
              onClick: ZJ.dismiss
            })]
          }), (0, hs.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: cJ.categories.map((JJ => (0, hs.jsxs)(ws.e, {
              className: cs()("SkyblockCollectionCategory", {
                Selected: JJ.selected
              }),
              ariaPressed: JJ.selected,
              padTabSelected: JJ.selected,
              onClick: () => {
                ZJ.selectCategory(JJ.id)
              },
              children: [(0, hs.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, hs.jsx)(Ws.b, {
                  itemName: JJ.icon,
                  amount: 0
                })
              }), (0, hs.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, hs.jsx)("strong", {
                  children: JJ.label
                }), (0, hs.jsx)("span", {
                  children: JJ.tiers
                })]
              })]
            }, JJ.id)))
          }), (0, hs.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, hs.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: cJ.collections.map((JJ => (0, hs.jsx)(An, {
                collection: JJ,
                select: ZJ.select
              }, JJ.id)))
            }), cJ.detail && (0, hs.jsx)(bn, {
              collection: cJ.detail
            })]
          })]
        })
      }) : null
    }
    const Hn = ["completed", "active", "available", "locked"],
      an = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function vn(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(ac, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, Fs.y)(),
        sJ = As();
      return cJ.enabled ? (0, hs.jsx)(Is.e, {
        show: cJ.open,
        close: ZJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: sJ,
          onKeyDown: Ls,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: eJ("skyblockDevQuests:title")
              }), (0, hs.jsx)("p", {
                children: eJ("skyblockDevQuests:intro")
              })]
            }), (0, hs.jsx)(ws.m, {
              onClick: ZJ.dismiss
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [Hn.map((JJ => (0, hs.jsx)("span", {
              className: cs()("SkyblockQuestGraphLegendState", JJ),
              children: eJ(`skyblockDevQuests:state_${JJ}`)
            }, JJ))), an.map((JJ => (0, hs.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, hs.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, hs.jsx)("line", {
                  className: cs()("SkyblockQuestGraphEdge", JJ),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), eJ(`skyblockDevQuests:edge_${JJ}`)]
            }, JJ)))]
          }), (0, hs.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, hs.jsxs)("div", {
              className: cs()("SkyblockQuestGraphCanvas", {
                Planning: cJ.planning
              }),
              style: {
                width: cJ.width,
                height: cJ.height
              },
              children: [(0, hs.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: cJ.width,
                height: cJ.height,
                "aria-hidden": "true",
                children: [(0, hs.jsx)("defs", {
                  children: (0, hs.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, hs.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), cJ.edges.map((JJ => (0, hs.jsx)("path", {
                  className: cs()("SkyblockQuestGraphEdge", JJ.kind, {
                    InPlan: JJ.inPlan
                  }),
                  d: JJ.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, JJ.key)))]
              }), cJ.nodes.map((JJ => (0, hs.jsxs)("button", {
                type: "button",
                className: cs()("SkyblockQuestGraphNode", JJ.state, {
                  InPlan: JJ.inPlan,
                  Hovered: JJ.hovered
                }),
                style: {
                  left: JJ.left,
                  top: JJ.top,
                  width: 190,
                  height: 52
                },
                title: JJ.id,
                onMouseEnter: () => {
                  ZJ.hover(JJ.id)
                },
                onMouseLeave: () => {
                  ZJ.hover(null)
                },
                onFocus: () => {
                  ZJ.hover(JJ.id)
                },
                onBlur: () => {
                  ZJ.hover(null)
                },
                onClick: () => {
                  ZJ.jump(JJ.id)
                },
                children: [(0, hs.jsx)("strong", {
                  children: JJ.name
                }), (0, hs.jsx)("span", {
                  children: JJ.detail
                })]
              }, JJ.id)))]
            })
          })]
        })
      }) : null
    }
    const zn = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      Qn = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${lc}ms`,
        "--forge-duration": "2150ms"
      },
      Vn = Array.from({
        length: 18
      }, ((JJ, ZJ) => ({
        "--ember-left": `${(4+92*(.618034*ZJ%1)).toFixed(1)}%`,
        "--ember-size": 3 + ZJ % 3 * 2 + "px",
        "--ember-drift": 14 * (ZJ % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*ZJ%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*ZJ%8).toFixed(2)}s`
      })));

    function Gn(JJ) {
      if (JJ.style.removeProperty("--part-size"), null === JJ.parentElement || "wrap" === getComputedStyle(JJ.parentElement).flexWrap) return;
      const ZJ = [...JJ.children],
        cJ = getComputedStyle(JJ),
        eJ = parseFloat(cJ.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        sJ = (JJ.clientHeight - parseFloat(cJ.rowGap) * (ZJ.length - 1)) / ZJ.length,
        nJ = ZJ.map((JJ => {
          const ZJ = getComputedStyle(JJ),
            cJ = JJ.querySelector("h3"),
            nJ = JJ.querySelector(".SkyblockForgeParts");
          if (null === cJ || null === nJ) return eJ;
          const WJ = sJ - parseFloat(ZJ.paddingTop) - parseFloat(ZJ.paddingBottom) - cJ.offsetHeight - parseFloat(getComputedStyle(cJ).marginBottom),
            PJ = parseFloat(getComputedStyle(nJ).columnGap),
            xJ = nJ.children.length;
          let FJ = 0;
          for (let eJ = 1; eJ <= xJ; eJ++) {
            const JJ = Math.ceil(xJ / eJ);
            FJ = Math.max(FJ, Math.min((nJ.clientWidth - PJ * (eJ - 1)) / eJ, (WJ - PJ * (JJ - 1)) / JJ))
          }
          return FJ
        }));
      JJ.style.setProperty("--part-size", `${Math.floor(Math.max(eJ,Math.min(...nJ)))}px`)
    }

    function kn(JJ) {
      var ZJ, cJ, eJ, sJ, nJ;
      let {
        controller: WJ
      } = JJ;
      const PJ = (0, is.h)(fc, WJ.getSnapshot()),
        {
          t: xJ
        } = (0, Fs.y)(),
        FJ = As(),
        iJ = function() {
          const JJ = (0, AJ.useRef)(null),
            ZJ = (0, AJ.useRef)(null);
          return (0, AJ.useLayoutEffect)((() => {
            null !== JJ.current && Gn(JJ.current)
          })), (0, AJ.useCallback)((cJ => {
            var eJ;
            null === (eJ = ZJ.current) || void 0 === eJ || eJ.disconnect(), ZJ.current = null, JJ.current = cJ, null !== cJ && (ZJ.current = new ResizeObserver((() => {
              Gn(cJ)
            })), ZJ.current.observe(cJ))
          }), [])
        }(),
        SJ = function(JJ) {
          const ZJ = (0, AJ.useRef)(null);
          return (0, AJ.useLayoutEffect)((() => {
            const JJ = ZJ.current;
            if (null !== JJ) {
              JJ.style.removeProperty("font-size");
              for (let ZJ = 1.7; ZJ > 1.1 && JJ.scrollWidth > JJ.clientWidth; ZJ -= .1) JJ.style.fontSize = ZJ - .1 + "rem"
            }
          }), [JJ]), (0, AJ.useCallback)((JJ => {
            ZJ.current = JJ
          }), [])
        }(null === (ZJ = PJ.preview) || void 0 === ZJ ? void 0 : ZJ.name),
        RJ = (0, AJ.useRef)(null),
        CJ = (0, AJ.useRef)({}),
        tJ = PJ.forging,
        gJ = null !== (cJ = null === tJ || void 0 === tJ ? void 0 : tJ.preview.tier) && void 0 !== cJ ? cJ : 0,
        pJ = null !== (eJ = null === tJ || void 0 === tJ ? void 0 : tJ.preview.named) && void 0 !== eJ && eJ,
        qJ = (0, AJ.useMemo)((() => {
          return null === tJ ? null : {
            flames: (JJ = gJ, ZJ = pJ, Array.from({
              length: 26 + 6 * JJ + (ZJ ? 20 : 0)
            }, ((JJ, ZJ) => {
              const cJ = ZJ < 6,
                eJ = Math.random() * Math.PI * 2,
                sJ = cJ ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                nJ = Math.cos(eJ) * sJ,
                WJ = Math.sin(eJ) * sJ - 2 - 3 * Math.random(),
                PJ = Math.random(),
                [xJ, FJ, iJ] = cJ ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : PJ < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : PJ < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [PJ < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": xJ,
                "--x0": `${(.15*nJ).toFixed(2)}rem`,
                "--y0": `${(.15*WJ).toFixed(2)}rem`,
                "--x": `${nJ.toFixed(2)}rem`,
                "--y": `${WJ.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${FJ.toFixed(2)}rem`,
                "--duration": `${Math.round(iJ)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: Dc(gJ, pJ)
          };
          var JJ, ZJ
        }), [null === tJ || void 0 === tJ ? void 0 : tJ.id]);
      if (!PJ.enabled) return null;
      const jJ = PJ.preview,
        IJ = PJ.arriving,
        wJ = null !== IJ && !IJ.sameSword,
        LJ = null !== jJ && (0, hs.jsx)(Ws.b, {
          itemName: jJ.baseSword,
          amount: 0,
          enchantmentTier: jJ.enchantmentTier
        });
      return (0, hs.jsx)(Is.e, {
        show: PJ.open,
        close: WJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: FJ,
          onKeyDown: Ls,
          children: [(0, hs.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Vn.map(((JJ, ZJ) => (0, hs.jsx)("span", {
              style: JJ
            }, ZJ)))
          }), (0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: xJ("skyblockGame:forgeTitle")
              }), (0, hs.jsx)("p", {
                children: xJ("skyblockGame:forgeIntro")
              })]
            }), (0, hs.jsx)(ws.m, {
              onClick: WJ.dismiss
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, hs.jsx)("div", {
              ref: iJ,
              className: cs()("SkyblockForgeSlots", {
                Locked: null !== tJ
              }),
              children: PJ.slots.map((JJ => (0, hs.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, hs.jsx)("h3", {
                  children: JJ.label
                }), (0, hs.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: JJ.parts.map((ZJ => (0, hs.jsx)("button", {
                    type: "button",
                    className: cs()("SkyblockForgePart", {
                      Selected: ZJ.selected,
                      Missing: ZJ.placeholder
                    }),
                    disabled: ZJ.placeholder,
                    title: ZJ.placeholder ? xJ("skyblockGame:forgePickParts") : ZJ.itemName,
                    "aria-pressed": ZJ.selected,
                    onClick: () => {
                      WJ.select(JJ.kind, ZJ.material)
                    },
                    children: (0, hs.jsx)(Ws.b, {
                      itemName: ZJ.itemName,
                      amount: ZJ.owned
                    })
                  }, ZJ.material)))
                })]
              }, JJ.kind)))
            }), (0, hs.jsxs)("div", {
              className: cs()("SkyblockForgeAnvil", {
                Named: null === jJ || void 0 === jJ ? void 0 : jJ.named
              }),
              style: {
                "--tier": null === jJ ? "transparent" : hJ.ub[jJ.enchantmentTier]
              },
              children: [(0, hs.jsxs)("div", {
                className: cs()("SkyblockForgeAltar", {
                  Forging: null !== tJ
                }),
                style: null === tJ ? void 0 : Qn,
                children: [(0, hs.jsxs)("div", {
                  className: cs()("SkyblockForgeMount", {
                    Arrive: null !== IJ
                  }),
                  children: [null === jJ && (0, hs.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, hs.jsx)(Ws.b, {
                      itemName: PJ.unformedSword,
                      amount: 0
                    })
                  }), null !== jJ && (0, hs.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== jJ && null === tJ && (0, hs.jsx)("div", {
                    ref: RJ,
                    className: "SkyblockForgeFloat",
                    children: (0, hs.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: LJ
                    })
                  }), null !== jJ && (0, hs.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: yc.map(((JJ, ZJ) => (0, hs.jsx)("span", {
                      className: cs()({
                        Rune: "" !== JJ.rune
                      }),
                      style: JJ.style,
                      children: JJ.rune
                    }, ZJ)))
                  }), null !== tJ && null !== qJ && (0, hs.jsxs)(hs.Fragment, {
                    children: [(0, hs.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: qJ.flames.map(((JJ, ZJ) => (0, hs.jsx)("span", {
                        style: JJ
                      }, ZJ)))
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: CJ.current,
                      children: (0, hs.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: LJ
                      })
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (gJ >= 4 || pJ) && (0, hs.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: qJ.sparks.map(((JJ, ZJ) => (0, hs.jsx)("span", {
                        style: JJ
                      }, ZJ)))
                    }), (0, hs.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, hs.jsx)("p", {
                  className: cs()("SkyblockForgeStatus", null === (sJ = PJ.status) || void 0 === sJ ? void 0 : sJ.tone),
                  children: null === (nJ = PJ.status) || void 0 === nJ ? void 0 : nJ.text
                })]
              }), null === jJ && (0, hs.jsx)("p", {
                className: cs()("SkyblockForgeName Waiting", {
                  ArriveText: wJ
                }),
                children: xJ(PJ.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== jJ && (0, hs.jsx)("h3", {
                ref: SJ,
                className: cs()("SkyblockForgeName", {
                  ArriveText: wJ
                }),
                title: jJ.name,
                children: jJ.name
              }), (null === jJ || void 0 === jJ ? void 0 : jJ.named) && (0, hs.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: xJ("skyblockGame:forgeSecret")
              }), (0, hs.jsxs)(ws.u, {
                className: "SkyblockForgeButton",
                disabled: !PJ.canForge,
                title: null === jJ ? void 0 : xJ("skyblockGame:forgeCoalOwned", {
                  owned: String(PJ.coalOwned)
                }),
                onClick: () => {
                  CJ.current = function(JJ) {
                    const ZJ = null === JJ ? "none" : getComputedStyle(JJ).transform,
                      cJ = new DOMMatrixReadOnly("none" === ZJ ? void 0 : ZJ);
                    return {
                      "--settle-y": `${cJ.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(cJ.b,cJ.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(RJ.current), mc(), WJ.forge(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                },
                children: [xJ("skyblockGame:forgeButton"), null !== jJ && (0, hs.jsxs)("span", {
                  className: cs()("SkyblockForgeCost", {
                    Short: jJ.coalShort
                  }),
                  children: [(0, hs.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, hs.jsx)(Ws.b, {
                      itemName: Gc.e,
                      amount: 0
                    })
                  }), jJ.coalCost]
                })]
              })]
            }), (0, hs.jsxs)("div", {
              className: cs()("SkyblockForgeDetails", {
                Named: null === jJ || void 0 === jJ ? void 0 : jJ.named
              }),
              children: [(0, hs.jsx)("p", {
                className: cs()("SkyblockForgeLore", {
                  ArriveText: wJ
                }),
                title: null === jJ || void 0 === jJ ? void 0 : jJ.lore,
                children: null === jJ || void 0 === jJ ? void 0 : jJ.lore
              }), (0, hs.jsxs)("dl", {
                className: cs()("SkyblockForgeStats", {
                  ArriveText: wJ
                }),
                children: [null === jJ && zn.map((JJ => (0, hs.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, hs.jsx)("dt", {
                    children: xJ(JJ)
                  }), (0, hs.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, JJ))), null === jJ || void 0 === jJ ? void 0 : jJ.stats.map((JJ => (0, hs.jsxs)("div", {
                  className: cs()("SkyblockForgeStat", {
                    Better: JJ.better
                  }),
                  children: [(0, hs.jsx)("dt", {
                    children: JJ.label
                  }), (0, hs.jsx)("dd", {
                    children: JJ.value
                  })]
                }, JJ.label)))]
              }), (0, hs.jsx)("ul", {
                className: cs()("SkyblockForgeEffects", {
                  ArriveText: wJ
                }),
                children: null === jJ || void 0 === jJ ? void 0 : jJ.effects.map((JJ => (0, hs.jsx)("li", {
                  children: JJ
                }, JJ)))
              })]
            })]
          })]
        })
      })
    }
    var dn = cJ(40211);
    const Mn = "Doom Rivet",
      Yn = "Doom Crest",
      un = {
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

    function On(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(Tc, ZJ.getSnapshot()),
        eJ = As();
      return cJ.enabled ? (0, hs.jsx)(dn.e, {
        keys: un,
        open: cJ.open,
        onDismiss: ZJ.dismiss,
        wallet: [{
          itemName: Mn,
          amount: cJ.rivetsOwned
        }, {
          itemName: Yn,
          amount: cJ.crestsOwned
        }],
        deals: cJ.deals.map((JJ => ({
          ...JJ,
          prices: [{
            itemName: Mn,
            amount: JJ.rivets,
            owned: cJ.rivetsOwned
          }, {
            itemName: Yn,
            amount: JJ.crests,
            owned: cJ.crestsOwned
          }].filter((JJ => {
            let {
              amount: ZJ
            } = JJ;
            return ZJ > 0
          }))
        }))),
        rotatesAtMs: cJ.rotatesAtMs,
        status: cJ.status,
        pending: cJ.pending,
        boughtCount: cJ.boughtCount,
        onBuy: ZJ.buy,
        panelRef: eJ,
        onKeyDown: Ls
      }) : null
    }

    function Kn(JJ) {
      let {
        phase: ZJ,
        className: cJ
      } = JJ;
      return (0, hs.jsx)("span", {
        className: cs()("SkyblockMoon", `Moon-${ZJ}`, cJ),
        "aria-hidden": "true"
      })
    }

    function Nn(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(Ze, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, Fs.y)();
      return cJ.enabled ? (0, hs.jsx)(ss.g, {
        placement: "statBars",
        children: (0, hs.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: cs()("SkyblockPassageChip", cJ.open && "Open"),
          "aria-label": eJ("skyblockGame:passageChipLabel", {
            phase: cJ.phaseName
          }),
          title: eJ("skyblockGame:passageChipLabel", {
            phase: cJ.phaseName
          }),
          onMouseDown: JJ => {
            JJ.preventDefault()
          },
          onClick: ZJ.toggle,
          children: (0, hs.jsx)(Kn, {
            phase: cJ.phase
          }, cJ.phase)
        })
      }) : null
    }

    function yn(JJ) {
      let {
        fish: ZJ
      } = JJ;
      return (0, hs.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, hs.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, hs.jsx)(Ws.b, {
            itemName: ZJ.itemName,
            amount: 0
          })
        }), (0, hs.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: ZJ.displayName
          }), (0, hs.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: ZJ.where
          })]
        })]
      })
    }

    function Dn(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(Ze, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, Fs.y)(),
        sJ = As();
      return cJ.enabled ? (0, hs.jsx)(Is.e, {
        show: cJ.open,
        close: ZJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: sJ,
          onKeyDown: Ls,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, hs.jsx)(Kn, {
              phase: cJ.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: eJ("skyblockGame:passageTitle")
              }), (0, hs.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: cJ.phaseName
              })]
            }), (0, hs.jsx)(ws.m, {
              padIgnore: !0,
              onClick: ZJ.dismiss
            })]
          }), (0, hs.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: eJ("skyblockGame:passageIntro")
          }), (0, hs.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, hs.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, hs.jsx)("h3", {
                children: eJ("skyblockGame:passageVisiting")
              }), (0, hs.jsx)("ul", {
                className: "SkyblockPassageList",
                children: cJ.visitors.map((JJ => (0, hs.jsx)(yn, {
                  fish: JJ
                }, JJ.itemName)))
              })]
            }), (0, hs.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== cJ.resting && (0, hs.jsxs)(hs.Fragment, {
                children: [(0, hs.jsx)("h3", {
                  children: eJ("skyblockGame:passageResting")
                }), (0, hs.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, hs.jsx)(yn, {
                    fish: cJ.resting
                  })
                })]
              }), (0, hs.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, hs.jsx)(Kn, {
                  phase: cJ.nextPhase
                }), (0, hs.jsx)("span", {
                  children: cJ.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Bn() {
      return (0, hs.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((JJ => (0, hs.jsx)("i", {
          style: {
            "--sparkle-index": JJ
          }
        }, JJ)))
      })
    }

    function rn(JJ) {
      var ZJ;
      let {
        charm: cJ,
        view: eJ,
        controller: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, Fs.y)(), WJ = eJ.shop, PJ = (null === (ZJ = eJ.sparkle) || void 0 === ZJ ? void 0 : ZJ.id) === cJ.id;
      return (0, hs.jsxs)("li", {
        className: cs()("SkyblockLampLightCharm", cJ.owned && "Owned", cJ.socketed && "Socketed"),
        children: [PJ && (0, hs.jsx)(Bn, {}, eJ.sparkle.count), (0, hs.jsx)("h4", {
          children: cJ.name
        }), (0, hs.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: cJ.effect
        }), (0, hs.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: cJ.lines.map((JJ => (0, hs.jsxs)("li", {
            className: cs()("SkyblockLampLightOddsLine", "better" === JJ.tone ? "Better" : "worse" === JJ.tone ? "Worse" : "Same"),
            children: [(0, hs.jsx)("span", {
              className: "Before",
              children: JJ.before
            }), (0, hs.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, hs.jsx)("span", {
              className: "After",
              children: JJ.after
            })]
          }, JJ.label)))
        }), (0, hs.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: cJ.owned ? cJ.socketed ? (0, hs.jsxs)(hs.Fragment, {
            children: [(0, hs.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: nJ("skyblockGame:lampLightSocketed")
            }), (0, hs.jsx)(ws.X, {
              disabled: !eJ.canCommand,
              ariaLabel: nJ("skyblockGame:lampLightRemoveLabel", {
                charm: cJ.name
              }),
              onClick: () => {
                sJ.socket(null)
              },
              children: nJ("skyblockGame:lampLightRemove")
            })]
          }) : (0, hs.jsx)(ws.e, {
            disabled: !eJ.canCommand || !WJ.heldRod,
            ariaLabel: nJ("skyblockGame:lampLightSocketLabel", {
              charm: cJ.name
            }),
            onClick: () => {
              sJ.socket(cJ.id)
            },
            children: nJ("skyblockGame:lampLightSocket")
          }) : (0, hs.jsx)(ws.e, {
            disabled: !eJ.canCommand || !cJ.affordable,
            ariaLabel: nJ("skyblockGame:lampLightBuyLabel", {
              item: cJ.name,
              cost: cJ.cost
            }),
            onClick: () => {
              sJ.buy(cJ.id)
            },
            children: cJ.cost
          })
        })]
      })
    }

    function mn(JJ) {
      var ZJ;
      let {
        tint: cJ,
        view: eJ,
        controller: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, Fs.y)();
      return (0, hs.jsxs)("li", {
        className: cs()("SkyblockLampLightTint", cJ.wearing && "Wearing"),
        style: {
          "--tint-colour": cJ.colour
        },
        children: [(null === (ZJ = eJ.sparkle) || void 0 === ZJ ? void 0 : ZJ.id) === cJ.id && (0, hs.jsx)(Bn, {}, eJ.sparkle.count), (0, hs.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, hs.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: cJ.name
        }), cJ.wearing ? (0, hs.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: nJ("skyblockGame:lampLightWearing")
        }) : (0, hs.jsx)(ws.e, {
          disabled: !eJ.canCommand || !cJ.owned && !cJ.affordable,
          ariaLabel: cJ.owned ? nJ("skyblockGame:lampLightWearLabel", {
            tint: cJ.name
          }) : nJ("skyblockGame:lampLightBuyLabel", {
            item: cJ.name,
            cost: cJ.cost
          }),
          onClick: () => {
            cJ.owned ? sJ.wearTint(cJ.id) : sJ.buy(cJ.id)
          },
          children: cJ.owned ? nJ("skyblockGame:lampLightWear") : cJ.cost
        })]
      })
    }

    function fn(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(te, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, Fs.y)(),
        sJ = cJ.shop;
      return (0, hs.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, hs.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: cJ.balance
          }), (0, hs.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": cJ.releasing,
            className: cs()("SkyblockLampLightSwitch", cJ.releasing && "On"),
            disabled: cJ.releasing ? "ready" !== cJ.status : !cJ.canCommand,
            onClick: () => {
              ZJ.setRelease(!cJ.releasing)
            },
            children: [(0, hs.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, hs.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), eJ("skyblockGame:lampLightRelease")]
          }), (0, hs.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: eJ("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== cJ.notice && (0, hs.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: cJ.notice
        }), null !== sJ && (0, hs.jsxs)(hs.Fragment, {
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, hs.jsx)("h3", {
              children: eJ("skyblockGame:lampLightCharms")
            }), (0, hs.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: sJ.oddsFor
            }), (0, hs.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((JJ => (0, hs.jsx)("button", {
                type: "button",
                "aria-pressed": cJ.situation === JJ,
                className: cs()("SkyblockLampLightSituation", cJ.situation === JJ && "Selected"),
                onClick: () => {
                  ZJ.setSituation(JJ)
                },
                children: eJ("open" === JJ ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, JJ)))
            })]
          }), !sJ.heldRod && (0, hs.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: eJ("skyblockGame:lampLightHoldRod")
          }), (0, hs.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: sJ.charms.map((JJ => (0, hs.jsx)(rn, {
              charm: JJ,
              view: cJ,
              controller: ZJ
            }, JJ.id)))
          }), (0, hs.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, hs.jsx)("h3", {
              children: eJ("skyblockGame:lampLightTints")
            })
          }), (0, hs.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, hs.jsxs)("li", {
              className: cs()("SkyblockLampLightTint", "Islands", sJ.wearingIslandColours && "Wearing"),
              children: [(0, hs.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, hs.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: eJ("skyblockGame:lampLightIslandColours")
              }), sJ.wearingIslandColours ? (0, hs.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: eJ("skyblockGame:lampLightWearing")
              }) : (0, hs.jsx)(ws.e, {
                disabled: !cJ.canCommand,
                ariaLabel: eJ("skyblockGame:lampLightWearLabel", {
                  tint: eJ("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  ZJ.wearTint(null)
                },
                children: eJ("skyblockGame:lampLightWear")
              })]
            }), sJ.tints.map((JJ => (0, hs.jsx)(mn, {
              tint: JJ,
              view: cJ,
              controller: ZJ
            }, JJ.id)))]
          })]
        })]
      })
    }

    function Xn(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(te, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, Fs.y)();
      return cJ.releasing ? (0, hs.jsx)(ss.g, {
        children: (0, hs.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            ZJ.setRelease(!1)
          },
          children: [(0, hs.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, hs.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [eJ("skyblockGame:lampLightReleasing"), " \xb7 ", cJ.balance]
          }), (0, hs.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: eJ("skyblockGame:lampLightKeepCatches")
          }), null !== cJ.gained && (0, hs.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: cJ.gained.text
          }, cJ.gained.count)]
        })
      }) : null
    }

    function Un(JJ) {
      let {
        island: ZJ,
        view: cJ,
        aim: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Fs.y)(), nJ = ZJ.featuredFish;
      return (0, hs.jsxs)("li", {
        className: cs()("SkyblockKeepersChairIsland", `Island-${ZJ.id}`, ZJ.favoured && "Aimed", !ZJ.relit && "Dark"),
        children: [(0, hs.jsx)("h3", {
          children: ZJ.name
        }), ZJ.relit && null !== nJ ? (0, hs.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: sJ("skyblockGame:keepersChairTideNotice")
          }), (0, hs.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, hs.jsx)(Ws.b, {
              itemName: nJ.itemName,
              amount: 0
            })
          }), (0, hs.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: nJ.displayName
          })]
        }) : (0, hs.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, hs.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: sJ("skyblockGame:keepersChairDark")
          })
        }), ZJ.relit && (ZJ.favoured ? (0, hs.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: sJ("skyblockGame:keepersChairAimed")
        }) : (0, hs.jsx)(ws.e, {
          className: "SkyblockKeepersChairAim",
          disabled: !cJ.canAim,
          ariaLabel: sJ("skyblockGame:keepersChairAimLabel", {
            island: ZJ.name
          }),
          onClick: () => {
            eJ(ZJ.id)
          },
          children: sJ("skyblockGame:keepersChairAim")
        }))]
      }, ZJ.favoured ? cJ.aimedCount : 0)
    }

    function Tn(JJ) {
      let {
        controller: ZJ,
        lampLight: cJ
      } = JJ;
      const eJ = (0, is.h)(Pe, ZJ.getSnapshot()),
        sJ = (0, is.h)(te, cJ.getSnapshot()),
        [nJ, WJ] = (0, AJ.useState)("lamp"),
        {
          t: PJ
        } = (0, Fs.y)(),
        xJ = As();
      if (!eJ.enabled) return null;
      const FJ = "light" === nJ && sJ.enabled;
      return (0, hs.jsx)(Is.e, {
        show: eJ.open,
        close: ZJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: cs()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", FJ && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: xJ,
          onKeyDown: Ls,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: PJ("skyblockGame:keepersChairTitle")
              }), (0, hs.jsx)("p", {
                children: PJ(FJ ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, hs.jsx)(ws.m, {
              padIgnore: !0,
              ariaLabel: PJ("skyblockGame:keepersChairClose"),
              onClick: ZJ.dismiss
            })]
          }), sJ.enabled && (0, hs.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((JJ => (0, hs.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === JJ === FJ,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === JJ === FJ ? "true" : void 0,
              className: cs()("SkyblockKeepersChairTab", "light" === JJ === FJ && "Selected"),
              onClick: () => {
                WJ(JJ)
              },
              children: [PJ("lamp" === JJ ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === JJ && (0, hs.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: sJ.balance
              })]
            }, JJ)))
          }), FJ ? (0, hs.jsx)(fn, {
            controller: cJ
          }) : (0, hs.jsx)(JW, {
            view: eJ,
            controller: ZJ
          })]
        })
      })
    }

    function JW(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Fs.y)();
      return (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: ZJ.islands.map((JJ => (0, hs.jsx)(Un, {
            island: JJ,
            view: ZJ,
            aim: cJ.aim
          }, JJ.id)))
        }), null !== ZJ.almanac && (0, hs.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: eJ("skyblockGame:passageTitle")
          }), (0, hs.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, hs.jsx)(Kn, {
              phase: ZJ.almanac.phase
            }), ZJ.almanac.phaseName]
          }), (0, hs.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, hs.jsx)(Kn, {
              phase: ZJ.almanac.nextPhase
            }), ZJ.almanac.next]
          })]
        }), (0, hs.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: eJ("skyblockGame:keepersChairFavour")
          }), ZJ.aimed && (0, hs.jsx)(ws.X, {
            className: "SkyblockKeepersChairRest",
            disabled: !ZJ.canAim,
            onClick: () => {
              cJ.aim(null)
            },
            children: eJ("skyblockGame:keepersChairRest")
          })]
        }), null !== ZJ.status && (0, hs.jsx)("p", {
          className: cs()("SkyblockKeepersChairStatus", "refused" === ZJ.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: ZJ.status.text
        })]
      })
    }

    function ZW(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)(), eJ = (0, is.h)(Fe, ZJ.getSnapshot());
      if (!eJ.enabled) return null;
      const sJ = eJ.freshCount > 0 ? cJ("skyblockGame:reachLogOpenNews", {
        count: eJ.freshCount
      }) : cJ("skyblockGame:reachLogOpen");
      return (0, hs.jsx)(ss.g, {
        placement: "statBars",
        children: (0, hs.jsxs)("button", {
          type: "button",
          className: cs()("SkyblockReachLogButton", eJ.freshCount > 0 && "HasNews", eJ.pending && "Pending"),
          "aria-label": sJ,
          title: sJ,
          onClick: ZJ.ask,
          children: [eJ.news && (0, hs.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${eJ.newsToken}`), (0, hs.jsx)("span", {
            className: cs()("SkyblockReachLogIcon", eJ.news && "Jump"),
            "aria-hidden": "true",
            children: (0, hs.jsx)(Ws.b, {
              itemName: he,
              amount: 0
            })
          }, `icon:${eJ.newsToken}`), eJ.freshCount > 0 && (0, hs.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: eJ.freshCount
          })]
        })
      })
    }

    function cW(JJ) {
      let {
        gift: ZJ
      } = JJ;
      return (0, hs.jsx)("li", {
        className: cs()("SkyblockRegularsGift", ZJ.given && "Given"),
        children: ZJ.text
      })
    }

    function eW(JJ) {
      let {
        regular: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)();
      return (0, hs.jsxs)("li", {
        className: cs()("SkyblockRegularsCard", ZJ.tagged ? "Tagged" : "Untagged", ZJ.resting && "Resting"),
        children: [(0, hs.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: ZJ.fishName,
            children: (0, hs.jsx)(Ws.b, {
              itemName: ZJ.itemName,
              amount: 0
            })
          }), (0, hs.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, hs.jsx)("h3", {
              children: ZJ.name
            }), (0, hs.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: ZJ.fishName
            })]
          })]
        }), (0, hs.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: ZJ.line
        }), (0, hs.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: ZJ.size
          }), ZJ.tagged && (0, hs.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: ZJ.resting ? cJ("skyblockGame:regularsResting") : ZJ.meetings
          })]
        }), (0, hs.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: ZJ.chance
        }), (0, hs.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: ZJ.gifts.map((JJ => (0, hs.jsx)(cW, {
            gift: JJ
          }, JJ.text)))
        }), ZJ.history.length > 0 && (0, hs.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: ZJ.history.map(((JJ, ZJ) => (0, hs.jsx)("li", {
            children: JJ
          }, ZJ)))
        })]
      })
    }

    function sW(JJ) {
      let {
        controller: ZJ,
        island: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Fs.y)(), sJ = (0, is.h)(ke, ZJ.getSnapshot()), nJ = sJ.islands.find((JJ => JJ.id === cJ));
      if (!sJ.enabled || void 0 === nJ) return null;
      const WJ = eJ("skyblockGame:regularsOpen");
      return (0, hs.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": WJ,
        title: WJ,
        onClick: () => {
          ZJ.openIsland(cJ)
        },
        children: [(0, hs.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: eJ("skyblockGame:regularsTitle")
        }), nJ.regulars.map((JJ => (0, hs.jsx)("span", {
          className: cs()("SkyblockRegularsStripIcon", JJ.tagged && "Tagged"),
          title: JJ.name,
          children: (0, hs.jsx)(Ws.b, {
            itemName: JJ.itemName,
            amount: 0
          })
        }, JJ.id)))]
      })
    }

    function nW(JJ) {
      var ZJ;
      let {
        controller: cJ
      } = JJ;
      const eJ = (0, is.h)(ke, cJ.getSnapshot()),
        {
          t: sJ
        } = (0, Fs.y)(),
        nJ = As();
      if (!eJ.enabled) return null;
      const WJ = null !== (ZJ = eJ.islands.find((JJ => JJ.id === eJ.selected))) && void 0 !== ZJ ? ZJ : null;
      return (0, hs.jsx)(Is.e, {
        show: eJ.open,
        close: cJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: nJ,
          onKeyDown: Ls,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: sJ("skyblockGame:regularsTitle")
              }), (0, hs.jsx)("p", {
                children: sJ("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, hs.jsx)(ws.m, {
              padIgnore: !0,
              onClick: cJ.dismiss
            })]
          }), (0, hs.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: eJ.islands.map((JJ => {
              const ZJ = JJ.id === eJ.selected;
              return (0, hs.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": ZJ,
                "data-pad-tab": !0,
                "data-pad-selected": ZJ ? "true" : void 0,
                className: cs()("SkyblockReachLogTab", `Island-${JJ.id}`, ZJ && "Selected", JJ.charm.given && "GoldPage"),
                onClick: () => {
                  cJ.selectIsland(JJ.id)
                },
                children: (0, hs.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: JJ.name
                })
              }, JJ.id)
            }))
          }), (0, hs.jsxs)("div", {
            className: cs()("SkyblockRegularsPage", null !== WJ && `Island-${WJ.id}`),
            role: "tabpanel",
            children: [(0, hs.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: sJ("skyblockGame:regularsHow")
            }), null !== WJ && (0, hs.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: WJ.regulars.map((JJ => (0, hs.jsx)(eW, {
                regular: JJ
              }, JJ.id)))
            })]
          }), null !== WJ && (0, hs.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, hs.jsx)("span", {
              className: cs()("SkyblockRegularsCharm", WJ.charm.given && "Given"),
              children: WJ.charm.text
            })
          })]
        })
      })
    }
    const WW = [{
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
      PW = Array.from({
        length: 6
      }, ((JJ, ZJ) => ({
        "--x": `${(88*(.618034*ZJ%1)).toFixed(1)}%`,
        "--y": `${(10+37*ZJ%70).toFixed(1)}%`,
        "--size": 7 + ZJ % 3 * 3 + "rem",
        "--drift-x": 3 * (ZJ % 3 - 1) + "rem",
        "--drift-y": 2 * (ZJ % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + ZJ % 4 * 3 + "s",
        "--delay": 2.5 * -ZJ + "s"
      }))),
      xW = Array.from({
        length: 14
      }, ((JJ, ZJ) => ({
        "--left": `${(3+94*((.618034*ZJ+.3)%1)).toFixed(1)}%`,
        "--size": 4 + ZJ % 4 * 2 + "px",
        "--sway": ZJ % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*ZJ%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*ZJ%12).toFixed(2)}s`
      }))),
      FW = (0, AJ.memo)((function(JJ) {
        let {
          island: ZJ
        } = JJ;
        return (0, hs.jsxs)("div", {
          className: cs()("SkyblockReachLogDepths", null !== ZJ && `Island-${ZJ}`),
          "aria-hidden": "true",
          children: [WW.map(((JJ, ZJ) => (0, hs.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: JJ
          }, `shaft${ZJ}`))), PW.map(((JJ, ZJ) => (0, hs.jsx)("span", {
            className: cs()("SkyblockReachLogMote", ZJ % 2 === 1 && "Violet"),
            style: JJ
          }, `mote${ZJ}`))), xW.map(((JJ, ZJ) => (0, hs.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: JJ
          }, `bubble${ZJ}`)))]
        })
      })),
      iW = 100;

    function hW(JJ) {
      let {
        view: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)();
      if (null === ZJ || 0 === ZJ.total) return null;
      const eJ = iW * ZJ.aspect,
        sJ = cJ("skyblockGame:hiddenWatersCount", {
          found: ZJ.found,
          total: ZJ.total
        });
      return (0, hs.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${cJ("skyblockGame:hiddenWatersTitle")}: ${sJ}`,
        children: [(0, hs.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${eJ}`,
          "aria-hidden": "true",
          children: [ZJ.islands.map(((JJ, ZJ) => (0, hs.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (JJ.left + JJ.width / 2) * iW,
            cy: (JJ.top + JJ.height / 2) * eJ,
            rx: JJ.width / 2 * iW,
            ry: JJ.height / 2 * eJ
          }, ZJ))), ZJ.pins.map(((JJ, ZJ) => (0, hs.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: JJ.left * iW,
            cy: JJ.top * eJ,
            r: 13
          }, ZJ)))]
        }), (0, hs.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, hs.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: cJ("skyblockGame:hiddenWatersTitle")
          }), (0, hs.jsx)("span", {
            className: ZJ.found === ZJ.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: sJ
          })]
        })]
      })
    }

    function SW(JJ) {
      let {
        view: ZJ,
        island: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Fs.y)(), sJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.glimpses.get(cJ);
      return void 0 === sJ || 0 === sJ.length ? null : (0, hs.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, hs.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: eJ("skyblockGame:hiddenWatersGlimpsed")
        }), (0, hs.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: sJ.map((JJ => (0, hs.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, hs.jsx)(Ws.b, {
              itemName: JJ,
              amount: 0
            })
          }, JJ)))
        })]
      })
    }
    const RW = ["Bronze", "Silver", "Gold"],
      CW = [{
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
      tW = CW.slice(0, 2);

    function gW(JJ) {
      return JJ ? CW : tW
    }

    function pW(JJ) {
      let {
        fish: ZJ,
        letGoShown: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Fs.y)();
      return (0, hs.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [RW.map(((JJ, cJ) => {
          const sJ = cJ < ZJ.marks;
          return (0, hs.jsx)("span", {
            className: cs()("SkyblockReachLogPip", JJ, sJ && "Earned", sJ && ZJ.fresh && cJ === ZJ.marks - 1 && "Newest"),
            title: eJ(ie[cJ])
          }, JJ)
        })), (0, hs.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), gW(cJ).map(((JJ, cJ) => (0, hs.jsx)("span", {
          className: cs()("SkyblockReachLogRibbon", JJ.className, !0 === ZJ.ribbons[cJ] && "Earned"),
          title: eJ(JJ.titleKey)
        }, JJ.className)))]
      })
    }

    function qW(JJ) {
      let {
        letGoShown: ZJ,
        haloShown: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Fs.y)();
      return (0, hs.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, hs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: eJ("skyblockGame:reachLogMarks"),
          children: [(0, hs.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), eJ("skyblockGame:reachLogLegendMarks")]
        }), gW(ZJ).map((JJ => (0, hs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: eJ(JJ.titleKey),
          children: [(0, hs.jsx)("span", {
            className: cs()("SkyblockReachLogRibbon", JJ.className, "Earned")
          }), eJ(JJ.legendKey)]
        }, JJ.className))), (0, hs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: eJ("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, hs.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), eJ("skyblockGame:reachLogLegendGlimmer")]
        }), cJ && (0, hs.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: eJ("skyblockGame:reachLogHaloTitle"),
          children: [(0, hs.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), eJ("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function jW(JJ) {
      let {
        returner: ZJ
      } = JJ;
      return (0, hs.jsxs)("div", {
        className: cs()("SkyblockReachLogReturner", ZJ.back && "Back"),
        children: [(0, hs.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, hs.jsx)(Ws.b, {
            itemName: ZJ.itemName,
            amount: 0
          })
        }), (0, hs.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: ZJ.line
        })]
      })
    }

    function IW(JJ) {
      let {
        fish: ZJ,
        letGoShown: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, Fs.y)();
      return (0, hs.jsxs)("li", {
        className: cs()("SkyblockReachLogCard", ZJ.caught ? "Caught" : "Unknown", ZJ.marks >= 3 && "GoldCard", ZJ.fresh && "Fresh", ZJ.visitor && "Visitor"),
        children: [ZJ.visitor && (0, hs.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: eJ("skyblockGame:reachLogVisitor")
        }), ZJ.fresh && Array.from({
          length: 4
        }, ((JJ, ZJ) => (0, hs.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, ZJ))), (0, hs.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [ZJ.halo && (0, hs.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: eJ("skyblockGame:reachLogHaloTitle")
          }), (0, hs.jsx)(Ws.b, {
            itemName: ZJ.itemName,
            amount: 0
          }), ZJ.glimmer && (0, hs.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: eJ("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, hs.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: ZJ.name
        }), (0, hs.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: ZJ.chance
        }), (0, hs.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: ZJ.best
        }), (0, hs.jsx)(pW, {
          fish: ZJ,
          letGoShown: cJ
        })]
      })
    }

    function wW(JJ) {
      let {
        page: ZJ,
        letGoShown: cJ,
        hiddenWaters: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, Fs.y)();
      return ZJ.awake ? (0, hs.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: ZJ.fish.map((JJ => (0, hs.jsx)(IW, {
          fish: JJ,
          letGoShown: cJ
        }, JJ.itemName)))
      }) : (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: sJ("skyblockGame:reachLogAsleep")
        }), (0, hs.jsx)(SW, {
          view: eJ,
          island: ZJ.id
        })]
      })
    }

    function LW(JJ) {
      var ZJ, cJ;
      let {
        controller: eJ,
        regulars: sJ,
        hiddenWaters: nJ
      } = JJ;
      const WJ = (0, is.h)(Fe, eJ.getSnapshot()),
        PJ = function(JJ) {
          return (0, is.h)(Oe, JJ.getSnapshot())
        }(nJ),
        xJ = (0, is.h)(ke, sJ.getSnapshot()),
        {
          t: FJ
        } = (0, Fs.y)(),
        iJ = As();
      if (!WJ.enabled) return null;
      const hJ = null !== (ZJ = WJ.pages.find((JJ => JJ.id === WJ.selected))) && void 0 !== ZJ ? ZJ : null;
      return (0, hs.jsx)(Is.e, {
        show: WJ.open,
        close: eJ.dismiss,
        togglePointerLock: !1,
        className: cs()("SkyblockSkillsOverlay", xJ.open && "SkyblockReachLogUnderLedger"),
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: iJ,
          onKeyDown: Ls,
          children: [(0, hs.jsx)(FW, {
            island: null !== (cJ = null === hJ || void 0 === hJ ? void 0 : hJ.id) && void 0 !== cJ ? cJ : null
          }), (0, hs.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: FJ("skyblockGame:reachLogTitle")
              }), (0, hs.jsx)("p", {
                children: FJ("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, hs.jsx)(hW, {
              view: PJ
            }), (0, hs.jsx)(ws.m, {
              padIgnore: !0,
              onClick: eJ.dismiss
            })]
          }), (0, hs.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: WJ.pages.map((JJ => {
              const ZJ = JJ.id === WJ.selected,
                cJ = JJ.fish.some((JJ => JJ.fresh));
              return (0, hs.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": ZJ,
                "data-pad-tab": !0,
                "data-pad-selected": ZJ ? "true" : void 0,
                className: cs()("SkyblockReachLogTab", `Island-${JJ.id}`, ZJ && "Selected", !JJ.awake && "Asleep", JJ.gold && "GoldPage", cJ && "HasNews"),
                onClick: () => {
                  eJ.selectPage(JJ.id)
                },
                children: [(0, hs.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: JJ.name
                }), JJ.awake && (0, hs.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: FJ("skyblockGame:reachLogCaughtCount", {
                    caught: JJ.caught,
                    total: JJ.total
                  })
                })]
              }, JJ.id)
            }))
          }), (0, hs.jsxs)("div", {
            className: cs()("SkyblockReachLogPage", null !== hJ && `Island-${hJ.id}`),
            role: "tabpanel",
            children: [null !== hJ && (0, hs.jsx)(wW, {
              page: hJ,
              letGoShown: WJ.letGoShown,
              hiddenWaters: PJ
            }), !0 === (null === hJ || void 0 === hJ ? void 0 : hJ.awake) && null !== hJ.returner && (0, hs.jsx)(jW, {
              returner: hJ.returner
            }), !0 === (null === hJ || void 0 === hJ ? void 0 : hJ.awake) && (0, hs.jsx)(sW, {
              controller: sJ,
              island: hJ.id
            })]
          }), (0, hs.jsx)("footer", {
            className: cs()("SkyblockReachLogFooter", null !== hJ && `Island-${hJ.id}`, !0 === (null === hJ || void 0 === hJ ? void 0 : hJ.gold) && "GoldPage"),
            children: !0 === (null === hJ || void 0 === hJ ? void 0 : hJ.gold) ? (0, hs.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: FJ("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, hs.jsxs)(hs.Fragment, {
              children: [(0, hs.jsx)(qW, {
                letGoShown: WJ.letGoShown,
                haloShown: !0 === (null === hJ || void 0 === hJ ? void 0 : hJ.fish.some((JJ => JJ.halo)))
              }), (0, hs.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: FJ("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var AW = cJ(5709);

    function bW(JJ) {
      let {
        conversation: ZJ,
        completedLabel: cJ
      } = JJ;
      return (0, hs.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, hs.jsxs)("header", {
          children: [(0, hs.jsx)("h3", {
            children: ZJ.questName
          }), ZJ.completed && (0, hs.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: cJ
          })]
        }), ZJ.lines.map((JJ => (0, hs.jsx)(AW.b, {
          display: JJ.display
        }, JJ.key)))]
      })
    }

    function EW(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)(), eJ = (0, is.h)(le, ZJ.getSnapshot()), sJ = As();
      if (!eJ.enabled) return null;
      const nJ = !eJ.loading && 0 === eJ.conversations.length;
      return (0, hs.jsx)(Is.e, {
        show: eJ.open,
        close: ZJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: sJ,
          onKeyDown: Ls,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: cJ("skyblockDialogue:title")
              }), (0, hs.jsx)("p", {
                children: cJ("skyblockDialogue:intro")
              })]
            }), (0, hs.jsx)(ws.m, {
              padIgnore: !0,
              onClick: ZJ.dismiss
            })]
          }), (0, hs.jsxs)("div", {
            className: cs()("SkyblockDialogueBody", {
              SingleColumn: null !== eJ.questFocus || 0 === eJ.characters.length
            }),
            children: [null === eJ.questFocus && eJ.characters.length > 0 && (0, hs.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: eJ.characters.map((JJ => (0, hs.jsx)(ws.e, {
                className: cs()("SkyblockDialogueCharacter", {
                  Selected: JJ.selected
                }),
                onClick: () => {
                  ZJ.selectCharacter(JJ.id)
                },
                children: (0, hs.jsx)(Ps.b, {
                  text: JJ.styling
                })
              }, JJ.id)))
            }), (0, hs.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== eJ.questFocus && (0, hs.jsx)(ws.e, {
                className: "SkyblockDialogueBack",
                onClick: ZJ.showCharacters,
                children: cJ("skyblockDialogue:allCharacters")
              }), eJ.loading && (0, hs.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: cJ("skyblockDialogue:loading")
              }), nJ && (0, hs.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: cJ(null === eJ.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), eJ.conversations.map((JJ => (0, hs.jsx)(bW, {
                conversation: JJ,
                completedLabel: eJ.completedLabel
              }, JJ.questId)))]
            })]
          })]
        })
      })
    }

    function HW(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(re, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, Fs.y)(),
        sJ = As();
      return cJ.enabled ? (0, hs.jsx)(Is.e, {
        show: cJ.open,
        close: ZJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: sJ,
          onKeyDown: Ls,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: eJ("skyblockGame:autographBook")
              }), (0, hs.jsx)("p", {
                children: eJ("skyblockGame:autographBookIntro")
              })]
            }), (0, hs.jsx)(ws.m, {
              padIgnore: !0,
              onClick: ZJ.dismiss
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, hs.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, hs.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, hs.jsx)("strong", {
                  children: cJ.total
                }), (0, hs.jsx)("span", {
                  children: eJ("skyblockGame:autographTotal")
                })]
              }), (0, hs.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, hs.jsx)("strong", {
                  children: cJ.rankTotal
                }), (0, hs.jsx)("span", {
                  children: eJ("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === cJ.entries.length ? (0, hs.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: eJ("skyblockGame:autographBookEmpty")
            }) : (0, hs.jsx)("ul", {
              className: "SkyblockAutographList",
              children: cJ.entries.map((JJ => (0, hs.jsxs)("li", {
                className: cs()("SkyblockAutograph", {
                  Ranked: null !== JJ.rank
                }),
                style: null === JJ.rank ? void 0 : {
                  color: JJ.rank.colour
                },
                children: [null !== JJ.rank && (0, hs.jsx)(Ns.e, {
                  className: "SkyblockAutographRankIcon",
                  name: JJ.rank.icon,
                  kit: (0, Ns.g)(JJ.rank.icon)
                }), (0, hs.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, hs.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: JJ.name
                  }), (0, hs.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== JJ.rank && (0, hs.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: JJ.rank.label
                    }), (0, hs.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: JJ.signedOn
                    })]
                  })]
                })]
              }, JJ.key)))
            })]
          })]
        })
      }) : null
    }
    const aW = (0, AJ.memo)((function(JJ) {
        let {
          controller: ZJ
        } = JJ;
        return (0, hs.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: ZJ.display.mountWaypoint,
          children: [(0, hs.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, hs.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, hs.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, hs.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, hs.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, hs.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      vW = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function zW(JJ) {
      return "next" === JJ.phase ? "\u2192" : vW[JJ.kind]
    }
    const QW = (0, AJ.memo)((function(JJ) {
      let {
        controller: ZJ,
        display: cJ
      } = JJ;
      const eJ = (0, is.h)(DZ, ZJ.getNotificationSnapshot()),
        [sJ, nJ] = (0, AJ.useState)(!1);
      return (0, is.f)("qteStateUpdated", (JJ => {
        nJ(JJ.isActive)
      })), (0, hs.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (sJ ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [eJ && (0, hs.jsxs)("div", {
          className: `SkyblockQuestNotification ${eJ.kind} ${eJ.phase}`,
          style: {
            "--quest-notification-duration": `${eJ.durationMs}ms`,
            ...eJ.accent && {
              "--quest-notification-accent": eJ.accent
            }
          },
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (eJ.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, hs.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: zW(eJ)
            }), eJ.iconItem && (0, hs.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, hs.jsx)(Ws.b, {
                itemName: eJ.iconItem,
                amount: 0
              })
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, hs.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: eJ.title
            }), (0, hs.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, hs.jsx)(ds.c, {
                text: eJ.name
              })
            }), eJ.description && (0, hs.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, hs.jsx)(ds.c, {
                text: eJ.description
              })
            }), eJ.reward && (0, hs.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, hs.jsx)(ds.c, {
                text: eJ.reward
              })
            })]
          })]
        }, eJ.token), (null === eJ || void 0 === eJ ? void 0 : eJ.waypointNameKey) && (0, hs.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": eJ.waypointNameKey,
          "data-notification-token": eJ.token,
          ref: cJ.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${eJ.token}`)]
      })
    }));

    function VW(JJ) {
      const ZJ = parseInt(JJ.replace("#", ""), 16);
      return `${ZJ>>16&255}, ${ZJ>>8&255}, ${255&ZJ}`
    }
    const GW = (0, AJ.memo)((function(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)(), eJ = (0, is.h)(pc, ZJ.getSnapshot());
      if (!eJ) return null;
      const sJ = "arrival" === eJ.phase;
      return (0, hs.jsxs)("div", {
        className: cs()("SkyblockPortalTransit", {
          Departure: !sJ,
          Arrival: sJ
        }),
        style: {
          "--portal-rgb": VW(eJ.colour),
          "--portal-duration": `${eJ.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, hs.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, hs.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            ZJ.finishArrival(eJ.token)
          }
        }), (0, hs.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, hs.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !sJ && (0, hs.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: cJ("skyblockGame:portalTransitHeading")
          }), (0, hs.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: cJ(eJ.zoneNameKey)
          })]
        })]
      }, eJ.token)
    }));

    function kW() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    }

    function dW() {
      const JJ = document.querySelector(".SkyblockHudCoins"),
        ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.getBoundingClientRect();
      return ZJ && ZJ.width > 0 ? {
        x: ZJ.left + Math.min(ZJ.width, 24) / 2,
        y: ZJ.top + ZJ.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function MW(JJ) {
      return {
        x: JJ.left + JJ.width / 2,
        y: JJ.top + JJ.height / 2
      }
    }

    function YW() {
      var JJ;
      const ZJ = null === (JJ = document.querySelector(".HotBar")) || void 0 === JJ ? void 0 : JJ.getBoundingClientRect();
      return ZJ && ZJ.width > 0 ? MW(ZJ) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function uW(JJ) {
      let {
        items: ZJ,
        origins: cJ,
        target: eJ
      } = JJ;
      return (0, hs.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: ZJ.map(((JJ, ZJ) => {
          const sJ = cJ[ZJ];
          return (0, hs.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${sJ.x}px`,
              top: `${sJ.y}px`,
              "--item-dx": eJ.x - sJ.x + "px",
              "--item-dy": eJ.y - sJ.y + "px",
              "--item-delay": 2e3 + 160 * ZJ + "ms",
              "--item-flight": "700ms"
            },
            children: (0, hs.jsx)(Ws.b, {
              itemName: JJ.dailyRewardItemName,
              amount: 0
            })
          }, JJ.dailyRewardItemName)
        }))
      })
    }

    function OW(JJ, ZJ) {
      const cJ = -Math.PI / 2 + 1.25 * (JJ / (ZJ - 1) * 2 - 1),
        eJ = 70 + JJ % 3 * 22;
      return {
        x: Math.cos(cJ) * eJ,
        y: Math.sin(cJ) * eJ * .7
      }
    }

    function KW(JJ) {
      let {
        origin: ZJ,
        target: cJ,
        count: eJ
      } = JJ;
      const sJ = [];
      for (let nJ = 0; nJ < eJ; nJ++) {
        const JJ = OW(nJ, eJ);
        sJ.push((0, hs.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${ZJ.x}px`,
            top: `${ZJ.y}px`,
            "--coin-bx": `${JJ.x}px`,
            "--coin-by": `${JJ.y}px`,
            "--coin-dx": cJ.x - ZJ.x + "px",
            "--coin-dy": cJ.y - ZJ.y + "px",
            "--coin-delay": `${Ac(nJ,eJ)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, hs.jsx)(Ws.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, nJ))
      }
      return (0, hs.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: sJ
      })
    }

    function lW(JJ) {
      let {
        day: ZJ
      } = JJ;
      const cJ = bJ[ZJ - 1];
      return (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, hs.jsx)(Ws.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, xs.g)(cJ.dailyRewardCoins)]
        }), cJ.dailyRewardItems.map((JJ => (0, hs.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, hs.jsx)(Ws.b, {
            itemName: JJ.dailyRewardItemName,
            amount: 0
          }), "\xd7", JJ.dailyRewardItemAmount]
        }, JJ.dailyRewardItemName)))]
      })
    }

    function NW(JJ) {
      let {
        day: ZJ
      } = JJ;
      const cJ = HJ(ZJ);
      return (0, hs.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: bJ.map(((JJ, eJ) => {
          const sJ = eJ + 1;
          return (0, hs.jsxs)("li", {
            className: cs()("SkyblockDailyRewardTile", {
              Claimed: sJ < ZJ && sJ !== cJ,
              Today: sJ === ZJ,
              Tomorrow: sJ === cJ,
              Jackpot: sJ === EJ
            }),
            children: [(0, hs.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: sJ
            }), (0, hs.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, hs.jsx)(Ws.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, xs.g)(JJ.dailyRewardCoins)]
            }), JJ.dailyRewardItems.map((JJ => (0, hs.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, hs.jsx)(Ws.b, {
                itemName: JJ.dailyRewardItemName,
                amount: 0
              }), "\xd7", JJ.dailyRewardItemAmount]
            }, JJ.dailyRewardItemName)))]
          }, sJ)
        }))
      })
    }

    function yW(JJ) {
      let {
        view: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)(), eJ = (0, AJ.useRef)(null), sJ = (0, AJ.useRef)(null), [nJ, WJ] = (0, AJ.useState)(null);
      (0, AJ.useLayoutEffect)((() => {
        var JJ;
        const ZJ = null === (JJ = eJ.current) || void 0 === JJ ? void 0 : JJ.getBoundingClientRect();
        if (ZJ) {
          var cJ, nJ;
          const JJ = Array.from(null !== (cJ = null === (nJ = sJ.current) || void 0 === nJ ? void 0 : nJ.children) && void 0 !== cJ ? cJ : [], (JJ => MW(JJ.getBoundingClientRect())));
          WJ({
            origin: MW(ZJ),
            target: dW(),
            itemOrigins: JJ,
            itemTarget: YW()
          })
        }
      }), []);
      const PJ = HJ(ZJ.day),
        xJ = function(JJ, ZJ) {
          const [cJ, eJ] = (0, AJ.useState)((() => kW() ? JJ : 0));
          return (0, AJ.useEffect)((() => {
            if (kW()) return;
            const cJ = performance.now();
            let sJ = 0;
            const nJ = WJ => {
              const PJ = Math.min(Math.max((WJ - cJ) / ZJ, 0), 1);
              eJ(Math.round(JJ * (1 - (1 - PJ) ** 3))), PJ < 1 && (sJ = requestAnimationFrame(nJ))
            };
            return sJ = requestAnimationFrame(nJ), () => {
              cancelAnimationFrame(sJ)
            }
          }), [JJ, ZJ]), cJ
        }(ZJ.coins, 450);
      return (0, hs.jsxs)("div", {
        className: cs()("SkyblockDailyReward", {
          Jackpot: ZJ.day === EJ
        }),
        style: {
          "--daily-duration": `${ZJ.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, hs.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, hs.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, hs.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: cJ("skyblockGame:dailyRewardTitle")
            }), (0, hs.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: cJ("skyblockGame:dailyRewardDay", {
                day: String(ZJ.day)
              })
            })]
          }), (0, hs.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: eJ,
            children: [(0, hs.jsx)(Ws.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, hs.jsxs)("span", {
              children: ["+", (0, xs.g)(xJ)]
            })]
          }), ZJ.items.length > 0 && (0, hs.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: sJ,
            children: ZJ.items.map((JJ => (0, hs.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, hs.jsx)(Ws.b, {
                itemName: JJ.dailyRewardItemName,
                amount: 0
              }), "\xd7", JJ.dailyRewardItemAmount]
            }, JJ.dailyRewardItemName)))
          }), (0, hs.jsx)(NW, {
            day: ZJ.day
          }), (0, hs.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [cJ("skyblockGame:dailyRewardComeBack"), (0, hs.jsx)(lW, {
              day: PJ
            })]
          })]
        }), null !== nJ && (0, hs.jsx)(KW, {
          origin: nJ.origin,
          target: nJ.target,
          count: ZJ.flyingCoins
        }), null !== nJ && nJ.itemOrigins.length === ZJ.items.length && (0, hs.jsx)(uW, {
          items: ZJ.items,
          origins: nJ.itemOrigins,
          target: nJ.itemTarget
        })]
      })
    }
    const DW = (0, AJ.memo)((function(JJ) {
        let {
          controller: ZJ
        } = JJ;
        const cJ = (0, is.h)(Ic, ZJ.getSnapshot());
        return cJ ? (0, hs.jsx)(yW, {
          view: cJ
        }, cJ.token) : null
      })),
      BW = "Gold Coin";

    function rW(JJ) {
      return 650 + 220 * JJ
    }

    function mW(JJ) {
      return {
        "--letter-delay": `${rW(JJ)}ms`,
        "--letter-land": `${rW(JJ)+300}ms`
      }
    }

    function fW(JJ) {
      let {
        letterCount: ZJ
      } = JJ;
      return (0, hs.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, hs.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, hs.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, hs.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: ZJ
        }, ((JJ, ZJ) => (0, hs.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: mW(ZJ),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, ZJ)))]
      })
    }

    function XW(JJ) {
      var ZJ, cJ, eJ;
      let {
        letter: sJ,
        index: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, Fs.y)(), PJ = null !== (ZJ = null === (cJ = sJ.items[0]) || void 0 === cJ ? void 0 : cJ.itemName) && void 0 !== ZJ ? ZJ : BW;
      return (0, hs.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: mW(nJ),
        children: [(0, hs.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, hs.jsx)(Ws.b, {
            itemName: PJ,
            amount: 0
          })
        }), (0, hs.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: WJ(sJ.reasonKey, null !== (eJ = sJ.reasonParams) && void 0 !== eJ ? eJ : void 0)
        }), (0, hs.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [sJ.coins > 0 && (0, hs.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, hs.jsx)(Ws.b, {
              itemName: BW,
              amount: 0
            }), "+", (0, xs.g)(sJ.coins)]
          }), sJ.items.map(((JJ, ZJ) => (0, hs.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, hs.jsx)(Ws.b, {
              itemName: JJ.itemName,
              amount: 0
            }), JJ.label, " \xd7", JJ.amount]
          }, ZJ)))]
        })]
      })
    }

    function UW(JJ) {
      let {
        view: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)();
      return (0, hs.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${ZJ.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${rW(ZJ.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, hs.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, hs.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, hs.jsx)(fW, {
              letterCount: ZJ.letters.length
            }), (0, hs.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: cJ("skyblockGame:mailboxTitle")
            })]
          }), (0, hs.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: ZJ.letters.map(((JJ, ZJ) => (0, hs.jsx)(XW, {
              letter: JJ,
              index: ZJ
            }, ZJ)))
          }), ZJ.more > 0 && (0, hs.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: cJ("skyblockGame:mailboxMore", {
              count: String(ZJ.more)
            })
          })]
        })
      })
    }
    const TW = (0, AJ.memo)((function(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(Ec, ZJ.getSnapshot());
      return cJ ? (0, hs.jsx)(UW, {
        view: cJ
      }, cJ.token) : null
    }));

    function oW(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)(), eJ = (0, is.h)(pe, ZJ.getSnapshot());
      if (null === eJ) return null;
      const sJ = eJ.fullSet ? "empty" === eJ.fuelState ? {
        text: cJ("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: cJ("skyblockGame:magmawardHudFullSet", {
          worn: String(eJ.wornCount)
        }),
        tone: "partial"
      };
      return (0, hs.jsx)(ss.g, {
        placement: "statBars",
        children: (0, hs.jsxs)("div", {
          className: cs()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${eJ.fuelState}`, {
            "SkyblockMagmawardHud-partial": !eJ.fullSet,
            "SkyblockMagmawardHud-armed": eJ.fullSet && "empty" !== eJ.fuelState
          }),
          children: [null !== eJ.flare && (0, hs.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${eJ.flare}`
          }, `flare:${eJ.flareToken}`), (0, hs.jsx)("div", {
            className: cs()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: eJ.setLit
            }),
            children: eJ.pieces.map(((JJ, ZJ) => (0, hs.jsx)("div", {
              className: cs()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: JJ.worn,
                SkyblockMagmawardPieceJustWorn: JJ.justWorn
              }),
              children: (0, hs.jsx)(Ws.b, {
                itemName: JJ.itemName,
                amount: 0
              })
            }, `${ZJ}:${JJ.wornToken}`)))
          }, `pieces:${eJ.setLitToken}`), (0, hs.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, hs.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, hs.jsxs)("div", {
              className: cs()("SkyblockMagmawardFuelCounter", eJ.pulse && `SkyblockMagmawardFuelCounter-${eJ.pulse}`),
              children: [(0, hs.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, hs.jsx)(Ws.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, hs.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: eJ.fuel
              })]
            }, `counter:${eJ.pulseToken}`), "burn" === eJ.pulse && (0, hs.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${eJ.pulseToken}`)]
          }), sJ && (0, hs.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${sJ.tone} SmallTextBold`,
            children: sJ.text
          })]
        })
      })
    }

    function JP(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const {
        t: cJ,
        selectedLanguage: eJ
      } = (0, Fs.y)(), sJ = (0, is.h)(je, ZJ.getSnapshot());
      return null === sJ ? null : (0, hs.jsx)(ss.g, {
        placement: "statBars",
        children: (0, hs.jsxs)("div", {
          className: cs()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: sJ.inRange
          }),
          style: {
            "--glowtide-colour": sJ.colour
          },
          "aria-label": cJ("skyblockGame:glowtideChipLabel"),
          children: [(0, hs.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), sJ.inRange ? (0, hs.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: cJ("skyblockGame:glowtideChipInRange")
          }, `call:${sJ.inRangeToken}`) : (0, hs.jsxs)(hs.Fragment, {
            children: [(0, hs.jsx)("div", {
              ref: ZJ.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, hs.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: cJ("skyblockGame:waypointDistance", {
                distance: IJ(sJ.distance, eJ.code)
              })
            })]
          })]
        })
      })
    }

    function ZP(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)(), eJ = (0, is.h)(we, ZJ.getSnapshot());
      return null === eJ ? null : (0, hs.jsx)(ss.g, {
        placement: "statBars",
        children: (0, hs.jsxs)("div", {
          className: cs()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: eJ.full
          }),
          "aria-label": cJ("skyblockGame:glowMeterLabel", {
            fill: String(eJ.fill),
            tS: String(eJ.tS)
          }),
          children: [eJ.burst && (0, hs.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${eJ.burstToken}`), (0, hs.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, hs.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${eJ.ratio})`
              }
            }), eJ.gained && (0, hs.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${eJ.gainToken}`), eJ.full && Array.from({
              length: 5
            }, ((JJ, ZJ) => (0, hs.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, ZJ)))]
          }), eJ.full && eJ.rares.map((JJ => (0, hs.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, hs.jsx)(Ws.b, {
              itemName: JJ,
              amount: 0
            })
          }, JJ))), eJ.ready && (0, hs.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, hs.jsx)("span", {
              children: cJ("skyblockGame:glowMeterReady")
            })
          }, `ready:${eJ.fullToken}`)]
        })
      })
    }

    function cP(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, Fs.y)(), eJ = (0, is.h)(Ae, ZJ.getSnapshot());
      if (null === eJ) return null;
      const sJ = "waiting" === eJ.phase,
        nJ = {
          animationDuration: `${eJ.waitMs}ms`,
          animationDelay: -eJ.elapsedMs + "ms"
        },
        WJ = sJ ? void 0 : {
          animationDuration: `${eJ.waitMs}ms`
        };
      return (0, hs.jsxs)("div", {
        className: sJ ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [sJ && (0, hs.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((JJ, ZJ) => (0, hs.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, ZJ))), (0, hs.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: nJ
          }), (0, hs.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, hs.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, hs.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: nJ
            })]
          }), (0, hs.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, hs.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: WJ,
          children: cJ(eJ.line)
        }, eJ.lineIndex)]
      }, eJ.token)
    }

    function eP(JJ) {
      let {
        chart: ZJ,
        showHere: cJ,
        className: eJ
      } = JJ;
      return (0, hs.jsx)("div", {
        className: cs()("SkyblockTideChartGrid", eJ, null !== ZJ.pictureName && "Complete"),
        "aria-hidden": "true",
        children: ZJ.cells.map(((JJ, eJ) => {
          const sJ = 0 !== (ZJ.pulseCells & 1 << eJ),
            nJ = ZJ.castCell === eJ;
          return (0, hs.jsx)("span", {
            className: cs()("SkyblockTideChartCell", `Cell-${JJ}`, sJ && "Pulse", nJ && "Cast", cJ && ZJ.hereCell === eJ && "Here")
          }, `${eJ}:${sJ?`p${ZJ.pulseToken}`:""}:${nJ?`c${ZJ.castToken}`:""}`)
        }))
      })
    }

    function sP(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(Ee, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, Fs.y)(),
        sJ = cJ.chip;
      if (!cJ.enabled || null === sJ) return null;
      const nJ = eJ("skyblockGame:tideChartsChipLabel", {
        island: sJ.islandName,
        lit: String(sJ.lit),
        ink: String(sJ.ink)
      });
      return (0, hs.jsx)(ss.g, {
        placement: "statBars",
        children: (0, hs.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: cs()("SkyblockTideChartsChip", cJ.open && "Open", null !== sJ.pictureName && "Complete"),
          "aria-label": nJ,
          title: nJ,
          onMouseDown: JJ => {
            JJ.preventDefault()
          },
          onClick: ZJ.toggle,
          children: [(0, hs.jsx)(eP, {
            chart: sJ,
            showHere: !1,
            className: "Mini"
          }), (0, hs.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [sJ.lit, "/", sJ.ink]
          })]
        })
      })
    }

    function nP(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, is.h)(Ee, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, Fs.y)(),
        sJ = As(),
        nJ = cJ.card;
      return cJ.enabled && null !== nJ ? (0, hs.jsx)(Is.e, {
        show: cJ.open,
        close: ZJ.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, hs.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: sJ,
          onKeyDown: Ls,
          children: [(0, hs.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, hs.jsxs)("div", {
              children: [(0, hs.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: eJ("skyblockGame:tideChartsTitle")
              }), (0, hs.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: eJ("skyblockGame:tideChartsIntro")
              })]
            }), (0, hs.jsx)(ws.m, {
              padIgnore: !0,
              ariaLabel: eJ("skyblockGame:tideChartsClose"),
              onClick: ZJ.dismiss
            })]
          }), cJ.tabs.length > 1 && (0, hs.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": eJ("skyblockGame:tideChartsIslands"),
            children: cJ.tabs.map((JJ => (0, hs.jsx)("button", {
              type: "button",
              className: cs()("SkyblockTideChartsTab", JJ.selected && "Selected"),
              "aria-pressed": JJ.selected,
              onClick: () => {
                ZJ.GR(JJ.island)
              },
              children: JJ.name
            }, JJ.island)))
          }), (0, hs.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, hs.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": nJ.gridLabel,
              children: (0, hs.jsx)(eP, {
                chart: nJ,
                showHere: !0,
                className: "Large"
              })
            }), (0, hs.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, hs.jsx)("h3", {
                children: nJ.islandName
              }), (0, hs.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: nJ.litText
              }), null === nJ.pictureName ? (0, hs.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: eJ("skyblockGame:tideChartsPictureHidden")
              }) : (0, hs.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: eJ("skyblockGame:tideChartsPictureRevealed", {
                  picture: nJ.pictureName
                })
              }, nJ.pictureName), (0, hs.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, hs.jsxs)("li", {
                  children: [(0, hs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), eJ("skyblockGame:tideChartsLegendLit")]
                }), (0, hs.jsxs)("li", {
                  children: [(0, hs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), eJ("skyblockGame:tideChartsLegendClear")]
                }), null !== nJ.hereCell && (0, hs.jsxs)("li", {
                  children: [(0, hs.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), eJ("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, hs.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, hs.jsx)("span", {
                  children: cJ.turnsText
                }), (0, hs.jsx)("span", {
                  children: cJ.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function WP(JJ) {
      var ZJ;
      let {
        controller: cJ
      } = JJ;
      const {
        selectedLanguage: eJ
      } = (0, Fs.y)(), sJ = eJ.code;
      (0, AJ.useEffect)((() => {
        cJ.setTranslator(((JJ, ZJ) => (0, Fs.t)(sJ, JJ, ZJ)), sJ, ((JJ, ZJ) => (0, Fs.q)(sJ, JJ, ZJ)))
      }), [cJ, sJ]);
      const nJ = (0, is.h)(FJ, cJ.map.getSnapshot()),
        {
          openInGameMenuName: WJ
        } = (0, es.n)(["openInGameMenuName"]);
      return (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsx)(QW, {
          controller: cJ.quests,
          display: cJ.navigation.display
        }), nJ.enabled && !WJ && (0, hs.jsx)(Vs, {
          controller: cJ.navigation
        }), (0, hs.jsx)(Ss, {
          controller: cJ,
          minimap: nJ.enabled && (null === (ZJ = nJ.presentation) || void 0 === ZJ ? void 0 : ZJ.minimap) && (0, hs.jsx)(Qs, {
            view: nJ.presentation.minimap,
            navigation: cJ.navigation,
            controller: cJ.map
          }),
          children: (0, hs.jsx)(ls, {
            controller: cJ.quests,
            surface: "hud"
          })
        }), (0, hs.jsx)(aW, {
          controller: cJ.navigation
        }), (0, hs.jsx)(GW, {
          controller: cJ.portalTransit
        }), (0, hs.jsx)(DW, {
          controller: cJ.dailyReward
        }), (0, hs.jsx)(TW, {
          controller: cJ.mailbox
        }), (0, hs.jsx)(oW, {
          controller: cJ.magmaward
        }), (0, hs.jsx)(JP, {
          controller: cJ.glowtide
        }), (0, hs.jsx)(Nn, {
          controller: cJ.passage
        }), (0, hs.jsx)(sP, {
          controller: cJ.tideCharts
        }), (0, hs.jsx)(ZP, {
          controller: cJ.glowMeter
        }), (0, hs.jsx)(ZW, {
          controller: cJ.reachLog
        }), (0, hs.jsx)(cP, {
          controller: cJ.hushWait
        }), (0, hs.jsx)(Xn, {
          controller: cJ.lampLight
        }), (0, hs.jsx)(Gs, {
          controller: cJ.skills,
          surface: "hud"
        })]
      })
    }

    function PP(JJ) {
      let {
        controller: ZJ
      } = JJ;
      return (0, hs.jsxs)(hs.Fragment, {
        children: [(0, hs.jsx)(zs, {
          controller: ZJ.map,
          navigation: ZJ.navigation
        }), (0, hs.jsx)(Gs, {
          controller: ZJ.skills,
          surface: "menu"
        }), (0, hs.jsx)(ls, {
          controller: ZJ.quests,
          surface: "menu"
        }), (0, hs.jsx)(Ln, {
          controller: ZJ.dungeons
        }), (0, hs.jsx)(En, {
          controller: ZJ.collections
        }), (0, hs.jsx)(vn, {
          controller: ZJ.questGraph
        }), (0, hs.jsx)(kn, {
          controller: ZJ.forge
        }), (0, hs.jsx)(On, {
          controller: ZJ.smuggler
        }), (0, hs.jsx)(Tn, {
          controller: ZJ.keepersChair,
          lampLight: ZJ.lampLight
        }), (0, hs.jsx)(LW, {
          controller: ZJ.reachLog,
          regulars: ZJ.regulars,
          hiddenWaters: ZJ.hiddenWaters
        }), (0, hs.jsx)(nW, {
          controller: ZJ.regulars
        }), (0, hs.jsx)(Dn, {
          controller: ZJ.passage
        }), (0, hs.jsx)(nP, {
          controller: ZJ.tideCharts
        }), (0, hs.jsx)(EW, {
          controller: ZJ.dialogue
        }), (0, hs.jsx)(HW, {
          controller: ZJ.autographs
        })]
      })
    }
    var xP = cJ(37888);
    const FP = kc + lc;

    function iP(JJ, ZJ) {
      const cJ = [{
        sound: "rpgKnifeSlice1",
        beat: kc,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: kc,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: kc,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: kc,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: kc,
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
        GR: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: FP + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        GR: !0,
        beat: FP + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: FP + 60,
        lead: 180,
        volume: .5 + .06 * JJ,
        rate: .82 + .07 * JJ
      }];
      return JJ >= 4 && cJ.push({
        sound: "exp_levelup",
        beat: FP + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), ZJ && cJ.push({
        sound: "trumpetFlare",
        beat: FP + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), cJ.push({
        sound: "harp_pling",
        beat: dc,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), cJ
    }
    class hP {
      constructor(JJ) {
        this.deps = JJ, this.pending = new Map, this.localHook = null
      }
      hookWaiting(JJ, ZJ) {
        this.pending.delete(JJ);
        const cJ = this.deps.now();
        if (null === ZJ) {
          var eJ;
          if ((null === (eJ = this.localHook) || void 0 === eJ ? void 0 : eJ.hookId) === JJ) {
            const JJ = cJ >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(JJ)
          }
          return
        }
        const sJ = cJ + ZJ;
        this.settle(JJ, sJ) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(JJ, {
          untilMs: cJ + 1e3,
          biteAtMs: sJ
        }))
      }
      getLocalHook() {
        var JJ, ZJ;
        return null !== (JJ = null === (ZJ = this.localHook) || void 0 === ZJ ? void 0 : ZJ.hookId) && void 0 !== JJ ? JJ : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const JJ = this.deps.now();
        for (const [ZJ, {
            untilMs: cJ,
            biteAtMs: eJ
          }] of this.pending)(this.settle(ZJ, eJ) || JJ > cJ) && this.pending.delete(ZJ)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(JJ, ZJ) {
        const cJ = this.deps.getLineOwner(JJ);
        if (null === cJ) return !1;
        if (!this.deps.isLocalPlayer(cJ)) return !0;
        if (this.localHook = {
            hookId: JJ,
            biteAtMs: ZJ
          }, !this.deps.isHushWaiting()) {
          const [ZJ, cJ] = this.deps.getHookPosition(JJ);
          this.deps.onCastLanded(ZJ, cJ)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var SP = cJ(3034);
    const RP = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      CP = {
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
    class tP {
      constructor(JJ) {
        this.deps = JJ, this.tell = null
      }
      receiveTell(JJ) {
        let {
          biteTellTier: ZJ
        } = JJ;
        this.tell = {
          tier: ZJ,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(JJ) {
        const ZJ = this.tell;
        if (this.tell = null, !JJ) return;
        const cJ = null !== ZJ && this.deps.now() - ZJ.atMs <= 3e3 ? ZJ.tier : 0;
        this.deps.vibrate(RP[cJ])
      }
      burstAtHook() {
        const JJ = this.tell,
          ZJ = this.deps.getLocalHookPosition();
        null === JJ || JJ.burst || null === ZJ || (JJ.burst = !0, this.deps.playParticles(function(JJ, ZJ) {
          let [cJ, eJ, sJ] = ZJ;
          const {
            count: nJ,
            rise: WJ,
            colour: PJ
          } = CP[JJ], [xJ, FJ, iJ] = PJ;
          return {
            texture: "glint",
            pos1: [cJ - .3, eJ, sJ - .3],
            pos2: [cJ + .3, eJ + .2, sJ + .3],
            dir1: [-.6, WJ, -.6],
            dir2: [.6, 1.4 * WJ, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: nJ,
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
              minColor: [xJ, FJ, iJ, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [xJ, FJ, iJ, 0],
              maxColor: [xJ, FJ, iJ, 0]
            }],
            blendMode: SP.g.Add,
            hideDist: 48
          }
        }(JJ.tier, ZJ)))
      }
    }
    var gP = cJ(1278),
      pP = cJ(2092),
      qP = cJ(31),
      jP = cJ(40217),
      IP = cJ(186);
    const wP = IP.h.Ip * IP.h.playerEyeToHeightRatio;
    class LP {
      constructor(JJ) {
        this.host = JJ, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      yh(JJ) {
        this.lava = JJ, this.nextUpdateAt = 0
      }
      rh() {
        var JJ;
        const ZJ = this.host.now();
        if (ZJ < this.nextUpdateAt) return;
        this.nextUpdateAt = ZJ + 250;
        const cJ = this.host.playerPosition(),
          eJ = cJ && this.findNearest([cJ[0], cJ[1] + wP, cJ[2]]);
        if (!eJ || eJ.distance >= 40) return void this.stop();
        const sJ = .5 * Math.min(1, (40 - eJ.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(sJ) : this.loop = this.host.play("lavaFlow", sJ, eJ.position, 40 + wP, 9, !0), null === (JJ = this.loop) || void 0 === JJ || JJ.setPosition(eJ.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var JJ;
        null === (JJ = this.loop) || void 0 === JJ || JJ.stop(), this.loop = null
      }
      findNearest(JJ) {
        let ZJ = -1,
          cJ = 1 / 0;
        for (let eJ = 0; eJ < this.lava.length; eJ += 3) {
          const sJ = this.lava[eJ] - JJ[0],
            nJ = this.lava[eJ + 1] - JJ[1],
            WJ = this.lava[eJ + 2] - JJ[2],
            PJ = sJ * sJ + nJ * nJ + WJ * WJ;
          PJ < cJ && (cJ = PJ, ZJ = eJ)
        }
        return ZJ < 0 ? null : {
          position: [this.lava[ZJ], this.lava[ZJ + 1], this.lava[ZJ + 2]],
          distance: Math.sqrt(cJ)
        }
      }
    }
    var AP = cJ(2064),
      bP = cJ(40224);
    const EP = {
      "Grey Portal": "Gray"
    };
    for (const GP of hJ.Wc) EP[`${GP} Portal`] = GP;
    const HP = Object.keys(EP),
      aP = Object.fromEntries(HP.map((JJ => [JJ, (0, hJ.X)(hJ.L[`${(0,hJ.Oe)(EP[JJ])}Team`])])));
    Object.fromEntries(HP.map((JJ => [JJ, hJ.L[`${(0,hJ.Oe)(EP[JJ])}UiText`]])));
    class vP {
      constructor(JJ, ZJ) {
        this.presentation = JJ, this.portal = ZJ, this.unlocked = void 0
      }
      yh(JJ) {
        const ZJ = !1 === this.unlocked && JJ;
        this.unlocked = JJ, this.rh();
        const {
          min: cJ,
          max: eJ,
          unlockedBlock: sJ
        } = this.portal;
        if (ZJ && this.presentation.hasChunk(...cJ)) {
          const [JJ, ZJ, nJ] = aP[sJ];
          this.presentation.playParticles({
            pos1: [...cJ],
            pos2: eJ.map((JJ => JJ + 1)),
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
              minColor: [JJ, ZJ, nJ, 1],
              maxColor: [Math.min(255, JJ + 55), Math.min(255, ZJ + 55), Math.min(255, nJ + 90), 1]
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
      rh() {
        var JJ;
        const ZJ = this.unlocked ? this.portal.unlockedBlock : null !== (JJ = this.portal.lockedBlock) && void 0 !== JJ ? JJ : "Light Gray Portal",
          {
            min: cJ,
            max: eJ
          } = this.portal;
        for (let sJ = cJ[0]; sJ <= eJ[0]; sJ++)
          for (let JJ = cJ[1]; JJ <= eJ[1]; JJ++)
            for (let nJ = cJ[2]; nJ <= eJ[2]; nJ++) this.presentation.hasChunk(sJ, JJ, nJ) && this.presentation.JI(sJ, JJ, nJ) !== ZJ && this.presentation.vG(sJ, JJ, nJ, ZJ)
      }
    }
    var zP = cJ(40084);
    cJ(40067);
    const QP = {
        farming_1: {
          raises: JJ => "NPC" === JJ.type && "chef" === JJ.variation,
          rise: .4
        },
        fishing_1: {
          raises: JJ => "Draugr Warper" === JJ.type,
          rise: .4
        }
      },
      VP = (JJ, ZJ, cJ, sJ) => {
        let {
          localPlayerId: nJ
        } = sJ;
        const WJ = new oe({
          translate: (JJ, ZJ) => (0, Fs.t)(gP.d.get().getCurrentLanguageCode(), JJ, ZJ),
          translateWithIcons: (JJ, ZJ) => (0, Fs.q)(gP.d.get().getCurrentLanguageCode(), JJ, ZJ),
          setMenuOpen: JJ => {
            JJ ? (0, DJ.C)() : (0, DJ.n)()
          },
          dismissMenu: DJ.r,
          publishSkills: JJ => {
            BJ.j.ph(OZ, JJ, !0)
          },
          publishQuests: JJ => {
            BJ.j.ph(yZ, JJ, !0)
          },
          publishQuestNotification: JJ => {
            BJ.j.ph(DZ, JJ, !0)
          },
          publishDungeons: JJ => {
            BJ.j.ph(mZ, JJ, !0)
          },
          publishCollections: JJ => {
            BJ.j.ph(tc, JJ, !0)
          },
          publishMap: JJ => {
            BJ.j.ph(FJ, JJ, !0)
          },
          publishHud: JJ => {
            BJ.j.ph(Xe, JJ, !0)
          },
          publishPortalTransit: JJ => {
            BJ.j.ph(pc, JJ, !0)
          },
          isLoadingScreenUp: () => es.d.get("loadingOverlayVisible"),
          publishDailyReward: JJ => {
            BJ.j.ph(Ic, JJ, !0)
          },
          publishMailbox: JJ => {
            BJ.j.ph(Ec, JJ, !0)
          },
          publishQuestGraph: JJ => {
            BJ.j.ph(ac, JJ, !0)
          },
          publishForge: JJ => {
            BJ.j.ph(fc, JJ, !0)
          },
          publishSmuggler: JJ => {
            BJ.j.ph(Tc, JJ, !0)
          },
          publishKeepersChair: JJ => {
            BJ.j.ph(Pe, JJ, !0)
          },
          publishReachLog: JJ => {
            BJ.j.ph(Fe, JJ, !0)
          },
          publishLampLight: JJ => {
            BJ.j.ph(te, JJ, !0)
          },
          publishMagmaward: JJ => {
            BJ.j.ph(pe, JJ, !0)
          },
          publishGlowtide: JJ => {
            BJ.j.ph(je, JJ, !0)
          },
          publishGlowMeter: JJ => {
            BJ.j.ph(we, JJ, !0)
          },
          publishHushWait: JJ => {
            BJ.j.ph(Ae, JJ, !0)
          },
          publishPassage: JJ => {
            BJ.j.ph(Ze, JJ, !0)
          },
          publishTideCharts: JJ => {
            BJ.j.ph(Ee, JJ, !0)
          },
          publishRegulars: JJ => {
            BJ.j.ph(ke, JJ, !0)
          },
          publishHiddenWaters: JJ => {
            BJ.j.ph(Oe, JJ, !0)
          },
          publishDialogue: JJ => {
            BJ.j.ph(le, JJ, !0)
          },
          publishAutographs: JJ => {
            BJ.j.ph(re, JJ, !0)
          },
          onDailyRewardStarted: JJ => {
            QJ.playSound(nJ, JJ.day === EJ ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (JJ, ZJ) => {
            QJ.playSound(nJ, "exp_collect", .35, 1 + .6 * JJ / (ZJ - 1)), BJ.j.ph(wc, JJ === ZJ - 1)
          },
          onDailyRewardItemLanded: JJ => {
            QJ.playSound(nJ, "pickUp", .6, 1 + .15 * JJ)
          },
          onMailboxStarted: () => {
            QJ.playSound(nJ, "rpgMetalClick", .6, 1), QJ.playSound(nJ, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            QJ.sendCommand("skyblockDailyRewardDone")
          },
          journeyStorage: qP.m,
          requestTracking: JJ => {
            QJ.sendCommand(`quests track ${JJ}`)
          },
          requestDungeonEnter: (JJ, ZJ) => {
            QJ.sendCommand(`dungeonEnter ${JJ} ${ZJ}`)
          },
          requestQuestJump: JJ => {
            QJ.sendCommand(`${VJ} jump ${JJ}`)
          },
          requestQuestArrive: (JJ, ZJ) => {
            const cJ = `${VJ} arrive ${JJ}`;
            QJ.sendCommand(ZJ ? `${cJ} complete` : cJ)
          },
          requestForge: JJ => {
            let {
              blade: ZJ,
              guard: cJ,
              handle: eJ
            } = JJ;
            QJ.sendCommand(`forge ${ZJ} ${cJ} ${eJ}`)
          },
          requestDialogue: () => {
            QJ.sendCommand("quests dialogue")
          },
          requestSmuggle: (JJ, ZJ) => {
            QJ.sendCommand(`smuggle ${JJ} ${ZJ}`)
          },
          requestKeepersChairAim: JJ => {
            QJ.sendCommand(`keeperschair-aim ${JJ}`)
          },
          requestReachLogOpen: () => {
            QJ.sendCommand("reachlog-open")
          },
          requestLampLight: JJ => {
            QJ.sendCommand(`${JJ}`)
          },
          requestTravel: JJ => {
            QJ.sendCommand(`map travel ${JJ.kind} ${JJ.id} ${JJ.requestId}`)
          }
        });
        let PJ, xJ, iJ, SJ, RJ, qJ, jJ, IJ, wJ, bJ, HJ, vJ, zJ, QJ, GJ = null;
        const YJ = QP[null !== cJ && void 0 !== cJ ? cJ : ""],
          KJ = (JJ, ZJ) => {
            null !== YJ && void 0 !== YJ && YJ.raises(ZJ) && QJ.setNametagOffset(JJ, YJ.rise)
          },
          lJ = new tP({
            getLocalHookPosition: () => {
              const JJ = mJ.getLocalHook();
              return null !== JJ && QJ.checkValid(JJ) ? QJ.vI(JJ) : null
            },
            playParticles: JJ => {
              QJ.playParticleEffect(JJ)
            },
            vibrate: JJ => {
              rJ.f.play("fishBite", JJ)
            },
            now: () => performance.now()
          }),
          mJ = new hP({
            getLineOwner: JJ => QJ.checkValid(JJ) ? QJ.getLineOwner(JJ) : null,
            isLocalPlayer: JJ => QJ.isLocalPlayer(JJ),
            getHookPosition: JJ => {
              const [ZJ, , cJ] = QJ.vI(JJ);
              return [ZJ, cJ]
            },
            isHushWaiting: () => {
              var JJ;
              return "waiting" === (null === (JJ = WJ.hushWait.getSnapshot()) || void 0 === JJ ? void 0 : JJ.phase)
            },
            onCastLanded: (JJ, ZJ) => {
              WJ.tideCharts.castLanded(JJ, ZJ)
            },
            onLocalHookSettled: () => {
              lJ.onLocalHookSettled()
            },
            onLocalWaitEnded: JJ => {
              lJ.onLocalWaitEnded(JJ)
            },
            now: () => performance.now()
          }),
          fJ = new LP({
            now: () => performance.now(),
            playerPosition: () => QJ.checkValid(nJ) ? QJ.vI(nJ) : null,
            play: (JJ, ZJ, cJ, eJ, sJ, WJ) => QJ.playSound(nJ, JJ, ZJ, 1, {
              Xc: cJ,
              maxHearDist: eJ,
              refDistance: sJ
            }, WJ)
          }),
          XJ = new Map;
        let UJ;
        return {
          onCreate: JJ => {
            if (QJ = JJ, GJ = new bP.SkyblockEntityFacing(JJ, YJ ? KJ : null), WJ.portalTransit.resumeArrival(null !== cJ && void 0 !== cJ ? cJ : null), (null !== cJ && void 0 !== cJ ? cJ : eJ) === eJ) {
              let JJ = -1 / 0;
              UJ = BJ.j.subscribe("toggleMenu", (ZJ => {
                const cJ = performance.now();
                "inventory|Workbench" !== ZJ || "cross_to_hub" !== WJ.quests.getTrackedQuestId() || cJ - JJ < 1e4 || (JJ = cJ, QJ.sendCommand("skyblockWorkbenchOpened"))
              }))
            }
            for (const [eJ, sJ] of Object.entries(null !== (ZJ = kJ[null !== cJ && void 0 !== cJ ? cJ : ""]) && void 0 !== ZJ ? ZJ : {})) {
              var ZJ;
              XJ.set(eJ, new vP({
                hasChunk: (ZJ, cJ, eJ) => JJ.isBlockInLoadedChunk(ZJ, cJ, eJ),
                JI: (ZJ, cJ, eJ) => JJ.blockIdToBlockName(JJ.getBlockId(ZJ, cJ, eJ)),
                vG: (ZJ, cJ, eJ, sJ) => {
                  JJ.vG(ZJ, cJ, eJ, sJ)
                },
                playParticles: ZJ => {
                  JJ.playParticleEffect(ZJ)
                }
              }, sJ))
            }
            zJ = (0, AP.e)((JJ => (0, bZ.h)(JJ) ? (0, bZ.d)(JJ) : null)), WJ.resolveItemName = (ZJ, cJ) => {
              const eJ = JJ.getItemStat(nJ, ZJ, "displayName");
              return eJ && "object" === typeof eJ && "translationKey" in eJ ? cJ(eJ.translationKey, (0, Fs.p)(eJ.params, pP.d.shown)) : "string" === typeof eJ ? cJ(eJ) : ZJ
            }, WJ.quests.notifications.onShown = JJ => {
              "quest" === JJ ? QJ.playSound(nJ, "magicAccent1", 1, 1) : "skillLevel" === JJ ? QJ.playSound(nJ, "magicAccent1", 1, .6) : "landmark" === JJ ? QJ.playSound(nJ, "trumpetFlare", 1, .6) : "npcNote" === JJ ? QJ.playSound(nJ, "magicAccent2", .8, 1.1) : "started" === JJ ? QJ.playSound(nJ, (0, xP.c)("bigDrumSwish"), 1, 1) : QJ.playSound(nJ, (0, xP.c)("rpgHandleSmallLeather"), 1, 1)
            }, WJ.forge.onPartSelected = () => {
              QJ.playSound(nJ, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, WJ.forge.onOpened = () => {
              ! function(JJ) {
                JJ.preloadSounds(iP(4, !0).map((JJ => JJ.sound)))
              }(JJ)
            }, WJ.forge.onForgeStarted = (ZJ, cJ, eJ) => function(JJ, ZJ, cJ, eJ, sJ) {
              const nJ = [],
                WJ = [],
                PJ = cJ => {
                  const eJ = JJ.playSound(ZJ, cJ.GR ? (0, xP.c)(cJ.sound) : cJ.sound, cJ.volume, cJ.rate);
                  eJ && (WJ.push(eJ), void 0 !== cJ.cutAfter && nJ.push(setTimeout((() => {
                    eJ.fade(eJ.getVolume(), 0, 300)
                  }), cJ.cutAfter)))
                };
              for (const xJ of iP(cJ, eJ)) sJ ? nJ.push(setTimeout((() => {
                PJ(xJ)
              }), Math.max(0, xJ.beat - xJ.lead / xJ.rate))) : xJ.beat !== kc && "magicAccent2" !== xJ.sound && "trumpetFlare" !== xJ.sound || PJ(xJ);
              return () => {
                for (const JJ of nJ) clearTimeout(JJ);
                for (const JJ of WJ) JJ.fade(JJ.getVolume(), 0, 120)
              }
            }(JJ, nJ, ZJ, cJ, eJ), WJ.smuggler.onBought = () => {
              (0, jP.c)(QJ, nJ)
            }, WJ.compass.register(new CJ(WJ.map, !0)), WJ.compass.register(new CJ(WJ.map, !1)), WJ.compass.register(new gJ(WJ.map)), WJ.compass.register(new pJ((() => WJ.quests.getSnapshot().compassTarget)));
            for (const cJ of ["enemy", "npc"]) WJ.compass.register(new tJ(WJ.map, cJ, (ZJ => JJ.checkValid(ZJ) ? JJ.vI(ZJ) : void 0), (ZJ => JJ.isAlive(ZJ))))
          },
          onAfterRender: (JJ, ZJ) => {
            const cJ = QJ.checkValid(nJ) ? QJ.vI(nJ) : null;
            WJ.navigation.afterRender(cJ, performance.now(), ZJ), WJ.glowtide.afterRender(cJ, ZJ.cameraHeading), WJ.tideCharts.afterRender(cJ), mJ.afterRender()
          },
          onClose: () => {
            var JJ, ZJ, cJ, eJ, sJ, nJ, FJ, hJ, CJ, tJ, gJ, pJ, qJ, LJ, AJ;
            UJ && BJ.j.unsubscribe(UJ), null === (JJ = zJ) || void 0 === JJ || JJ(), fJ.dispose(), null === (ZJ = GJ) || void 0 === ZJ || ZJ.dispose(), mJ.dispose(), WJ.dispose(), null === (cJ = PJ) || void 0 === cJ || cJ(), null === (eJ = xJ) || void 0 === eJ || eJ(), null === (sJ = iJ) || void 0 === sJ || sJ(), null === (nJ = SJ) || void 0 === nJ || nJ(), null === (FJ = RJ) || void 0 === FJ || FJ(), null === (hJ = jJ) || void 0 === hJ || hJ(), null === (CJ = undefined) || void 0 === CJ || CJ(), null === (tJ = IJ) || void 0 === tJ || tJ(), null === (gJ = wJ) || void 0 === gJ || gJ(), null === (pJ = bJ) || void 0 === pJ || pJ(), null === (qJ = HJ) || void 0 === qJ || qJ(), null === (LJ = undefined) || void 0 === LJ || LJ(), null === (AJ = vJ) || void 0 === AJ || AJ()
          },
          onPlayerChangeBlock: (JJ, ZJ, eJ, sJ, PJ, xJ) => {
            if (JJ === nJ && "Air" === xJ) {
              const JJ = QJ.getClientOption(nJ, "creative");
              WJ.skills.predictBlock([ZJ, eJ, sJ], PJ, JJ);
              const xJ = function(JJ, ZJ) {
                  if ("hub" === ZJ || "farming_1" === ZJ || "mining_1" === ZJ) return !uJ.has(JJ) || "hub" !== ZJ && "mining_1" !== ZJ ? Object.hasOwn(MJ, JJ) ? MJ[JJ] : void 0 : dJ
                }(PJ, cJ),
                FJ = ("hub" === cJ || "mining_1" === cJ) && (hJ.Hd.some((JJ => JJ === PJ)) || Object.hasOwn(OJ, PJ) || "mining_1" === cJ && "Block of Coal" === PJ);
              JJ || void 0 === xJ && !FJ || QJ.vG(ZJ, eJ, sJ, null !== xJ && void 0 !== xJ ? xJ : dJ)
            }
          },
          onPlayerAttackEntity: (JJ, ZJ) => {
            if (JJ !== nJ || "Player" !== QJ.getEntityType(ZJ)) return;
            const [cJ, eJ, sJ] = QJ.vI(ZJ);
            QJ.burstParticlePreset("critical", [cJ, eJ + 1, sJ], 10)
          },
          onChangeBlockFail: JJ => {
            for (const {
                iZ: ZJ
              }
              of JJ) WJ.skills.rejectBlock(ZJ)
          },
          onReceivedMessageFromServer: (JJ, ZJ) => {
            if ("skyblockGatedPortal" === JJ) {
              var cJ;
              const [JJ, eJ] = ZJ;
              return void(null === (cJ = XJ.get(JJ)) || void 0 === cJ || cJ.yh(eJ))
            }
            if ("skyblockDailyReward" === JJ) return void WJ.dailyReward.yh(ZJ);
            if ("skyblockMailbox" === JJ) return void WJ.mailbox.yh(ZJ);
            if ("skyblockPortalTransit" === JJ) return void WJ.portalTransit.yh(ZJ);
            if ("skyblockLava" === JJ) return void fJ.yh(ZJ);
            if ("skyblockForge" === JJ) return void WJ.forge.yh(ZJ);
            if ("skyblockMagmaward" === JJ) return void WJ.magmaward.yh(ZJ);
            if ("skyblockGlowtide" === JJ) return void WJ.glowtide.yh(ZJ);
            if ("skyblockGlowMeter" === JJ) return void WJ.glowMeter.yh(ZJ);
            if ("skyblockHushWait" === JJ) return void WJ.hushWait.yh(ZJ);
            if ("skyblockPassage" === JJ) {
              const JJ = ZJ;
              return WJ.passage.yh(JJ), WJ.reachLog.receivePassagePhase(JJ.passagePhase), bJ ??= (0, LJ.v)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: WJ.passage.show
              }), void WJ.keepersChair.receivePassage({
                keepersChairPassagePhase: JJ.passagePhase,
                keepersChairPassageNextPhase: JJ.passageNextPhase,
                keepersChairPassageTurnsInMs: JJ.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === JJ) {
              const JJ = ZJ;
              return WJ.tideCharts.yh(JJ), void(JJ.tideCharts.length > 0 && (HJ ??= (0, LJ.v)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: WJ.tideCharts.show
              })))
            }
            if (JJ === NJ.v) {
              var eJ;
              const {
                hookId: JJ,
                waiting: cJ
              } = ZJ;
              return void mJ.hookWaiting(JJ, null !== (eJ = null === cJ || void 0 === cJ ? void 0 : cJ.remainingMs) && void 0 !== eJ ? eJ : null)
            }
            if ("skyblockBiteTell" === JJ) return void lJ.receiveTell(ZJ);
            if ("skyblockSmuggler" === JJ) return void WJ.smuggler.yh(ZJ);
            if ("skyblockKeepersChair" === JJ) return WJ.keepersChair.yh(ZJ), void WJ.lampLight.setAtChair(WJ.keepersChair.isAtChair());
            if ("skyblockLampLight" === JJ) {
              const JJ = ZJ;
              var sJ;
              if (WJ.lampLight.yh(JJ), JJ.lampLightReleasing) wJ ??= (0, LJ.v)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  WJ.lampLight.setRelease(!1)
                }
              });
              else null === (sJ = wJ) || void 0 === sJ || sJ(), wJ = void 0;
              return
            }
            if ("skyblockRegulars" === JJ) return void WJ.regulars.yh(ZJ);
            if ("skyblockHiddenWaters" === JJ) return void WJ.hiddenWaters.yh(ZJ);
            if ("skyblockReachLog" === JJ) return WJ.reachLog.yh(ZJ), void(IJ ??= (0, LJ.v)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: he
              },
              onClick: WJ.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === JJ) {
              for (const [JJ, cJ, eJ, sJ] of ZJ) QJ.vG(JJ, cJ, eJ, sJ);
              return
            }
            if ("skyblockHud" === JJ) WJ.receiveHud(ZJ);
            else if ("skyblockMap" === JJ) WJ.map.yh(ZJ);
            else if (JJ === yJ.f) WJ.skills.yh(ZJ);
            else if (JJ === aJ && "dialogue" === ZJ.kind) WJ.dialogue.yh(ZJ);
            else if (JJ === aJ) WJ.quests.yh(ZJ);
            else if ("skyblockDungeons" === JJ) WJ.dungeons.yh(ZJ);
            else if ("sbCollections" === JJ) WJ.collections.yh(ZJ);
            else if ("skyblockQuestGraph" === JJ) WJ.questGraph.yh(ZJ);
            else {
              if ("skyblockAutographs" !== JJ) return;
              WJ.autographs.yh(ZJ)
            }
            if (!xJ && WJ.map.getSnapshot().enabled) {
              const JJ = (0, LJ.v)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: WJ.map.show
                }),
                ZJ = (0, DJ.I)(WJ.map.show);
              xJ = () => {
                JJ(), ZJ()
              }
            }!iJ && WJ.skills.getSnapshot().enabled && (iJ = (0, LJ.v)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: WJ.skills.show
            })), !jJ && WJ.collections.getSnapshot().enabled && (jJ = (0, LJ.v)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: WJ.collections.show
            })), !SJ && WJ.quests.getSnapshot().enabled && (SJ = (0, LJ.v)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: WJ.quests.show
            })), !vJ && WJ.autographs.getSnapshot().enabled && (vJ = (0, LJ.v)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: WJ.autographs.show
            }));
            const nJ = WJ.dungeons.getSnapshot().enabled;
            var FJ;
            (iJ || SJ || nJ) && qJ !== nJ && (qJ = nJ, null === (FJ = RJ) || void 0 === FJ || FJ(), RJ = (0, LJ.v)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: zP
              },
              disabled: !nJ,
              panel: !0,
              onClick: WJ.dungeons.show
            }));
            PJ || (PJ = (0, DJ.P)((0, AJ.createElement)(WP, {
              controller: WJ
            }), {
              content: (0, AJ.createElement)(PP, {
                controller: WJ
              }),
              onClose: WJ.close
            }))
          },
          rh: () => {
            var JJ;
            for (const ZJ of XJ.values()) ZJ.rh();
            fJ.rh(), null === (JJ = GJ) || void 0 === JJ || JJ.rh(), WJ.skills.rh(), WJ.quests.rh(), WJ.dailyReward.rh(), WJ.mailbox.rh(), WJ.map.rh()
          }
        }
      }
  },
  40043: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      e: () => sJ
    });
    var eJ = cJ(378);
    const sJ = (0, eJ.Pb)([0, 0, -1]),
      nJ = [{
        name: "S",
        bearing: (0, eJ.Pb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, eJ.Pb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: sJ
      }, {
        name: "W",
        bearing: (0, eJ.Pb)([1, 0, 0])
      }]
  },
  40035: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(40043);

    function sJ(JJ, ZJ, cJ) {
      return [100 * (cJ.mapMaxX - JJ) / (cJ.mapMaxX - cJ.mapMinX), 100 * (ZJ - cJ.mapMinZ) / (cJ.mapMaxZ - cJ.mapMinZ)]
    }

    function nJ(JJ, ZJ, cJ, nJ) {
      const [WJ, PJ] = sJ(JJ, ZJ, nJ), xJ = eJ.e - cJ;
      return {
        rotation: xJ,
        transform: `rotate(${xJ}rad) translate(-${WJ}%, -${PJ}%)`
      }
    }
  },
  37838: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      f: () => eJ
    });
    const eJ = "skyblockSkills",
      sJ = "skills_test_gym"
  },
  40105: (JJ, ZJ, cJ) => {
    var eJ = {
      "./combat_1.png": 40112,
      "./dungeon_crumbling_crypt.png": 40114,
      "./dungeon_frozen_hollow.png": 40123,
      "./dungeon_wildwood_grove.png": 40127,
      "./dungeons.png": 40136,
      "./farming_1.png": 40139,
      "./fishing_1.png": 40142,
      "./hub.png": 40145,
      "./island.png": 40153,
      "./mining_1.png": 40156,
      "./mining_1_bridge.png": 40165,
      "./mining_1_gallery.png": 40173,
      "./mining_1_hollow.png": 40175,
      "./mining_1_village.png": 40182
    };

    function sJ(JJ) {
      var ZJ = nJ(JJ);
      return cJ(ZJ)
    }

    function nJ(JJ) {
      if (!cJ.o(eJ, JJ)) {
        var ZJ = new Error("Cannot find module '" + JJ + "'");
        throw ZJ.code = "MODULE_NOT_FOUND", ZJ
      }
      return eJ[JJ]
    }
    sJ.keys = function() {
      return Object.keys(eJ)
    }, sJ.resolve = nJ, JJ.exports = sJ, sJ.id = 40105
  },
  40112: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  40114: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  40123: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  40127: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  40136: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  40139: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  40142: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  40145: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  40153: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  40156: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  40165: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  40173: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  40175: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  40182: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);