export const id = 274;
export const ids = [66, 274];
export const modules = {
  41627: (ss, Ms, qs) => {
    var Ps = {
      "./combat_1.png": 41634,
      "./dungeon_crumbling_crypt.png": 41642,
      "./dungeon_frozen_hollow.png": 41650,
      "./dungeon_wildwood_grove.png": 41659,
      "./dungeons.png": 41665,
      "./farming_1.png": 41668,
      "./fishing_1.png": 41674,
      "./hub.png": 41682,
      "./island.png": 41687,
      "./mining_1.png": 41696,
      "./mining_1_bridge.png": 41700,
      "./mining_1_gallery.png": 41703,
      "./mining_1_hollow.png": 41706,
      "./mining_1_village.png": 41715
    };

    function as(ss) {
      var Ms = Ys(ss);
      return qs(Ms)
    }

    function Ys(ss) {
      if (!qs.o(Ps, ss)) {
        var Ms = new Error("Cannot find module '" + ss + "'");
        throw Ms.code = "MODULE_NOT_FOUND", Ms
      }
      return Ps[ss]
    }
    as.keys = function() {
      return Object.keys(Ps)
    }, as.resolve = Ys, ss.exports = as, as.id = 41627
  },
  41740: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      e: () => Ys
    });
    const Ps = new WeakMap;

    function as(ss, Ms) {
      return Ps.set(ss, Ms), ss
    }

    function Ys(ss) {
      var Ms;
      return null !== (Ms = Ps.get(ss)) && void 0 !== Ms ? Ms : null
    }
  },
  41592: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    class Ps {
      constructor(ss, Ms, qs) {
        this.ez = ss, this.beforeOpen = Ms, this.afterClose = qs, this.open = !1, this.kB = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.kB && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ss) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ss)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.kB = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.kB || (this.snapshot = this.buildSnapshot(), this.ez(this.snapshot))
      }
    }
  },
  41765: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      SkyblockEntityFacing: () => gs,
      needsSkyblockEntityFacing: () => bs
    });
    var Ps = qs(763),
      as = qs(3373),
      Ys = qs(41770);

    function bs(ss, Ms) {
      if (ss.metaInfo === Ps.d || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
      if ("Pig" === ss.type) return "sitting" === ss.pose;
      if ("Person" !== ss.meshKind || void 0 === ss.meshOpts) return !1;
      let qs = null === Ms || void 0 === Ms ? void 0 : Ms.get(ss.meshOpts);
      if (void 0 === qs) {
        var Ys, bs;
        const Ps = (0, as.e)(ss);
        qs = !1, "pig_napoleon" === (null === Ps || void 0 === Ps || null === (Ys = Ps.opts.textures) || void 0 === Ys ? void 0 : Ys.head) ? qs = !0 : "npc_pig_head" === (null === Ps || void 0 === Ps || null === (bs = Ps.opts.textures) || void 0 === bs ? void 0 : bs.head) && (qs = "sitting" === Ps.opts.pose || "sitting"), Ms && (Ms.size >= 256 && Ms.clear(), Ms.set(ss.meshOpts, qs))
      }
      return "sitting" === qs ? "sitting" === ss.pose : qs
    }(0, Ys.h)("skyblock", ((ss, Ms) => {
      Ms.setFacingTolerance(bs(ss) ? 0 : null)
    }));
    class gs {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ss, this.alsoVisit = Ms, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ss => {
          var Ms;
          const qs = this.api.getEntityInfo(ss);
          qs && (bs(qs, this.meshFacingCache) && (this.api.setFacingTolerance(ss, 0), this.nextFacing.add(ss)), null === (Ms = this.alsoVisit) || void 0 === Ms || Ms.call(this, ss, qs))
        }
      }
      iX() {
        const {
          api: ss
        } = this, Ms = this.nextFacing;
        ss.forEachEntity(this.visit);
        for (const qs of this.facing) Ms.has(qs) || ss.setFacingTolerance(qs, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Ms
      }
      dispose() {
        for (const ss of this.facing) this.api.setFacingTolerance(ss, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  41573: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => Ig
    });
    var Ps = qs(41539);
    const as = "island";
    var Ys = qs(41581);

    function bs(ss, Ms, qs) {
      const Ps = "local" === Ms,
        bs = ss.background,
        vs = Ms => bs ? (0, Ys.b)(Ms[0] - ss.mapOrigin[0], Ms[2] - ss.mapOrigin[2], bs.bounds) : [50, 50],
        Fs = (ss.insideDungeon ? [] : ss.landmarks).map((ss => {
          var Ms, Ps;
          return {
            id: ss.id,
            name: qs(ss.visited && ss.nameKey ? null !== (Ms = ss.mapLabelKey) && void 0 !== Ms ? Ms : ss.nameKey : "skyblockGame:mapUnknown"),
            icon: ss.visited && null !== (Ps = ss.icon) && void 0 !== Ps ? Ps : "unknown",
            visited: ss.visited,
            current: !1,
            position: vs(ss.position),
            travelKind: "landmark",
            travelId: ss.id
          }
        })),
        zs = ss.zones.map((Ms => {
          var Ps;
          return {
            id: Ms.id,
            name: qs(Ms.visited && Ms.nameKey ? Ms.nameKey : "skyblockGame:mapUnknown"),
            icon: Ms.visited && null !== (Ps = Ms.icon) && void 0 !== Ps ? Ps : "unknown",
            visited: Ms.visited,
            current: Ms.id === ss.zoneId,
            position: Ms.position,
            thumbnail: Ms.visited ? Ms.id : void 0,
            travelKind: "zone",
            travelId: Ms.id
          }
        })),
        Xs = ss.insideDungeon || !bs ? [] : ss.portals.map((ss => {
          var Ms;
          return {
            id: ss.id,
            name: qs(null !== (Ms = ss.nameKey) && void 0 !== Ms ? Ms : "skyblockGame:mapUnknown"),
            icon: ss.visited ? "dungeons" === ss.destination ? "portal_orange" : "portal" : "unknown",
            visited: ss.visited,
            current: !1,
            position: vs(ss.position),
            colour: ss.colour,
            travelKind: "zone",
            travelId: ss.destination
          }
        })),
        ds = Ps ? Fs : zs,
        os = ds.filter((ss => ss.visited)).length,
        Bs = bs ? (bs.bounds.mapMaxX - bs.bounds.mapMinX) / (bs.bounds.mapMaxZ - bs.bounds.mapMinZ) : 2,
        Os = bs ? JSON.stringify([bs.bounds, ss.mapOrigin]) : "";
      return {
        local: Ps,
        points: ds,
        portals: Ps ? Xs : [],
        progress: ds.length ? qs("skyblockGame:mapDiscovered", {
          current: String(os),
          total: String(ds.length)
        }) : null,
        percent: ds.length ? 100 * os / ds.length : 0,
        canTravel: [...ds, ...Ps ? Xs : []].some((ss => ss.visited && !ss.current)),
        noLandmarks: Ps && !ss.insideDungeon && 0 === Fs.length,
        background: bs ? {
          imageKey: bs.imageKey,
          fallbackImageKey: ss.zoneId,
          geometryKey: Os,
          label: qs(bs.labelKey),
          colour: bs.backgroundColour,
          ratio: Bs
        } : null,
        connections: gs(ss.zones),
        minimap: bs ? {
          imageKey: bs.imageKey,
          fallbackImageKey: ss.zoneId,
          geometryKey: Os,
          label: qs(bs.labelKey),
          colour: bs.backgroundColour,
          caption: qs(ss.zoneId === as ? "skyblockGame:zoneIsland" : bs.labelKey),
          width: (bs.bounds.mapMaxX - bs.bounds.mapMinX) / bs.minimapSpan * 100 + "%",
          height: (bs.bounds.mapMaxZ - bs.bounds.mapMinZ) / bs.minimapSpan * 100 + "%",
          markers: [...Fs, ...Xs]
        } : null
      }
    }

    function gs(ss) {
      const Ms = new Set;
      return ss.flatMap((qs => qs.connections.flatMap((Ps => {
        const as = ss.find((ss => ss.id === Ps)),
          Ys = [qs.id, Ps].sort().join("|");
        return !as || Ms.has(Ys) ? [] : (Ms.add(Ys), [{
          id: `${qs.id}-${Ps}`,
          start: qs.position,
          end: as.position,
          explored: qs.visited && as.visited
        }])
      }))))
    }
    var vs = qs(41592);
    class Fs extends vs.b {}
    const zs = "skyblockMapView";
    class Xs extends Fs {
      constructor(ss, Ms, qs) {
        let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ss, as, Ys), this.requestTravel = Ms, this.translate = qs, this.now = bs, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = ss => {
          this.tab = ss, this.feedbackKey = "", this.emit()
        }, this.travel = (ss, Ms) => {
          if (!this.map || this.pending || this.kB) return;
          const qs = ("zone" === ss ? this.map.zones : this.map.landmarks).find((ss => ss.id === Ms));
          if (qs) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in qs && !qs.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (qs.visited)
              if ("zone" === ss && Ms === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const qs = ++this.nextRequestId;
                this.pending = {
                  requestId: qs,
                  expiresAt: this.now() + Ps.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ss,
                  mapTravelTargetId: Ms,
                  mapTravelRequestId: qs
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
      setTranslator(ss) {
        this.translate = ss, this.emit()
      }
      BX(ss) {
        var Ms;
        if (!this.kB)
          if ("entities" !== ss.kind)
            if ("open" !== ss.kind) {
              var qs, Ps;
              if ("snapshot" === ss.kind)(null === (qs = ss.snapshot) || void 0 === qs ? void 0 : qs.zoneId) !== (null === (Ps = this.map) || void 0 === Ps ? void 0 : Ps.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ss.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ss.kind) {
                var as;
                ss.requestId === (null === (as = this.pending) || void 0 === as ? void 0 : as.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ss.requestId === (null === (Ms = this.pending) || void 0 === Ms ? void 0 : Ms.requestId)) {
                var Ys;
                this.pending = null, this.feedbackKey = null !== (Ys = ss.errorKey) && void 0 !== Ys ? Ys : "", null === ss.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ss.entities
      }
      iX() {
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
          presentation: this.map ? bs(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var ds = qs(450);
    const os = 67.5 * Math.PI / 180;

    function Bs(ss, Ms) {
      const qs = Math.abs(ss);
      if (qs > os || Ms.trackHalfWidth <= 0) return null;
      const Ps = Ms.trackHalfWidth,
        as = Ms.screenHalfWidth / (Ms.tanHalfFovX * Math.max(.5, Math.cos(Ms.pitch))),
        Ys = Math.min(Math.atan(.6 * Ps / as), .75 * os),
        bs = as * Math.tan(Ys);
      let gs;
      if (qs <= Ys) gs = as * Math.tan(qs);
      else {
        const ss = os - Ys,
          Ms = Math.max(0, as * ss / (Math.cos(Ys) ** 2 * (Ps - bs)) - 1),
          vs = (qs - Ys) / ss;
        gs = bs + (Ps - bs) * (1 + Ms) * vs / (1 + Ms * vs)
      }
      return 50 + Math.sign(ss) * gs * 50 / Ps
    }
    class Os {
      constructor(ss, Ms) {
        this.map = ss, this.visited = Ms, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Ms ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ss = this.map.getSnapshot().map;
        return !ss || ss.insideDungeon ? [] : ss.landmarks.filter((ss => ss.visited === this.visited)).map((ss => {
          var Ms, qs;
          return {
            id: `landmark:${ss.id}`,
            position: ss.position,
            icon: null !== (Ms = ss.icon) && void 0 !== Ms ? Ms : "unknown",
            nameKey: null !== (qs = ss.nameKey) && void 0 !== qs ? qs : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class is {
      constructor(ss, Ms, qs, Ps) {
        this.map = ss, this.kind = Ms, this.position = qs, this.alive = Ps, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Ms, this.range = "enemy" === Ms ? 48 : 64, this.limit = 12
      }
      wG(ss) {
        if ("enemy" !== this.kind || this.alive(ss.ss)) return this.position(ss.ss)
      }
      getPoints() {
        const ss = [];
        for (const Ps of this.map.getEntities()) {
          if (Ps.kind !== this.kind || "enemy" === this.kind && !this.alive(Ps.compassEntityId)) continue;
          const as = this.position(Ps.compassEntityId);
          var Ms, qs;
          if (as) ss.push({
            id: `${this.kind}:${Ps.compassEntityId}`,
            ss: Ps.compassEntityId,
            kind: this.kind,
            icon: null !== (Ms = Ps.icon) && void 0 !== Ms ? Ms : Ps.npcSkin ? `npc_${Ps.npcSkin}` : this.kind,
            displayName: Ps.displayName,
            position: as,
            nameKey: null !== (qs = Ps.nameKey) && void 0 !== qs ? qs : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ss
      }
    }
    class Ds {
      constructor(ss) {
        this.map = ss, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ss = this.map.getSnapshot().map;
        return !ss || ss.insideDungeon ? [] : ss.portals.map((ss => {
          var Ms;
          return {
            id: "portal:" + ss.id,
            kind: "portal",
            position: ss.position,
            nameKey: null !== (Ms = ss.nameKey) && void 0 !== Ms ? Ms : "skyblockGame:compassUnvisitedZone",
            icon: ss.visited ? "dungeons" === ss.destination ? "portal_orange" : "portal" : "unknown",
            colour: ss.colour
          }
        }))
      }
    }
    class ts {
      constructor(ss) {
        this.target = ss, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const ss = this.target();
        return ss ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: ss.position,
          nameKey: ss.nameKey
        }] : []
      }
    }

    function Gs(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.position;
      const as = Ps[0] - Ms[0],
        Ys = Ps[2] - Ms[2];
      return {
        ...ss,
        position: Ps,
        offset: ds.e.computeShortestRotation(qs, (0, ds.Wb)([as, 0, Ys])),
        distance: Math.hypot(as, Ps[1] - Ms[1], Ys)
      }
    }
    let Zs;

    function Us(ss, Ms) {
      var qs;
      return (null === (qs = Zs) || void 0 === qs ? void 0 : qs.locale) !== Ms && (Zs = {
        locale: Ms,
        near: new Intl.NumberFormat(Ms, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Ms, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ss < 10 ? Zs.near : Zs.far).format(ss)
    }
    class Qs {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ss) {
        return this.providers.set(ss.id, ss), this.refreshAt = 0, () => {
          this.providers.get(ss.id) === ss && (this.providers.delete(ss.id), this.refreshAt = 0)
        }
      }
      frame(ss, Ms, qs) {
        if (qs >= this.refreshAt) {
          this.refreshAt = qs + 200, this.candidates = [];
          for (const Ms of this.providers.values()) {
            if (!Ms.enabled) continue;
            const qs = Ms.getPoints().map((Ms => {
              const qs = Ms.position;
              return {
                point: Ms,
                distance: Math.hypot(qs[0] - ss[0], qs[1] - ss[1], qs[2] - ss[2])
              }
            })).filter((ss => ss.distance <= Ms.range)).sort(((ss, Ms) => ss.distance - Ms.distance)).slice(0, Ms.limit);
            for (const {
                point: ss
              }
              of qs) this.candidates.push({
              provider: Ms,
              point: ss
            })
          }
        }
        const Ps = [];
        for (const {
            point: as,
            provider: Ys
          }
          of this.candidates) {
          if (!Ys.enabled) continue;
          const qs = Ys.wG ? Ys.wG(as) : as.position;
          if (qs) {
            const Ys = Gs(as, ss, Ms, qs);
            Math.abs(Ys.offset) <= os && Ps.push(Ys)
          }
        }
        return Ps
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Ws = qs(3844),
      Es = qs(60);
    const cs = [{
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
      Ss = cs.length;

    function ps(ss) {
      return ss >= Ss ? 1 : ss + 1
    }
    const Hs = "skyblockQuests",
      Ks = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      ns = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Is(ss) {
      let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const qs = Math.max(0, Math.floor(ss)),
        Ps = Math.floor(qs % 1e3 / 100),
        as = Math.floor(qs / 1e3),
        Ys = as % 60,
        bs = Math.floor(as / 60),
        gs = bs % 60,
        vs = Math.floor(bs / 60),
        Fs = ss => ss < 10 ? `0${ss}` : String(ss),
        zs = Ms ? `.${Ps}` : "";
      return vs > 0 ? `${vs}:${Fs(gs)}:${Fs(Ys)}${zs}` : `${gs}:${Fs(Ys)}${zs}`
    }
    const ks = "skyblockDevQuests",
      xs = "none",
      Ls = {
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
      Ts = "Compressed Messy Stone",
      ls = {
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
      As = ["Stone", "Diorite", "Andesite", "Granite"],
      fs = new Set(As),
      Rs = (Object.keys(ls), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const ys = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Cs(ss, Ms) {
      const qs = Math.floor(5 * ss / (2 * Ms + 1));
      return Math.min(4, Math.max(0, qs))
    }
    var es = qs(789);
    var hs = qs(39106);
    var Ns = qs(3841),
      us = qs(28),
      Vs = qs(10842);
    const ws = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      rs = 1e3;

    function ms(ss) {
      return Math.max(0, ss)
    }

    function sM(ss) {
      return 1 + .01 * ms(ss)
    }

    function MM(ss) {
      return 1 + .005 * ms(ss)
    }

    function qM(ss) {
      return 1 + .005 * ms(ss)
    }

    function PM(ss) {
      return .01 * ms(ss)
    }

    function aM(ss) {
      return 150 / (150 + ms(ss))
    }

    function YM(ss) {
      return 1 + .002 * ms(ss)
    }

    function bM(ss) {
      return Math.round(10 * ss) / 10
    }

    function gM(ss, Ms) {
      switch (ss) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: bM(100 * (MM(Ms) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: bM(100 * (sM(Ms) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: bM(100 * (qM(Ms) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: bM(100 * PM(Ms))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: bM(100 * (1 - aM(Ms)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: bM(100 * (YM(Ms) - 1))
          }
      }
    }

    function vM(ss) {
      return "farming" === ss ? 200 : 100
    }

    function FM(ss, Ms) {
      if (!Number.isSafeInteger(ss) || ss < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const qs = vM(Ms),
        Ps = ss => function(ss, Ms) {
          return vM(ss) * Ms * (Ms + 1) / 2
        }(Ms, ss);
      let as = Math.min(rs, Math.floor((Math.sqrt(8 * ss / qs + 1) - 1) / 2));
      return as < rs && Ps(as + 1) <= ss ? as++ : Ps(as) > ss && as--, {
        totalXp: ss,
        level: as,
        xpIntoLevel: ss - Ps(as),
        xpForNextLevel: as === rs ? null : qs * (as + 1)
      }
    }
    const zM = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function XM(ss) {
      return zM.has(ss)
    }
    const dM = new Set(ds.Db);

    function oM(ss) {
      return dM.has(ss)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const BM = {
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
      OM = {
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
      JM = {
        ...OM,
        ...Object.fromEntries(Object.entries(Rs).map((ss => {
          let [Ms, qs] = ss;
          return [Ms, 9 * OM[qs]]
        })))
      },
      iM = {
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
      DM = {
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
    const tM = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      GM = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function ZM(ss) {
      return `rgb(${GM[ss].join(", ")})`
    }

    function UM(ss, Ms, qs) {
      if (!qs) return ss(Ms);
      const Ps = {};
      for (const [as, Ys] of Object.entries(qs)) Ps[as] = "string" === typeof Ys ? Ys : ss(Ys.translationKey);
      return ss(Ms, Ps)
    }
    class QM {
      constructor(ss, Ms) {
        this.now = ss, this.getJournal = Ms, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.fb = !1, this.onShown = () => {}
      }
      enqueue(ss) {
        const Ms = WM(ss);
        if (Ms) this.pending.push(ss);
        else {
          const Ms = this.pending.findIndex(WM);
          this.pending.splice(-1 === Ms ? this.pending.length : Ms, 0, ss)
        }
        return (null === this.current || null !== this.followUp && !Ms) && (this.advance(), !0)
      }
      setHeld(ss) {
        return this.fb = ss, !ss && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      iX() {
        const ss = this.getJournal(),
          Ms = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Ms ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Ms || void 0 === Ms ? void 0 : Ms.kind) && ss && ss.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Ms || void 0 === Ms ? void 0 : Ms.kind)) {
          const ss = this.findFollowUp(this.current);
          if ("step" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || ss.questId !== Ms.questId || ss.step.id !== Ms.step.id) return this.showFollowUp(ss, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ss, Ms, qs) {
        var Ps, as, Ys, bs;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ss, qs);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ss);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ss, Ms);
        const {
          questCompletionKind: gs,
          questCompletionNameKey: vs
        } = this.current, Fs = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, zs = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Xs = "step" === (null === (Ps = this.followUp) || void 0 === Ps ? void 0 : Ps.kind) ? this.followUp : null, ds = "explore" === (null === (as = this.followUp) || void 0 === as ? void 0 : as.kind);
        let os;
        return os = ds ? ss("skyblockGame:questExploreTitle") : null !== Xs ? "quest" === gs ? ss("skyblockGame:questNextQuestTitle", {
          quest: ss(Xs.questNameKey)
        }) : ss("skyblockGame:questNextStepTitle") : ss("started" === gs ? "skyblockGame:questStartedTitle" : "quest" === gs ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? gs : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: os,
          name: ds ? Ms("skyblockGame:questExploreName") : null !== Xs ? UM(Ms, Xs.step.nameKey, Xs.step.nameParams) : UM(Ms, vs, Fs),
          description: ds ? Ms("skyblockGame:questExploreDescription") : null === Xs ? null : UM(Ms, Xs.step.descriptionKey, Xs.step.descriptionParams),
          reward: null === this.followUp && zs > 0 ? Ms("skyblockGame:questCoinRewardSuffix", {
            amount: zs.toLocaleString(qs)
          }) : null,
          iconItem: null !== (Ys = null === Xs || void 0 === Xs ? void 0 : Xs.step.questIconItem) && void 0 !== Ys ? Ys : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Xs && (null === (bs = this.getJournal()) || void 0 === bs ? void 0 : bs.trackedQuestId) === Xs.questId ? Xs.step.nameKey : null
        }
      }
      getSkillLevelView(ss, Ms, qs) {
        let {
          skill: Ps,
          beforeLevel: as,
          level: Ys
        } = ss;
        const bs = gM(Ps, as),
          gs = gM(Ps, Ys);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Ms(`skyblockGame:${Ps}`),
          name: Ms("skyblockGame:skillLevelUp", {
            to: Ys.toLocaleString(qs)
          }),
          description: bs.percent === gs.percent ? null : Ms(`${gs.translationKey}Change`, {
            before: bs.percent.toLocaleString(qs),
            after: gs.percent.toLocaleString(qs)
          }),
          reward: null,
          iconItem: tM[Ps],
          accent: ZM(Ps),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ss, Ms) {
        let {
          landmarkNameKey: qs
        } = ss;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Ms("skyblockGame:landmarkDiscovered"),
          name: Ms(qs),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ss, Ms, qs) {
        let {
          titleKey: Ps,
          textKey: as,
          params: Ys = {},
          nameKeys: bs = {},
          iconItem: gs = null
        } = ss;
        const vs = {
          ...Ys
        };
        for (const [Fs, zs] of Object.entries(bs)) vs[Fs] = Ms(zs);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Ms(Ps),
          name: qs(as, vs),
          description: null,
          reward: null,
          iconItem: gs,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var ss;
        if (null !== this.followUp) return 5600;
        switch (null === (ss = this.current) || void 0 === ss ? void 0 : ss.questCompletionKind) {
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
      showFollowUp(ss, Ms) {
        null === ss || this.fb ? this.advance() : (this.followUp = ss, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Ms && void 0 !== Ms ? Ms : this.shownAt + this.durationMs())
      }
      findFollowUp(ss) {
        var Ms;
        const qs = this.getJournal();
        if (!qs || this.hasPendingQuestPopup() || WM(ss)) return null;
        const Ps = "started" === ss.questCompletionKind ? qs.active.some((Ms => Ms.id === ss.questCompletionQuestId)) : "quest" === ss.questCompletionKind ? qs.completed.some((Ms => Ms.id === ss.questCompletionQuestId)) : [...qs.active, ...qs.completed].some((Ms => Ms.id === ss.questCompletionQuestId && Ms.subquests.some((Ms => Ms.id === ss.questCompletionStepId && "completed" === Ms.status))));
        if (!Ps) return null;
        if ("quest" === ss.questCompletionKind && 0 === qs.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const as = qs.active.find((ss => ss.id === qs.trackedQuestId)),
          Ys = null !== (Ms = null === as || void 0 === as ? void 0 : as.subquests.find((ss => "ready" === ss.status))) && void 0 !== Ms ? Ms : null === as || void 0 === as ? void 0 : as.subquests.find((ss => "active" === ss.status));
        return Ys ? {
          kind: "step",
          questId: as.id,
          questNameKey: as.nameKey,
          step: Ys
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ss => !WM(ss)))
      }
      advance() {
        var ss;
        this.current = this.fb ? null : null !== (ss = this.pending.shift()) && void 0 !== ss ? ss : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function WM(ss) {
      return EM(ss.questCompletionKind)
    }

    function EM(ss) {
      return "skillLevel" === ss || "landmark" === ss || "npcNote" === ss
    }
    var cM = qs(41594),
      SM = qs(41597),
      pM = qs(41568),
      HM = qs(3388);
    const KM = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function nM(ss) {
      const Ms = new HM.k(ss);
      return {
        radius: 45,
        squareness: 3,
        wobbles: KM.map((ss => {
          let {
            lobes: qs,
            amount: Ps
          } = ss;
          return {
            lobes: qs[Math.floor(Ms.next() * qs.length)],
            amount: Ps[0] + Ms.next() * (Ps[1] - Ps[0]),
            phase: 2 * Ms.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function IM(ss) {
      let {
        radius: Ms,
        squareness: qs,
        wobbles: Ps,
        samples: as
      } = ss;
      const Ys = [];
      for (let bs = 0; bs < as; bs++) {
        const ss = 2 * Math.PI * bs / as,
          gs = Math.cos(ss),
          vs = Math.sin(ss),
          Fs = Ms * (Math.abs(gs) ** qs + Math.abs(vs) ** qs) ** (-1 / qs) * Ps.reduce(((Ms, qs) => {
            let {
              lobes: Ps,
              amount: as,
              phase: Ys
            } = qs;
            return Ms + as * Math.sin(Ps * ss + Ys)
          }), 1);
        Ys.push(`${(50+Fs*gs).toFixed(2)} ${(50+Fs*vs).toFixed(2)}`)
      }
      return `M${Ys.join("L")}Z`
    }
    var kM = qs(4925);
    const xM = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class LM {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.kB = !1, this.mountCompass = ss => {
          var Ms;
          if (null === (Ms = this.stopLayout) || void 0 === Ms || Ms.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ss || this.kB) return;
          const qs = ss.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ss,
            track: qs,
            label: ss.querySelector(".SkyblockCompassLabel")
          }, qs.replaceChildren();
          for (let as = 0; as < 4; as++) {
            const ss = document.createElement("span");
            ss.className = "SkyblockCompassCardinal", qs.appendChild(ss), this.cardinals.push(ss)
          }
          const Ps = (0, pM.e)(xM, [ss], this.layout);
          this.stopLayout = () => {
            Ps(), qs.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ss => {
          this.terrain = this.kB ? null : ss, this.render(this.frame)
        }, this.mountMinimapSearchArea = ss => {
          this.mountSearchArea("minimap", ss)
        }, this.mountMapSearchArea = ss => {
          this.mountSearchArea("map", ss)
        }, this.mountPlayer = ss => {
          this.player = this.kB ? null : ss, this.render(this.frame)
        }, this.mountWaypoint = ss => {
          var Ms, qs;
          if (null === (Ms = this.stopWaypoint) || void 0 === Ms || Ms.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ss || this.kB) return;
          const Ps = ss.querySelector(".SkyblockQuestWaypointMarker");
          Ps.replaceChildren((0, SM.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ss,
            marker: Ps,
            clip: ss.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ss.querySelector(".SkyblockQuestWaypointText"),
            label: ss.querySelector(".SkyblockQuestWaypointLabel"),
            distance: ss.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ss.querySelector(".SkyblockQuestWaypointHint")
          };
          const as = () => {
              this.waypointMarkerSize = {
                width: Ps.offsetWidth,
                height: Ps.offsetHeight
              }, this.waypointInset = {
                x: Ps.offsetWidth / 2 + 8,
                top: Ps.offsetHeight + 8,
                bottom: 8
              }
            },
            Ys = new ResizeObserver((() => {
              as(), this.render(this.frame)
            }));
          Ys.observe(Ps, {
            box: "border-box"
          });
          const bs = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", bs), null === (qs = window.visualViewport) || void 0 === qs || qs.addEventListener("resize", bs), this.stopWaypoint = () => {
            var ss;
            Ys.disconnect(), window.removeEventListener("resize", bs), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", bs)
          }, bs(), as(), this.render(this.frame)
        }, this.mountWaypointOrigin = ss => {
          var Ms;
          if (null === (Ms = this.stopWaypointOrigin) || void 0 === Ms || Ms.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ss && !this.kB ? Number(ss.dataset.notificationToken) : null, ss && !this.kB && !(0, kM.d)()) {
            const Ms = {
              nameKey: ss.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Ms;
            const qs = () => {
                const qs = ss.getBoundingClientRect();
                Ms.x = (qs.left + qs.width / 2) / window.innerWidth * 100, Ms.y = (qs.top + qs.height / 2) / window.innerHeight * 100
              },
              Ps = new ResizeObserver(qs);
            Ps.observe(ss.parentElement), Ps.observe(ss), window.addEventListener("resize", qs), this.stopWaypointOrigin = () => {
              Ps.disconnect(), window.removeEventListener("resize", qs)
            }, qs()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ss = this.compass.root,
            Ms = getComputedStyle(ss),
            qs = getComputedStyle(document.documentElement),
            Ps = parseFloat(qs.fontSize),
            as = parseFloat(Ms.getPropertyValue("--compass-icon-size")) * Ps,
            Ys = "1" === Ms.getPropertyValue("--compass-fit-top").trim(),
            bs = Ys ? 1 : 8,
            gs = Array.from(document.querySelectorAll(xM), (ss => {
              var Ms;
              return (null !== (Ms = ss.querySelector(".MiddleTextTop")) && void 0 !== Ms ? Ms : ss).getBoundingClientRect()
            })).filter((ss => ss.width > 0 && ss.height > 0));
          let vs = (parseFloat(qs.getPropertyValue("--notchTop")) || 0) + bs,
            Fs = "";
          if (Ys) {
            const Ms = window.innerWidth / 2,
              qs = ss.getBoundingClientRect().height,
              Ys = [vs, ...gs.map((ss => Math.max(vs, ss.bottom + bs)))].sort(((ss, Ms) => ss - Ms));
            for (const ss of Ys) {
              let Ys = Ms - 8;
              for (const Ps of gs) Ps.bottom + bs <= ss || Ps.top >= ss + qs + bs || (Ys = Math.min(Ys, Ps.right <= Ms ? Ms - Ps.right - 8 : Ps.left - Ms - 8));
              const zs = 2 * Ys - as;
              if (zs >= 16 * Ps) {
                Fs = `${zs}px`, vs = ss;
                break
              }
            }
          }
          ss.style.maxWidth !== Fs && (ss.style.maxWidth = Fs);
          const zs = ss.getBoundingClientRect(),
            Xs = this.compassSize.trackHalfWidth;
          if (zs.width > 0) {
            const ss = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ss.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * as / ss.width
          }
          if (!Fs)
            for (const ds of gs) ds.right > zs.left - 8 && ds.left < zs.right + 8 && (vs = Math.max(vs, ds.bottom + bs));
          ss.style.top = `${vs}px`, this.compassSize.trackHalfWidth !== Xs && this.render(this.frame)
        }
      }
      mountSearchArea(ss, Ms) {
        this.searchAreas[ss] = this.kB ? null : Ms, this.render(this.frame)
      }
      render(ss) {
        if (this.kB) return;
        if (this.frame = ss, this.compass && (TM(this.compass.root, !ss), ss)) {
          const Ms = this.compassSize.trackHalfWidth / 50;
          ss.compass.cardinals.forEach(((ss, qs) => {
            const Ps = this.cardinals[qs];
            Ps.textContent !== ss.name && (Ps.textContent = ss.name), TM(Ps, ss.hidden), Ps.style.translate = ss.left * Ms + "px"
          }));
          const qs = new Set;
          ss.compass.markers.forEach(((Ps, as) => {
            var Ys;
            qs.add(Ps.id);
            let bs = this.markers.get(Ps.id);
            bs || (bs = document.createElement("span"), bs.className = "SkyblockCompassMarker", this.markers.set(Ps.id, bs), this.compass.track.appendChild(bs)), bs.dataset.icon !== Ps.icon && (bs.dataset.icon = Ps.icon, bs.replaceChildren((0, SM.c)(Ps.icon))), bs.style.color = null !== (Ys = Ps.colour) && void 0 !== Ys ? Ys : "", bs.style.translate = Ps.left * Ms + "px", bs.style.zIndex = String(ss.compass.markers.length - as), bs.title !== Ps.name && (bs.title = Ps.name)
          }));
          for (const [ss, Ps] of this.markers) qs.has(ss) || (Ps.remove(), this.markers.delete(ss));
          this.compass.label.textContent !== ss.compass.label && (this.compass.label.textContent = ss.compass.label)
        }
        this.terrain && (TM(this.terrain, !(null !== ss && void 0 !== ss && ss.minimap)), null !== ss && void 0 !== ss && ss.minimap && (this.terrain.style.transform = ss.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ss.minimap.iconRotation)));
        const Ms = null === ss || void 0 === ss ? void 0 : ss.searchArea;
        for (const qs of [this.searchAreas.minimap, this.searchAreas.map])
          if (qs && (TM(qs, !Ms), Ms)) {
            if (this.searchAreaPath.seed !== Ms.shapeSeed && (this.searchAreaPath = {
                seed: Ms.shapeSeed,
                d: IM(nM(Ms.shapeSeed))
              }), qs.dataset.shapeSeed !== Ms.shapeSeed) {
              qs.dataset.shapeSeed = Ms.shapeSeed;
              for (const ss of qs.querySelectorAll("path")) ss.setAttribute("d", this.searchAreaPath.d)
            }
            qs.style.left = `${Ms.left}%`, qs.style.top = `${Ms.top}%`, qs.style.width = `${Ms.width}%`, qs.style.height = `${Ms.height}%`
          } if (this.player && (TM(this.player, !(null !== ss && void 0 !== ss && ss.player) || ss.player.hidden), null !== ss && void 0 !== ss && ss.player && (this.player.style.left = `${ss.player.left}%`, this.player.style.top = `${ss.player.top}%`, this.player.style.setProperty("--map-player-rotation", ss.player.rotation))), this.waypoint) {
          const {
            root: Ms,
            marker: qs,
            clip: Ps,
            text: as,
            label: Ys,
            distance: bs,
            hint: gs
          } = this.waypoint, vs = !(null !== ss && void 0 !== ss && ss.waypoint) || null !== ss.waypoint.popupToken && ss.waypoint.popupToken !== this.waypointOriginToken;
          TM(Ms, vs);
          let Fs = 1;
          const zs = this.waypointLaunch;
          if (!vs && zs && ss.waypoint.nameKey === zs.nameKey) {
            const ss = performance.now();
            zs.startedAt ??= ss, Fs = Math.min(1, Math.max(0, (ss - zs.startedAt - 450) / 1e3)), qs.style.opacity = String(Math.min(1, (ss - zs.startedAt) / 150)), 1 === Fs && (this.waypointLaunch = null)
          } else qs.style.opacity = "", zs && null !== zs.startedAt && (this.waypointLaunch = null);
          if (Ms.classList.toggle("Launching", Fs < 1), null !== ss && void 0 !== ss && ss.waypoint) {
            const Ms = this.waypointInset,
              vs = "quest_talk" === ss.waypoint.markerIcon ? function(ss, Ms, qs) {
                if (!ss.text || null === ss.blockHeight || 0 === ss.nearness) return ss;
                const Ps = ss.blockHeight / 100 * qs.height,
                  as = -ss.nearness * (lM * Ps + Ms.width / 2),
                  Ys = ss.nearness * (AM * Ps + Ms.height / 2);
                return {
                  ...ss,
                  text: {
                    x: ss.text.x + as / qs.width * 100,
                    y: ss.text.y + Ys / qs.height * 100
                  }
                }
              }(ss.waypoint, this.waypointMarkerSize, this.viewport) : ss.waypoint,
              Xs = (0, cM.e)(vs, Ms, this.viewport),
              ds = Fs * Fs * (3 - 2 * Fs),
              os = Fs < 1 ? zs.x + (Xs.x - zs.x) * ds : Xs.x,
              Bs = Fs < 1 ? zs.y + (Xs.y - zs.y) * ds : Xs.y;
            qs.style.translate = `${os}vw ${Bs}vh`, Ps.style.clipPath = `inset(${Ms.top}px ${Ms.x}px ${Ms.bottom}px)`, TM(as, Fs < 1 || !ss.waypoint.text), as.style.opacity = String(1 - ss.waypoint.nearness), ss.waypoint.text && (as.style.translate = `${ss.waypoint.text.x}vw ${ss.waypoint.text.y}vh`), Ys.textContent !== ss.waypoint.name && (Ys.textContent = ss.waypoint.name), this.markerIcon !== ss.waypoint.markerIcon && (this.markerIcon = ss.waypoint.markerIcon, qs.replaceChildren((0, SM.c)(this.markerIcon))), bs.textContent !== ss.waypoint.distance && (bs.textContent = ss.waypoint.distance), TM(gs, null === ss.waypoint.hint), null !== ss.waypoint.hint && gs.textContent !== ss.waypoint.hint && (gs.textContent = ss.waypoint.hint)
          }
        }
      }
      dispose() {
        var ss, Ms;
        this.mountWaypointOrigin(null), this.render(null), null === (ss = this.stopLayout) || void 0 === ss || ss.call(this), this.stopLayout = null, null === (Ms = this.stopWaypoint) || void 0 === Ms || Ms.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.kB = !0
      }
    }

    function TM(ss, Ms) {
      ss.hidden !== Ms && (ss.hidden = Ms)
    }
    const lM = .55,
      AM = .6;
    var fM = qs(41589);
    const RM = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class yM {
      constructor(ss, Ms, qs, Ps) {
        this.map = ss, this.quests = Ms, this.compass = qs, this.display = new LM, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.kB = !1, this.snapshot = null, this.texts = new Map, this.translate = Ps
      }
      setTranslator(ss, Ms) {
        this.translate = ss, this.locale = Ms, this.metresFormat = new Intl.NumberFormat(Ms), this.texts.clear()
      }
      translateCached(ss, Ms) {
        const qs = void 0 === Ms ? ss : `${ss} ${Ms}`;
        let Ps = this.texts.get(qs);
        return void 0 === Ps && (this.texts.size >= 500 && this.texts.clear(), Ps = this.translate(ss, void 0 === Ms ? void 0 : {
          distance: Ms
        }), this.texts.set(qs, Ps)), Ps
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ss, Ms, qs) {
        if (this.kB) return;
        if (!ss) return this.snapshot = null, void this.display.render(null);
        const Ps = this.map.getSnapshot().map,
          as = qs.cameraHeading,
          bs = {
            ...this.display.compassSize,
            tanHalfFovX: qs.tanHalfFovX,
            pitch: qs.cameraPitch
          },
          gs = [];
        if (Ps)
          for (const Ys of this.compass.frame(ss, as, Ms)) {
            const ss = Bs(Ys.offset, bs);
            null !== ss && gs.push({
              ...Ys,
              left: ss
            })
          }
        const vs = function(ss, Ms) {
            const qs = [],
              Ps = ss => "quest" === ss.kind ? ss.distance - 1 : ss.distance,
              as = [...ss].sort(((ss, Ms) => Ps(ss) - Ps(Ms) || ss.id.localeCompare(Ms.id)));
            for (const Ys of as) {
              let ss = !1;
              if ("quest" !== Ys.kind)
                for (const Ps of qs)
                  if (Math.abs(Ps.left - Ys.left) < Ms) {
                    ss = !0;
                    break
                  } ss || qs.push(Ys)
            }
            return qs
          }(gs, this.display.compassSpacing),
          Fs = function(ss) {
            let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              qs = null;
            for (const Ps of ss) Math.abs(Ps.offset) <= Ms && (!qs || Ps.distance < qs.distance || Ps.distance === qs.distance && Math.abs(Ps.offset) < Math.abs(qs.offset)) && (qs = Ps);
            return qs
          }(vs),
          zs = ss => {
            var Ms;
            return null !== (Ms = ss.displayName) && void 0 !== Ms ? Ms : this.translateCached(ss.nameKey)
          },
          Xs = {
            compass: {
              markers: vs.map((ss => ({
                id: ss.id,
                icon: ss.icon,
                colour: ss.colour,
                name: zs(ss),
                left: ss.left
              }))),
              cardinals: fM.e.map((ss => {
                let {
                  name: Ms,
                  bearing: qs
                } = ss;
                const Ps = Bs(ds.e.computeShortestRotation(as, qs), bs);
                return {
                  name: Ms,
                  left: null !== Ps && void 0 !== Ps ? Ps : 0,
                  hidden: null === Ps
                }
              })),
              label: Fs ? `${zs(Fs)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Us(Fs.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Ps && void 0 !== Ps && Ps.background) {
          const Ms = ss[0] - Ps.mapOrigin[0],
            qs = ss[2] - Ps.mapOrigin[2],
            {
              rotation: bs,
              transform: gs
            } = (0, Ys.d)(Ms, qs, as, Ps.background.bounds);
          Xs.minimap = {
            transform: gs,
            iconRotation: -bs + "rad"
          };
          const [vs, Fs] = (0, Ys.b)(Ms, qs, Ps.background.bounds);
          Xs.player = {
            left: vs,
            top: Fs,
            hidden: vs < 0 || Fs < 0 || vs > 100 || Fs > 100,
            rotation: -bs + "rad"
          }
        }
        const {
          waypoint: os
        } = this.quests.getSnapshot();
        if ("search" === (null === os || void 0 === os ? void 0 : os.questMarkerIcon) && null !== Ps && void 0 !== Ps && Ps.background) {
          const {
            bounds: ss
          } = Ps.background, [Ms, qs] = (0, Ys.b)(os.position[0] - Ps.mapOrigin[0], os.position[2] - Ps.mapOrigin[2], ss);
          Xs.searchArea = {
            left: Ms,
            top: qs,
            width: 6400 / (ss.mapMaxX - ss.mapMinX),
            height: 6400 / (ss.mapMaxZ - ss.mapMinZ),
            shapeSeed: os.nameKey
          }
        }
        const Os = this.quests.getNotificationSnapshot(),
          is = "completion" === (null === Os || void 0 === Os ? void 0 : Os.phase) && !EM(Os.kind);
        if (os && !is) {
          const Ms = Math.hypot(...os.position.map(((Ms, qs) => Ms - ss[qs]))),
            Ps = Math.round(Ms),
            as = "talk" === os.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Ms) / 5)) : 0,
            Ys = qs.projectWorldPosToViewport(os.position),
            bs = Ys && qs.projectWorldPosToViewport([os.position[0], os.position[1] - 1, os.position[2]]);
          Xs.waypoint = {
            ...qs.projectWorldPosToScreenPos(os.position),
            text: Ys,
            nearness: as * as * (3 - 2 * as),
            blockHeight: Ys && bs ? bs.y - Ys.y : null,
            name: this.translateCached(os.nameKey),
            nameKey: os.nameKey,
            markerIcon: os.questMarkerIcon ? RM[os.questMarkerIcon] : "quest",
            popupToken: (null === Os || void 0 === Os ? void 0 : Os.waypointNameKey) === os.nameKey ? Os.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Ps)),
            hint: "search" === os.questMarkerIcon && Math.hypot(os.position[0] - ss[0], os.position[2] - ss[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = Xs, this.display.render(Xs)
      }
      dispose() {
        this.kB = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const CM = "skyblockSkillsView";
    class eM extends Fs {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          qs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss,
          Ps = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          as = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => ss;
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Ms, this.translate = qs, this.locale = Ps, this.itemName = as, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = ss => {
          this.selected = ss, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(ss, Ms, qs) {
        this.translate = ss, Ms !== this.locale && (this.numberFormat = new Intl.NumberFormat(Ms)), this.locale = Ms, this.itemName = qs, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ss) {
        let Ms = this.skillText.get(ss);
        return Ms || (Ms = {
          label: this.translate(`skyblockGame:${ss}`),
          description: this.translate(`skyblockGame:${ss}Description`)
        }, this.skillText.set(ss, Ms)), Ms
      }
      sources(ss) {
        if ("mining" === ss || "fishing" === ss) return this.buildSources(ss);
        let Ms = this.sourceText.get(ss);
        return Ms || (Ms = this.buildSources(ss), this.sourceText.set(ss, Ms)), Ms
      }
      buildSources(ss) {
        const Ms = this.translate;
        return "exploration" === ss ? [Ms("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Ms("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ss ? [Ms("skyblockGame:logSource", {
          xp: this.number(BM["Maple Log"])
        })] : "combat" === ss ? [Ms("skyblockGame:creatureKillSource"), Ms("skyblockGame:noEnvironmentalXp")] : "farming" === ss ? [Ms("skyblockGame:cropSource", {
          xp: this.number(iM["Wheat|FreshlyGrown"])
        }), Ms("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Ms("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ss ? JM : DM).map((ss => {
          let [qs, Ps] = ss;
          return Ms("skyblockGame:itemXpSource", {
            item: this.itemName(qs),
            xp: this.number(Ps)
          })
        }))
      }
      number(ss) {
        return this.numberFormat.format(ss)
      }
      benefit(ss, Ms) {
        const qs = gM(ss, Ms);
        return this.translate(qs.translationKey, {
          bonus: this.number(qs.percent)
        })
      }
      BX(ss) {
        if (!this.kB) {
          if ("snapshot" === ss.kind) this.progress = ss.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ss.kind && this.progress) {
            const {
              award: Ms
            } = ss;
            this.progress = {
              ...this.progress,
              [Ms.skill]: Ms.after
            };
            for (const [ss, Ps] of this.pending) Ps.skill === Ms.skill && this.pending.delete(ss);
            const qs = Ms.after.level > Ms.before.level;
            this.recordGain(Ms.skill, Ms.amount, qs ? ++this.nextLevelUpToken : null), qs && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Ms.skill,
              beforeLevel: Ms.before.level,
              level: Ms.after.level
            })
          } else {
            if ("rejectBlock" === ss.kind) return void this.rejectBlock(ss.position);
            if ("open" === ss.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ss, Ms, qs) {
        if (!this.progress || this.kB || qs) return;
        const Ps = function(ss, Ms) {
          const qs = ss.split("|")[0];
          return "Air" === Ms || Ms === `Barkless ${ss}` ? Object.hasOwn(BM, qs) ? {
            skill: "foraging",
            amount: BM[qs]
          } : "Air" !== Ms ? null : Object.hasOwn(JM, ss) ? {
            skill: "mining",
            amount: JM[ss]
          } : XM(ss) ? {
            skill: "farming",
            amount: 10
          } : oM(ss) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(iM, ss) ? {
            skill: "farming",
            amount: iM[ss]
          } : Object.hasOwn(ls, ss) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Ms, "Air");
        if (!Ps) return;
        const as = ss.join(",");
        if (this.pending.has(as)) return;
        const Ys = this.predictedProgress(Ps.skill).totalXp + Ps.amount;
        Number.isSafeInteger(Ys) && (this.pending.set(as, {
          ...Ps,
          expires: this.now() + 2e3
        }), this.recordGain(Ps.skill, 0), this.emit())
      }
      rejectBlock(ss) {
        this.pending.delete(ss.join(",")) && this.emit()
      }
      iX() {
        if (this.kB) return;
        let ss = !1;
        for (const [Ms, qs] of this.pending) qs.expires <= this.now() && (this.pending.delete(Ms), ss = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ss = !0), ss && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ss, Ms) {
        var qs, Ps;
        let as = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Ys = (null === (qs = this.recent) || void 0 === qs ? void 0 : qs.skill) === ss && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          bs = (null === (Ps = this.recent) || void 0 === Ps ? void 0 : Ps.skill) === ss && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ss,
          confirmed: Ys + Ms,
          expires: this.now() + 3e3,
          levelUpToken: null !== as && void 0 !== as ? as : bs
        }
      }
      pendingXp(ss) {
        let Ms = 0;
        for (const qs of this.pending.values()) qs.skill === ss && (Ms += qs.amount);
        return Ms
      }
      predictedProgress(ss) {
        const Ms = this.progress[ss],
          qs = this.pendingXp(ss);
        return qs ? FM(Ms.totalXp + qs, ss) : Ms
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ss, Ms, qs;
        const Ps = this.progress ? ws.map((ss => {
            const Ms = this.predictedProgress(ss);
            return {
              ...this.text(ss),
              icon: tM[ss],
              benefit: this.benefit(ss, Ms.level),
              sources: this.sources(ss),
              id: ss,
              selected: ss === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Ms.level)
              }),
              xp: null === Ms.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Ms.xpIntoLevel),
                target: this.number(Ms.xpForNextLevel)
              }),
              percent: null === Ms.xpForNextLevel ? 100 : Math.min(100, Ms.xpIntoLevel / Ms.xpForNextLevel * 100)
            }
          })) : [],
          as = Ps.find((ss => {
            var Ms;
            return ss.id === (null === (Ms = this.recent) || void 0 === Ms ? void 0 : Ms.skill)
          })),
          Ys = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Ps,
          detail: null !== (ss = Ps.find((ss => ss.selected))) && void 0 !== ss ? ss : null,
          overallLevel: this.progress ? ws.reduce(((ss, Ms) => ss + this.predictedProgress(Ms).level), 0) : null,
          hud: as && Ys > 0 ? {
            skill: as,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Ys)
            }),
            levelUpToken: null !== (Ms = null === (qs = this.recent) || void 0 === qs ? void 0 : qs.levelUpToken) && void 0 !== Ms ? Ms : null,
            colour: ZM(as.id)
          } : null
        }
      }
    }
    const hM = Math.max(1600, 600, 950) + 400,
      NM = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      uM = "skyblockQuestsView",
      VM = "skyblockQuestNotificationView";
    class wM extends Fs {
      constructor(ss, Ms, qs) {
        let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ss, as, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Ms, this.translate = qs, this.now = Ys, this.locale = bs, this.publishNotification = gs, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ss, Ms;
          this.selected = null !== (ss = null === (Ms = this.authoritative) || void 0 === Ms ? void 0 : Ms.trackedQuestId) && void 0 !== ss ? ss : null, this.show()
        }, this.select = ss => {
          this.selected = ss, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ss = this.snapshot.detail;
          !this.kB && null !== ss && void 0 !== ss && ss.canTrack && (this.trackReplyDeadline = this.now() + Ps.b, this.requestTracking(ss.id), this.emit())
        }, this.viewDialogue = () => {
          const ss = this.snapshot.detail;
          var Ms;
          ss && (null === (Ms = this.onViewDialogue) || void 0 === Ms || Ms.call(this, ss.id))
        }, this.notifications = new QM(Ys, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.authoritative) || void 0 === Ms ? void 0 : Ms.trackedQuestId) && void 0 !== ss ? ss : null
      }
      notify(ss) {
        !this.kB && this.notifications.enqueue(ss) && this.emitNotification()
      }
      setNotificationsHeld(ss) {
        (this.notifications.setHeld(ss) || ss) && this.emitNotification()
      }
      iX() {
        var ss, Ms;
        if (this.kB) return;
        this.notifications.iX() && this.emitNotification();
        let qs = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, qs = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, qs = !0);
        const Ps = rM(this.authoritative);
        null !== Ps && void 0 !== Ps && null !== (ss = Ps.questClock) && void 0 !== ss && ss.running && this.clockText(Ps) !== (null === (Ms = this.snapshot.tracked) || void 0 === Ms ? void 0 : Ms.clock) && (qs = !0), qs && this.emit()
      }
      setTranslator(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ss, this.locale = Ms, this.emitNotification(), this.emit()
      }
      BX(ss) {
        if (!this.kB)
          if ("completion" === ss.kind) this.notify(ss.questCompletion);
          else if ("landmark" === ss.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ss.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ss.kind) {
          var Ms, qs, Ps;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ss.npcNoteTitleKey,
            textKey: ss.npcNoteTextKey,
            params: null !== (Ms = ss.npcNoteParams) && void 0 !== Ms ? Ms : {},
            nameKeys: null !== (qs = ss.npcNoteNameKeys) && void 0 !== qs ? qs : {},
            iconItem: null !== (Ps = ss.npcNoteIconItem) && void 0 !== Ps ? Ps : null
          })
        } else if ("open" === ss.kind) this.show();
        else if ("guidance" === ss.kind) this.waypoint = ss.waypoint, this.compassTarget = ss.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ss.kind) {
          this.authoritative = ss.snapshot, this.notifications.iX() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const Ms = this.trackedStepPulse;
          this.updateTrackedStepPulse(ss.snapshot), this.emit(), this.trackedStepPulse > Ms && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.kB || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ss;
        return null !== (ss = this.translateWithIcons) && void 0 !== ss ? ss : this.translate
      }
      clockText(ss) {
        const Ms = ss.questClock;
        if (!Ms) return null;
        const qs = Ms.elapsedMs + (Ms.running ? this.now() - this.receivedAt : 0);
        return void 0 === Ms.countdownFromMs ? Is(qs, !1) : Is(1e3 * Math.ceil(Math.max(0, Ms.countdownFromMs - qs) / 1e3), !1)
      }
      updateTrackedStepPulse(ss) {
        var Ms, qs, Ps;
        const as = rM(ss);
        if (!as) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Ys = ss => as.subquests.filter((Ms => ss(Ms.status))).map((ss => ss.id)),
          bs = Ys((ss => "completed" === ss || "skipped" === ss)),
          gs = Ys((ss => "locked" !== ss)),
          vs = (null === (Ms = this.trackedSteps) || void 0 === Ms ? void 0 : Ms.questId) === as.id && as.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (vs) {
          const ss = bs.filter((ss => !vs.finished.has(ss))),
            Ms = Ys((ss => "active" === ss || "ready" === ss)).filter((ss => !vs.unlocked.has(ss)));
          ss.length > 0 && this.trackedStepPulse++, (ss.length > 0 || Ms.length > 0) && (this.trackedChange = {
            finished: new Set(ss),
            unlocked: new Set(Ms),
            expiresAt: this.now() + hM
          })
        } else {
          var Fs;
          this.trackedStepPulse = (null === (Fs = this.trackedSteps) || void 0 === Fs ? void 0 : Fs.questId) === as.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: as.id,
          progress: as.progress,
          finished: new Set([...null !== (qs = null === vs || void 0 === vs ? void 0 : vs.finished) && void 0 !== qs ? qs : [], ...bs]),
          unlocked: new Set([...null !== (Ps = null === vs || void 0 === vs ? void 0 : vs.unlocked) && void 0 !== Ps ? Ps : [], ...gs])
        }
      }
      entry(ss, Ms) {
        var qs, Ps;
        const as = ss.id === (null === (qs = this.authoritative) || void 0 === qs ? void 0 : qs.trackedQuestId),
          Ys = null !== this.trackReplyDeadline,
          bs = this.questTextTranslator(),
          gs = ss.subquests.map((Ms => {
            var qs, Ps, Ys, gs, vs, Fs;
            const zs = null !== (qs = Ms.handInNpcName) && void 0 !== qs ? qs : ss.giverName,
              Xs = this.translate("skyblockGame:progress", {
                current: Ms.progress.toLocaleString(this.locale),
                target: Ms.target.toLocaleString(this.locale)
              }),
              ds = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: zs ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Ms.status],
              os = "active" === Ms.status || "ready" === Ms.status;
            return {
              id: Ms.id,
              name: UM(bs, Ms.nameKey, Ms.nameParams),
              description: UM(bs, Ms.descriptionKey, Ms.descriptionParams),
              progress: Xs,
              status: Ms.status,
              statusLabel: ds ? this.translate(ds, {
                npc: zs
              }) : Xs,
              iconItem: os && null !== (Ps = Ms.questIconItem) && void 0 !== Ps ? Ps : null,
              barPercent: "active" === Ms.status && Ms.showsProgressBar ? Math.min(100, 100 * Ms.progress / Ms.target) : null,
              justFinished: as && null !== (Ys = null === (gs = this.trackedChange) || void 0 === gs ? void 0 : gs.finished.has(Ms.id)) && void 0 !== Ys && Ys,
              justUnlocked: as && null !== (vs = null === (Fs = this.trackedChange) || void 0 === Fs ? void 0 : Fs.unlocked.has(Ms.id)) && void 0 !== vs && vs
            }
          }));
        return {
          id: ss.id,
          name: UM(bs, ss.nameKey, ss.nameParams),
          description: UM(bs, ss.descriptionKey, ss.descriptionParams),
          progress: Ms ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ss.progress.toLocaleString(this.locale),
            target: ss.target.toLocaleString(this.locale)
          }),
          completed: Ms,
          tracked: as,
          selected: ss.id === this.selected,
          canTrack: !Ms && !as && !Ys,
          trackLabel: this.translate(as ? "skyblockGame:trackingQuest" : Ys ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ss.id,
          subquests: gs,
          focusStep: null !== (Ps = gs.find((ss => null !== ss.barPercent))) && void 0 !== Ps ? Ps : null,
          clock: this.clockText(ss)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs;
        const zs = [...null !== (ss = null === (Ms = this.authoritative) || void 0 === Ms ? void 0 : Ms.active) && void 0 !== ss ? ss : [], ...null !== (qs = null === (Ps = this.authoritative) || void 0 === Ps ? void 0 : Ps.completed) && void 0 !== qs ? qs : []];
        var Xs, ds, os, Bs;
        zs.some((ss => ss.id === this.selected)) || (this.selected = null !== (Xs = null !== (ds = null === (os = this.authoritative) || void 0 === os ? void 0 : os.trackedQuestId) && void 0 !== ds ? ds : null === (Bs = zs[0]) || void 0 === Bs ? void 0 : Bs.id) && void 0 !== Xs ? Xs : null);
        const Os = null !== (as = null === (Ys = this.authoritative) || void 0 === Ys ? void 0 : Ys.active.map((ss => this.entry(ss, !1)))) && void 0 !== as ? as : [];
        Os.sort(((ss, Ms) => Number(Ms.tracked) - Number(ss.tracked)));
        const is = null !== (bs = null === (gs = this.authoritative) || void 0 === gs ? void 0 : gs.completed.map((ss => this.entry(ss, !0)))) && void 0 !== bs ? bs : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Os,
          completed: is,
          completedExpanded: this.completedExpanded,
          detail: null !== (vs = [...Os, ...is].find((ss => ss.selected))) && void 0 !== vs ? vs : null,
          tracked: null !== (Fs = Os.find((ss => ss.tracked))) && void 0 !== Fs ? Fs : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function rM(ss) {
      var Ms;
      return null !== (Ms = null === ss || void 0 === ss ? void 0 : ss.active.find((Ms => Ms.id === ss.trackedQuestId))) && void 0 !== Ms ? Ms : null
    }
    const jM = "skyblockDungeonsView";
    class mM extends Fs {
      constructor(ss, Ms) {
        let qs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Ms, this.locale = qs, this.requestEnter = Ps, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = ss => {
          this.selected = ss, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const ss = this.pickerEntry(),
            Ms = null === ss || void 0 === ss ? void 0 : ss.difficulties[this.pageIndex];
          void 0 !== Ms && null !== Ms.unlockedBoss && (this.close(), this.requestEnter(ss.id, Ms.difficulty))
        }
      }
      setTranslator(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ss, this.locale = Ms, this.emit()
      }
      BX(ss) {
        var Ms, qs;
        if (!this.kB) return "open" === ss.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ss.kind ? "snapshot" === ss.kind && (this.authoritative = ss.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Ms = null === (qs = this.pickerEntry()) || void 0 === qs ? void 0 : qs.difficulties.length) && void 0 !== Ms ? Ms : 1) - 1)), null === ss.snapshot && this.open ? this.close() : this.emit()) : this.choose(ss.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ss) {
        var Ms;
        const qs = null === (Ms = this.authoritative) || void 0 === Ms ? void 0 : Ms.dungeons.find((Ms => Ms.id === ss));
        void 0 !== qs ? this.open && this.pickerDungeonId === ss || (this.pickerDungeonId = ss, this.pageIndex = Math.max(0, qs.difficulties.findLastIndex((ss => null !== ss.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ss}`)
      }
      turnTo(ss) {
        var Ms, qs;
        const Ps = null !== (Ms = null === (qs = this.pickerEntry()) || void 0 === qs ? void 0 : qs.difficulties.length) && void 0 !== Ms ? Ms : 0;
        ss < 0 || ss >= Ps || ss === this.pageIndex || (this.pageIndex = ss, this.emit())
      }
      pickerEntry() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.authoritative) || void 0 === Ms ? void 0 : Ms.dungeons.find((ss => ss.id === this.pickerDungeonId))) && void 0 !== ss ? ss : null
      }
      difficulty(ss) {
        const Ms = ss.completions > 0,
          qs = null === ss.bestMs ? null : Is(ss.bestMs);
        return {
          difficulty: ss.difficulty,
          label: this.translate(Ks[ss.difficulty]),
          colour: ns[ss.difficulty],
          beaten: Ms,
          bestTime: qs,
          completions: ss.completions,
          summary: Ms ? [null === qs ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: qs
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ss.completions.toLocaleString(this.locale)
          })].filter((ss => null !== ss)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ss) {
        const Ms = ss.difficulties.map((ss => this.difficulty(ss))),
          qs = Ms.filter((ss => ss.beaten)).length;
        return {
          id: ss.id,
          name: this.translate(ss.nameKey),
          selected: ss.id === this.selected,
          beatenSummary: `${qs} / ${Ms.length}`,
          difficulties: Ms
        }
      }
      picker() {
        const ss = this.pickerEntry();
        if (null === ss || 0 === ss.difficulties.length) return null;
        const Ms = ss.difficulties.map(((Ms, qs) => {
          var Ps, as, Ys, bs;
          const gs = Ms.unlockedBoss,
            vs = null === gs ? this.lockedHint(ss, qs) : null;
          return {
            ...this.difficulty(Ms),
            unlocked: null !== gs,
            bossName: null === gs ? null : this.translate(gs.bossNameKey),
            bossMobType: null !== (Ps = null === gs || void 0 === gs ? void 0 : gs.bossMobType) && void 0 !== Ps ? Ps : null,
            bossMobVariation: null !== (as = null === gs || void 0 === gs ? void 0 : gs.bossMobVariation) && void 0 !== as ? as : null,
            lockedHint: null !== (Ys = null === vs || void 0 === vs ? void 0 : vs.text) && void 0 !== Ys ? Ys : null,
            lockedHintHighlight: null !== (bs = null === vs || void 0 === vs ? void 0 : vs.highlight) && void 0 !== bs ? bs : null,
            current: qs === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ss.nameKey),
          pages: Ms,
          page: Ms[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Ms.length - 1
        }
      }
      lockedHint(ss, Ms) {
        var qs, Ps, as;
        if (0 === Ms && "number" === typeof ss.combatLevelLock) {
          const Ms = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ss.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Ms,
            colour: ZM("combat"),
            icon: tM.combat
          })
        }
        const Ys = null !== (qs = null === (Ps = this.authoritative) || void 0 === Ps ? void 0 : Ps.dungeons) && void 0 !== qs ? qs : [],
          bs = Ms > 0 ? ss : null !== (as = Ys[Ys.indexOf(ss) - 1]) && void 0 !== as ? as : null,
          gs = Ms > 0 ? ss.difficulties[Ms - 1] : null === bs || void 0 === bs ? void 0 : bs.difficulties[0];
        if (null === bs || void 0 === gs) return null;
        const vs = this.translate(bs.nameKey);
        if (null === gs.unlockedBoss) return bs === ss ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, gs.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: vs
        }, gs.difficulty);
        const Fs = this.translate(gs.unlockedBoss.bossNameKey);
        return bs === ss ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Fs
        }, gs.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Fs,
            dungeon: vs
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ss, Ms, qs) {
        return this.hintHighlighting(ss, Ms, "difficulty", {
          name: this.translate(Ks[qs]),
          colour: ns[qs],
          icon: null
        })
      }
      hintHighlighting(ss, Ms, qs, Ps) {
        let {
          name: as,
          colour: Ys,
          icon: bs
        } = Ps;
        const gs = this.translate(ss, {
          ...Ms,
          [qs]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ss, {
            ...Ms,
            [qs]: as
          }),
          highlight: 2 === gs.length ? {
            before: gs[0],
            name: as,
            after: gs[1],
            colour: Ys,
            icon: bs
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ss, Ms, qs;
        const Ps = null !== (ss = null === (Ms = this.authoritative) || void 0 === Ms ? void 0 : Ms.dungeons) && void 0 !== ss ? ss : [];
        var as, Ys;
        Ps.some((ss => ss.id === this.selected)) || (this.selected = null !== (as = null === (Ys = Ps[0]) || void 0 === Ys ? void 0 : Ys.id) && void 0 !== as ? as : null);
        const bs = Ps.map((ss => this.entry(ss)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: bs,
          detail: null !== (qs = bs.find((ss => ss.selected))) && void 0 !== qs ? qs : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const sq = ["mining", "farming", "foraging", "fishing", "combat"],
      Mq = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      qq = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function Pq() {
      for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
      return Ms.map(((ss, Ms) => ({
        amount: ss,
        coins: Mq[Ms],
        xp: qq[Ms]
      })))
    }
    const aq = Pq(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Yq = Pq(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      bq = Pq(50, 100, 250, 500, 1e3, 2500, 5e3),
      gq = Pq(25, 50, 100, 250, 500, 1e3),
      vq = Pq(10, 25, 50, 100, 250, 500, 1e3),
      Fq = Pq(1, 5, 10, 25, 50);

    function zq(ss, Ms) {
      return {
        id: ss,
        category: "fishing",
        item: Ms,
        drops: [Ms],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vq
      }
    }
    const Xq = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Yq
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: bq
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: bq
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: gq
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: gq
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Yq
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: aq
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: aq
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: aq
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: bq
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Yq
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Yq
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Yq
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: bq
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: bq
      }, zq("wheatfish", "Wheatfish"), zq("darter", "Darter"), zq("sunset_minnow", "Sunset Minnow"), zq("root_flounder", "Root Flounder"), zq("greenfin_loach", "Greenfin Loach"), zq("red_strongfish", "Red Strongfish"), zq("green_strongfish", "Green Strongfish"), zq("boomerang_fish", "Boomerang Fish"), zq("seahorse", "Seahorse"), zq("spined_stickleback", "Spined Stickleback"), zq("moon_strongfish", "Moon Strongfish"), zq("boulder_bass", "Boulder Bass"), zq("grass_snapper", "Grass Snapper"), zq("crystal_wheatfish", "Crystalized Wheatfish", Fq), zq("moonstone_pupfish", "Moonstone Pupfish", Fq), zq("reedglass_minnow", "Reedglass Minnow"), zq("mangrove_herring", "Mangrove Herring"), zq("mudline_perch", "Mudline Perch"), zq("coastal_mullet", "Coastal Mullet"), zq("reef_sardine", "Reef Sardine"), zq("root_perch", "Root Perch"), zq("driftwood_catfish", "Driftwood Catfish"), zq("aether_minnow", "Aether Minnow"), zq("needlefish", "Tri-Pointed Needlefish"), zq("threadfin_bream", "Threadfin Bream"), zq("mudbelly_tilapia", "Mudbelly Tilapia"), zq("rotslab_eel", "Rotslab Eel"), zq("polarflash_electron", "Polarflash Electron"), zq("mireback_carp", "Mireback Carp"), zq("blackwater_bream", "Blackwater Bream"), zq("stone_grouper", "Stone Grouper"), zq("shadeback_ray", "Shadeback Ray"), zq("glacial_silverfish", "Glacial Silverfish"), zq("hatchetfish", "Hatchetfish"), zq("moonlit_boomerang", "Moonlit Boomerang Fish"), zq("murkborne_ray", "Murkborne Ray"), zq("bamboo_catfish", "Bamboo Catfish"), zq("mossback_arapaima", "Mossback Arapaima"), zq("murk_stingray", "Murk Stingray"), zq("channel_sawfish", "Channel Sawfish"), zq("boned_sturgeon", "Boned Sturgeon"), zq("oarfish", "Oarfish"), zq("snakehead", "Snakehead", Fq), zq("eldertide_leviathan", "Eldertide Leviathan", Fq), zq("pithead", "Pithead"), zq("electric_eel", "Electric Eel"), zq("shadow_darter", "Shadow Darter"), zq("abyss_carp", "Abyss Carp"), zq("nomai_moray", "Nomai Moray"), zq("silver_dragonfish", "Silver Dragonfish"), zq("giant_moray", "Giant Moray"), zq("coelacanth", "Coelacanth", Fq), zq("frost_herring", "Frost Herring"), zq("permafrost_halibut", "Permafrost Halibut"), zq("glacial_lanternfish", "Glacial Lanternfish"), zq("frozen_grenadier", "Frozen Grenadier"), zq("blackfin_icefish", "Blackfin Icefish"), zq("moonfish", "Moonfish"), zq("alpha_strongfish", "Alpha Moon Strongfish"), zq("deep_lanternfish", "Deepwater Lanternfish", Fq), zq("pearlescent_moonfish", "Pearlescent Moonfish", Fq), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Yq
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: gq
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: gq
      }],
      dq = (new Map(Xq.map((ss => [ss.id, ss]))), new Map),
      oq = new Map;
    for (const kg of Xq) {
      for (const [ss, Ms] of Object.entries(null !== (Bq = kg.blocks) && void 0 !== Bq ? Bq : {})) {
        var Bq;
        dq.set(ss, {
          collection: kg,
          amount: Ms
        })
      }
      for (const ss of null !== (Oq = kg.drops) && void 0 !== Oq ? Oq : []) {
        var Oq;
        oq.set(ss, kg)
      }
    }

    function Jq(ss, Ms) {
      let qs = 0;
      for (; qs < ss.tiers.length && Ms >= ss.tiers[qs].amount;) qs++;
      return qs
    }
    const iq = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Dq(ss) {
      return iq[ss - 1]
    }
    const tq = "skyblockCollectionsView";
    class Gq extends Fs {
      constructor(ss, Ms) {
        let qs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => ss;
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Ms, this.locale = qs, this.itemName = Ps, this.counts = null, this.category = "mining", this.selected = Xq[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = ss => {
          this.category = ss, this.selected = this.inCategory(ss)[0].id, this.emit()
        }, this.select = ss => {
          this.selected = ss, this.emit()
        }
      }
      setTranslator(ss, Ms, qs) {
        this.translate = ss, this.locale = Ms, this.itemName = qs, this.emit()
      }
      BX(ss) {
        if (!this.kB)
          if ("collOpen" !== ss.kind) {
            (ss.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Ms, qs] of ss.collCounts) this.counts.set(Ms, qs);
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
        var ss;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const Ms = this.inCategory(this.category).map((ss => this.collectionView(ss))),
          qs = Xq.reduce(((ss, Ms) => ss + this.tierOf(Ms)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: sq.map((ss => this.categoryView(ss))),
          collections: Ms,
          detail: null !== (ss = Ms.find((ss => ss.selected))) && void 0 !== ss ? ss : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(qs)
          })
        }
      }
      categoryView(ss) {
        const Ms = this.inCategory(ss),
          qs = Ms.reduce(((ss, Ms) => ss + this.tierOf(Ms)), 0),
          Ps = Ms.reduce(((ss, Ms) => ss + Ms.tiers.length), 0);
        return {
          id: ss,
          label: this.translate(`skyblockGame:${ss}`),
          icon: tM[ss],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(qs),
            target: this.number(Ps)
          }),
          selected: ss === this.category
        }
      }
      collectionView(ss) {
        var Ms, qs;
        const Ps = null !== (Ms = this.counts.get(ss.id)) && void 0 !== Ms ? Ms : 0,
          as = Jq(ss, Ps),
          Ys = null !== (qs = ss.tiers[as]) && void 0 !== qs ? qs : null,
          bs = 0 === as ? 0 : ss.tiers[as - 1].amount;
        return {
          id: ss.id,
          name: this.itemName(ss.item),
          icon: ss.item,
          selected: ss.id === this.selected,
          locked: 0 === Ps,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Ps)
          }),
          tier: 0 === as ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(as),
          percent: null === Ys ? 100 : Math.min(100, (Ps - bs) / (Ys.amount - bs) * 100),
          progress: null === Ys ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Ps),
            target: this.number(Ys.amount)
          }),
          nextReward: null === Ys ? null : this.reward(ss, Ys.coins, Ys.xp)
        }
      }
      reward(ss, Ms, qs) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Ms),
          xp: this.number(qs),
          skill: this.translate(`skyblockGame:${ss.category}`)
        })
      }
      tierLabel(ss) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Dq(ss)
        })
      }
      tierOf(ss) {
        var Ms;
        return Jq(ss, null !== (Ms = this.counts.get(ss.id)) && void 0 !== Ms ? Ms : 0)
      }
      inCategory(ss) {
        return Xq.filter((Ms => Ms.category === ss))
      }
      number(ss) {
        return ss.toLocaleString(this.locale)
      }
    }
    const Zq = "skyblockPortalTransitView",
      Uq = "skyblockPortalArrival";
    class Qq {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.ez = ss, this.storage = Ms, this.now = qs, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      BX(ss) {
        const Ms = {
          zoneNameKey: ss.transitZoneNameKey,
          variation: ss.transitZoneVariation,
          colour: ss.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Uq, Ms), this.show("departure", Ms.zoneNameKey, Ms.colour, ss.transitDurationMs, ss.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Uq)
        }))
      }
      resumeArrival(ss) {
        const Ms = this.storage.getItem(Uq);
        this.storage.removeItem(Uq), null === Ms || Ms.variation !== ss || this.now() - Ms.departedAt > 3e4 || this.show("arrival", Ms.zoneNameKey, Ms.colour, 3200, 2e4)
      }
      finishArrival(ss) {
        var Ms;
        "arrival" === (null === (Ms = this.view) || void 0 === Ms ? void 0 : Ms.phase) && this.view.token === ss && (this.clearTimer(), this.view = null, this.ez(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ss, Ms, qs, Ps, as, Ys) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ss,
          zoneNameKey: Ms,
          colour: qs,
          durationMs: Ps
        }, this.ez(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.ez(null), null === Ys || void 0 === Ys || Ys()
        }), as)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const Wq = "skyblockDailyRewardView",
      Eq = "skyblockDailyRewardCoin";
    class cq {
      constructor(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.ez = ss, this.isBusy = Ms, this.holdQuestPopups = qs, this.onHeldCoinsChanged = Ps, this.onCoinLanded = as, this.onStarted = Ys, this.onFinished = bs, this.onItemLanded = gs, this.now = vs, this.fb = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.playing) || void 0 === Ms ? void 0 : Ms.view) && void 0 !== ss ? ss : null
      }
      getHeldCoins() {
        var ss, Ms;
        let qs = 0;
        for (const Ps of this.fb) qs += Ps.coins;
        return qs - (null !== (ss = null === (Ms = this.playing) || void 0 === Ms ? void 0 : Ms.released) && void 0 !== ss ? ss : 0)
      }
      BX(ss) {
        "dailyRewardClaimed" !== ss.kind ? (this.queue.push(ss), this.iX()) : this.fb.push({
          coins: ss.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      iX() {
        const ss = this.now();
        if (null === this.playing) return this.releaseUnshown(ss), void this.startNext(ss);
        const Ms = this.playing,
          qs = ss - Ms.startedAt,
          Ps = Ms.view.flyingCoins,
          as = function(ss, Ms) {
            let qs = 0;
            for (; qs < Ms && pq(qs, Ms) <= ss;) qs++;
            return qs
          }(qs, Ps);
        if (as !== Ms.landed) {
          for (let ss = as - Ms.landed > 2 ? as - 1 : Ms.landed; ss < as; ss++) this.onCoinLanded(ss, Ps);
          Ms.landed = as, Ms.released = Math.round(Ms.view.coins * as / Ps), this.onHeldCoinsChanged()
        }
        for (; Ms.itemsLanded < Ms.view.items.length && 2e3 + 160 * Ms.itemsLanded + 630 <= qs;) this.onItemLanded(Ms.itemsLanded), Ms.itemsLanded++;
        qs >= Ms.view.durationMs && (this.finish(), this.startNext(ss))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.fb = [], this.ez(null)
      }
      startNext(ss) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Ms = this.queue.shift();
        this.token++;
        const qs = {
          token: this.token,
          day: Ms.dailyRewardDay,
          coins: Ms.dailyRewardCoins,
          items: Ms.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Ms.dailyRewardDay === Ss ? 24 : 14
        };
        this.playing = {
          view: qs,
          startedAt: ss,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.ez(qs), this.onStarted(qs)
      }
      finish() {
        this.fb.shift(), this.playing = null, this.holdQuestPopups(!1), this.ez(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ss) {
        if (this.queue.length > 0 || 0 === this.fb.length) return;
        const Ms = this.fb.length;
        this.fb = this.fb.filter((Ms => ss - Ms.receivedAt < 6e4)), this.fb.length !== Ms && this.onHeldCoinsChanged()
      }
    }

    function Sq(ss, Ms) {
      return 450 + 715 * ss / (Ms - 1)
    }

    function pq(ss, Ms) {
      return Sq(ss, Ms) + 650
    }
    const Hq = "skyblockMailboxView";
    class Kq {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.ez = ss, this.isBusy = Ms, this.onStarted = qs, this.now = Ps, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ss => ss
      }
      getSnapshot() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.playing) || void 0 === Ms ? void 0 : Ms.view) && void 0 !== ss ? ss : null
      }
      setItemName(ss) {
        this.itemName = ss
      }
      BX(ss) {
        this.waiting.push(...ss.mailLetters), this.iX()
      }
      iX() {
        const ss = this.now();
        null !== this.playing && ss - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.ez(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ss)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.ez(null)
      }
      start(ss) {
        const Ms = this.waiting.slice(0, 3);
        this.token++;
        const qs = {
          token: this.token,
          letters: Ms.map((ss => this.toView(ss))),
          more: this.waiting.length - Ms.length,
          durationMs: 4500 + 700 * Ms.length
        };
        this.waiting = [], this.playing = {
          view: qs,
          startedAt: ss
        }, this.ez(qs), this.onStarted(qs)
      }
      toView(ss) {
        return {
          coins: ss.mailCoins,
          items: ss.mailItems.map((ss => {
            var Ms;
            return {
              itemName: ss.mailItemName,
              amount: ss.mailItemAmount,
              label: null !== (Ms = ss.mailItemLabel) && void 0 !== Ms ? Ms : this.itemName(ss.mailItemName)
            }
          })),
          reasonKey: ss.mailReasonKey,
          reasonParams: ss.mailReasonParams
        }
      }
    }
    const nq = "skyblockQuestGraphView",
      Iq = "skyblockDevQuestJump";

    function kq(ss) {
      if (0 === ss.length) return "";
      const Ms = [`M ${ss[0].x} ${ss[0].y}`];
      for (let Ps = 1; Ps < ss.length - 1; Ps++) {
        const qs = ss[Ps + 1];
        Ms.push(`Q ${ss[Ps].x} ${ss[Ps].y} ${(ss[Ps].x+qs.x)/2} ${(ss[Ps].y+qs.y)/2}`)
      }
      const qs = ss[ss.length - 1];
      return Ms.push(`L ${qs.x} ${qs.y}`), Ms.join(" ")
    }

    function xq(ss, Ms) {
      return ss < Ms ? `${ss}|${Ms}` : `${Ms}|${ss}`
    }
    class Lq extends Fs {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          gs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ss, qs, Ps), this.translate = Ms, this.requestJump = as, this.requestArrive = Ys, this.storage = bs, this.now = gs, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = ss => {
          ss !== this.hoveredId && (this.hoveredId = ss, this.emit())
        }, this.jump = ss => {
          this.close(), this.requestJump(ss)
        }
      }
      BX(ss) {
        if (!this.kB)
          if ("graph" !== ss.kind) {
            if ("jumping" === ss.kind) {
              const Ms = {
                questId: ss.graphQuestId,
                variation: ss.graphVariation,
                completes: ss.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Iq, Ms)
            }
          } else {
            const Ms = ++this.graphCount;
            qs.e(139).then((() => qs(8131))).then((qs => {
              let {
                default: Ps
              } = qs;
              this.kB || Ms !== this.graphCount || (this.layout = function(ss, Ms, qs) {
                var Ps, as;
                const Ys = new ss.graphlib.Graph;
                Ys.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Ys.setDefaultEdgeLabel((() => ({})));
                const bs = new Set;
                for (const zs of Ms) bs.add(zs.graphQuestId), Ys.setNode(zs.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const gs = qs.filter((ss => bs.has(ss.graphFromId) && bs.has(ss.graphToId) && ss.graphFromId !== ss.graphToId)),
                  vs = new Map;
                for (const zs of [...gs].sort(((ss, Ms) => Number("awaits" === ss.graphEdgeKind) - Number("awaits" === Ms.graphEdgeKind)))) {
                  const ss = xq(zs.graphFromId, zs.graphToId);
                  vs.has(ss) || (vs.set(ss, zs), Ys.setEdge(zs.graphFromId, zs.graphToId))
                }
                ss.layout(Ys);
                const Fs = Ys.graph();
                return {
                  width: Math.ceil(null !== (Ps = Fs.width) && void 0 !== Ps ? Ps : 0),
                  height: Math.ceil(null !== (as = Fs.height) && void 0 !== as ? as : 0),
                  nodes: Ms.map((ss => {
                    var Ms, qs;
                    const Ps = Ys.node(ss.graphQuestId);
                    return {
                      node: ss,
                      left: (null !== (Ms = Ps.x) && void 0 !== Ms ? Ms : 0) - 95,
                      top: (null !== (qs = Ps.y) && void 0 !== qs ? qs : 0) - 26
                    }
                  })),
                  edges: gs.map((ss => {
                    var Ms;
                    const qs = vs.get(xq(ss.graphFromId, ss.graphToId)),
                      Ps = null !== (Ms = Ys.edge(qs.graphFromId, qs.graphToId).points) && void 0 !== Ms ? Ms : [];
                    return {
                      edge: ss,
                      key: `${ss.graphFromId}|${ss.graphToId}|${ss.graphEdgeKind}`,
                      path: kq(qs.graphFromId === ss.graphFromId ? Ps : [...Ps].reverse())
                    }
                  })),
                  plans: new Map(Ms.map((ss => [ss.graphQuestId, new Set([ss.graphQuestId, ...ss.graphPlanIds])])))
                }
              }(Ps, ss.graphNodes, ss.graphEdges), this.show())
            })).catch((ss => {
              console.error("The quest graph could not be laid out", ss)
            }))
          }
      }
      resumeJump(ss) {
        const Ms = this.storage.getItem(Iq);
        this.storage.removeItem(Iq), null === Ms || Ms.variation !== ss || this.now() - Ms.departedAt > 6e4 || this.requestArrive(Ms.questId, Ms.completes)
      }
      setTranslator(ss) {
        this.translate = ss, this.emit()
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
        var ss, Ms;
        return null !== (ss = null === this.hoveredId || null === (Ms = this.layout) || void 0 === Ms ? void 0 : Ms.plans.get(this.hoveredId)) && void 0 !== ss ? ss : new Set
      }
      buildSnapshot() {
        const ss = this.layout;
        if (null === ss) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const Ms = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ss.width,
          height: ss.height,
          nodes: ss.nodes.map((ss => {
            let {
              node: qs,
              left: Ps,
              top: as
            } = ss;
            return {
              id: qs.graphQuestId,
              name: this.translate(qs.graphNameKey),
              detail: null === qs.graphGiverName ? qs.graphZoneId : `${qs.graphGiverName} \xb7 ${qs.graphZoneId}`,
              state: qs.graphState,
              left: Ps,
              top: as,
              inPlan: Ms.has(qs.graphQuestId),
              hovered: qs.graphQuestId === this.hoveredId
            }
          })),
          edges: ss.edges.map((ss => {
            let {
              edge: qs,
              key: Ps,
              path: as
            } = ss;
            return {
              key: Ps,
              kind: qs.graphEdgeKind,
              path: as,
              inPlan: Ms.has(qs.graphFromId) && Ms.has(qs.graphToId)
            }
          })),
          planning: Ms.size > 0
        }
      }
    }
    var Tq = qs(40026);
    const lq = 250,
      Aq = 2150,
      fq = -2.8,
      Rq = 2.2,
      yq = -27,
      Cq = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      eq = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      hq = Math.round(50 + 1e3 * (eq.delay + eq.period / 2)),
      Nq = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      uq = Array.from({
        length: 26
      }, ((ss, Ms) => {
        const qs = 2.39996 * Ms,
          Ps = .5 + .618034 * Ms % 1 * .23,
          as = Ms % 3 !== 2;
        return {
          rune: as ? Nq[7 * Ms % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(qs)*Ps).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(qs)*Ps).toFixed(3)})`,
            "--spin": 40 * (Ms % 5 - 2) + "deg",
            "--size": (as ? 1 + Ms % 4 * .2 : .3 + Ms % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Ms%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Ms%3).toFixed(2)}s`
          }
        }
      }));

    function Vq(ss, Ms) {
      return Array.from({
        length: 30 + 3 * ss + (Ms ? 10 : 0)
      }, ((ss, Ms) => {
        const qs = Ms < 4,
          Ps = qs ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          as = qs ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Ys = qs ? 2.2 : .6 + Math.random(),
          bs = qs ? .3 : Math.random() < .5 ? .16 : .24,
          gs = qs ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Ps,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${as.toFixed(2)}rem`,
          "--length": `${Ys.toFixed(2)}rem`,
          "--width": `${bs}rem`,
          "--duration": `${Math.round(gs)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function wq(ss) {
      let {
        zeta: Ms,
        period: qs
      } = ss;
      const Ps = 2 * Math.PI / qs;
      return {
        w: Ps,
        decay: Ms * Ps / Math.sqrt(1 - Ms * Ms)
      }
    }
    let rq = !1;

    function jq() {
      if (rq) return;
      rq = !0;
      const ss = document.createElement("style");
      ss.textContent = function() {
        const ss = wq(Cq),
          Ms = wq(eq),
          qs = Ms => Math.exp(-ss.decay * Ms) * Math.sin(ss.w * Ms),
          Ps = qs(Math.atan(ss.w / ss.decay) / ss.w),
          as = .25,
          Ys = 2.15,
          bs = Math.round(215),
          gs = [];
        for (let vs = 0; vs <= bs; vs++) {
          const ss = vs / bs * Ys;
          let Fs = Math.sin(Math.min(ss, as) / as * Math.PI / 2) ** 2,
            zs = 0,
            Xs = 1,
            ds = 1 - .2 * Fs,
            os = 1;
          if (ss >= as) {
            const bs = ss - as,
              gs = Math.max(0, bs - .05);
            Fs = Math.exp(-gs / .05), zs = qs(gs + Cq.lead * (1 - Math.exp(-gs / Cq.rush))) / Ps;
            const vs = gs - eq.delay,
              Bs = vs <= 0 ? 0 : 1 - Math.exp(-Ms.decay * vs) * (Math.cos(Ms.w * vs) + Ms.decay / Ms.w * Math.sin(Ms.w * vs)),
              Os = Math.max(0, (ss - 1.77) / (Ys - 1.77));
            Xs = (1 + (eq.to - 1) * Bs) * (1 + .08 * Os), ds = 1.1 + 1.5 * Math.exp(-bs / .07) + .3 * Math.exp(-(((1e3 * bs - hq) / 100) ** 2)) + .8 * Os, os = 1 - Os ** 1.5
          }
          const Bs = .15 * Fs + fq * zs,
            Os = -.1 * Fs + Rq * zs,
            is = 3 * Fs + yq * zs;
          gs.push(`${(vs/bs*100).toFixed(3)}% { opacity: ${os.toFixed(3)}; transform: translate(${Bs.toFixed(3)}rem, ${Os.toFixed(3)}rem) rotate(${is.toFixed(2)}deg) scale(${Xs.toFixed(3)}); filter: brightness(${ds.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${gs.join(" ")} }`
      }(), document.head.append(ss)
    }
    const mq = "skyblockForgeView",
      sP = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class MP extends Fs {
      constructor(ss, Ms, qs, as, Ys) {
        super(ss, qs, as), this.translate = Ms, this.requestForge = Ys, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ss, Ms) => {
          var qs, Ps;
          null !== this.forging || (null !== (qs = this.owned[(0, Tq.t)(Ms, ss)]) && void 0 !== qs ? qs : 0) <= 0 || (this.selected[ss] = this.selected[ss] === Ms ? null : Ms, this.status = null, null === (Ps = this.onPartSelected) || void 0 === Ps || Ps.call(this), this.emit())
        }, this.forge = ss => {
          var Ms, qs;
          const as = this.selectedParts();
          if (null === as || this.awaitingReply || null !== this.forging || !this.open) return;
          const Ys = (0, Tq.q)(as);
          if (null === Ys || Ys.coalCost > this.coal) return;
          const bs = this.preview(Ys),
            gs = null !== (Ms = null === (qs = this.onForgeStarted) || void 0 === qs ? void 0 : qs.call(this, bs.tier, bs.named, ss)) && void 0 !== Ms ? Ms : () => {};
          if (this.dropArrival(), ss) {
            const ss = {
              id: ++this.forgeId,
              preview: bs,
              timers: [],
              stopSounds: gs,
              landed: !1,
              reply: null
            };
            ss.timers.push(setTimeout((() => {
              ss.landed = !0, null !== ss.reply && (this.apply(ss.reply), ss.reply = null, this.emit())
            }), lq), setTimeout((() => {
              this.finishForge(ss)
            }), Aq)), this.forging = ss
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Ps.b), this.emit(), this.requestForge(as)
        }, this.snapshot = this.buildSnapshot()
      }
      BX(ss) {
        var Ms;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.forgeMessageKind) return this.dropForge(), this.apply(ss), this.status = null, this.show(), void(null === (Ms = this.onOpened) || void 0 === Ms || Ms.call(this));
        const qs = this.forging;
        if (null !== qs && null !== ss.forgeRefusalKey) this.dropForge();
        else if (null !== qs && !qs.landed) return void(qs.reply = ss);
        this.apply(ss), this.emit()
      }
      apply(ss) {
        if (this.owned = ss.forgeOwnedParts, this.coal = ss.forgeCoalOwned, this.keepSelectionOwned("open" === ss.forgeMessageKind), null !== ss.forgeForgedSwordId) {
          var Ms;
          const qs = (0, Tq.q)(ss.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.displayName) && void 0 !== Ms ? Ms : ""
            }
          }
        } else null !== ss.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: ss.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(ss) {
        this.translate = ss, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(ss) {
        var Ms;
        this.forging = null;
        const qs = this.selectedParts(),
          Ps = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ss.id,
          sameSword: null !== qs && (null === (Ms = (0, Tq.q)(qs)) || void 0 === Ms ? void 0 : Ms.displayName) === ss.preview.name,
          timer: Ps
        }, this.emit()
      }
      dropForge() {
        const ss = this.forging;
        if (null !== ss) {
          this.forging = null;
          for (const Ms of ss.timers) clearTimeout(Ms);
          ss.stopSounds(), null !== ss.reply && this.apply(ss.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var ss, Ms, qs;
        const Ps = this.selectedParts(),
          as = null === Ps ? null : (0, Tq.q)(Ps),
          Ys = null !== (ss = null === (Ms = this.forging) || void 0 === Ms ? void 0 : Ms.preview) && void 0 !== ss ? ss : null === as ? null : this.preview(as);
        return {
          enabled: this.received,
          open: this.open,
          slots: Tq.m.map((ss => ({
            kind: ss,
            label: this.translate(sP[ss]),
            parts: this.partsFor(ss)
          }))),
          coalOwned: this.coal,
          preview: Ys,
          unformedSword: Tq.j[null !== (qs = this.selected.Blade) && void 0 !== qs ? qs : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ss => ss > 0)),
          canForge: null !== Ys && !Ys.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(ss) {
        return {
          name: ss.displayName,
          lore: ss.lore,
          baseSword: ss.baseSword,
          enchantmentTier: ss.enchantmentTier,
          tier: Number(ss.enchantmentTier.slice(-1)),
          named: ss.named,
          stats: this.stats(ss),
          effects: ss.effects,
          coalCost: ss.coalCost,
          coalShort: null === this.forging && ss.coalCost > this.coal
        }
      }
      partsFor(ss) {
        const Ms = [];
        for (const Ps of Tq.g) {
          var qs;
          const as = (0, Tq.t)(Ps, ss),
            Ys = null !== (qs = this.owned[as]) && void 0 !== qs ? qs : 0;
          Ys > 0 && Ms.push({
            material: Ps,
            itemName: as,
            owned: Ys,
            selected: this.selected[ss] === Ps,
            placeholder: !1
          })
        }
        if (0 === Ms.length) {
          const qs = Tq.g[0];
          Ms.push({
            material: qs,
            itemName: (0, Tq.t)(qs, ss),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Ms
      }
      stats(ss) {
        const Ms = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${ss.powerMultiplier.toFixed(2)}`,
          better: ss.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${ss.damageMultiplier.toFixed(2)}`,
          better: ss.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/ss.cooldownMultiplier).toFixed(2)}`,
          better: ss.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${ss.knockbackMultiplier.toFixed(2)}`,
          better: ss.knockbackMultiplier > 1
        }];
        return ss.reachBonus > 0 && Ms.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ss.reachBonus.toFixed(1)}`,
          better: !0
        }), ss.damageReduction > 0 && Ms.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ss.damageReduction)}%`,
          better: !0
        }), Ms
      }
      selectedParts() {
        const {
          Blade: ss,
          Guard: Ms,
          Handle: qs
        } = this.selected;
        return null === ss || null === Ms || null === qs ? null : {
          blade: ss,
          guard: Ms,
          handle: qs
        }
      }
      keepSelectionOwned(ss) {
        for (const qs of Tq.m) {
          var Ms;
          const Ps = this.selected[qs];
          if (null !== Ps && (null !== (Ms = this.owned[(0, Tq.t)(Ps, qs)]) && void 0 !== Ms ? Ms : 0) > 0) continue;
          if (!ss) {
            this.selected[qs] = null;
            continue
          }
          const as = [...Tq.g].reverse().find((ss => {
            var Ms;
            return (null !== (Ms = this.owned[(0, Tq.t)(ss, qs)]) && void 0 !== Ms ? Ms : 0) > 0
          }));
          this.selected[qs] = null !== as && void 0 !== as ? as : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const qP = "skyblockSmugglerView",
      PP = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class aP extends Fs {
      constructor(ss, Ms, qs, as, Ys) {
        super(ss, qs, as), this.translate = Ms, this.requestBuy = Ys, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ss => ss, this.onBought = null, this.buy = ss => {
          const Ms = this.deals[ss];
          void 0 !== Ms && !this.awaitingReply && this.open && !this.soldOut.has(ss) && this.canAfford(Ms) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Ps.b), this.emit(), this.requestBuy(this.day, ss))
        }, this.snapshot = this.buildSnapshot()
      }
      BX(ss) {
        if (this.received = !0, this.day = ss.smugglerDay, this.deals = ss.smugglerDeals, this.rivets = ss.smugglerRivetsOwned, this.crests = ss.smugglerCrestsOwned, this.soldOut = new Set(ss.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ss.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ss.smugglerBoughtSlot, null !== ss.smugglerBoughtSlot) {
          var Ms, qs;
          const Ps = this.deals[ss.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Ps ? "" : this.dealName(Ps),
              amount: String(null !== (Ms = null === Ps || void 0 === Ps ? void 0 : Ps.smugglerDealAmount) && void 0 !== Ms ? Ms : 0)
            }
          }, this.boughtCount++, null === (qs = this.onBought) || void 0 === qs || qs.call(this)
        } else null !== ss.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ss.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ss, Ms, qs) {
        this.translate = ss, void 0 !== qs && (this.itemName = qs), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ss) {
        if (null !== ss.smugglerDealUniqueName) return ss.smugglerDealUniqueName;
        const Ms = PP[ss.smugglerDealItem];
        return void 0 === Ms ? this.itemName(ss.smugglerDealItem) : this.translate(Ms)
      }
      canAfford(ss) {
        return ss.smugglerDealRivets <= this.rivets && ss.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((ss, Ms) => ({
            slot: Ms,
            itemName: ss.smugglerDealItem,
            displayName: this.dealName(ss),
            enchantmentTier: ss.smugglerDealEnchantmentTier,
            amount: ss.smugglerDealAmount,
            rivets: ss.smugglerDealRivets,
            crests: ss.smugglerDealCrests,
            soldOut: this.soldOut.has(Ms),
            justBought: this.boughtSlot === Ms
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
    const YP = "skyblockPassageView",
      bP = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function gP(ss, Ms) {
      return ss(bP[Ms])
    }

    function vP(ss, Ms, qs, Ps) {
      const as = Math.ceil((qs - Ps) / 864e5),
        Ys = gP(ss, Ms);
      return as > 1 ? ss("skyblockGame:passageNextDays", {
        phase: Ys,
        days: String(as)
      }) : ss("skyblockGame:passageNextSoon", {
        phase: Ys
      })
    }
    class FP extends Fs {
      constructor(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ss, qs, Ps), this.translate = Ms, this.now = as, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ss => ss, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      BX(ss) {
        this.message = ss, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ss, Ms, qs) {
        this.translate = ss, void 0 !== qs && (this.itemName = qs), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(ss) {
        return {
          itemName: ss.passageFish,
          displayName: this.itemName(ss.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(ss.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const ss = this.message;
        return null === ss ? {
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
          phase: ss.passagePhase,
          phaseName: gP(this.translate, ss.passagePhase),
          visitors: ss.passageVisitors.map((ss => this.describe(ss))),
          resting: this.describe(ss.passageResting),
          nextPhase: ss.passageNextPhase,
          next: vP(this.translate, ss.passageNextPhase, ss.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const zP = "skyblockKeepersChairView";
    class XP extends Fs {
      constructor(ss, Ms, qs, as, Ys) {
        let bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ss, qs, as), this.translate = Ms, this.requestAim = Ys, this.now = bs, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ss => ss, this.aim = ss => {
          !this.awaitingReply && this.open && this.atChair && ss !== this.favoured && (null === ss || this.islands.some((Ms => Ms.keepersChairIslandId === ss && Ms.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Ps.b), this.emit(), this.requestAim(ss))
        }, this.snapshot = this.buildSnapshot()
      }
      BX(ss) {
        var Ms, qs;
        this.received = !0;
        const Ps = this.favoured,
          as = this.atChair;
        var Ys;
        return this.islands = ss.keepersChairIslands, this.favoured = ss.keepersChairFavoured, this.passage = null !== (Ms = ss.keepersChairPassage) && void 0 !== Ms ? Ms : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (qs = ss.keepersChairAtChair) || void 0 === qs || qs, "place" === ss.keepersChairMessageKind ? (!as && this.atChair && "refused" === (null === (Ys = this.status) || void 0 === Ys ? void 0 : Ys.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ss.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ss.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Ps && (this.status = null === this.favoured ? {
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
      receivePassage(ss) {
        this.received && (this.passage = ss, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(ss, Ms, qs) {
        this.translate = ss, void 0 !== qs && (this.itemName = qs), this.emit()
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
      islandName(ss) {
        const Ms = this.islands.find((Ms => Ms.keepersChairIslandId === ss));
        return void 0 === Ms ? ss : this.translate(Ms.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ss = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Ms = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ss => {
            const Ms = ss.keepersChairFeaturedFish;
            return {
              id: ss.keepersChairIslandId,
              name: this.translate(ss.keepersChairIslandNameKey),
              relit: ss.keepersChairIslandRelit,
              featuredFish: null === Ms ? null : {
                itemName: Ms,
                displayName: this.itemName(Ms)
              },
              favoured: ss.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === ss ? null : {
            tone: ss.tone,
            text: this.translate(ss.key, null === ss.island ? void 0 : {
              island: this.islandName(ss.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Ms ? null : {
            phase: Ms.keepersChairPassagePhase,
            phaseName: gP(this.translate, Ms.keepersChairPassagePhase),
            nextPhase: Ms.keepersChairPassageNextPhase,
            next: vP(this.translate, Ms.keepersChairPassageNextPhase, Ms.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const dP = "skyblockReachLogView",
      oP = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      BP = "Caught Fish",
      OP = [1, 2, 4];

    function JP(ss, Ms) {
      return ss.map((ss => ({
        ...ss,
        reachLogPageFish: ss.reachLogPageFish.map((ss => ({
          ...ss,
          reachLogFishFresh: Ms(ss)
        })))
      })))
    }
    class iP extends Fs {
      constructor(ss, Ms, qs, as, Ys) {
        super(ss, qs, as), this.translate = Ms, this.requestOpen = Ys, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ss => ss, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Ps.b), this.emit(), this.requestOpen()))
        }, this.selectPage = ss => {
          this.pages.some((Ms => Ms.reachLogIslandId === ss)) && (this.selected = ss, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      BX(ss) {
        if (this.received = !0, "status" === ss.reachLogMessageKind) return !0 === ss.reachLogNews && this.markNews(), this.serverFresh = ss.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Ms = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ss.reachLogMessageKind)
          if (this.pageViews = null, this.pages = JP(ss.reachLogPages, (ss => ss.reachLogFishFresh || this.heldFresh.has(ss.reachLogFishItem))), this.letGoShown = ss.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Ms) this.showPages();
          else {
            for (const ss of this.pages)
              for (const Ms of ss.reachLogPageFish) Ms.reachLogFishFresh && this.heldFresh.add(Ms.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ss, Ms, qs) {
        this.translate = ss, this.pageViews = null, void 0 !== qs && (this.itemName = qs), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = JP(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ss, Ms, qs, Ps;
        const as = this.pages.find((ss => ss.reachLogPageFish.some((ss => ss.reachLogFishFresh))));
        if (void 0 !== as) return as.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ss => ss.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ss = null !== (Ms = null === (qs = this.pages.filter((ss => ss.reachLogIslandAwake)).at(-1)) || void 0 === qs ? void 0 : qs.reachLogIslandId) && void 0 !== Ms ? Ms : null === (Ps = this.pages[0]) || void 0 === Ps ? void 0 : Ps.reachLogIslandId) && void 0 !== ss ? ss : null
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
        return this.pages.map((ss => {
          var Ms;
          return {
            id: ss.reachLogIslandId,
            name: this.translate(ss.reachLogIslandNameKey),
            awake: ss.reachLogIslandAwake,
            gold: ss.reachLogPageGold,
            caught: ss.reachLogPageFish.filter((ss => ss.reachLogFishCaught && !ss.reachLogFishVisitor)).length,
            total: ss.reachLogPageFish.filter((ss => !ss.reachLogFishVisitor)).length,
            fish: ss.reachLogPageFish.map((ss => {
              const Ms = ss.reachLogFishBestKg;
              return {
                itemName: ss.reachLogFishItem,
                name: ss.reachLogFishCaught ? this.itemName(ss.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ss.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ss.reachLogFishChance))
                }),
                best: ss.reachLogFishCaught ? null === Ms ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Ms.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ss.reachLogFishMarks,
                ribbons: OP.map((Ms => 0 !== (ss.reachLogFishRibbons & Ms))),
                glimmer: 0 !== (8 & ss.reachLogFishRibbons),
                halo: 0 !== (32 & ss.reachLogFishRibbons),
                fresh: ss.reachLogFishFresh,
                visitor: ss.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Ms = ss.reachLogPageReturner) && void 0 !== Ms ? Ms : null)
          }
        }))
      }
      buildReturner(ss) {
        return null === ss ? null : {
          itemName: ss.reachLogReturnerFishItem,
          line: this.translate(ss.reachLogReturnerLineKey, {
            name: this.translate(ss.reachLogReturnerNameKey),
            trinket: this.translate(ss.reachLogReturnerTrinketKey)
          }),
          back: ss.reachLogReturnerBack
        }
      }
      receivePassagePhase(ss) {
        null !== this.passagePhase && this.passagePhase !== ss && (this.pagesCurrent = !1), this.passagePhase = ss
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const DP = "skyblockLampLightView";
    class tP {
      constructor(ss, Ms, qs) {
        this.ez = ss, this.translate = Ms, this.requestCommand = qs, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.kB = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ss => {
          ss ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ss => {
          this.send("buy", ss)
        }, this.socket = ss => {
          this.send("socket", null !== ss && void 0 !== ss ? ss : xs)
        }, this.wearTint = ss => {
          this.send("tint", null !== ss && void 0 !== ss ? ss : xs)
        }, this.setSituation = ss => {
          this.situation = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      BX(ss) {
        if (this.message = ss, null !== ss.lampLightShop && (this.shop = ss.lampLightShop), "open" === ss.lampLightKind && (this.refusalKey = null), "reply" === ss.lampLightKind) {
          var Ms, qs;
          const Ys = ss.lampLightReplyTag,
            bs = null !== Ys && Ys === (null === (Ms = this.pendingOff) || void 0 === Ms ? void 0 : Ms.tag);
          var Ps, as;
          if (bs ? this.settleOff() : null !== Ys && Ys === (null === (qs = this.pending) || void 0 === qs ? void 0 : qs.tag) && this.settleReply(), this.refusalKey = ss.lampLightRefusalKey, null !== ss.lampLightBought && !bs) this.sparkle = {
            id: ss.lampLightBought,
            count: (null !== (Ps = null === (as = this.sparkle) || void 0 === as ? void 0 : as.count) && void 0 !== Ps ? Ps : 0) + 1
          }
        }
        ss.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ss.lampLightKind && (this.lastGained = ss.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ss) {
        ss !== this.atChair && (this.atChair = ss, ss && (this.refusalKey = null), this.emit())
      }
      setTranslator(ss, Ms) {
        this.translate = ss, this.locale = null !== Ms && void 0 !== Ms ? Ms : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.kB = !0
      }
      send(ss, Ms) {
        var qs;
        null === this.pending && "ready" === (null === (qs = this.message) || void 0 === qs ? void 0 : qs.lampLightStatus) && this.atChair && (this.pending = this.request(ss, Ms, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ss, Ms, qs) {
        const as = ++this.lastTag,
          Ys = setTimeout((() => {
            qs(), this.emit()
          }), Ps.b);
        return this.requestCommand({
          lampLightVerb: ss,
          lampLightChoice: Ms,
          lampLightCommandTag: as
        }), {
          tag: as,
          timeout: Ys
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.kB || (this.snapshot = this.buildSnapshot(), this.ez(this.snapshot))
      }
      formatLight(ss) {
        return Math.floor(ss).toLocaleString(this.locale)
      }
      formatPercent(ss) {
        const Ms = 100 * ss;
        return Ms >= 10 ? Math.round(Ms).toLocaleString(this.locale) : Ms.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ss, Ms) {
        if ("bite" === ss) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Ms.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ss) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Ms.lampLightRareChance)
        });
        if ("notice" === ss) return null === Ms.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Ms.lampLightNoticeChance)
        });
        const qs = "meter" === ss ? Ms.lampLightMeterCatches : Ms.lampLightBloomCatches;
        return null === qs ? null : this.translate("meter" === ss ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(qs))
        })
      }
      oddsLines(ss, Ms) {
        const qs = (ss, Ms) => {
            var qs;
            return null !== (qs = {
              bite: Ms.lampLightBiteMs,
              rare: Ms.lampLightRareChance,
              meter: Ms.lampLightMeterCatches,
              bloom: Ms.lampLightBloomCatches,
              notice: Ms.lampLightNoticeChance
            } [ss]) && void 0 !== qs ? qs : 0
          },
          Ps = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          as = [];
        for (const Ys of ["bite", "rare", "meter", "bloom", "notice"]) {
          const bs = this.formatOdds(Ys, ss),
            gs = this.formatOdds(Ys, Ms);
          if (null === bs || null === gs || "bite" !== Ys && "rare" !== Ys && bs === gs) continue;
          const vs = qs(Ys, Ms) - qs(Ys, ss),
            Fs = Ps[Ys] ? vs < 0 : vs > 0;
          as.push({
            label: Ys,
            before: bs,
            after: gs,
            tone: bs === gs ? "same" : Fs ? "better" : "worse"
          })
        }
        return as
      }
      charmView(ss, Ms, qs) {
        const Ps = ss.lampLightCharmId.charAt(0).toUpperCase() + ss.lampLightCharmId.slice(1),
          as = "bloom" === this.situation;
        return {
          id: ss.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Ps}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Ps}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ss.lampLightCharmCost)
          }),
          owned: ss.lampLightCharmOwned,
          affordable: qs >= ss.lampLightCharmCost,
          socketed: Ms.lampLightSocketed === ss.lampLightCharmId,
          lines: this.oddsLines(as ? Ms.lampLightBareBloom : Ms.lampLightBareOpen, as ? ss.lampLightCharmBloom : ss.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ss, Ms, qs, Ps;
        const as = this.message,
          Ys = "ready" === (null === as || void 0 === as ? void 0 : as.lampLightStatus) ? this.shop : null,
          bs = null !== (ss = null === as || void 0 === as ? void 0 : as.lampLightBalance) && void 0 !== ss ? ss : 0,
          gs = this.atChair,
          vs = "loading" === (null === as || void 0 === as ? void 0 : as.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === as || void 0 === as ? void 0 : as.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Fs = "ready" !== (null === as || void 0 === as ? void 0 : as.lampLightStatus) || gs ? null !== (Ms = this.refusalKey) && void 0 !== Ms ? Ms : vs : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== as && "locked" !== as.lampLightStatus,
          status: null !== (qs = null === as || void 0 === as ? void 0 : as.lampLightStatus) && void 0 !== qs ? qs : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(bs)
          }),
          releasing: null !== (Ps = null === as || void 0 === as ? void 0 : as.lampLightReleasing) && void 0 !== Ps && Ps,
          gained: null === as || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === as || void 0 === as ? void 0 : as.lampLightStatus) && gs && null === this.pending,
          situation: this.situation,
          shop: null === Ys ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Ys.lampLightOddsRod,
              island: this.translate(Ys.lampLightIslandNameKey)
            }),
            heldRod: null !== Ys.lampLightHeldRod,
            charms: Ys.lampLightCharms.map((ss => this.charmView(ss, Ys, bs))),
            tints: Ys.lampLightTints.map((ss => {
              const Ms = ss.lampLightTintId,
                [qs, Ps, as] = ss.lampLightTintColour;
              return {
                id: Ms,
                name: this.translate(`skyblockGame:lampLightTint${Ms.charAt(0).toUpperCase()}${Ms.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ss.lampLightTintCost)
                }),
                owned: ss.lampLightTintOwned,
                affordable: bs >= ss.lampLightTintCost,
                wearing: Ys.lampLightTint === Ms,
                colour: `rgb(${qs}, ${Ps}, ${as})`
              }
            })),
            wearingIslandColours: null === Ys.lampLightTint
          },
          notice: null === Fs ? null : this.translate(Fs),
          sparkle: this.sparkle
        }
      }
    }
    const GP = "skyblockMagmawardView";
    class ZP {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ez = ss, this.now = Ms, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = ys.map((() => 0)), this.wornAt = ys.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      BX(ss) {
        var Ms, qs;
        const Ps = ys.map(((Ms, qs) => !0 === ss.magmawardPiecesWorn[qs]));
        if (!Ps.includes(!0)) return this.snapshot = null, void this.ez(null);
        const as = this.now(),
          Ys = this.snapshot;
        null === Ys && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const bs = ss.magmawardFuelCarried,
          gs = !Ps.includes(!1);
        let vs = null !== (Ms = null === Ys || void 0 === Ys ? void 0 : Ys.pulse) && void 0 !== Ms ? Ms : null,
          Fs = null !== (qs = null === Ys || void 0 === Ys ? void 0 : Ys.flare) && void 0 !== qs ? qs : null;
        ss.magmawardFuelBurned ? (vs = "burn", Fs = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = as, this.flareAt = as) : null !== Ys && bs > Ys.fuel && (vs = "gain", this.pulseToken++, this.pulseAt = as), gs && null !== Ys && !Ys.fullSet && (Fs = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = as, this.setLitAt = as);
        const zs = ys.map(((ss, Ms) => (Ps[Ms] && null !== Ys && !Ys.pieces[Ms].worn && (this.wornTokens[Ms]++, this.wornAt[Ms] = as), {
          itemName: ss,
          worn: Ps[Ms],
          wornToken: this.wornTokens[Ms],
          justWorn: Ps[Ms] && this.isPlaying(this.wornAt[Ms], as)
        })));
        this.snapshot = {
          pieces: zs,
          wornCount: Ps.filter(Boolean).length,
          fullSet: gs,
          fuel: bs,
          fuelState: bs <= 0 ? "empty" : bs <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, as) ? vs : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, as) ? Fs : null,
          flareToken: this.flareToken,
          setLit: gs && this.isPlaying(this.setLitAt, as),
          setLitToken: this.setLitToken
        }, this.ez(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ez(null)
      }
      isPlaying(ss, Ms) {
        return Ms - ss < 1200
      }
    }
    const UP = "skyblockGlowtideView";
    class QP {
      constructor(ss) {
        this.ez = ss, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ss => {
          this.arrow = ss, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      BX(ss) {
        this.bloom = ss.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.ez(null))
      }
      afterRender(ss, Ms) {
        const qs = this.bloom;
        if (null === qs || null === ss) return;
        const Ps = qs.glowtideBloomX - ss[0],
          as = qs.glowtideBloomZ - ss[2],
          Ys = Math.hypot(Ps, as),
          bs = this.snapshot,
          gs = null !== bs && void 0 !== bs && bs.inRange ? 1 : 0,
          vs = Ys <= 12.5 + gs && ss[1] - qs.glowtideBloomY <= 10 + gs;
        !vs || null !== bs && void 0 !== bs && bs.inRange || this.inRangeToken++;
        const Fs = {
          colour: qs.glowtideBloomColour,
          inRange: vs,
          distance: Math.round(Ys),
          inRangeToken: this.inRangeToken
        };
        (null === bs || Fs.colour !== bs.colour || Fs.inRange !== bs.inRange || !vs && Fs.distance !== bs.distance) && (this.snapshot = Fs, this.ez(Fs));
        const zs = ds.e.computeShortestRotation(Ms, (0, ds.Wb)([Ps, 0, as]));
        null === this.arrow || Math.abs(zs - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${zs}rad)`, this.arrowTurn = zs)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.ez(null)
      }
    }
    const WP = "skyblockGlowMeterView";
    class EP {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.ez = ss, this.now = Ms, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      BX(ss) {
        const Ms = this.now(),
          {
            glowMeterFill: qs,
            glowMeterCapacity: Ps
          } = ss,
          as = qs >= Ps,
          Ys = this.snapshot;
        null !== Ys && (as && !Ys.full && (this.fullToken++, this.fullAt = Ms), Ys.full && !as ? (this.burstToken++, this.burstAt = Ms) : qs > Ys.fill && (this.gainToken++, this.gainAt = Ms)), this.snapshot = {
          fill: qs,
          capacity: Ps,
          ratio: Math.min(1, Math.max(0, qs / Ps)),
          full: as,
          rares: ss.glowMeterRares,
          ready: as && this.isPlaying(this.fullAt, Ms),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Ms),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Ms),
          gainToken: this.gainToken
        }, this.ez(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.ez(null)
      }
      isPlaying(ss, Ms) {
        return Ms - ss < 2e3
      }
    }
    const cP = "skyblockHushWaitView";
    class SP {
      constructor(ss) {
        this.ez = ss, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      BX(ss) {
        let {
          hushWaitMs: Ms,
          hushWaitTotalMs: qs,
          hushWaitLines: Ps
        } = ss;
        if (this.clearTimers(), this.token++, 0 === Ps.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Ms <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Ps[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const as = Math.max(null !== qs && void 0 !== qs ? qs : Ms, Ms),
          Ys = as - Ms,
          bs = ss => as * ss / Ps.length,
          gs = ss => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: as,
              elapsedMs: Ys,
              line: Ps[ss],
              lineIndex: ss
            })
          };
        let vs = 0;
        for (; vs + 1 < Ps.length && bs(vs + 1) <= Ys;) vs++;
        gs(vs);
        for (let Fs = vs + 1; Fs < Ps.length; Fs++) this.later(bs(Fs) - Ys, (() => {
          gs(Fs)
        }));
        this.later(Ms, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ss) {
        this.snapshot = ss, this.ez(ss)
      }
      later(ss, Ms) {
        this.timers.push(setTimeout(Ms, ss))
      }
      clearTimers() {
        for (const ss of this.timers) clearTimeout(ss);
        this.timers = []
      }
    }
    const pP = "skyblockTideChartsView",
      HP = 36e5,
      KP = 864e5;

    function nP(ss, Ms, qs) {
      const [Ps, as, Ys, bs] = ss.tideChartArea, gs = Math.floor(Ms), vs = Math.floor(qs);
      return gs >= Ps && gs <= Ys && vs >= as && vs <= bs
    }

    function IP(ss, Ms, qs) {
      const [Ps, as, Ys, bs] = ss.tideChartWater;
      return function(ss, Ms, qs, Ps, as, Ys) {
        const bs = 4 - Cs(Math.floor(as) - (ss - qs), qs);
        return 5 * Cs(Math.floor(Ys) - (Ms - Ps), Ps) + bs
      }(Ps, as, Ys, bs, Ms, qs)
    }

    function kP(ss, Ms, qs) {
      const Ps = ss.tideCharts;
      for (let as = 0; as < Ps.length; as++)
        if (nP(Ps[as], Ms, qs)) return Ps[as];
      return null
    }

    function xP(ss, Ms, qs) {
      const Ps = Math.max(0, Ms - qs);
      return Ps > KP ? ss("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Ps / KP))
      }) : Ps > HP ? ss("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Ps / HP))
      }) : ss("skyblockGame:tideChartsTurnSoon")
    }
    class LP extends Fs {
      constructor(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ss, qs, Ps), this.translate = Ms, this.now = as, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.Jo = ss => {
          this.picked = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      BX(ss) {
        const Ms = this.message;
        if (null !== Ms)
          for (const Ps of ss.tideCharts) {
            var qs;
            const ss = Ms.tideCharts.find((ss => ss.tideChartIsland === Ps.tideChartIsland)),
              as = Ps.tideChartLit & ~(null !== (qs = null === ss || void 0 === ss ? void 0 : ss.tideChartLit) && void 0 !== qs ? qs : 0);
            void 0 !== ss && 0 !== as && (this.pulse = {
              island: Ps.tideChartIsland,
              cells: as,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ss, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ss, Ms) {
        var qs;
        const Ps = null === this.message || Number.isNaN(ss) ? null : kP(this.message, ss, Ms),
          as = null !== (qs = null === Ps || void 0 === Ps ? void 0 : Ps.tideChartIsland) && void 0 !== qs ? qs : null,
          Ys = null === Ps ? -1 : function(ss, Ms, qs) {
            const [Ps, as, Ys, bs] = ss.tideChartWater;
            return function(ss, Ms, qs, Ps, as, Ys, bs) {
              return ((as - ss) / (qs + bs)) ** 2 + ((Ys - Ms) / (Ps + bs)) ** 2 <= 1
            }(Ps, as, Ys, bs, Ms, qs, 2) ? IP(ss, Ms, qs) : -1
          }(Ps, ss, Ms);
        return (as !== this.hereIsland || Ys !== this.hereCell) && (this.hereIsland = as, this.hereCell = Ys, null !== as && (this.lastIsland = as), !0)
      }
      afterRender(ss) {
        if (null === this.message) return;
        this.lastX = null === ss ? Number.NaN : ss[0], this.lastZ = null === ss ? Number.NaN : ss[2];
        const Ms = this.locate(this.lastX, this.lastZ),
          qs = this.expirePulses();
        (Ms || qs || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ss = this.now();
        return !(!this.open || ss - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ss, xP(this.translate, this.message.tideChartTurnsInMs, ss - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ss, Ms) {
        const qs = null === this.message ? null : kP(this.message, ss, Ms);
        if (null === qs) return;
        const Ps = IP(qs, ss, Ms);
        0 === (qs.tideChartPreBlank & 1 << Ps) && (this.cast = {
          island: qs.tideChartIsland,
          cell: Ps,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ss = this.now();
        let Ms = !1;
        return 0 !== this.pulse.cells && ss - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Ms = !0), null !== this.cast && ss - this.cast.atMs >= 1500 && (this.cast = null, Ms = !0), Ms
      }
      setTranslator(ss) {
        this.translate = ss, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(ss, Ms) {
        var qs;
        return null !== (qs = ss.tideCharts.find((ss => ss.tideChartIsland === Ms))) && void 0 !== qs ? qs : null
      }
      describe(ss) {
        var Ms, qs, Ps;
        const as = ss.tideChartIsland,
          Ys = [];
        for (let os = 0; os < 25; os++) {
          const Ms = 1 << os;
          0 !== (ss.tideChartLit & Ms) ? Ys.push("lit") : 0 !== (ss.tideChartClear & Ms) ? Ys.push("clear") : 0 !== (ss.tideChartPreBlank & Ms) ? Ys.push("shore") : Ys.push("water")
        }
        const bs = function(ss) {
            let Ms = 0;
            for (let qs = ss >>> 0; 0 !== qs; qs &= qs - 1) Ms++;
            return Ms
          }(ss.tideChartLit),
          gs = ss.tideChartInkCount,
          vs = this.translate(ss.tideChartIslandNameKey),
          Fs = this.translate("skyblockGame:tideChartsLit", {
            lit: String(bs),
            ink: String(gs)
          }),
          zs = null === ss.tideChartPictureNameKey ? null : this.translate(ss.tideChartPictureNameKey),
          Xs = this.hereIsland === as && -1 !== this.hereCell ? this.hereCell : null,
          ds = [`${vs}: ${Fs}.`];
        if (null !== zs && ds.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: zs
          })), null !== Xs) {
          const ss = Math.floor(Xs / 5) + 1,
            Ms = Xs % 5 + 1;
          ds.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ss),
            column: String(Ms)
          }))
        }
        return {
          island: as,
          islandName: vs,
          cells: Ys,
          hereCell: Xs,
          lit: bs,
          ink: gs,
          litText: Fs,
          pictureName: zs,
          gridLabel: ds.join(" "),
          pulseCells: this.pulse.island === as ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Ms = this.cast) || void 0 === Ms ? void 0 : Ms.island) === as ? this.cast.cell : null,
          castToken: null !== (qs = null === (Ps = this.cast) || void 0 === Ps ? void 0 : Ps.token) && void 0 !== qs ? qs : 0
        }
      }
      buildSnapshot() {
        var ss, Ms, qs;
        const Ps = this.message;
        if (null === Ps || 0 === Ps.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const as = this.findChart(Ps, this.hereIsland),
          Ys = null !== (ss = null !== (Ms = null !== (qs = this.findChart(Ps, this.open ? this.picked : null)) && void 0 !== qs ? qs : as) && void 0 !== Ms ? Ms : this.findChart(Ps, this.lastIsland)) && void 0 !== ss ? ss : Ps.tideCharts[0],
          bs = null === as ? null : this.describe(as);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: bs,
          card: Ys === as ? bs : this.describe(Ys),
          turnsText: xP(this.translate, Ps.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Ps.tideChartBookCount)
          }),
          tabs: Ps.tideCharts.map((ss => ({
            island: ss.tideChartIsland,
            name: this.translate(ss.tideChartIslandNameKey),
            selected: ss.tideChartIsland === Ys.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const TP = "skyblockRegularsView",
      lP = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      AP = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function fP(ss, Ms) {
      return "given" === ss ? Ms.given : "owed" === ss ? Ms.owed : Ms.goal
    }
    class RP extends Fs {
      constructor(ss, Ms, qs, Ps) {
        super(ss, qs, Ps), this.translate = Ms, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ss => ss, this.openIsland = ss => {
          this.selected = ss, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ss => {
          this.selected = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      BX(ss) {
        this.message = ss, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ss = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ss
      }
      setTranslator(ss, Ms, qs) {
        this.translate = ss, void 0 !== qs && (this.itemName = qs), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ss, Ms, qs) {
        return {
          text: this.translate(fP(ss, Ms), qs),
          given: "given" === ss
        }
      }
      describeRegular(ss, Ms) {
        const qs = this.translate,
          Ps = null !== ss.regularKg,
          as = ss.regularMeetings,
          Ys = Ps ? 0 === as ? qs("skyblockGame:regularsNotMet") : 1 === as ? qs("skyblockGame:regularsMeetingsOne") : qs("skyblockGame:regularsMeetings", {
            count: as
          }) : "";
        return {
          id: ss.regularId,
          name: qs(ss.regularNameKey),
          line: qs(ss.regularLineKey),
          itemName: ss.regularFishItem,
          fishName: this.itemName(ss.regularFishItem),
          tagged: Ps,
          size: null === ss.regularKg ? qs("skyblockGame:regularsNotTagged") : qs("skyblockGame:regularsSize", {
            kg: ss.regularKg.toFixed(1)
          }),
          meetings: Ys,
          chance: qs("skyblockGame:regularsChance", {
            count: ss.regularOneInCasts
          }),
          resting: ss.regularRestingToday,
          gifts: [{
            text: qs("skyblockGame:regularsGiftFlare"),
            given: as >= 3
          }, this.describeGift(ss.regularTintGift, lP, {
            tint: qs(ss.regularTintNameKey)
          })],
          history: [...ss.regularHistory].reverse().map((ss => {
            const Ps = ss.regularMeetingKg.toFixed(1),
              as = Ms - ss.regularMeetingDay;
            return as <= 0 ? qs("skyblockGame:regularsToday", {
              kg: Ps
            }) : qs("skyblockGame:regularsDaysAgo", {
              days: as,
              kg: Ps
            })
          }))
        }
      }
      describeIsland(ss, Ms) {
        return {
          id: ss.regularsIslandId,
          name: this.translate(ss.regularsIslandNameKey),
          charm: this.describeGift(ss.regularsCharmGift, AP, {
            charm: this.translate(ss.regularsCharmNameKey)
          }),
          regulars: ss.regularsList.map((ss => this.describeRegular(ss, Ms)))
        }
      }
      buildSnapshot() {
        var ss, Ms, qs, Ps;
        const as = this.message;
        if (null === as) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Ys = as.regularsIslands.map((ss => this.describeIsland(ss, as.regularsToday))),
          bs = null !== (ss = null !== (Ms = null === (qs = Ys.find((ss => ss.id === this.selected))) || void 0 === qs ? void 0 : qs.id) && void 0 !== Ms ? Ms : null === (Ps = Ys[0]) || void 0 === Ps ? void 0 : Ps.id) && void 0 !== ss ? ss : "";
        return {
          enabled: !0,
          open: this.open,
          selected: bs,
          islands: Ys
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const yP = "skyblockHiddenWatersView";
    class CP {
      constructor(ss) {
        this.ez = ss, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      BX(ss) {
        this.snapshot = function(ss) {
          const [Ms, qs] = ss.hiddenWatersMapSize, Ps = (ss, Ps) => ({
            left: 1 - ss / Ms,
            top: Ps / qs
          }), as = new Map;
          for (const [bs, gs] of ss.hiddenWatersGlimpses) {
            var Ys;
            const ss = null !== (Ys = as.get(bs)) && void 0 !== Ys ? Ys : [];
            ss.push(gs), as.set(bs, ss)
          }
          return {
            found: ss.hiddenWatersFound,
            total: ss.hiddenWatersTotal,
            aspect: qs / Ms,
            pins: ss.hiddenWatersPins.map((ss => {
              let [Ms, qs] = ss;
              return Ps(Ms, qs)
            })),
            islands: ss.hiddenWatersIslands.map((ss => {
              let [as, Ys, bs, gs] = ss;
              const {
                left: vs,
                top: Fs
              } = Ps(bs + 1, Ys);
              return {
                left: vs,
                top: Fs,
                width: (bs + 1 - as) / Ms,
                height: (gs + 1 - Ys) / qs
              }
            })),
            glimpses: as
          }
        }(ss), this.ez(this.snapshot)
      }
    }
    const eP = "skyblockDialogueView";
    class hP extends Fs {
      constructor(ss, Ms, qs, Ps, as) {
        super(ss, qs, Ps), this.translate = Ms, this.requestDialogue = as, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = ss => {
          this.selection = {
            kind: "quest",
            questId: ss
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = ss => {
          this.selection = {
            kind: "character",
            npcId: ss
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      BX(ss) {
        this.received = !0, this.scripts = ss.questDialogueScripts, this.speakers = new Map(ss.questDialogueSpeakers.map((ss => [ss.dialogueSpeakerId, ss]))), this.emit()
      }
      setTranslator(ss) {
        this.translate = ss, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var ss;
        const Ms = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Ms,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const qs = this.selection;
        if ("quest" === qs.kind) {
          const ss = this.scripts.find((ss => ss.dialogueQuestId === qs.questId));
          return {
            ...Ms,
            characters: [],
            questFocus: qs.questId,
            conversations: ss ? [this.conversation(ss)] : []
          }
        }
        const Ps = [];
        for (let Ys = this.scripts.length - 1; Ys >= 0; Ys--) {
          const ss = this.scripts[Ys].dialogueLines;
          for (let Ms = ss.length - 1; Ms >= 0; Ms--) Ps.includes(ss[Ms].dialogueSpeakerId) || Ps.push(ss[Ms].dialogueSpeakerId)
        }
        const as = null !== qs.npcId && Ps.includes(qs.npcId) ? qs.npcId : null !== (ss = Ps[0]) && void 0 !== ss ? ss : null;
        return {
          ...Ms,
          characters: Ps.map((ss => {
            var Ms, qs;
            return {
              id: ss,
              styling: null !== (Ms = null === (qs = this.speakers.get(ss)) || void 0 === qs ? void 0 : qs.dialogueSpeakerStyling) && void 0 !== Ms ? Ms : ss,
              selected: ss === as
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ss => ss.dialogueLines.some((ss => ss.dialogueSpeakerId === as)))).map((ss => this.conversation(ss))).reverse()
        }
      }
      conversation(ss) {
        let Ms = null;
        return {
          questId: ss.dialogueQuestId,
          questName: this.translate(ss.dialogueQuestNameKey),
          completed: ss.dialogueQuestCompleted,
          lines: ss.dialogueLines.map(((ss, qs) => {
            var Ps;
            const as = ss.dialogueSpeakerId === Ms || null === (Ps = this.speakers.get(ss.dialogueSpeakerId)) || void 0 === Ps ? void 0 : Ps.dialogueSpeakerStyling;
            return Ms = ss.dialogueSpeakerId, {
              key: qs,
              display: {
                line: {
                  translationKey: ss.dialogueLineKey,
                  params: this.params(ss.dialogueLineParams)
                },
                speakerName: as,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ss) {
        if (void 0 !== ss) return Object.fromEntries(Object.entries(ss).map((ss => {
          let [Ms, qs] = ss;
          return [Ms, "string" === typeof qs ? qs : this.translate(qs.translationKey)]
        })))
      }
    }
    var NP = qs(747),
      uP = qs(1528),
      VP = qs(90);
    const wP = "skyblockAutographsView";

    function rP(ss) {
      const Ms = NP.m[ss];
      return {
        label: Ms.chatTag.map((ss => ss.str)).join(""),
        icon: Ms.icon,
        colour: Ms.mainRGB
      }
    }
    class jP extends Fs {
      constructor(ss) {
        let Ms = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Ms, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      BX(ss) {
        this.signatures = ss.autographSignatures, ss.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Ms, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ss;
        const Ms = null !== (ss = this.signatures) && void 0 !== ss ? ss : [],
          qs = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Ps = [...Ms].sort(((ss, Ms) => Number(null !== Ms.autographRank) - Number(null !== ss.autographRank) || Ms.autographSignedAtMs - ss.autographSignedAtMs)).map((ss => ({
            key: `${ss.autographSignedAtMs}|${ss.autographSignerName}`,
            name: (0, uP.e)(ss.autographSignerName, !VP.featureFlags.canSeeRealPlayerNames),
            rank: null === ss.autographRank ? null : rP(ss.autographRank),
            signedOn: qs.format(ss.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Ps,
          total: Ps.length,
          rankTotal: Ps.filter((ss => null !== ss.rank)).length
        }
      }
    }
    const mP = "skyblockHudView",
      sa = () => {},
      Ma = {
        getItem: () => null,
        setItem: sa,
        removeItem: sa
      };
    class qa {
      constructor(ss) {
        let {
          translate: Ms,
          translateWithIcons: qs,
          setMenuOpen: Ps = sa,
          dismissMenu: as = () => {
            Ps(!1)
          },
          publishSkills: Ys = sa,
          publishQuests: bs = sa,
          publishQuestNotification: gs = sa,
          publishDungeons: vs = sa,
          publishCollections: Fs = sa,
          publishMap: zs = sa,
          publishHud: ds = sa,
          publishPortalTransit: os = sa,
          publishDailyReward: Bs = sa,
          publishMailbox: Os = sa,
          publishQuestGraph: is = sa,
          publishForge: Ds = sa,
          publishSmuggler: ts = sa,
          publishKeepersChair: Gs = sa,
          publishReachLog: Zs = sa,
          publishLampLight: Us = sa,
          publishMagmaward: Ws = sa,
          publishGlowtide: Es = sa,
          publishGlowMeter: cs = sa,
          publishHushWait: Ss = sa,
          publishPassage: ps = sa,
          publishTideCharts: Hs = sa,
          publishRegulars: Ks = sa,
          publishHiddenWaters: ns = sa,
          publishDialogue: Is = sa,
          publishAutographs: ks = sa,
          isLoadingScreenUp: xs = () => !1,
          onDailyRewardCoinLanded: Ls = sa,
          onDailyRewardStarted: Ts = sa,
          onDailyRewardFinished: ls = sa,
          onDailyRewardItemLanded: As = sa,
          onMailboxStarted: fs = sa,
          journeyStorage: Rs = Ma,
          requestTracking: ys = sa,
          requestTravel: Cs = sa,
          requestDungeonEnter: es = sa,
          requestQuestJump: hs = sa,
          requestQuestArrive: Ns = sa,
          requestForge: us = sa,
          requestSmuggle: Vs = sa,
          requestKeepersChairAim: ws = sa,
          requestReachLogOpen: rs = sa,
          requestLampLight: ms = sa,
          requestDialogue: sM = sa
        } = ss;
        this.navigation = void 0, this.map = void 0, this.compass = new Qs, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ss => ss, this.close = () => {
          for (const ss of this.panels) ss.close()
        }, this.setMenuOpen = Ps, this.publishHud = ds, this.portalTransit = new Qq(os, Rs), this.magmaward = new ZP(Ws), this.glowtide = new QP(Es), this.glowMeter = new EP(cs), this.hushWait = new SP(Ss), this.dailyReward = new cq(Bs, (() => xs() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ss => {
          this.quests.setNotificationsHeld(ss)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Ls, Ts, ls, As);
        const MM = ss => {
          this.panels.some((ss => ss.isOpen())) || (ss ? as() : this.setMenuOpen(!1))
        };
        this.skills = new eM(Ys, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Ms, void 0, void 0, MM), this.quests = new wM(bs, ys, Ms, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, MM, gs), this.dungeons = new mM(vs, Ms, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, MM, es), this.collections = new Gq(Fs, Ms, (() => {
          this.beforePanelOpen(this.collections)
        }), MM), this.map = new Xs(zs, Cs, Ms, (() => {
          this.beforePanelOpen(this.map)
        }), MM), this.questGraph = new Lq(is, Ms, (() => {
          this.beforePanelOpen(this.questGraph)
        }), MM, hs, Ns, Rs), this.forge = new MP(Ds, Ms, (() => {
          this.beforePanelOpen(this.forge)
        }), MM, us), this.smuggler = new aP(ts, Ms, (() => {
          this.beforePanelOpen(this.smuggler)
        }), MM, Vs), this.lampLight = new tP(Us, Ms, ms), this.keepersChair = new XP(Gs, Ms, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ss => {
          this.lampLight.onChairClosed(), MM(ss)
        }), ws), this.reachLog = new iP(Zs, Ms, (() => {
          this.beforePanelOpen(this.reachLog)
        }), MM, rs), this.passage = new FP(ps, Ms, (() => {
          this.beforePanelOpen(this.passage)
        }), MM), this.tideCharts = new LP(Hs, Ms, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), MM), this.regulars = new RP(Ks, Ms, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ss => {
          this.regulars.takeReturnToReachLog() && !ss && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), MM(ss)
        })), this.hiddenWaters = new CP(ns), this.dialogue = new hP(Is, Ms, (() => {
          this.beforePanelOpen(this.dialogue)
        }), MM, sM), this.autographs = new jP(ks, (() => {
          this.beforePanelOpen(this.autographs)
        }), MM), this.mailbox = new Kq(Os, (() => xs() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), fs), this.quests.translateWithIcons = null !== qs && void 0 !== qs ? qs : null, this.skills.onLevelUp = ss => {
          this.quests.notify(ss)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new yM(this.map, this.quests, this.compass, Ms)
      }
      getHudSnapshot() {
        const ss = this.hudSnapshot,
          Ms = this.dailyReward.getHeldCoins();
        return null === ss || Ms <= 0 || !("hudPurseCoins" in ss) ? ss : {
          ...ss,
          hudPurseCoins: Math.max(0, ss.hudPurseCoins - Ms)
        }
      }
      receiveHud(ss) {
        this.hudSnapshot = ss, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ss) {
        this.setMenuOpen(!0);
        const Ms = ss === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ss;
        for (const qs of this.panels) qs === ss || Ms && qs === this.reachLog || qs.close();
        this.openingPanel = null
      }
      setTranslator(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ms => this.resolveItemName(Ms, ss);
        this.quests.translateWithIcons = null !== qs && void 0 !== qs ? qs : null, this.navigation.setTranslator(ss, Ms), this.lampLight.setTranslator(ss, Ms), this.mailbox.setItemName(Ps);
        for (const as of this.panels) as.setTranslator(ss, Ms, Ps)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ss of this.panels) ss.dispose()
      }
    }
    var Pa = qs(1345),
      aa = qs.n(Pa),
      Ya = qs(25),
      ba = qs(39585),
      ga = qs(5226),
      va = qs(2500),
      Fa = qs(2334),
      za = qs(36488),
      Xa = qs(1467),
      da = qs(1777),
      oa = qs(1552);

    function Ba(ss) {
      let {
        controller: Ms,
        minimap: qs,
        children: Ps
      } = ss;
      const as = (0, da.i)(mP, Ms.getHudSnapshot()),
        [Ys, bs] = (0, Es.useState)(Ms.skills.getSnapshot().overallLevel);
      (0, da.f)(CM, (ss => {
        bs(ss.overallLevel)
      }));
      const gs = (0, Es.useRef)(null);
      (0, da.f)(Eq, (ss => {
        ! function(ss, Ms) {
          if (null === ss || "function" !== typeof ss.animate) return;
          const qs = Ms ? 1.35 : 1.15;
          ss.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${qs})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Ms ? 320 : 160,
            easing: "ease-out"
          }), ss.classList.toggle("Receiving", !Ms), Ms && (ss.classList.remove("Shine"), ss.offsetWidth, ss.classList.add("Shine"))
        }(gs.current, ss)
      }));
      const {
        t: vs
      } = (0, Xa.H)(), {
        isTouchScreen: Fs
      } = (0, Ya.p)(["isTouchScreen"]), [zs, Xs] = (0, Es.useState)(null);
      return (0, ga.m)(zs, ".SkyblockRightHud"), null !== as || qs ? (0, oa.jsx)(ba.g, {
        placement: "topRight",
        children: (0, oa.jsxs)("div", {
          className: aa()("SkyblockRightHud", {
            TouchScreen: Fs
          }),
          children: [qs, null !== as && (0, oa.jsxs)("div", {
            ref: Xs,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in as ? (0, oa.jsx)("div", {
              className: "SkyblockHudHelp",
              children: as.hudHelpText
            }) : (0, oa.jsxs)(oa.Fragment, {
              children: [(0, oa.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, oa.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, oa.jsx)("strong", {
                    style: {
                      color: ds.G.cyanUiText
                    },
                    children: vs(as.hudZoneNameKey)
                  }), null !== Ys && (0, oa.jsx)("span", {
                    style: {
                      color: ds.G.goldUiText
                    },
                    children: vs("skyblockGame:level", {
                      level: (0, za.h)(Ys)
                    })
                  })]
                }), (0, oa.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: gs,
                  children: [(0, oa.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, oa.jsx)(va.b, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, za.h)(as.hudPurseCoins)]
                })]
              }), as.hudClockText.length > 0 && (0, oa.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, oa.jsx)(Fa.c, {
                  text: as.hudClockText
                })
              })]
            }), Ps, "hudZoneNameKey" in as && (0, oa.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Oa = qs(41624);

    function Ja(ss) {
      let {
        controller: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)();
      return (0, oa.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Ms.display.mountPlayer,
        title: qs("skyblockGame:mapYouAreHere"),
        children: (0, oa.jsx)(Oa.b, {
          icon: "player"
        })
      })
    }
    const ia = qs(41627),
      Da = Object.fromEntries(ia.keys().map((ss => [ss.replace(/^\.\/(.*)\.png$/, "$1"), ia(ss)])));

    function ta(ss, Ms) {
      var qs;
      return null !== (qs = Da[ss]) && void 0 !== qs ? qs : Da[Ms]
    }

    function Ga(ss) {
      let {
        imageKey: Ms,
        fallbackImageKey: qs,
        geometryKey: Ps,
        alt: as,
        className: Ys
      } = ss;
      const [bs, gs] = (0, Es.useState)((() => function(ss, Ms) {
        return [{
          id: 0,
          imageKey: ss,
          geometryKey: Ms,
          phase: "shown"
        }]
      }(Ms, Ps))), vs = function(ss, Ms, qs) {
        const Ps = ss[ss.length - 1];
        if (Ps.imageKey === Ms && Ps.geometryKey === qs) return ss;
        const as = {
          id: Ps.id + 1,
          imageKey: Ms,
          geometryKey: qs,
          phase: "entering"
        };
        return Ps.geometryKey === qs ? [{
          ...Ps,
          phase: "leaving"
        }, as] : [as]
      }(bs, Ms, Ps);
      return vs !== bs && gs(vs), (0, oa.jsx)(oa.Fragment, {
        children: vs.map((ss => (0, oa.jsx)("img", {
          className: aa()("SkyblockMapTerrainImage", Ys, {
            Entering: "entering" === ss.phase,
            Leaving: "leaving" === ss.phase
          }),
          src: ta(ss.imageKey, qs),
          alt: "leaving" === ss.phase ? "" : as,
          onAnimationEnd: () => {
            gs((Ms => function(ss, Ms) {
              return ss.flatMap((ss => ss.id !== Ms ? [ss] : "leaving" === ss.phase ? [] : [{
                ...ss,
                phase: "shown"
              }]))
            }(Ms, ss.id)))
          }
        }, ss.id)))
      })
    }
    var Za = qs(5876),
      Ua = qs(1785);

    function Qa(ss) {
      if ("Tab" !== ss.key) return;
      const Ms = Array.from(ss.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        qs = Ms.indexOf(document.activeElement);
      var Ps;
      if (ss.shiftKey && qs <= 0) ss.preventDefault(), null === (Ps = Ms.at(-1)) || void 0 === Ps || Ps.focus();
      else if (!ss.shiftKey && (-1 === qs || qs === Ms.length - 1)) {
        var as;
        ss.preventDefault(), null === (as = Ms[0]) || void 0 === as || as.focus()
      }
    }

    function Wa() {
      const ss = (0, Es.useRef)(null);
      return (0, Es.useCallback)((Ms => {
        var qs;
        Ms ? (ss.current = document.activeElement, Ms.focus()) : null === (qs = ss.current) || void 0 === qs || qs.focus()
      }), [])
    }

    function Ea(ss) {
      let {
        percent: Ms,
        label: qs,
        levelUpToken: Ps,
        colour: as
      } = ss;
      return (0, oa.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": qs,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Ms,
        "aria-valuetext": qs,
        children: [(0, oa.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Ms/100})`
          }
        }), null !== Ps && void 0 !== Ps && (0, oa.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": as
          }
        }, Ps)]
      })
    }

    function ca(ss) {
      let {
        mount: Ms
      } = ss;
      return (0, oa.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Ms,
        hidden: !0,
        children: (0, oa.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, oa.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, oa.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function Sa(ss, Ms, qs, Ps) {
      (0, Es.useLayoutEffect)((() => {
        const as = ss.current;
        if (!qs || null === Ms || void 0 === Ms || !Ms.local || !as) return;
        const Ys = Array.from(as.querySelectorAll(".SkyblockMapNode")),
          bs = [...Ms.points, ...Ms.portals],
          gs = () => {
            const ss = as.clientWidth,
              qs = as.clientHeight,
              gs = Ys.map(((as, Ys) => {
                const gs = bs[Ys];
                return {
                  id: gs.id,
                  portal: Ys >= Ms.points.length,
                  x: gs.position[0] * ss / 100,
                  y: gs.position[1] * qs / 100,
                  width: as.offsetWidth / Ps,
                  height: as.offsetHeight / Ps
                }
              })),
              vs = new Map(bs.map(((ss, Ms) => [ss.id, Ys[Ms]])));
            for (const Ms of function(ss, Ms, qs) {
                const Ps = [],
                  as = [...ss].sort(((ss, Ms) => Number(Ms.portal) - Number(ss.portal) || ss.id.localeCompare(Ms.id)));
                for (const Ys of as) {
                  const ss = ss => Math.max(Ys.width / 2, Math.min(Ms - Ys.width / 2, ss)),
                    as = ss => Math.max(Ys.height / 2, Math.min(qs - Ys.height / 2, ss)),
                    bs = [ss(Ys.x)],
                    gs = [as(Ys.y)];
                  for (const Ms of Ps) bs.push(ss(Ms.x - (Ms.width + Ys.width) / 2 - 4), ss(Ms.x + (Ms.width + Ys.width) / 2 + 4)), gs.push(as(Ms.y - (Ms.height + Ys.height) / 2 - 4), as(Ms.y + (Ms.height + Ys.height) / 2 + 4));
                  let vs = {
                      ...Ys,
                      x: bs[0],
                      y: gs[0]
                    },
                    Fs = 1 / 0,
                    zs = 1 / 0;
                  for (const Ms of new Set(bs))
                    for (const ss of new Set(gs)) {
                      let qs = 0;
                      for (const bs of Ps) qs += Math.max(0, (Ys.width + bs.width) / 2 + 4 - Math.abs(Ms - bs.x)) * Math.max(0, (Ys.height + bs.height) / 2 + 4 - Math.abs(ss - bs.y));
                      const as = (Ms - Ys.x) ** 2 + (ss - Ys.y) ** 2;
                      (qs < Fs || qs === Fs && as < zs) && (vs = {
                        ...Ys,
                        x: Ms,
                        y: ss
                      }, Fs = qs, zs = as)
                    }
                  Ps.push(vs)
                }
                return Ps
              }(gs, ss, qs)) {
              const ss = vs.get(Ms.id);
              ss.style.left = `${Ms.x}px`, ss.style.top = `${Ms.y}px`
            }
          };
        gs();
        const vs = new ResizeObserver(gs);
        vs.observe(as);
        for (const ss of Ys) vs.observe(ss);
        return () => {
          vs.disconnect()
        }
      }), [ss, Ms, qs, Ps])
    }
    var pa = qs(41719),
      Ha = qs(41734);

    function Ka(ss) {
      var Ms, qs, Ps, as;
      let {
        controller: Ys,
        navigation: bs
      } = ss;
      const gs = (0, da.i)(zs, Ys.getSnapshot()),
        {
          t: vs
        } = (0, Xa.H)(),
        Fs = Wa(),
        Xs = gs.presentation,
        ds = (0, Es.useRef)(null),
        os = (0, Es.useRef)(null),
        Bs = Boolean(gs.open && (null === Xs || void 0 === Xs ? void 0 : Xs.local) && Xs.background),
        Os = (0, pa.d)(ds, Bs, `${gs.open}|${gs.tab}|${null===Xs||void 0===Xs||null===(Ms=Xs.background)||void 0===Ms?void 0:Ms.geometryKey}`, null !== (qs = null === Xs || void 0 === Xs || null === (Ps = Xs.background) || void 0 === Ps ? void 0 : Ps.ratio) && void 0 !== qs ? qs : 2);
      if (Sa(os, Xs, gs.open, Os.view.zoom), !Xs || !gs.open) return null;
      const is = Xs.local ? Xs.background : null,
        Ds = {
          "--map-ratio": String(null !== (as = null === is || void 0 === is ? void 0 : is.ratio) && void 0 !== as ? as : 2),
          backgroundColor: null === is || void 0 === is ? void 0 : is.colour
        },
        ts = {
          "--map-zoom": String(Os.view.zoom),
          transform: `translate(${100*Os.view.x}%, ${100*Os.view.y}%) scale(${Os.view.zoom})`
        };
      return (0, oa.jsx)(Za.b, {
        show: gs.open,
        close: Ys.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Fs,
          onKeyDown: Qa,
          children: [(0, oa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, oa.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, oa.jsx)("h2", {
                id: "skyblockMapTitle",
                children: vs("skyblockGame:map")
              }), Xs.minimap && (0, oa.jsx)("p", {
                children: Xs.minimap.caption
              })]
            }), (0, oa.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ss => (0, oa.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ss === gs.tab ? "true" : void 0,
                className: aa()({
                  Selected: ss === gs.tab
                }),
                "aria-pressed": ss === gs.tab,
                onClick: () => {
                  Ys.selectTab(ss)
                },
                children: vs("local" === ss ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ss)))
            }), (0, oa.jsx)(Ua.f, {
              padIgnore: !0,
              onClick: Ys.dismiss
            })]
          }), (0, oa.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, oa.jsxs)("div", {
              ref: ds,
              className: aa()("SkyblockMapCanvas", {
                Local: Xs.local,
                Overview: !Xs.local,
                Zoomed: Os.view.zoom > 1
              }),
              style: Ds,
              children: [(0, oa.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Bs ? ts : void 0,
                children: (0, oa.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: os,
                  children: [is && (0, oa.jsx)(Ga, {
                    className: "SkyblockMapTerrain",
                    imageKey: is.imageKey,
                    fallbackImageKey: is.fallbackImageKey,
                    geometryKey: is.geometryKey,
                    alt: is.label
                  }), Xs.local && (0, oa.jsx)(ca, {
                    mount: bs.display.mountMapSearchArea
                  }), !Xs.local && (0, oa.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Xs.connections.map((ss => (0, oa.jsx)("line", {
                      className: aa()({
                        Explored: ss.explored
                      }),
                      x1: ss.start[0],
                      y1: ss.start[1],
                      x2: ss.end[0],
                      y2: ss.end[1]
                    }, ss.id)))
                  }), Xs.points.map((ss => {
                    const Ms = !Xs.local && ss.thumbnail ? Da[ss.thumbnail] : void 0;
                    return (0, oa.jsxs)("div", {
                      className: aa()("SkyblockMapNode", {
                        Current: ss.current
                      }),
                      style: {
                        left: `${ss.position[0]}%`,
                        top: `${ss.position[1]}%`
                      },
                      children: [(0, oa.jsxs)(Ua.c, {
                        className: aa()("SkyblockMapPin", {
                          Unknown: !ss.visited,
                          Current: ss.current
                        }),
                        disabled: gs.pending,
                        onClick: () => {
                          Ys.travel(ss.travelKind, ss.travelId)
                        },
                        children: [Ms && (0, oa.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Ms,
                          alt: ""
                        }), !Ms && (0, oa.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, oa.jsx)(Oa.b, {
                            icon: ss.icon
                          })
                        }), (0, oa.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ss.name
                        })]
                      }), ss.current && (0, oa.jsx)("span", {
                        className: aa()("SkyblockMapHereBadge", {
                          Above: ss.position[1] > 50
                        }),
                        children: vs("skyblockGame:mapYouAreHere")
                      })]
                    }, ss.id)
                  })), Xs.portals.map((ss => (0, oa.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ss.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ss.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, oa.jsxs)(Ua.c, {
                      className: "SkyblockMapPin",
                      disabled: gs.pending,
                      onClick: () => {
                        Ys.travel(ss.travelKind, ss.travelId)
                      },
                      children: [(0, oa.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ss.colour
                        },
                        "aria-hidden": "true",
                        children: (0, oa.jsx)(Oa.b, {
                          icon: ss.icon
                        })
                      }), (0, oa.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ss.name
                      })]
                    })
                  }, ss.id))), Xs.local && (0, oa.jsx)(Ja, {
                    controller: bs
                  })]
                })
              }), Bs && (0, oa.jsx)(Ha.b, {
                zoom: Os,
                zoomInLabel: vs("skyblockGame:mapZoomIn"),
                zoomOutLabel: vs("skyblockGame:mapZoomOut")
              }), (0, oa.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: gs.feedback
              })]
            })
          }), (0, oa.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Xs.progress && (0, oa.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, oa.jsx)("span", {
                children: Xs.progress
              }), (0, oa.jsx)(Ea, {
                percent: Xs.percent,
                label: Xs.progress
              })]
            }), Xs.noLandmarks && (0, oa.jsx)("span", {
              children: vs("skyblockGame:mapNoLandmarks")
            }), Xs.canTravel && (0, oa.jsx)("span", {
              className: "SkyblockMapHint",
              children: vs("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function na(ss) {
      let {
        view: Ms,
        controller: qs,
        navigation: Ps
      } = ss;
      const {
        t: as
      } = (0, Xa.H)(), {
        isTouchScreen: Ys
      } = (0, Ya.p)(["isTouchScreen"]);
      return (0, oa.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": as("skyblockGame:mapLocal"),
        children: [Ys && (0, oa.jsx)(Ua.c, {
          className: "SkyblockMinimapOpen",
          onClick: qs.showLocal,
          children: as("skyblockGame:map")
        }), (0, oa.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Ms.colour
          },
          children: [(0, oa.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Ps.display.mountTerrain,
            style: {
              width: Ms.width,
              height: Ms.height
            },
            children: [(0, oa.jsx)(Ga, {
              imageKey: Ms.imageKey,
              fallbackImageKey: Ms.fallbackImageKey,
              geometryKey: Ms.geometryKey,
              alt: Ms.label
            }), (0, oa.jsx)(ca, {
              mount: Ps.display.mountMinimapSearchArea
            }), Ms.markers.map((ss => (0, oa.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ss.position[0]}%`,
                top: `${ss.position[1]}%`,
                color: ss.colour
              },
              title: ss.name,
              children: (0, oa.jsx)(Oa.b, {
                icon: ss.icon
              })
            }, ss.id)))]
          }), (0, oa.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: as("skyblockGame:mapYouAreHere"),
            children: (0, oa.jsx)(Oa.b, {
              icon: "player"
            })
          })]
        }), (0, oa.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Ms.caption
        })]
      })
    }

    function Ia(ss) {
      let {
        controller: Ms
      } = ss;
      return (0, oa.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Ms.display.mountCompass,
        children: [(0, oa.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, oa.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, oa.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function ka(ss) {
      let {
        controller: Ms,
        surface: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xa.H)(), as = (0, da.i)(CM, Ms.getSnapshot()), Ys = Wa();
      return as.enabled ? (0, oa.jsxs)(oa.Fragment, {
        children: ["hud" === qs && (0, oa.jsx)(ba.g, {
          placement: "statBars",
          children: as.hud && (0, oa.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": as.hud.colour
            },
            children: [(0, oa.jsx)(Ea, {
              percent: as.hud.skill.percent,
              label: as.hud.skill.xp,
              levelUpToken: as.hud.levelUpToken,
              colour: as.hud.colour
            }), (0, oa.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, oa.jsxs)("span", {
                children: [as.hud.skill.label, " \xb7 ", as.hud.skill.level]
              }), (0, oa.jsx)("span", {
                children: as.hud.gain
              })]
            })]
          })
        }), "hud" === qs && (0, oa.jsx)(ba.g, {
          children: as.hud && (0, oa.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, oa.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, oa.jsx)("strong", {
                children: as.hud.skill.label
              }), (0, oa.jsx)("span", {
                children: as.hud.gain
              })]
            }), (0, oa.jsx)(Ea, {
              percent: as.hud.skill.percent,
              label: as.hud.skill.xp,
              levelUpToken: as.hud.levelUpToken,
              colour: as.hud.colour
            }), (0, oa.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, oa.jsx)("span", {
                children: as.hud.skill.level
              }), (0, oa.jsx)("span", {
                children: as.hud.skill.xp
              })]
            })]
          })
        }), "menu" === qs && (0, oa.jsx)(Za.b, {
          show: as.open,
          close: Ms.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, oa.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Ys,
            onKeyDown: Qa,
            children: [(0, oa.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, oa.jsxs)("div", {
                children: [(0, oa.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Ps("skyblockGame:skills")
                }), (0, oa.jsx)("p", {
                  children: Ps("skyblockGame:skillsIntro")
                })]
              }), (0, oa.jsx)(Ua.f, {
                padIgnore: !0,
                onClick: Ms.dismiss
              })]
            }), (0, oa.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, oa.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: as.skills.map((ss => (0, oa.jsxs)(Ua.c, {
                  className: aa()("SkyblockSkillCard", {
                    Selected: ss.selected
                  }),
                  ariaPressed: ss.selected,
                  onClick: () => {
                    Ms.select(ss.id)
                  },
                  children: [(0, oa.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, oa.jsx)(va.b, {
                      itemName: ss.icon,
                      amount: 0
                    })
                  }), (0, oa.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, oa.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, oa.jsx)("strong", {
                        children: ss.label
                      }), (0, oa.jsx)("span", {
                        children: ss.level
                      })]
                    }), (0, oa.jsx)(Ea, {
                      percent: ss.percent,
                      label: `${ss.label}: ${ss.xp}`
                    }), (0, oa.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ss.xp
                    })]
                  })]
                }, ss.id)))
              }), as.detail && (0, oa.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, oa.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, oa.jsx)(va.b, {
                    itemName: as.detail.icon,
                    amount: 0
                  })
                }), (0, oa.jsx)("h3", {
                  children: as.detail.label
                }), (0, oa.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: as.detail.level
                }), (0, oa.jsx)("p", {
                  children: as.detail.description
                }), (0, oa.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, oa.jsx)("strong", {
                    children: Ps("skyblockGame:currentBenefit")
                  }), (0, oa.jsx)("span", {
                    children: as.detail.benefit
                  })]
                }), (0, oa.jsx)(Ea, {
                  percent: as.detail.percent,
                  label: as.detail.xp
                }), (0, oa.jsx)("p", {
                  children: as.detail.xp
                }), (0, oa.jsx)("h4", {
                  children: Ps("skyblockGame:earnXp")
                }), (0, oa.jsx)("ul", {
                  children: as.detail.sources.map((ss => (0, oa.jsx)("li", {
                    children: ss
                  }, ss)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var xa = qs(1679),
      La = qs(6558),
      Ta = qs(436);

    function la(ss) {
      let {
        item: Ms
      } = ss;
      return (0, oa.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, oa.jsx)(va.b, {
          itemName: Ms,
          amount: 0
        })
      })
    }

    function Aa(ss) {
      let {
        name: Ms,
        percent: qs,
        progress: Ps
      } = ss;
      return (0, oa.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, oa.jsx)(Ea, {
          percent: qs,
          label: `${(0,Ta.zb)(Ms)}: ${Ps}`
        }), (0, oa.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Ps
        })]
      })
    }

    function fa(ss) {
      let {
        subquests: Ms,
        showDescriptions: qs = !1
      } = ss;
      return (0, oa.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Ms.map((ss => {
          const Ms = qs && "completed" === ss.status,
            Ps = (0, oa.jsxs)("li", {
              className: aa()("SkyblockQuestStep", ss.status, {
                JustFinished: ss.justFinished,
                JustUnlocked: ss.justUnlocked
              }),
              tabIndex: Ms ? 0 : void 0,
              children: [null !== ss.iconItem && (0, oa.jsx)(la, {
                item: ss.iconItem
              }), null === ss.iconItem && (0, oa.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ss.status ? "\u2713" : "skipped" === ss.status ? "\u2212" : "\u25cb"
              }), (0, oa.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, oa.jsx)("strong", {
                  children: (0, oa.jsx)(La.c, {
                    text: ss.name
                  })
                }), qs && !Ms && (0, oa.jsx)("span", {
                  children: (0, oa.jsx)(La.c, {
                    text: ss.description
                  })
                }), null !== ss.barPercent && (0, oa.jsx)(Aa, {
                  name: ss.name,
                  percent: ss.barPercent,
                  progress: ss.progress
                }), null === ss.barPercent && !Ms && (0, oa.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ss.statusLabel
                })]
              })]
            }, ss.id);
          return Ms ? (0, oa.jsx)(xa.f, {
            delayShow: 200,
            tooltipInner: (0, oa.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, oa.jsx)("span", {
                children: (0, oa.jsx)(La.c, {
                  text: ss.description
                })
              }), (0, oa.jsx)("strong", {
                children: ss.statusLabel
              })]
            }),
            children: Ps
          }, ss.id) : Ps
        }))
      })
    }

    function Ra(ss) {
      let {
        quest: Ms,
        select: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xa.H)(), as = Ms.focusStep;
      return (0, oa.jsxs)(Ua.c, {
        className: aa()("SkyblockQuestCard", {
          Selected: Ms.selected,
          Tracked: Ms.tracked
        }),
        onClick: () => {
          qs(Ms.id)
        },
        children: [(0, oa.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, oa.jsx)("strong", {
            children: (0, oa.jsx)(La.c, {
              text: Ms.name
            })
          }), Ms.tracked && (0, oa.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Ps("skyblockGame:currentQuest")
          })]
        }), as && (0, oa.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== as.iconItem && (0, oa.jsx)(la, {
            item: as.iconItem
          }), (0, oa.jsx)(Aa, {
            name: as.name,
            percent: as.barPercent,
            progress: as.progress
          })]
        }), (0, oa.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Ms.progress
        })]
      })
    }

    function ya(ss) {
      let {
        controller: Ms,
        surface: qs
      } = ss;
      const Ps = (0, da.i)(uM, Ms.getSnapshot()),
        {
          t: as
        } = (0, Xa.H)(),
        Ys = Wa();
      return Ps.enabled ? (0, oa.jsxs)(oa.Fragment, {
        children: ["hud" === qs && (0, oa.jsx)(oa.Fragment, {
          children: Ps.tracked && (0, oa.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: NM,
            children: (0, oa.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Ps.trackedStepPulse > 0 && (0, oa.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Ps.trackedStepPulse), (0, oa.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: as("skyblockGame:currentQuest")
              }), (0, oa.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, oa.jsx)("strong", {
                  children: (0, oa.jsx)(La.c, {
                    text: Ps.tracked.name
                  })
                }), null !== Ps.tracked.clock && (0, oa.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Ps.tracked.clock
                })]
              }), (0, oa.jsx)(fa, {
                subquests: Ps.tracked.subquests
              })]
            })
          })
        }), "menu" === qs && (0, oa.jsx)(Za.b, {
          show: Ps.open,
          close: Ms.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, oa.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Ys,
            onKeyDown: Qa,
            children: [(0, oa.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, oa.jsx)("div", {
                children: (0, oa.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: as("skyblockGame:quests")
                })
              }), (0, oa.jsx)(Ua.f, {
                padIgnore: !0,
                onClick: Ms.dismiss
              })]
            }), (0, oa.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, oa.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, oa.jsx)("h3", {
                  children: as("skyblockGame:current")
                }), 0 === Ps.active.length && (0, oa.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: as("skyblockGame:noActiveQuests")
                }), Ps.active.map((ss => (0, oa.jsx)(Ra, {
                  quest: ss,
                  select: Ms.select
                }, ss.id))), (0, oa.jsx)("h3", {
                  children: (0, oa.jsxs)("button", {
                    type: "button",
                    className: aa()("SkyblockQuestSectionToggle", {
                      Expanded: Ps.completedExpanded
                    }),
                    "aria-expanded": Ps.completedExpanded,
                    onClick: Ms.toggleCompleted,
                    children: [(0, oa.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), as("skyblockGame:completed"), (0, oa.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Ps.completed.length
                    })]
                  })
                }), Ps.completedExpanded && 0 === Ps.completed.length && (0, oa.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: as("skyblockGame:noCompletedQuests")
                }), Ps.completedExpanded && Ps.completed.map((ss => (0, oa.jsx)(Ra, {
                  quest: ss,
                  select: Ms.select
                }, ss.id)))]
              }), Ps.detail && (0, oa.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Ps.detail.completed && (0, oa.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: as("skyblockGame:completedQuest")
                }), (0, oa.jsx)("h3", {
                  children: (0, oa.jsx)(La.c, {
                    text: Ps.detail.name
                  })
                }), (0, oa.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, oa.jsx)(La.c, {
                    text: Ps.detail.description
                  })
                }), (0, oa.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Ps.detail.progress, null !== Ps.detail.clock && (0, oa.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Ps.detail.clock
                  })]
                }), (0, oa.jsx)(fa, {
                  subquests: Ps.detail.subquests,
                  showDescriptions: !0
                }), Ps.detail.tracked && (0, oa.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Ps.detail.trackLabel
                }), !Ps.detail.completed && !Ps.detail.tracked && (0, oa.jsx)(Ua.j, {
                  onClick: Ms.trackSelected,
                  disabled: !Ps.detail.canTrack,
                  children: Ps.detail.trackLabel
                }), Ps.detail.canViewDialogue && (0, oa.jsx)(Ua.c, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Ms.viewDialogue,
                  children: as("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Ca = qs(1713),
      ea = qs(4132);

    function ha(ss, Ms, qs, Ps, as) {
      const Ys = ss => "linear" === as ? ss : {
          os: as,
          point: ss
        },
        bs = {};
      for (const [gs, vs] of Ps)
        for (const [Ms, qs] of Object.entries(ss(gs, vs, Ys))) bs[Ms] ??= {
          timeline: []
        }, bs[Ms].timeline.push(qs);
      return {
        vs: Ms,
        loop: qs,
        zs: bs
      }
    }
    const Na = .547,
      ua = .022,
      Va = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      wa = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function ra(ss, Ms, qs) {
      const {
        drop: Ps = 0,
        shift: as = 0,
        torso: Ys = 0,
        nod: bs = 0,
        tilt: gs = 0,
        legs: vs = [0, 0],
        arms: Fs = 0,
        spread: zs = 0
      } = Ms, Xs = Na * Math.cos(Ys) - ua * Math.sin(Ys), ds = Na * Math.sin(Ys) + ua * Math.cos(Ys), os = qs([0, -Ps, as]);
      return {
        LowerBody: {
          timeFraction: ss,
          position: os,
          rotation: qs([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ss,
          position: os,
          rotation: qs([Ys, 0, gs])
        },
        HeadMesh: {
          timeFraction: ss,
          position: qs([0, Xs - Na - Ps, ds - ua + as]),
          rotation: qs([Ys + bs, 0, gs])
        },
        LegLeftMesh: {
          timeFraction: ss,
          rotation: qs([vs[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ss,
          rotation: qs([vs[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: qs([Fs, 0, zs])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: qs([Fs, 0, -zs])
        }
      }
    }

    function ja(ss, Ms, qs) {
      return ha(ra, ss, Ms, qs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function ma(ss) {
      return "number" === typeof ss ? [ss, ss] : ss
    }

    function sY(ss, Ms, qs) {
      const {
        rise: Ps = 0,
        shift: as = 0,
        torso: Ys = 0,
        twist: bs = 0,
        tilt: gs = 0,
        nod: vs = 0,
        cock: Fs = 0,
        arms: zs = 0,
        spread: Xs = 0
      } = Ms, [ds, os] = ma(zs), [Bs, Os] = ma(Xs);
      return {
        TorsoNode: {
          timeFraction: ss,
          position: qs([0, Ps, as]),
          rotation: qs([Ys, bs, gs])
        },
        HeadMesh: {
          timeFraction: ss,
          rotation: qs([vs, 0, Fs])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: qs([ds, 0, Bs])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: qs([os, 0, -Os])
        }
      }
    }
    const MY = [1.0625, -1, 0];

    function qY(ss) {
      return "number" === typeof ss ? [ss, ss] : ss
    }

    function PY(ss, Ms, qs) {
      const {
        drop: Ps = 0,
        shift: as = 0,
        torso: Ys = 0,
        tilt: bs = 0,
        nod: gs = 0,
        cock: vs = 0,
        legs: Fs = [0, 0],
        arms: zs = 0,
        spread: Xs = 0
      } = Ms, [ds, os] = qY(zs), [Bs, Os] = qY(Xs), is = -Ys, Ds = -bs, [ts, Gs, Zs] = function(ss, Ms) {
        const [qs, Ps, as] = [-MY[0], MY[1], -MY[2]], Ys = qs * Math.cos(Ms) - Ps * Math.sin(Ms), bs = qs * Math.sin(Ms) + Ps * Math.cos(Ms);
        return [Ys - qs, -(bs * Math.cos(ss) - as * Math.sin(ss) - Ps), bs * Math.sin(ss) + as * Math.cos(ss) - as]
      }(is, Ds), Us = qs([0, -Ps, as]);
      return {
        TorsoNode: {
          timeFraction: ss,
          position: qs([ts, Gs - Ps, Zs + as]),
          rotation: qs([is, 0, Ds])
        },
        HeadMesh: {
          timeFraction: ss,
          rotation: qs([-gs, 0, -vs])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: qs([-ds, 0, -Bs])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: qs([-os, 0, Os])
        },
        LegLeftMesh: {
          timeFraction: ss,
          position: Us,
          rotation: qs([-Fs[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ss,
          position: Us,
          rotation: qs([-Fs[1], 0, 0])
        }
      }
    }
    var aY = qs(40142),
      YY = qs(41520),
      bY = qs(41740);

    function gY(ss, Ms, qs) {
      var Ps, as;
      const Ys = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ss + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ss) * qs
        },
        [bs, gs] = null !== (Ps = ss.legs) && void 0 !== Ps ? Ps : [0, 0],
        [vs, Fs] = null !== (as = Ms.legs) && void 0 !== as ? as : [0, 0];
      return {
        drop: Ys(ss.drop, Ms.drop),
        shift: Ys(ss.shift, Ms.shift),
        torso: Ys(ss.torso, Ms.torso),
        nod: Ys(ss.nod, Ms.nod),
        tilt: Ys(ss.tilt, Ms.tilt),
        legs: [Ys(bs, vs), Ys(gs, Fs)],
        arms: Ys(ss.arms, Ms.arms),
        spread: Ys(ss.spread, Ms.spread)
      }
    }
    const vY = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      FY = ja(4400, !0, [
        [0, vY],
        [.16, {
          ...vY,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, vY],
        [.44, {
          ...vY,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, gY(vY, Va, .7)],
        [.66, gY(vY, Va, .78)],
        [.74, gY(vY, wa, .65)],
        [.86, {
          ...vY,
          drop: .14
        }],
        [1, vY]
      ], "catmull-rom-spline"),
      zY = {
        ...vY,
        drop: .14,
        torso: .3,
        spread: .4
      },
      XY = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      dY = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      oY = {
        caveGolem: FY,
        magmaGolem: ja(3600, !0, [
          [0, zY],
          [.12, {
            ...zY,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...zY,
            tilt: -.08
          }],
          [.4, {
            ...zY,
            tilt: .06,
            drop: .11
          }],
          [.52, gY(zY, Va, .9)],
          [.62, gY(zY, wa, .8)],
          [.7, gY(zY, wa, .45)],
          [.78, gY(zY, wa, .85)],
          [.9, {
            ...zY,
            drop: .17
          }],
          [1, zY]
        ], "catmull-rom-spline"),
        frostWraith: function(ss, Ms, qs) {
          return ha(sY, ss, Ms, qs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, XY],
          [.14, {
            ...XY,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...XY,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...XY,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...XY,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...XY,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...XY,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...XY,
            rise: .16,
            tilt: -.04
          }],
          [1, XY]
        ], "catmull-rom-spline"),
        tikiTerror: function(ss, Ms, qs) {
          return ha(PY, ss, Ms, qs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, dY],
          [.16, {
            ...dY,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, dY],
          [.44, {
            ...dY,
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
            ...dY,
            drop: .1
          }],
          [1, dY]
        ], "catmull-rom-spline")
      },
      BY = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      OY = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      JY = Object.fromEntries(Object.entries(oY).map((ss => {
        let [Ms, qs] = ss;
        return [Ms, (0, bY.d)((0, aY.c)(qs), Ms)]
      })));

    function iY(ss) {
      const Ms = function(ss) {
        var Ms;
        const qs = (0, YY.g)(ss).poseRig;
        return null !== (Ms = OY[ss]) && void 0 !== Ms ? Ms : void 0 === qs ? null : BY[qs]
      }(ss);
      return null === Ms ? null : JY[Ms]
    }

    function DY(ss) {
      return {
        "--difficulty-colour": ss
      }
    }
    const tY = (0, Es.lazy)((() => (0, ea.b)(qs.e(248).then((() => qs(56458))), (ss => ss.MobPreview))));

    function GY(ss) {
      var Ms, qs, Ps;
      let {
        picker: as,
        controller: Ys
      } = ss;
      const {
        t: bs
      } = (0, Xa.H)(), gs = Wa(), {
        page: vs
      } = as;
      return (0, oa.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: gs,
        onKeyDown: ss => {
          "ArrowLeft" === ss.key ? (ss.preventDefault(), ss.stopPropagation(), Ys.previous()) : "ArrowRight" === ss.key ? (ss.preventDefault(), ss.stopPropagation(), Ys.next()) : Qa(ss)
        },
        style: DY(vs.colour),
        children: [(0, oa.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, oa.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: as.dungeonName
          }), (0, oa.jsx)(Ua.f, {
            padIgnore: !0,
            onClick: Ys.dismiss
          })]
        }), (0, oa.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, oa.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, oa.jsx)(Ua.c, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !as.canPrevious,
              onClick: Ys.previous,
              children: (0, oa.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, oa.jsx)(Ca.c, {
                  name: "angle-up"
                })
              })
            }), (0, oa.jsxs)("div", {
              className: aa()("SkyblockBossPickerBoss", {
                Locked: !vs.unlocked
              }),
              children: [null !== vs.bossMobType && (0, oa.jsx)(Es.Suspense, {
                fallback: (0, oa.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, oa.jsx)(tY, {
                  className: "SkyblockBossPickerModel",
                  mobType: vs.bossMobType,
                  variation: vs.bossMobVariation,
                  animation: null !== (Ms = iY(vs.bossMobType)) && void 0 !== Ms ? Ms : void 0
                })
              }), null === vs.bossMobType && (0, oa.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, oa.jsx)(Ua.c, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !as.canNext,
              onClick: Ys.next,
              children: (0, oa.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, oa.jsx)(Ca.c, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, oa.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, oa.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [vs.beaten && (0, oa.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), vs.label]
            }), (0, oa.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (qs = vs.bossName) && void 0 !== qs ? qs : "???"
            }), (0, oa.jsxs)("span", {
              className: aa()("SkyblockBossPickerRecord", {
                Locked: null !== vs.lockedHint
              }),
              children: [null !== vs.lockedHintHighlight && (0, oa.jsxs)(oa.Fragment, {
                children: [vs.lockedHintHighlight.before, (0, oa.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: DY(vs.lockedHintHighlight.colour),
                  children: [null !== vs.lockedHintHighlight.icon && (0, oa.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, oa.jsx)(va.b, {
                      itemName: vs.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), vs.lockedHintHighlight.name]
                }), vs.lockedHintHighlight.after]
              }), null === vs.lockedHintHighlight && (null !== (Ps = vs.lockedHint) && void 0 !== Ps ? Ps : vs.summary)]
            })]
          }), (0, oa.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: as.pages.map((ss => (0, oa.jsx)("span", {
              className: aa()("SkyblockBossPickerDot", {
                Current: ss.current,
                Locked: !ss.unlocked
              }),
              style: DY(ss.colour)
            }, ss.difficulty)))
          }), (0, oa.jsx)(Ua.p, {
            className: "SkyblockBossPickerFight",
            disabled: !vs.unlocked,
            onClick: Ys.enter,
            children: bs("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function ZY(ss) {
      let {
        dungeon: Ms,
        select: qs
      } = ss;
      return (0, oa.jsxs)(Ua.c, {
        className: aa()("SkyblockDungeonCard", {
          Selected: Ms.selected
        }),
        onClick: () => {
          qs(Ms.id)
        },
        children: [(0, oa.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, oa.jsx)("strong", {
            children: Ms.name
          }), (0, oa.jsx)("span", {
            children: Ms.beatenSummary
          })]
        }), (0, oa.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Ms.difficulties.map((ss => (0, oa.jsxs)("span", {
            className: aa()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ss.beaten
            }),
            style: DY(ss.colour),
            title: ss.summary,
            children: [ss.beaten && (0, oa.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ss.label]
          }, ss.difficulty)))
        })]
      })
    }

    function UY(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(jM, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xa.H)(),
        as = Wa();
      return qs.enabled ? (0, oa.jsxs)(Za.b, {
        show: qs.open,
        close: Ms.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [qs.picker && (0, oa.jsx)(GY, {
          picker: qs.picker,
          controller: Ms
        }), !qs.picker && (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: as,
          onKeyDown: Qa,
          children: [(0, oa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Ps("skyblockGame:dungeons")
              }), (0, oa.jsx)("p", {
                children: Ps("skyblockGame:dungeonsIntro")
              })]
            }), (0, oa.jsx)(Ua.f, {
              padIgnore: !0,
              onClick: Ms.dismiss
            })]
          }), (0, oa.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, oa.jsx)("div", {
              className: "SkyblockDungeonList",
              children: qs.dungeons.map((ss => (0, oa.jsx)(ZY, {
                dungeon: ss,
                select: Ms.select
              }, ss.id)))
            }), qs.detail && (0, oa.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, oa.jsx)("h3", {
                children: qs.detail.name
              }), (0, oa.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: qs.detail.difficulties.map((ss => (0, oa.jsxs)("li", {
                  className: aa()("SkyblockDungeonRecord", {
                    Beaten: ss.beaten
                  }),
                  children: [(0, oa.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: DY(ss.colour),
                    children: [ss.beaten && (0, oa.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ss.label]
                  }), (0, oa.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: ss.summary
                  })]
                }, ss.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function QY(ss) {
      let {
        collection: Ms,
        select: qs
      } = ss;
      return (0, oa.jsxs)(Ua.c, {
        className: aa()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Ms.selected,
          Locked: Ms.locked
        }),
        ariaPressed: Ms.selected,
        onClick: () => {
          qs(Ms.id)
        },
        children: [(0, oa.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, oa.jsx)(va.b, {
            itemName: Ms.icon,
            amount: 0
          })
        }), (0, oa.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, oa.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, oa.jsx)("strong", {
              children: Ms.name
            }), (0, oa.jsx)("span", {
              children: Ms.tier
            })]
          }), (0, oa.jsx)(Ea, {
            percent: Ms.percent,
            label: `${Ms.name}: ${Ms.progress}`
          }), (0, oa.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Ms.progress
          })]
        })]
      })
    }

    function WY(ss) {
      let {
        collection: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)();
      return (0, oa.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, oa.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, oa.jsx)(va.b, {
            itemName: Ms.icon,
            amount: 0
          })
        }), (0, oa.jsx)("h3", {
          children: Ms.name
        }), (0, oa.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Ms.tier
        }), (0, oa.jsx)("p", {
          children: Ms.locked ? qs("skyblockGame:collectionLocked") : Ms.count
        }), null !== Ms.nextReward && (0, oa.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, oa.jsx)("strong", {
            children: qs("skyblockGame:collectionNextReward")
          }), (0, oa.jsx)("span", {
            children: Ms.nextReward
          })]
        }), (0, oa.jsx)(Ea, {
          percent: Ms.percent,
          label: Ms.progress
        }), (0, oa.jsx)("p", {
          children: Ms.progress
        })]
      })
    }

    function EY(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(tq, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xa.H)(),
        as = Wa();
      return qs.enabled ? (0, oa.jsx)(Za.b, {
        show: qs.open,
        close: Ms.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: as,
          onKeyDown: Qa,
          children: [(0, oa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Ps("skyblockGame:collections")
              }), (0, oa.jsxs)("p", {
                children: [Ps("skyblockGame:collectionsIntro"), " ", qs.tiersUnlocked]
              })]
            }), (0, oa.jsx)(Ua.f, {
              padIgnore: !0,
              onClick: Ms.dismiss
            })]
          }), (0, oa.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: qs.categories.map((ss => (0, oa.jsxs)(Ua.c, {
              className: aa()("SkyblockCollectionCategory", {
                Selected: ss.selected
              }),
              ariaPressed: ss.selected,
              padTabSelected: ss.selected,
              onClick: () => {
                Ms.selectCategory(ss.id)
              },
              children: [(0, oa.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, oa.jsx)(va.b, {
                  itemName: ss.icon,
                  amount: 0
                })
              }), (0, oa.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, oa.jsx)("strong", {
                  children: ss.label
                }), (0, oa.jsx)("span", {
                  children: ss.tiers
                })]
              })]
            }, ss.id)))
          }), (0, oa.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, oa.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: qs.collections.map((ss => (0, oa.jsx)(QY, {
                collection: ss,
                select: Ms.select
              }, ss.id)))
            }), qs.detail && (0, oa.jsx)(WY, {
              collection: qs.detail
            })]
          })]
        })
      }) : null
    }
    const cY = ["completed", "active", "available", "locked"],
      SY = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function pY(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(nq, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xa.H)(),
        as = Wa();
      return qs.enabled ? (0, oa.jsx)(Za.b, {
        show: qs.open,
        close: Ms.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: as,
          onKeyDown: Qa,
          children: [(0, oa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Ps("skyblockDevQuests:title")
              }), (0, oa.jsx)("p", {
                children: Ps("skyblockDevQuests:intro")
              })]
            }), (0, oa.jsx)(Ua.f, {
              onClick: Ms.dismiss
            })]
          }), (0, oa.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [cY.map((ss => (0, oa.jsx)("span", {
              className: aa()("SkyblockQuestGraphLegendState", ss),
              children: Ps(`skyblockDevQuests:state_${ss}`)
            }, ss))), SY.map((ss => (0, oa.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, oa.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, oa.jsx)("line", {
                  className: aa()("SkyblockQuestGraphEdge", ss),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Ps(`skyblockDevQuests:edge_${ss}`)]
            }, ss)))]
          }), (0, oa.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, oa.jsxs)("div", {
              className: aa()("SkyblockQuestGraphCanvas", {
                Planning: qs.planning
              }),
              style: {
                width: qs.width,
                height: qs.height
              },
              children: [(0, oa.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: qs.width,
                height: qs.height,
                "aria-hidden": "true",
                children: [(0, oa.jsx)("defs", {
                  children: (0, oa.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, oa.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), qs.edges.map((ss => (0, oa.jsx)("path", {
                  className: aa()("SkyblockQuestGraphEdge", ss.kind, {
                    InPlan: ss.inPlan
                  }),
                  d: ss.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ss.key)))]
              }), qs.nodes.map((ss => (0, oa.jsxs)("button", {
                type: "button",
                className: aa()("SkyblockQuestGraphNode", ss.state, {
                  InPlan: ss.inPlan,
                  Hovered: ss.hovered
                }),
                style: {
                  left: ss.left,
                  top: ss.top,
                  width: 190,
                  height: 52
                },
                title: ss.id,
                onMouseEnter: () => {
                  Ms.hover(ss.id)
                },
                onMouseLeave: () => {
                  Ms.hover(null)
                },
                onFocus: () => {
                  Ms.hover(ss.id)
                },
                onBlur: () => {
                  Ms.hover(null)
                },
                onClick: () => {
                  Ms.jump(ss.id)
                },
                children: [(0, oa.jsx)("strong", {
                  children: ss.name
                }), (0, oa.jsx)("span", {
                  children: ss.detail
                })]
              }, ss.id)))]
            })
          })]
        })
      }) : null
    }
    const HY = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      KY = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${hq}ms`,
        "--forge-duration": "2150ms"
      },
      nY = Array.from({
        length: 18
      }, ((ss, Ms) => ({
        "--ember-left": `${(4+92*(.618034*Ms%1)).toFixed(1)}%`,
        "--ember-size": 3 + Ms % 3 * 2 + "px",
        "--ember-drift": 14 * (Ms % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Ms%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Ms%8).toFixed(2)}s`
      })));

    function IY(ss) {
      if (ss.style.removeProperty("--part-size"), null === ss.parentElement || "wrap" === getComputedStyle(ss.parentElement).flexWrap) return;
      const Ms = [...ss.children],
        qs = getComputedStyle(ss),
        Ps = parseFloat(qs.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        as = (ss.clientHeight - parseFloat(qs.rowGap) * (Ms.length - 1)) / Ms.length,
        Ys = Ms.map((ss => {
          const Ms = getComputedStyle(ss),
            qs = ss.querySelector("h3"),
            Ys = ss.querySelector(".SkyblockForgeParts");
          if (null === qs || null === Ys) return Ps;
          const bs = as - parseFloat(Ms.paddingTop) - parseFloat(Ms.paddingBottom) - qs.offsetHeight - parseFloat(getComputedStyle(qs).marginBottom),
            gs = parseFloat(getComputedStyle(Ys).columnGap),
            vs = Ys.children.length;
          let Fs = 0;
          for (let Ps = 1; Ps <= vs; Ps++) {
            const ss = Math.ceil(vs / Ps);
            Fs = Math.max(Fs, Math.min((Ys.clientWidth - gs * (Ps - 1)) / Ps, (bs - gs * (ss - 1)) / ss))
          }
          return Fs
        }));
      ss.style.setProperty("--part-size", `${Math.floor(Math.max(Ps,Math.min(...Ys)))}px`)
    }

    function kY(ss) {
      var Ms, qs, Ps, as, Ys;
      let {
        controller: bs
      } = ss;
      const gs = (0, da.i)(mq, bs.getSnapshot()),
        {
          t: vs
        } = (0, Xa.H)(),
        Fs = Wa(),
        zs = function() {
          const ss = (0, Es.useRef)(null),
            Ms = (0, Es.useRef)(null);
          return (0, Es.useLayoutEffect)((() => {
            null !== ss.current && IY(ss.current)
          })), (0, Es.useCallback)((qs => {
            var Ps;
            null === (Ps = Ms.current) || void 0 === Ps || Ps.disconnect(), Ms.current = null, ss.current = qs, null !== qs && (Ms.current = new ResizeObserver((() => {
              IY(qs)
            })), Ms.current.observe(qs))
          }), [])
        }(),
        Xs = function(ss) {
          const Ms = (0, Es.useRef)(null);
          return (0, Es.useLayoutEffect)((() => {
            const ss = Ms.current;
            if (null !== ss) {
              ss.style.removeProperty("font-size");
              for (let Ms = 1.7; Ms > 1.1 && ss.scrollWidth > ss.clientWidth; Ms -= .1) ss.style.fontSize = Ms - .1 + "rem"
            }
          }), [ss]), (0, Es.useCallback)((ss => {
            Ms.current = ss
          }), [])
        }(null === (Ms = gs.preview) || void 0 === Ms ? void 0 : Ms.name),
        os = (0, Es.useRef)(null),
        Bs = (0, Es.useRef)({}),
        Os = gs.forging,
        is = null !== (qs = null === Os || void 0 === Os ? void 0 : Os.preview.tier) && void 0 !== qs ? qs : 0,
        Ds = null !== (Ps = null === Os || void 0 === Os ? void 0 : Os.preview.named) && void 0 !== Ps && Ps,
        ts = (0, Es.useMemo)((() => {
          return null === Os ? null : {
            flames: (ss = is, Ms = Ds, Array.from({
              length: 26 + 6 * ss + (Ms ? 20 : 0)
            }, ((ss, Ms) => {
              const qs = Ms < 6,
                Ps = Math.random() * Math.PI * 2,
                as = qs ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Ys = Math.cos(Ps) * as,
                bs = Math.sin(Ps) * as - 2 - 3 * Math.random(),
                gs = Math.random(),
                [vs, Fs, zs] = qs ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : gs < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : gs < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [gs < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": vs,
                "--x0": `${(.15*Ys).toFixed(2)}rem`,
                "--y0": `${(.15*bs).toFixed(2)}rem`,
                "--x": `${Ys.toFixed(2)}rem`,
                "--y": `${bs.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Fs.toFixed(2)}rem`,
                "--duration": `${Math.round(zs)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: Vq(is, Ds)
          };
          var ss, Ms
        }), [null === Os || void 0 === Os ? void 0 : Os.id]);
      if (!gs.enabled) return null;
      const Gs = gs.preview,
        Zs = gs.arriving,
        Us = null !== Zs && !Zs.sameSword,
        Qs = null !== Gs && (0, oa.jsx)(va.b, {
          itemName: Gs.baseSword,
          amount: 0,
          enchantmentTier: Gs.enchantmentTier
        });
      return (0, oa.jsx)(Za.b, {
        show: gs.open,
        close: bs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Fs,
          onKeyDown: Qa,
          children: [(0, oa.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: nY.map(((ss, Ms) => (0, oa.jsx)("span", {
              style: ss
            }, Ms)))
          }), (0, oa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: vs("skyblockGame:forgeTitle")
              }), (0, oa.jsx)("p", {
                children: vs("skyblockGame:forgeIntro")
              })]
            }), (0, oa.jsx)(Ua.f, {
              onClick: bs.dismiss
            })]
          }), (0, oa.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, oa.jsx)("div", {
              ref: zs,
              className: aa()("SkyblockForgeSlots", {
                Locked: null !== Os
              }),
              children: gs.slots.map((ss => (0, oa.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, oa.jsx)("h3", {
                  children: ss.label
                }), (0, oa.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ss.parts.map((Ms => (0, oa.jsx)("button", {
                    type: "button",
                    className: aa()("SkyblockForgePart", {
                      Selected: Ms.selected,
                      Missing: Ms.placeholder
                    }),
                    disabled: Ms.placeholder,
                    title: Ms.placeholder ? vs("skyblockGame:forgePickParts") : Ms.itemName,
                    "aria-pressed": Ms.selected,
                    onClick: () => {
                      bs.select(ss.kind, Ms.material)
                    },
                    children: (0, oa.jsx)(va.b, {
                      itemName: Ms.itemName,
                      amount: Ms.owned
                    })
                  }, Ms.material)))
                })]
              }, ss.kind)))
            }), (0, oa.jsxs)("div", {
              className: aa()("SkyblockForgeAnvil", {
                Named: null === Gs || void 0 === Gs ? void 0 : Gs.named
              }),
              style: {
                "--tier": null === Gs ? "transparent" : ds.yb[Gs.enchantmentTier]
              },
              children: [(0, oa.jsxs)("div", {
                className: aa()("SkyblockForgeAltar", {
                  Forging: null !== Os
                }),
                style: null === Os ? void 0 : KY,
                children: [(0, oa.jsxs)("div", {
                  className: aa()("SkyblockForgeMount", {
                    Arrive: null !== Zs
                  }),
                  children: [null === Gs && (0, oa.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, oa.jsx)(va.b, {
                      itemName: gs.unformedSword,
                      amount: 0
                    })
                  }), null !== Gs && (0, oa.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Gs && null === Os && (0, oa.jsx)("div", {
                    ref: os,
                    className: "SkyblockForgeFloat",
                    children: (0, oa.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Qs
                    })
                  }), null !== Gs && (0, oa.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: uq.map(((ss, Ms) => (0, oa.jsx)("span", {
                      className: aa()({
                        Rune: "" !== ss.rune
                      }),
                      style: ss.style,
                      children: ss.rune
                    }, Ms)))
                  }), null !== Os && null !== ts && (0, oa.jsxs)(oa.Fragment, {
                    children: [(0, oa.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, oa.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: ts.flames.map(((ss, Ms) => (0, oa.jsx)("span", {
                        style: ss
                      }, Ms)))
                    }), (0, oa.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Bs.current,
                      children: (0, oa.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Qs
                      })
                    }), (0, oa.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, oa.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (is >= 4 || Ds) && (0, oa.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, oa.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: ts.sparks.map(((ss, Ms) => (0, oa.jsx)("span", {
                        style: ss
                      }, Ms)))
                    }), (0, oa.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, oa.jsx)("p", {
                  className: aa()("SkyblockForgeStatus", null === (as = gs.status) || void 0 === as ? void 0 : as.tone),
                  children: null === (Ys = gs.status) || void 0 === Ys ? void 0 : Ys.text
                })]
              }), null === Gs && (0, oa.jsx)("p", {
                className: aa()("SkyblockForgeName Waiting", {
                  ArriveText: Us
                }),
                children: vs(gs.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Gs && (0, oa.jsx)("h3", {
                ref: Xs,
                className: aa()("SkyblockForgeName", {
                  ArriveText: Us
                }),
                title: Gs.name,
                children: Gs.name
              }), (null === Gs || void 0 === Gs ? void 0 : Gs.named) && (0, oa.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: vs("skyblockGame:forgeSecret")
              }), (0, oa.jsxs)(Ua.p, {
                className: "SkyblockForgeButton",
                disabled: !gs.canForge,
                title: null === Gs ? void 0 : vs("skyblockGame:forgeCoalOwned", {
                  owned: String(gs.coalOwned)
                }),
                onClick: () => {
                  Bs.current = function(ss) {
                    const Ms = null === ss ? "none" : getComputedStyle(ss).transform,
                      qs = new DOMMatrixReadOnly("none" === Ms ? void 0 : Ms);
                    return {
                      "--settle-y": `${qs.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(qs.b,qs.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(os.current), jq(), bs.forge(!(0, kM.d)())
                },
                children: [vs("skyblockGame:forgeButton"), null !== Gs && (0, oa.jsxs)("span", {
                  className: aa()("SkyblockForgeCost", {
                    Short: Gs.coalShort
                  }),
                  children: [(0, oa.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, oa.jsx)(va.b, {
                      itemName: Tq.d,
                      amount: 0
                    })
                  }), Gs.coalCost]
                })]
              })]
            }), (0, oa.jsxs)("div", {
              className: aa()("SkyblockForgeDetails", {
                Named: null === Gs || void 0 === Gs ? void 0 : Gs.named
              }),
              children: [(0, oa.jsx)("p", {
                className: aa()("SkyblockForgeLore", {
                  ArriveText: Us
                }),
                title: null === Gs || void 0 === Gs ? void 0 : Gs.lore,
                children: null === Gs || void 0 === Gs ? void 0 : Gs.lore
              }), (0, oa.jsxs)("dl", {
                className: aa()("SkyblockForgeStats", {
                  ArriveText: Us
                }),
                children: [null === Gs && HY.map((ss => (0, oa.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, oa.jsx)("dt", {
                    children: vs(ss)
                  }), (0, oa.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ss))), null === Gs || void 0 === Gs ? void 0 : Gs.stats.map((ss => (0, oa.jsxs)("div", {
                  className: aa()("SkyblockForgeStat", {
                    Better: ss.better
                  }),
                  children: [(0, oa.jsx)("dt", {
                    children: ss.label
                  }), (0, oa.jsx)("dd", {
                    children: ss.value
                  })]
                }, ss.label)))]
              }), (0, oa.jsx)("ul", {
                className: aa()("SkyblockForgeEffects", {
                  ArriveText: Us
                }),
                children: null === Gs || void 0 === Gs ? void 0 : Gs.effects.map((ss => (0, oa.jsx)("li", {
                  children: ss
                }, ss)))
              })]
            })]
          })]
        })
      })
    }
    var xY = qs(41749);

    function LY(ss) {
      let {
        itemName: Ms,
        amount: qs,
        owned: Ps
      } = ss;
      return (0, oa.jsxs)("span", {
        className: aa()("SmugglerPackPrice", {
          Short: qs > Ps
        }),
        children: [(0, oa.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, oa.jsx)(va.b, {
            itemName: Ms,
            amount: 0
          })
        }), (0, oa.jsx)("span", {
          children: (0, za.h)(qs)
        })]
      })
    }

    function TY(ss, Ms) {
      return Ms.justBought ? ss.justBought : Ms.soldOut ? ss.soldOut : ss.buy
    }

    function lY(ss) {
      let {
        keys: Ms,
        deal: qs,
        pending: Ps,
        boughtCount: as,
        onBuy: Ys
      } = ss;
      const {
        t: bs
      } = (0, Xa.H)(), gs = function(ss) {
        return ss.prices.every((ss => {
          let {
            amount: Ms,
            owned: qs
          } = ss;
          return Ms <= qs
        }))
      }(qs);
      return (0, oa.jsxs)("div", {
        className: aa()("SmugglerPackPocket", {
          Bought: qs.justBought,
          Unaffordable: !gs,
          SoldOut: qs.soldOut && !qs.justBought
        }),
        children: [(0, oa.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, oa.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, oa.jsx)(va.b, {
            itemName: qs.itemName,
            amount: 0,
            enchantmentTier: qs.enchantmentTier
          }), qs.amount > 1 && (0, oa.jsx)("span", {
            className: "SmugglerPackAmount",
            children: bs(Ms.amount, {
              amount: qs.amount
            })
          })]
        }), (0, oa.jsx)("h3", {
          children: qs.displayName
        }), (0, oa.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, oa.jsx)("div", {
            className: "SmugglerPackPrices",
            children: qs.prices.map((ss => (0, oa.jsx)(LY, {
              ...ss
            }, ss.itemName)))
          }), (0, oa.jsx)(Ua.c, {
            className: "SmugglerPackBuy",
            disabled: qs.soldOut || !gs || Ps,
            onClick: () => {
              Ys(qs.slot)
            },
            children: bs(TY(Ms, qs))
          })]
        })]
      }, qs.justBought ? as : 0)
    }

    function AY(ss) {
      let {
        keys: Ms,
        open: qs,
        onDismiss: Ps,
        wallet: as,
        deals: Ys,
        rotatesAtMs: bs,
        status: gs,
        pending: vs,
        boughtCount: Fs,
        onBuy: zs,
        panelRef: Xs,
        onKeyDown: ds
      } = ss;
      const {
        t: os
      } = (0, Xa.H)(), Bs = (0, xY.b)(Ms, bs, qs);
      return (0, oa.jsx)(Za.b, {
        show: qs,
        close: Ps,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, oa.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Xs,
          onKeyDown: ds,
          children: [(0, oa.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, oa.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, oa.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "smugglerPackTitle",
                children: os(Ms.title)
              }), (0, oa.jsx)("p", {
                children: os(Ms.intro)
              })]
            }), (0, oa.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, oa.jsx)("div", {
                className: "SmugglerPackWallet",
                children: as.map((ss => {
                  let {
                    itemName: Ms,
                    amount: qs
                  } = ss;
                  return (0, oa.jsx)(LY, {
                    itemName: Ms,
                    amount: qs,
                    owned: qs
                  }, Ms)
                }))
              }), (0, oa.jsx)(Ua.f, {
                onClick: Ps
              })]
            })]
          }), (0, oa.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Ys.map((ss => (0, oa.jsx)(lY, {
              keys: Ms,
              deal: ss,
              pending: vs,
              boughtCount: Fs,
              onBuy: zs
            }, ss.slot)))
          }), (0, oa.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, oa.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Bs
            }), null !== gs && (0, oa.jsx)("span", {
              className: aa()("SmugglerPackStatus", gs.tone),
              children: gs.text
            })]
          })]
        })
      })
    }
    const fY = "Doom Rivet",
      RY = "Doom Crest",
      yY = {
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

    function CY(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(qP, Ms.getSnapshot()),
        Ps = Wa();
      return qs.enabled ? (0, oa.jsx)(AY, {
        keys: yY,
        open: qs.open,
        onDismiss: Ms.dismiss,
        wallet: [{
          itemName: fY,
          amount: qs.rivetsOwned
        }, {
          itemName: RY,
          amount: qs.crestsOwned
        }],
        deals: qs.deals.map((ss => ({
          ...ss,
          prices: [{
            itemName: fY,
            amount: ss.rivets,
            owned: qs.rivetsOwned
          }, {
            itemName: RY,
            amount: ss.crests,
            owned: qs.crestsOwned
          }].filter((ss => {
            let {
              amount: Ms
            } = ss;
            return Ms > 0
          }))
        }))),
        rotatesAtMs: qs.rotatesAtMs,
        status: qs.status,
        pending: qs.pending,
        boughtCount: qs.boughtCount,
        onBuy: Ms.buy,
        panelRef: Ps,
        onKeyDown: Qa
      }) : null
    }

    function eY(ss) {
      let {
        phase: Ms,
        className: qs
      } = ss;
      return (0, oa.jsx)("span", {
        className: aa()("SkyblockMoon", `Moon-${Ms}`, qs),
        "aria-hidden": "true"
      })
    }

    function hY(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(YP, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xa.H)();
      return qs.enabled ? (0, oa.jsx)(ba.g, {
        placement: "statBars",
        children: (0, oa.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: aa()("SkyblockPassageChip", qs.open && "Open"),
          "aria-label": Ps("skyblockGame:passageChipLabel", {
            phase: qs.phaseName
          }),
          title: Ps("skyblockGame:passageChipLabel", {
            phase: qs.phaseName
          }),
          onMouseDown: ss => {
            ss.preventDefault()
          },
          onClick: Ms.toggle,
          children: (0, oa.jsx)(eY, {
            phase: qs.phase
          }, qs.phase)
        })
      }) : null
    }

    function NY(ss) {
      let {
        fish: Ms
      } = ss;
      return (0, oa.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, oa.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, oa.jsx)(va.b, {
            itemName: Ms.itemName,
            amount: 0
          })
        }), (0, oa.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, oa.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Ms.displayName
          }), (0, oa.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Ms.where
          })]
        })]
      })
    }

    function uY(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(YP, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xa.H)(),
        as = Wa();
      return qs.enabled ? (0, oa.jsx)(Za.b, {
        show: qs.open,
        close: Ms.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: as,
          onKeyDown: Qa,
          children: [(0, oa.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, oa.jsx)(eY, {
              phase: qs.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Ps("skyblockGame:passageTitle")
              }), (0, oa.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: qs.phaseName
              })]
            }), (0, oa.jsx)(Ua.f, {
              padIgnore: !0,
              onClick: Ms.dismiss
            })]
          }), (0, oa.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Ps("skyblockGame:passageIntro")
          }), (0, oa.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, oa.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, oa.jsx)("h3", {
                children: Ps("skyblockGame:passageVisiting")
              }), (0, oa.jsx)("ul", {
                className: "SkyblockPassageList",
                children: qs.visitors.map((ss => (0, oa.jsx)(NY, {
                  fish: ss
                }, ss.itemName)))
              })]
            }), (0, oa.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== qs.resting && (0, oa.jsxs)(oa.Fragment, {
                children: [(0, oa.jsx)("h3", {
                  children: Ps("skyblockGame:passageResting")
                }), (0, oa.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, oa.jsx)(NY, {
                    fish: qs.resting
                  })
                })]
              }), (0, oa.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, oa.jsx)(eY, {
                  phase: qs.nextPhase
                }), (0, oa.jsx)("span", {
                  children: qs.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function VY() {
      return (0, oa.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ss => (0, oa.jsx)("i", {
          style: {
            "--sparkle-index": ss
          }
        }, ss)))
      })
    }

    function wY(ss) {
      var Ms;
      let {
        charm: qs,
        view: Ps,
        controller: as
      } = ss;
      const {
        t: Ys
      } = (0, Xa.H)(), bs = Ps.shop, gs = (null === (Ms = Ps.sparkle) || void 0 === Ms ? void 0 : Ms.id) === qs.id;
      return (0, oa.jsxs)("li", {
        className: aa()("SkyblockLampLightCharm", qs.owned && "Owned", qs.socketed && "Socketed"),
        children: [gs && (0, oa.jsx)(VY, {}, Ps.sparkle.count), (0, oa.jsx)("h4", {
          children: qs.name
        }), (0, oa.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: qs.effect
        }), (0, oa.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: qs.lines.map((ss => (0, oa.jsxs)("li", {
            className: aa()("SkyblockLampLightOddsLine", "better" === ss.tone ? "Better" : "worse" === ss.tone ? "Worse" : "Same"),
            children: [(0, oa.jsx)("span", {
              className: "Before",
              children: ss.before
            }), (0, oa.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, oa.jsx)("span", {
              className: "After",
              children: ss.after
            })]
          }, ss.label)))
        }), (0, oa.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: qs.owned ? qs.socketed ? (0, oa.jsxs)(oa.Fragment, {
            children: [(0, oa.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Ys("skyblockGame:lampLightSocketed")
            }), (0, oa.jsx)(Ua.P, {
              disabled: !Ps.canCommand,
              ariaLabel: Ys("skyblockGame:lampLightRemoveLabel", {
                charm: qs.name
              }),
              onClick: () => {
                as.socket(null)
              },
              children: Ys("skyblockGame:lampLightRemove")
            })]
          }) : (0, oa.jsx)(Ua.c, {
            disabled: !Ps.canCommand || !bs.heldRod,
            ariaLabel: Ys("skyblockGame:lampLightSocketLabel", {
              charm: qs.name
            }),
            onClick: () => {
              as.socket(qs.id)
            },
            children: Ys("skyblockGame:lampLightSocket")
          }) : (0, oa.jsx)(Ua.c, {
            disabled: !Ps.canCommand || !qs.affordable,
            ariaLabel: Ys("skyblockGame:lampLightBuyLabel", {
              item: qs.name,
              cost: qs.cost
            }),
            onClick: () => {
              as.buy(qs.id)
            },
            children: qs.cost
          })
        })]
      })
    }

    function rY(ss) {
      var Ms;
      let {
        tint: qs,
        view: Ps,
        controller: as
      } = ss;
      const {
        t: Ys
      } = (0, Xa.H)();
      return (0, oa.jsxs)("li", {
        className: aa()("SkyblockLampLightTint", qs.wearing && "Wearing"),
        style: {
          "--tint-colour": qs.colour
        },
        children: [(null === (Ms = Ps.sparkle) || void 0 === Ms ? void 0 : Ms.id) === qs.id && (0, oa.jsx)(VY, {}, Ps.sparkle.count), (0, oa.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, oa.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: qs.name
        }), qs.wearing ? (0, oa.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Ys("skyblockGame:lampLightWearing")
        }) : (0, oa.jsx)(Ua.c, {
          disabled: !Ps.canCommand || !qs.owned && !qs.affordable,
          ariaLabel: qs.owned ? Ys("skyblockGame:lampLightWearLabel", {
            tint: qs.name
          }) : Ys("skyblockGame:lampLightBuyLabel", {
            item: qs.name,
            cost: qs.cost
          }),
          onClick: () => {
            qs.owned ? as.wearTint(qs.id) : as.buy(qs.id)
          },
          children: qs.owned ? Ys("skyblockGame:lampLightWear") : qs.cost
        })]
      })
    }

    function jY(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(DP, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xa.H)(),
        as = qs.shop;
      return (0, oa.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, oa.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, oa.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: qs.balance
          }), (0, oa.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": qs.releasing,
            className: aa()("SkyblockLampLightSwitch", qs.releasing && "On"),
            disabled: qs.releasing ? "ready" !== qs.status : !qs.canCommand,
            onClick: () => {
              Ms.setRelease(!qs.releasing)
            },
            children: [(0, oa.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, oa.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Ps("skyblockGame:lampLightRelease")]
          }), (0, oa.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Ps("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== qs.notice && (0, oa.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: qs.notice
        }), null !== as && (0, oa.jsxs)(oa.Fragment, {
          children: [(0, oa.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, oa.jsx)("h3", {
              children: Ps("skyblockGame:lampLightCharms")
            }), (0, oa.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: as.oddsFor
            }), (0, oa.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ss => (0, oa.jsx)("button", {
                type: "button",
                "aria-pressed": qs.situation === ss,
                className: aa()("SkyblockLampLightSituation", qs.situation === ss && "Selected"),
                onClick: () => {
                  Ms.setSituation(ss)
                },
                children: Ps("open" === ss ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ss)))
            })]
          }), !as.heldRod && (0, oa.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Ps("skyblockGame:lampLightHoldRod")
          }), (0, oa.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: as.charms.map((ss => (0, oa.jsx)(wY, {
              charm: ss,
              view: qs,
              controller: Ms
            }, ss.id)))
          }), (0, oa.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, oa.jsx)("h3", {
              children: Ps("skyblockGame:lampLightTints")
            })
          }), (0, oa.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, oa.jsxs)("li", {
              className: aa()("SkyblockLampLightTint", "Islands", as.wearingIslandColours && "Wearing"),
              children: [(0, oa.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, oa.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Ps("skyblockGame:lampLightIslandColours")
              }), as.wearingIslandColours ? (0, oa.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Ps("skyblockGame:lampLightWearing")
              }) : (0, oa.jsx)(Ua.c, {
                disabled: !qs.canCommand,
                ariaLabel: Ps("skyblockGame:lampLightWearLabel", {
                  tint: Ps("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Ms.wearTint(null)
                },
                children: Ps("skyblockGame:lampLightWear")
              })]
            }), as.tints.map((ss => (0, oa.jsx)(rY, {
              tint: ss,
              view: qs,
              controller: Ms
            }, ss.id)))]
          })]
        })]
      })
    }

    function mY(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(DP, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xa.H)();
      return qs.releasing ? (0, oa.jsx)(ba.g, {
        children: (0, oa.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Ms.setRelease(!1)
          },
          children: [(0, oa.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, oa.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Ps("skyblockGame:lampLightReleasing"), " \xb7 ", qs.balance]
          }), (0, oa.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Ps("skyblockGame:lampLightKeepCatches")
          }), null !== qs.gained && (0, oa.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: qs.gained.text
          }, qs.gained.count)]
        })
      }) : null
    }

    function sb(ss) {
      let {
        island: Ms,
        view: qs,
        aim: Ps
      } = ss;
      const {
        t: as
      } = (0, Xa.H)(), Ys = Ms.featuredFish;
      return (0, oa.jsxs)("li", {
        className: aa()("SkyblockKeepersChairIsland", `Island-${Ms.id}`, Ms.favoured && "Aimed", !Ms.relit && "Dark"),
        children: [(0, oa.jsx)("h3", {
          children: Ms.name
        }), Ms.relit && null !== Ys ? (0, oa.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, oa.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: as("skyblockGame:keepersChairTideNotice")
          }), (0, oa.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, oa.jsx)(va.b, {
              itemName: Ys.itemName,
              amount: 0
            })
          }), (0, oa.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Ys.displayName
          })]
        }) : (0, oa.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, oa.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: as("skyblockGame:keepersChairDark")
          })
        }), Ms.relit && (Ms.favoured ? (0, oa.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: as("skyblockGame:keepersChairAimed")
        }) : (0, oa.jsx)(Ua.c, {
          className: "SkyblockKeepersChairAim",
          disabled: !qs.canAim,
          ariaLabel: as("skyblockGame:keepersChairAimLabel", {
            island: Ms.name
          }),
          onClick: () => {
            Ps(Ms.id)
          },
          children: as("skyblockGame:keepersChairAim")
        }))]
      }, Ms.favoured ? qs.aimedCount : 0)
    }

    function Mb(ss) {
      let {
        controller: Ms,
        lampLight: qs
      } = ss;
      const Ps = (0, da.i)(zP, Ms.getSnapshot()),
        as = (0, da.i)(DP, qs.getSnapshot()),
        [Ys, bs] = (0, Es.useState)("lamp"),
        {
          t: gs
        } = (0, Xa.H)(),
        vs = Wa();
      if (!Ps.enabled) return null;
      const Fs = "light" === Ys && as.enabled;
      return (0, oa.jsx)(Za.b, {
        show: Ps.open,
        close: Ms.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, oa.jsxs)("section", {
          className: aa()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Fs && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: vs,
          onKeyDown: Qa,
          children: [(0, oa.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: gs("skyblockGame:keepersChairTitle")
              }), (0, oa.jsx)("p", {
                children: gs(Fs ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, oa.jsx)(Ua.f, {
              padIgnore: !0,
              ariaLabel: gs("skyblockGame:keepersChairClose"),
              onClick: Ms.dismiss
            })]
          }), as.enabled && (0, oa.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ss => (0, oa.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ss === Fs,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ss === Fs ? "true" : void 0,
              className: aa()("SkyblockKeepersChairTab", "light" === ss === Fs && "Selected"),
              onClick: () => {
                bs(ss)
              },
              children: [gs("lamp" === ss ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ss && (0, oa.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: as.balance
              })]
            }, ss)))
          }), Fs ? (0, oa.jsx)(jY, {
            controller: qs
          }) : (0, oa.jsx)(qb, {
            view: Ps,
            controller: Ms
          })]
        })
      })
    }

    function qb(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xa.H)();
      return (0, oa.jsxs)(oa.Fragment, {
        children: [(0, oa.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Ms.islands.map((ss => (0, oa.jsx)(sb, {
            island: ss,
            view: Ms,
            aim: qs.aim
          }, ss.id)))
        }), null !== Ms.almanac && (0, oa.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, oa.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Ps("skyblockGame:passageTitle")
          }), (0, oa.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, oa.jsx)(eY, {
              phase: Ms.almanac.phase
            }), Ms.almanac.phaseName]
          }), (0, oa.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, oa.jsx)(eY, {
              phase: Ms.almanac.nextPhase
            }), Ms.almanac.next]
          })]
        }), (0, oa.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, oa.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Ps("skyblockGame:keepersChairFavour")
          }), Ms.aimed && (0, oa.jsx)(Ua.P, {
            className: "SkyblockKeepersChairRest",
            disabled: !Ms.canAim,
            onClick: () => {
              qs.aim(null)
            },
            children: Ps("skyblockGame:keepersChairRest")
          })]
        }), null !== Ms.status && (0, oa.jsx)("p", {
          className: aa()("SkyblockKeepersChairStatus", "refused" === Ms.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Ms.status.text
        })]
      })
    }

    function Pb(ss) {
      let {
        controller: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)(), Ps = (0, da.i)(dP, Ms.getSnapshot());
      if (!Ps.enabled) return null;
      const as = Ps.freshCount > 0 ? qs("skyblockGame:reachLogOpenNews", {
        count: Ps.freshCount
      }) : qs("skyblockGame:reachLogOpen");
      return (0, oa.jsx)(ba.g, {
        placement: "statBars",
        children: (0, oa.jsxs)("button", {
          type: "button",
          className: aa()("SkyblockReachLogButton", Ps.freshCount > 0 && "HasNews", Ps.pending && "Pending"),
          "aria-label": as,
          title: as,
          onClick: Ms.ask,
          children: [Ps.news && (0, oa.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Ps.newsToken}`), (0, oa.jsx)("span", {
            className: aa()("SkyblockReachLogIcon", Ps.news && "Jump"),
            "aria-hidden": "true",
            children: (0, oa.jsx)(va.b, {
              itemName: BP,
              amount: 0
            })
          }, `icon:${Ps.newsToken}`), Ps.freshCount > 0 && (0, oa.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Ps.freshCount
          })]
        })
      })
    }

    function ab(ss) {
      let {
        gift: Ms
      } = ss;
      return (0, oa.jsx)("li", {
        className: aa()("SkyblockRegularsGift", Ms.given && "Given"),
        children: Ms.text
      })
    }

    function Yb(ss) {
      let {
        regular: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)();
      return (0, oa.jsxs)("li", {
        className: aa()("SkyblockRegularsCard", Ms.tagged ? "Tagged" : "Untagged", Ms.resting && "Resting"),
        children: [(0, oa.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, oa.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Ms.fishName,
            children: (0, oa.jsx)(va.b, {
              itemName: Ms.itemName,
              amount: 0
            })
          }), (0, oa.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, oa.jsx)("h3", {
              children: Ms.name
            }), (0, oa.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Ms.fishName
            })]
          })]
        }), (0, oa.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Ms.line
        }), (0, oa.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, oa.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Ms.size
          }), Ms.tagged && (0, oa.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Ms.resting ? qs("skyblockGame:regularsResting") : Ms.meetings
          })]
        }), (0, oa.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Ms.chance
        }), (0, oa.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Ms.gifts.map((ss => (0, oa.jsx)(ab, {
            gift: ss
          }, ss.text)))
        }), Ms.history.length > 0 && (0, oa.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Ms.history.map(((ss, Ms) => (0, oa.jsx)("li", {
            children: ss
          }, Ms)))
        })]
      })
    }

    function bb(ss) {
      let {
        controller: Ms,
        island: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xa.H)(), as = (0, da.i)(TP, Ms.getSnapshot()), Ys = as.islands.find((ss => ss.id === qs));
      if (!as.enabled || void 0 === Ys) return null;
      const bs = Ps("skyblockGame:regularsOpen");
      return (0, oa.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": bs,
        title: bs,
        onClick: () => {
          Ms.openIsland(qs)
        },
        children: [(0, oa.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Ps("skyblockGame:regularsTitle")
        }), Ys.regulars.map((ss => (0, oa.jsx)("span", {
          className: aa()("SkyblockRegularsStripIcon", ss.tagged && "Tagged"),
          title: ss.name,
          children: (0, oa.jsx)(va.b, {
            itemName: ss.itemName,
            amount: 0
          })
        }, ss.id)))]
      })
    }

    function gb(ss) {
      var Ms;
      let {
        controller: qs
      } = ss;
      const Ps = (0, da.i)(TP, qs.getSnapshot()),
        {
          t: as
        } = (0, Xa.H)(),
        Ys = Wa();
      if (!Ps.enabled) return null;
      const bs = null !== (Ms = Ps.islands.find((ss => ss.id === Ps.selected))) && void 0 !== Ms ? Ms : null;
      return (0, oa.jsx)(Za.b, {
        show: Ps.open,
        close: qs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Ys,
          onKeyDown: Qa,
          children: [(0, oa.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: as("skyblockGame:regularsTitle")
              }), (0, oa.jsx)("p", {
                children: as("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, oa.jsx)(Ua.f, {
              padIgnore: !0,
              onClick: qs.dismiss
            })]
          }), (0, oa.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Ps.islands.map((ss => {
              const Ms = ss.id === Ps.selected;
              return (0, oa.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Ms,
                "data-pad-tab": !0,
                "data-pad-selected": Ms ? "true" : void 0,
                className: aa()("SkyblockReachLogTab", `Island-${ss.id}`, Ms && "Selected", ss.charm.given && "GoldPage"),
                onClick: () => {
                  qs.selectIsland(ss.id)
                },
                children: (0, oa.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ss.name
                })
              }, ss.id)
            }))
          }), (0, oa.jsxs)("div", {
            className: aa()("SkyblockRegularsPage", null !== bs && `Island-${bs.id}`),
            role: "tabpanel",
            children: [(0, oa.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: as("skyblockGame:regularsHow")
            }), null !== bs && (0, oa.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: bs.regulars.map((ss => (0, oa.jsx)(Yb, {
                regular: ss
              }, ss.id)))
            })]
          }), null !== bs && (0, oa.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, oa.jsx)("span", {
              className: aa()("SkyblockRegularsCharm", bs.charm.given && "Given"),
              children: bs.charm.text
            })
          })]
        })
      })
    }
    const vb = [{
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
      Fb = Array.from({
        length: 6
      }, ((ss, Ms) => ({
        "--x": `${(88*(.618034*Ms%1)).toFixed(1)}%`,
        "--y": `${(10+37*Ms%70).toFixed(1)}%`,
        "--size": 7 + Ms % 3 * 3 + "rem",
        "--drift-x": 3 * (Ms % 3 - 1) + "rem",
        "--drift-y": 2 * (Ms % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Ms % 4 * 3 + "s",
        "--delay": 2.5 * -Ms + "s"
      }))),
      zb = Array.from({
        length: 14
      }, ((ss, Ms) => ({
        "--left": `${(3+94*((.618034*Ms+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Ms % 4 * 2 + "px",
        "--sway": Ms % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Ms%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Ms%12).toFixed(2)}s`
      }))),
      Xb = (0, Es.memo)((function(ss) {
        let {
          island: Ms
        } = ss;
        return (0, oa.jsxs)("div", {
          className: aa()("SkyblockReachLogDepths", null !== Ms && `Island-${Ms}`),
          "aria-hidden": "true",
          children: [vb.map(((ss, Ms) => (0, oa.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ss
          }, `shaft${Ms}`))), Fb.map(((ss, Ms) => (0, oa.jsx)("span", {
            className: aa()("SkyblockReachLogMote", Ms % 2 === 1 && "Violet"),
            style: ss
          }, `mote${Ms}`))), zb.map(((ss, Ms) => (0, oa.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ss
          }, `bubble${Ms}`)))]
        })
      })),
      db = 100;

    function ob(ss) {
      let {
        view: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)();
      if (null === Ms || 0 === Ms.total) return null;
      const Ps = db * Ms.aspect,
        as = qs("skyblockGame:hiddenWatersCount", {
          found: Ms.found,
          total: Ms.total
        });
      return (0, oa.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${qs("skyblockGame:hiddenWatersTitle")}: ${as}`,
        children: [(0, oa.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Ps}`,
          "aria-hidden": "true",
          children: [Ms.islands.map(((ss, Ms) => (0, oa.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ss.left + ss.width / 2) * db,
            cy: (ss.top + ss.height / 2) * Ps,
            rx: ss.width / 2 * db,
            ry: ss.height / 2 * Ps
          }, Ms))), Ms.pins.map(((ss, Ms) => (0, oa.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ss.left * db,
            cy: ss.top * Ps,
            r: 13
          }, Ms)))]
        }), (0, oa.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, oa.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: qs("skyblockGame:hiddenWatersTitle")
          }), (0, oa.jsx)("span", {
            className: Ms.found === Ms.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: as
          })]
        })]
      })
    }

    function Bb(ss) {
      let {
        view: Ms,
        island: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xa.H)(), as = null === Ms || void 0 === Ms ? void 0 : Ms.glimpses.get(qs);
      return void 0 === as || 0 === as.length ? null : (0, oa.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, oa.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Ps("skyblockGame:hiddenWatersGlimpsed")
        }), (0, oa.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: as.map((ss => (0, oa.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, oa.jsx)(va.b, {
              itemName: ss,
              amount: 0
            })
          }, ss)))
        })]
      })
    }
    const Ob = ["Bronze", "Silver", "Gold"],
      Jb = [{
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
      ib = Jb.slice(0, 2);

    function Db(ss) {
      return ss ? Jb : ib
    }

    function tb(ss) {
      let {
        fish: Ms,
        letGoShown: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xa.H)();
      return (0, oa.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Ob.map(((ss, qs) => {
          const as = qs < Ms.marks;
          return (0, oa.jsx)("span", {
            className: aa()("SkyblockReachLogPip", ss, as && "Earned", as && Ms.fresh && qs === Ms.marks - 1 && "Newest"),
            title: Ps(oP[qs])
          }, ss)
        })), (0, oa.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), Db(qs).map(((ss, qs) => (0, oa.jsx)("span", {
          className: aa()("SkyblockReachLogRibbon", ss.className, !0 === Ms.ribbons[qs] && "Earned"),
          title: Ps(ss.titleKey)
        }, ss.className)))]
      })
    }

    function Gb(ss) {
      let {
        letGoShown: Ms,
        haloShown: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xa.H)();
      return (0, oa.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, oa.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Ps("skyblockGame:reachLogMarks"),
          children: [(0, oa.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Ps("skyblockGame:reachLogLegendMarks")]
        }), Db(Ms).map((ss => (0, oa.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Ps(ss.titleKey),
          children: [(0, oa.jsx)("span", {
            className: aa()("SkyblockReachLogRibbon", ss.className, "Earned")
          }), Ps(ss.legendKey)]
        }, ss.className))), (0, oa.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Ps("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, oa.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Ps("skyblockGame:reachLogLegendGlimmer")]
        }), qs && (0, oa.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Ps("skyblockGame:reachLogHaloTitle"),
          children: [(0, oa.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Ps("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Zb(ss) {
      let {
        returner: Ms
      } = ss;
      return (0, oa.jsxs)("div", {
        className: aa()("SkyblockReachLogReturner", Ms.back && "Back"),
        children: [(0, oa.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, oa.jsx)(va.b, {
            itemName: Ms.itemName,
            amount: 0
          })
        }), (0, oa.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Ms.line
        })]
      })
    }

    function Ub(ss) {
      let {
        fish: Ms,
        letGoShown: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xa.H)();
      return (0, oa.jsxs)("li", {
        className: aa()("SkyblockReachLogCard", Ms.caught ? "Caught" : "Unknown", Ms.marks >= 3 && "GoldCard", Ms.fresh && "Fresh", Ms.visitor && "Visitor"),
        children: [Ms.visitor && (0, oa.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Ps("skyblockGame:reachLogVisitor")
        }), Ms.fresh && Array.from({
          length: 4
        }, ((ss, Ms) => (0, oa.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Ms))), (0, oa.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Ms.halo && (0, oa.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Ps("skyblockGame:reachLogHaloTitle")
          }), (0, oa.jsx)(va.b, {
            itemName: Ms.itemName,
            amount: 0
          }), Ms.glimmer && (0, oa.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Ps("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, oa.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Ms.name
        }), (0, oa.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Ms.chance
        }), (0, oa.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Ms.best
        }), (0, oa.jsx)(tb, {
          fish: Ms,
          letGoShown: qs
        })]
      })
    }

    function Qb(ss) {
      let {
        page: Ms,
        letGoShown: qs,
        hiddenWaters: Ps
      } = ss;
      const {
        t: as
      } = (0, Xa.H)();
      return Ms.awake ? (0, oa.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Ms.fish.map((ss => (0, oa.jsx)(Ub, {
          fish: ss,
          letGoShown: qs
        }, ss.itemName)))
      }) : (0, oa.jsxs)(oa.Fragment, {
        children: [(0, oa.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: as("skyblockGame:reachLogAsleep")
        }), (0, oa.jsx)(Bb, {
          view: Ps,
          island: Ms.id
        })]
      })
    }

    function Wb(ss) {
      var Ms, qs;
      let {
        controller: Ps,
        regulars: as,
        hiddenWaters: Ys
      } = ss;
      const bs = (0, da.i)(dP, Ps.getSnapshot()),
        gs = function(ss) {
          return (0, da.i)(yP, ss.getSnapshot())
        }(Ys),
        vs = (0, da.i)(TP, as.getSnapshot()),
        {
          t: Fs
        } = (0, Xa.H)(),
        zs = Wa();
      if (!bs.enabled) return null;
      const Xs = null !== (Ms = bs.pages.find((ss => ss.id === bs.selected))) && void 0 !== Ms ? Ms : null;
      return (0, oa.jsx)(Za.b, {
        show: bs.open,
        close: Ps.dismiss,
        togglePointerLock: !1,
        className: aa()("SkyblockSkillsOverlay", vs.open && "SkyblockReachLogUnderLedger"),
        children: (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: zs,
          onKeyDown: Qa,
          children: [(0, oa.jsx)(Xb, {
            island: null !== (qs = null === Xs || void 0 === Xs ? void 0 : Xs.id) && void 0 !== qs ? qs : null
          }), (0, oa.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Fs("skyblockGame:reachLogTitle")
              }), (0, oa.jsx)("p", {
                children: Fs("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, oa.jsx)(ob, {
              view: gs
            }), (0, oa.jsx)(Ua.f, {
              padIgnore: !0,
              onClick: Ps.dismiss
            })]
          }), (0, oa.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: bs.pages.map((ss => {
              const Ms = ss.id === bs.selected,
                qs = ss.fish.some((ss => ss.fresh));
              return (0, oa.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Ms,
                "data-pad-tab": !0,
                "data-pad-selected": Ms ? "true" : void 0,
                className: aa()("SkyblockReachLogTab", `Island-${ss.id}`, Ms && "Selected", !ss.awake && "Asleep", ss.gold && "GoldPage", qs && "HasNews"),
                onClick: () => {
                  Ps.selectPage(ss.id)
                },
                children: [(0, oa.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ss.name
                }), ss.awake && (0, oa.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Fs("skyblockGame:reachLogCaughtCount", {
                    caught: ss.caught,
                    total: ss.total
                  })
                })]
              }, ss.id)
            }))
          }), (0, oa.jsxs)("div", {
            className: aa()("SkyblockReachLogPage", null !== Xs && `Island-${Xs.id}`),
            role: "tabpanel",
            children: [null !== Xs && (0, oa.jsx)(Qb, {
              page: Xs,
              letGoShown: bs.letGoShown,
              hiddenWaters: gs
            }), !0 === (null === Xs || void 0 === Xs ? void 0 : Xs.awake) && null !== Xs.returner && (0, oa.jsx)(Zb, {
              returner: Xs.returner
            }), !0 === (null === Xs || void 0 === Xs ? void 0 : Xs.awake) && (0, oa.jsx)(bb, {
              controller: as,
              island: Xs.id
            })]
          }), (0, oa.jsx)("footer", {
            className: aa()("SkyblockReachLogFooter", null !== Xs && `Island-${Xs.id}`, !0 === (null === Xs || void 0 === Xs ? void 0 : Xs.gold) && "GoldPage"),
            children: !0 === (null === Xs || void 0 === Xs ? void 0 : Xs.gold) ? (0, oa.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Fs("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, oa.jsxs)(oa.Fragment, {
              children: [(0, oa.jsx)(Gb, {
                letGoShown: bs.letGoShown,
                haloShown: !0 === (null === Xs || void 0 === Xs ? void 0 : Xs.fish.some((ss => ss.halo)))
              }), (0, oa.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Fs("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Eb = qs(6555);

    function cb(ss) {
      let {
        conversation: Ms,
        completedLabel: qs
      } = ss;
      return (0, oa.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, oa.jsxs)("header", {
          children: [(0, oa.jsx)("h3", {
            children: Ms.questName
          }), Ms.completed && (0, oa.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: qs
          })]
        }), Ms.lines.map((ss => (0, oa.jsx)(Eb.b, {
          display: ss.display
        }, ss.key)))]
      })
    }

    function Sb(ss) {
      let {
        controller: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)(), Ps = (0, da.i)(eP, Ms.getSnapshot()), as = Wa();
      if (!Ps.enabled) return null;
      const Ys = !Ps.loading && 0 === Ps.conversations.length;
      return (0, oa.jsx)(Za.b, {
        show: Ps.open,
        close: Ms.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: as,
          onKeyDown: Qa,
          children: [(0, oa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: qs("skyblockDialogue:title")
              }), (0, oa.jsx)("p", {
                children: qs("skyblockDialogue:intro")
              })]
            }), (0, oa.jsx)(Ua.f, {
              padIgnore: !0,
              onClick: Ms.dismiss
            })]
          }), (0, oa.jsxs)("div", {
            className: aa()("SkyblockDialogueBody", {
              SingleColumn: null !== Ps.questFocus || 0 === Ps.characters.length
            }),
            children: [null === Ps.questFocus && Ps.characters.length > 0 && (0, oa.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Ps.characters.map((ss => (0, oa.jsx)(Ua.c, {
                className: aa()("SkyblockDialogueCharacter", {
                  Selected: ss.selected
                }),
                onClick: () => {
                  Ms.selectCharacter(ss.id)
                },
                children: (0, oa.jsx)(Fa.c, {
                  text: ss.styling
                })
              }, ss.id)))
            }), (0, oa.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Ps.questFocus && (0, oa.jsx)(Ua.c, {
                className: "SkyblockDialogueBack",
                onClick: Ms.showCharacters,
                children: qs("skyblockDialogue:allCharacters")
              }), Ps.loading && (0, oa.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: qs("skyblockDialogue:loading")
              }), Ys && (0, oa.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: qs(null === Ps.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Ps.conversations.map((ss => (0, oa.jsx)(cb, {
                conversation: ss,
                completedLabel: Ps.completedLabel
              }, ss.questId)))]
            })]
          })]
        })
      })
    }

    function pb(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(wP, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xa.H)(),
        as = Wa();
      return qs.enabled ? (0, oa.jsx)(Za.b, {
        show: qs.open,
        close: Ms.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: as,
          onKeyDown: Qa,
          children: [(0, oa.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Ps("skyblockGame:autographBook")
              }), (0, oa.jsx)("p", {
                children: Ps("skyblockGame:autographBookIntro")
              })]
            }), (0, oa.jsx)(Ua.f, {
              padIgnore: !0,
              onClick: Ms.dismiss
            })]
          }), (0, oa.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, oa.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, oa.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, oa.jsx)("strong", {
                  children: qs.total
                }), (0, oa.jsx)("span", {
                  children: Ps("skyblockGame:autographTotal")
                })]
              }), (0, oa.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, oa.jsx)("strong", {
                  children: qs.rankTotal
                }), (0, oa.jsx)("span", {
                  children: Ps("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === qs.entries.length ? (0, oa.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Ps("skyblockGame:autographBookEmpty")
            }) : (0, oa.jsx)("ul", {
              className: "SkyblockAutographList",
              children: qs.entries.map((ss => (0, oa.jsxs)("li", {
                className: aa()("SkyblockAutograph", {
                  Ranked: null !== ss.rank
                }),
                style: null === ss.rank ? void 0 : {
                  color: ss.rank.colour
                },
                children: [null !== ss.rank && (0, oa.jsx)(Ca.c, {
                  className: "SkyblockAutographRankIcon",
                  name: ss.rank.icon,
                  kit: (0, Ca.g)(ss.rank.icon)
                }), (0, oa.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, oa.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ss.name
                  }), (0, oa.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ss.rank && (0, oa.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ss.rank.label
                    }), (0, oa.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: ss.signedOn
                    })]
                  })]
                })]
              }, ss.key)))
            })]
          })]
        })
      }) : null
    }
    const Hb = (0, Es.memo)((function(ss) {
        let {
          controller: Ms
        } = ss;
        return (0, oa.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Ms.display.mountWaypoint,
          children: [(0, oa.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, oa.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, oa.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, oa.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, oa.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, oa.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      Kb = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function nb(ss) {
      return "next" === ss.phase ? "\u2192" : Kb[ss.kind]
    }
    const Ib = (0, Es.memo)((function(ss) {
      let {
        controller: Ms,
        display: qs
      } = ss;
      const Ps = (0, da.i)(VM, Ms.getNotificationSnapshot()),
        [as, Ys] = (0, Es.useState)(!1);
      return (0, da.f)("qteStateUpdated", (ss => {
        Ys(ss.isActive)
      })), (0, oa.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (as ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Ps && (0, oa.jsxs)("div", {
          className: `SkyblockQuestNotification ${Ps.kind} ${Ps.phase}`,
          style: {
            "--quest-notification-duration": `${Ps.durationMs}ms`,
            ...Ps.accent && {
              "--quest-notification-accent": Ps.accent
            }
          },
          children: [(0, oa.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Ps.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, oa.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: nb(Ps)
            }), Ps.iconItem && (0, oa.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, oa.jsx)(va.b, {
                itemName: Ps.iconItem,
                amount: 0
              })
            })]
          }), (0, oa.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, oa.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Ps.title
            }), (0, oa.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, oa.jsx)(La.c, {
                text: Ps.name
              })
            }), Ps.description && (0, oa.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, oa.jsx)(La.c, {
                text: Ps.description
              })
            }), Ps.reward && (0, oa.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, oa.jsx)(La.c, {
                text: Ps.reward
              })
            })]
          })]
        }, Ps.token), (null === Ps || void 0 === Ps ? void 0 : Ps.waypointNameKey) && (0, oa.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Ps.waypointNameKey,
          "data-notification-token": Ps.token,
          ref: qs.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Ps.token}`)]
      })
    }));

    function kb(ss) {
      const Ms = parseInt(ss.replace("#", ""), 16);
      return `${Ms>>16&255}, ${Ms>>8&255}, ${255&Ms}`
    }
    const xb = (0, Es.memo)((function(ss) {
      let {
        controller: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)(), Ps = (0, da.i)(Zq, Ms.getSnapshot());
      if (!Ps) return null;
      const as = "arrival" === Ps.phase;
      return (0, oa.jsxs)("div", {
        className: aa()("SkyblockPortalTransit", {
          Departure: !as,
          Arrival: as
        }),
        style: {
          "--portal-rgb": kb(Ps.colour),
          "--portal-duration": `${Ps.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, oa.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, oa.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Ms.finishArrival(Ps.token)
          }
        }), (0, oa.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, oa.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !as && (0, oa.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: qs("skyblockGame:portalTransitHeading")
          }), (0, oa.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: qs(Ps.zoneNameKey)
          })]
        })]
      }, Ps.token)
    }));

    function Lb() {
      const ss = document.querySelector(".SkyblockHudCoins"),
        Ms = null === ss || void 0 === ss ? void 0 : ss.getBoundingClientRect();
      return Ms && Ms.width > 0 ? {
        x: Ms.left + Math.min(Ms.width, 24) / 2,
        y: Ms.top + Ms.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function Tb(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2
      }
    }

    function lb() {
      var ss;
      const Ms = null === (ss = document.querySelector(".HotBar")) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
      return Ms && Ms.width > 0 ? Tb(Ms) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Ab(ss) {
      let {
        items: Ms,
        origins: qs,
        target: Ps
      } = ss;
      return (0, oa.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Ms.map(((ss, Ms) => {
          const as = qs[Ms];
          return (0, oa.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${as.x}px`,
              top: `${as.y}px`,
              "--item-dx": Ps.x - as.x + "px",
              "--item-dy": Ps.y - as.y + "px",
              "--item-delay": 2e3 + 160 * Ms + "ms",
              "--item-flight": "700ms"
            },
            children: (0, oa.jsx)(va.b, {
              itemName: ss.dailyRewardItemName,
              amount: 0
            })
          }, ss.dailyRewardItemName)
        }))
      })
    }

    function fb(ss, Ms) {
      const qs = -Math.PI / 2 + 1.25 * (ss / (Ms - 1) * 2 - 1),
        Ps = 70 + ss % 3 * 22;
      return {
        x: Math.cos(qs) * Ps,
        y: Math.sin(qs) * Ps * .7
      }
    }

    function Rb(ss) {
      let {
        origin: Ms,
        target: qs,
        count: Ps
      } = ss;
      const as = [];
      for (let Ys = 0; Ys < Ps; Ys++) {
        const ss = fb(Ys, Ps);
        as.push((0, oa.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Ms.x}px`,
            top: `${Ms.y}px`,
            "--coin-bx": `${ss.x}px`,
            "--coin-by": `${ss.y}px`,
            "--coin-dx": qs.x - Ms.x + "px",
            "--coin-dy": qs.y - Ms.y + "px",
            "--coin-delay": `${Sq(Ys,Ps)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, oa.jsx)(va.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Ys))
      }
      return (0, oa.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: as
      })
    }

    function yb(ss) {
      let {
        day: Ms
      } = ss;
      const qs = cs[Ms - 1];
      return (0, oa.jsxs)(oa.Fragment, {
        children: [(0, oa.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, oa.jsx)(va.b, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, za.h)(qs.dailyRewardCoins)]
        }), qs.dailyRewardItems.map((ss => (0, oa.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, oa.jsx)(va.b, {
            itemName: ss.dailyRewardItemName,
            amount: 0
          }), "\xd7", ss.dailyRewardItemAmount]
        }, ss.dailyRewardItemName)))]
      })
    }

    function Cb(ss) {
      let {
        day: Ms
      } = ss;
      const qs = ps(Ms);
      return (0, oa.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: cs.map(((ss, Ps) => {
          const as = Ps + 1;
          return (0, oa.jsxs)("li", {
            className: aa()("SkyblockDailyRewardTile", {
              Claimed: as < Ms && as !== qs,
              Today: as === Ms,
              Tomorrow: as === qs,
              Jackpot: as === Ss
            }),
            children: [(0, oa.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: as
            }), (0, oa.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, oa.jsx)(va.b, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, za.h)(ss.dailyRewardCoins)]
            }), ss.dailyRewardItems.map((ss => (0, oa.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, oa.jsx)(va.b, {
                itemName: ss.dailyRewardItemName,
                amount: 0
              }), "\xd7", ss.dailyRewardItemAmount]
            }, ss.dailyRewardItemName)))]
          }, as)
        }))
      })
    }

    function eb(ss) {
      let {
        view: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)(), Ps = (0, Es.useRef)(null), as = (0, Es.useRef)(null), [Ys, bs] = (0, Es.useState)(null);
      (0, Es.useLayoutEffect)((() => {
        var ss;
        const Ms = null === (ss = Ps.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
        if (Ms) {
          var qs, Ys;
          const ss = Array.from(null !== (qs = null === (Ys = as.current) || void 0 === Ys ? void 0 : Ys.children) && void 0 !== qs ? qs : [], (ss => Tb(ss.getBoundingClientRect())));
          bs({
            origin: Tb(Ms),
            target: Lb(),
            itemOrigins: ss,
            itemTarget: lb()
          })
        }
      }), []);
      const gs = ps(Ms.day),
        vs = function(ss, Ms) {
          const [qs, Ps] = (0, Es.useState)((() => (0, kM.d)() ? ss : 0));
          return (0, Es.useEffect)((() => {
            if ((0, kM.d)()) return;
            const qs = performance.now();
            let as = 0;
            const Ys = bs => {
              const gs = Math.min(Math.max((bs - qs) / Ms, 0), 1);
              Ps(Math.round(ss * (1 - (1 - gs) ** 3))), gs < 1 && (as = requestAnimationFrame(Ys))
            };
            return as = requestAnimationFrame(Ys), () => {
              cancelAnimationFrame(as)
            }
          }), [ss, Ms]), qs
        }(Ms.coins, 450);
      return (0, oa.jsxs)("div", {
        className: aa()("SkyblockDailyReward", {
          Jackpot: Ms.day === Ss
        }),
        style: {
          "--daily-duration": `${Ms.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, oa.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, oa.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, oa.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, oa.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: qs("skyblockGame:dailyRewardTitle")
            }), (0, oa.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: qs("skyblockGame:dailyRewardDay", {
                day: String(Ms.day)
              })
            })]
          }), (0, oa.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Ps,
            children: [(0, oa.jsx)(va.b, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, oa.jsxs)("span", {
              children: ["+", (0, za.h)(vs)]
            })]
          }), Ms.items.length > 0 && (0, oa.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: as,
            children: Ms.items.map((ss => (0, oa.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, oa.jsx)(va.b, {
                itemName: ss.dailyRewardItemName,
                amount: 0
              }), "\xd7", ss.dailyRewardItemAmount]
            }, ss.dailyRewardItemName)))
          }), (0, oa.jsx)(Cb, {
            day: Ms.day
          }), (0, oa.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [qs("skyblockGame:dailyRewardComeBack"), (0, oa.jsx)(yb, {
              day: gs
            })]
          })]
        }), null !== Ys && (0, oa.jsx)(Rb, {
          origin: Ys.origin,
          target: Ys.target,
          count: Ms.flyingCoins
        }), null !== Ys && Ys.itemOrigins.length === Ms.items.length && (0, oa.jsx)(Ab, {
          items: Ms.items,
          origins: Ys.itemOrigins,
          target: Ys.itemTarget
        })]
      })
    }
    const hb = (0, Es.memo)((function(ss) {
        let {
          controller: Ms
        } = ss;
        const qs = (0, da.i)(Wq, Ms.getSnapshot());
        return qs ? (0, oa.jsx)(eb, {
          view: qs
        }, qs.token) : null
      })),
      Nb = "Gold Coin";

    function ub(ss) {
      return 650 + 220 * ss
    }

    function Vb(ss) {
      return {
        "--letter-delay": `${ub(ss)}ms`,
        "--letter-land": `${ub(ss)+300}ms`
      }
    }

    function wb(ss) {
      let {
        letterCount: Ms
      } = ss;
      return (0, oa.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, oa.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, oa.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, oa.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Ms
        }, ((ss, Ms) => (0, oa.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: Vb(Ms),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Ms)))]
      })
    }

    function rb(ss) {
      var Ms, qs, Ps;
      let {
        letter: as,
        index: Ys
      } = ss;
      const {
        t: bs
      } = (0, Xa.H)(), gs = null !== (Ms = null === (qs = as.items[0]) || void 0 === qs ? void 0 : qs.itemName) && void 0 !== Ms ? Ms : Nb;
      return (0, oa.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: Vb(Ys),
        children: [(0, oa.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, oa.jsx)(va.b, {
            itemName: gs,
            amount: 0
          })
        }), (0, oa.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: bs(as.reasonKey, null !== (Ps = as.reasonParams) && void 0 !== Ps ? Ps : void 0)
        }), (0, oa.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [as.coins > 0 && (0, oa.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, oa.jsx)(va.b, {
              itemName: Nb,
              amount: 0
            }), "+", (0, za.h)(as.coins)]
          }), as.items.map(((ss, Ms) => (0, oa.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, oa.jsx)(va.b, {
              itemName: ss.itemName,
              amount: 0
            }), ss.label, " \xd7", ss.amount]
          }, Ms)))]
        })]
      })
    }

    function jb(ss) {
      let {
        view: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)();
      return (0, oa.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Ms.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${ub(Ms.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, oa.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, oa.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, oa.jsx)(wb, {
              letterCount: Ms.letters.length
            }), (0, oa.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: qs("skyblockGame:mailboxTitle")
            })]
          }), (0, oa.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Ms.letters.map(((ss, Ms) => (0, oa.jsx)(rb, {
              letter: ss,
              index: Ms
            }, Ms)))
          }), Ms.more > 0 && (0, oa.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: qs("skyblockGame:mailboxMore", {
              count: String(Ms.more)
            })
          })]
        })
      })
    }
    const mb = (0, Es.memo)((function(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(Hq, Ms.getSnapshot());
      return qs ? (0, oa.jsx)(jb, {
        view: qs
      }, qs.token) : null
    }));

    function sg(ss) {
      let {
        controller: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)(), Ps = (0, da.i)(GP, Ms.getSnapshot());
      if (null === Ps) return null;
      const as = Ps.fullSet ? "empty" === Ps.fuelState ? {
        text: qs("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: qs("skyblockGame:magmawardHudFullSet", {
          worn: String(Ps.wornCount)
        }),
        tone: "partial"
      };
      return (0, oa.jsx)(ba.g, {
        placement: "statBars",
        children: (0, oa.jsxs)("div", {
          className: aa()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Ps.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Ps.fullSet,
            "SkyblockMagmawardHud-armed": Ps.fullSet && "empty" !== Ps.fuelState
          }),
          children: [null !== Ps.flare && (0, oa.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Ps.flare}`
          }, `flare:${Ps.flareToken}`), (0, oa.jsx)("div", {
            className: aa()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Ps.setLit
            }),
            children: Ps.pieces.map(((ss, Ms) => (0, oa.jsx)("div", {
              className: aa()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ss.worn,
                SkyblockMagmawardPieceJustWorn: ss.justWorn
              }),
              children: (0, oa.jsx)(va.b, {
                itemName: ss.itemName,
                amount: 0
              })
            }, `${Ms}:${ss.wornToken}`)))
          }, `pieces:${Ps.setLitToken}`), (0, oa.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, oa.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, oa.jsxs)("div", {
              className: aa()("SkyblockMagmawardFuelCounter", Ps.pulse && `SkyblockMagmawardFuelCounter-${Ps.pulse}`),
              children: [(0, oa.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, oa.jsx)(va.b, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, oa.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Ps.fuel
              })]
            }, `counter:${Ps.pulseToken}`), "burn" === Ps.pulse && (0, oa.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Ps.pulseToken}`)]
          }), as && (0, oa.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${as.tone} SmallTextBold`,
            children: as.text
          })]
        })
      })
    }

    function Mg(ss) {
      let {
        controller: Ms
      } = ss;
      const {
        t: qs,
        selectedLanguage: Ps
      } = (0, Xa.H)(), as = (0, da.i)(UP, Ms.getSnapshot());
      return null === as ? null : (0, oa.jsx)(ba.g, {
        placement: "statBars",
        children: (0, oa.jsxs)("div", {
          className: aa()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: as.inRange
          }),
          style: {
            "--glowtide-colour": as.colour
          },
          "aria-label": qs("skyblockGame:glowtideChipLabel"),
          children: [(0, oa.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), as.inRange ? (0, oa.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: qs("skyblockGame:glowtideChipInRange")
          }, `call:${as.inRangeToken}`) : (0, oa.jsxs)(oa.Fragment, {
            children: [(0, oa.jsx)("div", {
              ref: Ms.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, oa.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: qs("skyblockGame:waypointDistance", {
                distance: Us(as.distance, Ps.code)
              })
            })]
          })]
        })
      })
    }

    function qg(ss) {
      let {
        controller: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)(), Ps = (0, da.i)(WP, Ms.getSnapshot());
      return null === Ps ? null : (0, oa.jsx)(ba.g, {
        placement: "statBars",
        children: (0, oa.jsxs)("div", {
          className: aa()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Ps.full
          }),
          "aria-label": qs("skyblockGame:glowMeterLabel", {
            fill: String(Ps.fill),
            capacity: String(Ps.capacity)
          }),
          children: [Ps.burst && (0, oa.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Ps.burstToken}`), (0, oa.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, oa.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Ps.ratio})`
              }
            }), Ps.gained && (0, oa.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Ps.gainToken}`), Ps.full && Array.from({
              length: 5
            }, ((ss, Ms) => (0, oa.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Ms)))]
          }), Ps.full && Ps.rares.map((ss => (0, oa.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, oa.jsx)(va.b, {
              itemName: ss,
              amount: 0
            })
          }, ss))), Ps.ready && (0, oa.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, oa.jsx)("span", {
              children: qs("skyblockGame:glowMeterReady")
            })
          }, `ready:${Ps.fullToken}`)]
        })
      })
    }

    function Pg(ss) {
      let {
        controller: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xa.H)(), Ps = (0, da.i)(cP, Ms.getSnapshot());
      if (null === Ps) return null;
      const as = "waiting" === Ps.phase,
        Ys = {
          animationDuration: `${Ps.waitMs}ms`,
          animationDelay: -Ps.elapsedMs + "ms"
        },
        bs = as ? void 0 : {
          animationDuration: `${Ps.waitMs}ms`
        };
      return (0, oa.jsxs)("div", {
        className: as ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [as && (0, oa.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ss, Ms) => (0, oa.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Ms))), (0, oa.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Ys
          }), (0, oa.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, oa.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, oa.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Ys
            })]
          }), (0, oa.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, oa.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: bs,
          children: qs(Ps.line)
        }, Ps.lineIndex)]
      }, Ps.token)
    }

    function ag(ss) {
      let {
        chart: Ms,
        showHere: qs,
        className: Ps
      } = ss;
      return (0, oa.jsx)("div", {
        className: aa()("SkyblockTideChartGrid", Ps, null !== Ms.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Ms.cells.map(((ss, Ps) => {
          const as = 0 !== (Ms.pulseCells & 1 << Ps),
            Ys = Ms.castCell === Ps;
          return (0, oa.jsx)("span", {
            className: aa()("SkyblockTideChartCell", `Cell-${ss}`, as && "Pulse", Ys && "Cast", qs && Ms.hereCell === Ps && "Here")
          }, `${Ps}:${as?`p${Ms.pulseToken}`:""}:${Ys?`c${Ms.castToken}`:""}`)
        }))
      })
    }

    function Yg(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(pP, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xa.H)(),
        as = qs.chip;
      if (!qs.enabled || null === as) return null;
      const Ys = Ps("skyblockGame:tideChartsChipLabel", {
        island: as.islandName,
        lit: String(as.lit),
        ink: String(as.ink)
      });
      return (0, oa.jsx)(ba.g, {
        placement: "statBars",
        children: (0, oa.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: aa()("SkyblockTideChartsChip", qs.open && "Open", null !== as.pictureName && "Complete"),
          "aria-label": Ys,
          title: Ys,
          onMouseDown: ss => {
            ss.preventDefault()
          },
          onClick: Ms.toggle,
          children: [(0, oa.jsx)(ag, {
            chart: as,
            showHere: !1,
            className: "Mini"
          }), (0, oa.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [as.lit, "/", as.ink]
          })]
        })
      })
    }

    function bg(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, da.i)(pP, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xa.H)(),
        as = Wa(),
        Ys = qs.card;
      return qs.enabled && null !== Ys ? (0, oa.jsx)(Za.b, {
        show: qs.open,
        close: Ms.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, oa.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: as,
          onKeyDown: Qa,
          children: [(0, oa.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, oa.jsxs)("div", {
              children: [(0, oa.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Ps("skyblockGame:tideChartsTitle")
              }), (0, oa.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Ps("skyblockGame:tideChartsIntro")
              })]
            }), (0, oa.jsx)(Ua.f, {
              padIgnore: !0,
              ariaLabel: Ps("skyblockGame:tideChartsClose"),
              onClick: Ms.dismiss
            })]
          }), qs.tabs.length > 1 && (0, oa.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Ps("skyblockGame:tideChartsIslands"),
            children: qs.tabs.map((ss => (0, oa.jsx)("button", {
              type: "button",
              className: aa()("SkyblockTideChartsTab", ss.selected && "Selected"),
              "aria-pressed": ss.selected,
              onClick: () => {
                Ms.Jo(ss.island)
              },
              children: ss.name
            }, ss.island)))
          }), (0, oa.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, oa.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Ys.gridLabel,
              children: (0, oa.jsx)(ag, {
                chart: Ys,
                showHere: !0,
                className: "Large"
              })
            }), (0, oa.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, oa.jsx)("h3", {
                children: Ys.islandName
              }), (0, oa.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Ys.litText
              }), null === Ys.pictureName ? (0, oa.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Ps("skyblockGame:tideChartsPictureHidden")
              }) : (0, oa.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Ps("skyblockGame:tideChartsPictureRevealed", {
                  picture: Ys.pictureName
                })
              }, Ys.pictureName), (0, oa.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, oa.jsxs)("li", {
                  children: [(0, oa.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Ps("skyblockGame:tideChartsLegendLit")]
                }), (0, oa.jsxs)("li", {
                  children: [(0, oa.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Ps("skyblockGame:tideChartsLegendClear")]
                }), null !== Ys.hereCell && (0, oa.jsxs)("li", {
                  children: [(0, oa.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Ps("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, oa.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, oa.jsx)("span", {
                  children: qs.turnsText
                }), (0, oa.jsx)("span", {
                  children: qs.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function gg(ss) {
      var Ms;
      let {
        controller: qs
      } = ss;
      const {
        selectedLanguage: Ps
      } = (0, Xa.H)(), as = Ps.code;
      (0, Es.useEffect)((() => {
        qs.setTranslator(((ss, Ms) => (0, Xa.B)(as, ss, Ms)), as, ((ss, Ms) => (0, Xa.w)(as, ss, Ms)))
      }), [qs, as]);
      const Ys = (0, da.i)(zs, qs.map.getSnapshot()),
        {
          openInGameMenuName: bs
        } = (0, Ya.p)(["openInGameMenuName"]);
      return (0, oa.jsxs)(oa.Fragment, {
        children: [(0, oa.jsx)(Ib, {
          controller: qs.quests,
          display: qs.navigation.display
        }), Ys.enabled && !bs && (0, oa.jsx)(Ia, {
          controller: qs.navigation
        }), (0, oa.jsx)(Ba, {
          controller: qs,
          minimap: Ys.enabled && (null === (Ms = Ys.presentation) || void 0 === Ms ? void 0 : Ms.minimap) && (0, oa.jsx)(na, {
            view: Ys.presentation.minimap,
            navigation: qs.navigation,
            controller: qs.map
          }),
          children: (0, oa.jsx)(ya, {
            controller: qs.quests,
            surface: "hud"
          })
        }), (0, oa.jsx)(Hb, {
          controller: qs.navigation
        }), (0, oa.jsx)(xb, {
          controller: qs.portalTransit
        }), (0, oa.jsx)(hb, {
          controller: qs.dailyReward
        }), (0, oa.jsx)(mb, {
          controller: qs.mailbox
        }), (0, oa.jsx)(sg, {
          controller: qs.magmaward
        }), (0, oa.jsx)(Mg, {
          controller: qs.glowtide
        }), (0, oa.jsx)(hY, {
          controller: qs.passage
        }), (0, oa.jsx)(Yg, {
          controller: qs.tideCharts
        }), (0, oa.jsx)(qg, {
          controller: qs.glowMeter
        }), (0, oa.jsx)(Pb, {
          controller: qs.reachLog
        }), (0, oa.jsx)(Pg, {
          controller: qs.hushWait
        }), (0, oa.jsx)(mY, {
          controller: qs.lampLight
        }), (0, oa.jsx)(ka, {
          controller: qs.skills,
          surface: "hud"
        })]
      })
    }

    function vg(ss) {
      let {
        controller: Ms
      } = ss;
      return (0, oa.jsxs)(oa.Fragment, {
        children: [(0, oa.jsx)(Ka, {
          controller: Ms.map,
          navigation: Ms.navigation
        }), (0, oa.jsx)(ka, {
          controller: Ms.skills,
          surface: "menu"
        }), (0, oa.jsx)(ya, {
          controller: Ms.quests,
          surface: "menu"
        }), (0, oa.jsx)(UY, {
          controller: Ms.dungeons
        }), (0, oa.jsx)(EY, {
          controller: Ms.collections
        }), (0, oa.jsx)(pY, {
          controller: Ms.questGraph
        }), (0, oa.jsx)(kY, {
          controller: Ms.forge
        }), (0, oa.jsx)(CY, {
          controller: Ms.smuggler
        }), (0, oa.jsx)(Mb, {
          controller: Ms.keepersChair,
          lampLight: Ms.lampLight
        }), (0, oa.jsx)(Wb, {
          controller: Ms.reachLog,
          regulars: Ms.regulars,
          hiddenWaters: Ms.hiddenWaters
        }), (0, oa.jsx)(gb, {
          controller: Ms.regulars
        }), (0, oa.jsx)(uY, {
          controller: Ms.passage
        }), (0, oa.jsx)(bg, {
          controller: Ms.tideCharts
        }), (0, oa.jsx)(Sb, {
          controller: Ms.dialogue
        }), (0, oa.jsx)(pb, {
          controller: Ms.autographs
        })]
      })
    }
    var Fg = qs(39251);
    const zg = lq + hq;

    function Xg(ss, Ms) {
      const qs = [{
        sound: "rpgKnifeSlice1",
        beat: lq,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: lq,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: lq,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: lq,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: lq,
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
        Jo: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: zg + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        Jo: !0,
        beat: zg + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: zg + 60,
        lead: 180,
        volume: .5 + .06 * ss,
        rate: .82 + .07 * ss
      }];
      return ss >= 4 && qs.push({
        sound: "exp_levelup",
        beat: zg + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Ms && qs.push({
        sound: "trumpetFlare",
        beat: zg + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), qs.push({
        sound: "harp_pling",
        beat: Aq,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), qs
    }
    class dg {
      constructor(ss) {
        this.deps = ss, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ss, Ms) {
        this.pending.delete(ss);
        const qs = this.deps.now();
        if (null === Ms) {
          var Ps;
          if ((null === (Ps = this.localHook) || void 0 === Ps ? void 0 : Ps.hookId) === ss) {
            const ss = qs >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ss)
          }
          return
        }
        const as = qs + Ms;
        this.settle(ss, as) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ss, {
          untilMs: qs + 1e3,
          biteAtMs: as
        }))
      }
      getLocalHook() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.localHook) || void 0 === Ms ? void 0 : Ms.hookId) && void 0 !== ss ? ss : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ss = this.deps.now();
        for (const [Ms, {
            untilMs: qs,
            biteAtMs: Ps
          }] of this.pending)(this.settle(Ms, Ps) || ss > qs) && this.pending.delete(Ms)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ss, Ms) {
        const qs = this.deps.getLineOwner(ss);
        if (null === qs) return !1;
        if (!this.deps.isLocalPlayer(qs)) return !0;
        if (this.localHook = {
            hookId: ss,
            biteAtMs: Ms
          }, !this.deps.isHushWaiting()) {
          const [Ms, qs] = this.deps.getHookPosition(ss);
          this.deps.onCastLanded(Ms, qs)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var og = qs(3373);
    const Bg = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Og = {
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
    class Jg {
      constructor(ss) {
        this.deps = ss, this.tell = null
      }
      receiveTell(ss) {
        let {
          biteTellTier: Ms
        } = ss;
        this.tell = {
          tier: Ms,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ss) {
        const Ms = this.tell;
        if (this.tell = null, !ss) return;
        const qs = null !== Ms && this.deps.now() - Ms.atMs <= 3e3 ? Ms.tier : 0;
        this.deps.vibrate(Bg[qs])
      }
      burstAtHook() {
        const ss = this.tell,
          Ms = this.deps.getLocalHookPosition();
        null === ss || ss.burst || null === Ms || (ss.burst = !0, this.deps.playParticles(function(ss, Ms) {
          let [qs, Ps, as] = Ms;
          const {
            count: Ys,
            rise: bs,
            colour: gs
          } = Og[ss], [vs, Fs, zs] = gs;
          return {
            texture: "glint",
            pos1: [qs - .3, Ps, as - .3],
            pos2: [qs + .3, Ps + .2, as + .3],
            dir1: [-.6, bs, -.6],
            dir2: [.6, 1.4 * bs, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Ys,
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
              minColor: [vs, Fs, zs, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [vs, Fs, zs, 0],
              maxColor: [vs, Fs, zs, 0]
            }],
            blendMode: og.c.Add,
            hideDist: 48
          }
        }(ss.tier, Ms)))
      }
    }
    var ig = qs(1511),
      Dg = qs(2380),
      tg = qs(36),
      Gg = qs(41756),
      Zg = qs(902);
    const Ug = Zg.f.Bi * Zg.f.playerEyeToHeightRatio;
    class Qg {
      constructor(ss) {
        this.host = ss, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      BX(ss) {
        this.lava = ss, this.nextUpdateAt = 0
      }
      iX() {
        var ss;
        const Ms = this.host.now();
        if (Ms < this.nextUpdateAt) return;
        this.nextUpdateAt = Ms + 250;
        const qs = this.host.playerPosition(),
          Ps = qs && this.findNearest([qs[0], qs[1] + Ug, qs[2]]);
        if (!Ps || Ps.distance >= 40) return void this.stop();
        const as = .5 * Math.min(1, (40 - Ps.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(as) : this.loop = this.host.play("lavaFlow", as, Ps.position, 40 + Ug, 9, !0), null === (ss = this.loop) || void 0 === ss || ss.setPosition(Ps.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ss;
        null === (ss = this.loop) || void 0 === ss || ss.stop(), this.loop = null
      }
      findNearest(ss) {
        let Ms = -1,
          qs = 1 / 0;
        for (let Ps = 0; Ps < this.lava.length; Ps += 3) {
          const as = this.lava[Ps] - ss[0],
            Ys = this.lava[Ps + 1] - ss[1],
            bs = this.lava[Ps + 2] - ss[2],
            gs = as * as + Ys * Ys + bs * bs;
          gs < qs && (qs = gs, Ms = Ps)
        }
        return Ms < 0 ? null : {
          position: [this.lava[Ms], this.lava[Ms + 1], this.lava[Ms + 2]],
          distance: Math.sqrt(qs)
        }
      }
    }
    var Wg = qs(2495),
      Eg = qs(41765);
    const cg = {
      "Grey Portal": "Gray"
    };
    for (const kg of ds.ed) cg[`${kg} Portal`] = kg;
    const Sg = Object.keys(cg),
      pg = Object.fromEntries(Sg.map((ss => [ss, (0, ds.X)(ds.G[`${(0,ds.Te)(cg[ss])}Team`])])));
    Object.fromEntries(Sg.map((ss => [ss, ds.G[`${(0,ds.Te)(cg[ss])}UiText`]])));
    class Hg {
      constructor(ss, Ms) {
        this.presentation = ss, this.portal = Ms, this.unlocked = void 0
      }
      BX(ss) {
        const Ms = !1 === this.unlocked && ss;
        this.unlocked = ss, this.iX();
        const {
          min: qs,
          max: Ps,
          unlockedBlock: as
        } = this.portal;
        if (Ms && this.presentation.hasChunk(...qs)) {
          const [ss, Ms, Ys] = pg[as];
          this.presentation.playParticles({
            pos1: [...qs],
            pos2: Ps.map((ss => ss + 1)),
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
              minColor: [ss, Ms, Ys, 1],
              maxColor: [Math.min(255, ss + 55), Math.min(255, Ms + 55), Math.min(255, Ys + 90), 1]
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
      iX() {
        var ss;
        const Ms = this.unlocked ? this.portal.unlockedBlock : null !== (ss = this.portal.lockedBlock) && void 0 !== ss ? ss : "Light Gray Portal",
          {
            min: qs,
            max: Ps
          } = this.portal;
        for (let as = qs[0]; as <= Ps[0]; as++)
          for (let ss = qs[1]; ss <= Ps[1]; ss++)
            for (let Ys = qs[2]; Ys <= Ps[2]; Ys++) this.presentation.hasChunk(as, ss, Ys) && this.presentation.vG(as, ss, Ys) !== Ms && this.presentation.NJ(as, ss, Ys, Ms)
      }
    }
    var Kg = qs(41619);
    qs(41603);
    const ng = {
        farming_1: {
          raises: ss => "NPC" === ss.type && "chef" === ss.variation,
          rise: .4
        },
        fishing_1: {
          raises: ss => "Draugr Warper" === ss.type,
          rise: .4
        }
      },
      Ig = (ss, Ms, qs, Ps) => {
        let {
          localPlayerId: Ys
        } = Ps;
        const bs = new qa({
          translate: (ss, Ms) => (0, Xa.B)(ig.f.get().getCurrentLanguageCode(), ss, Ms),
          translateWithIcons: (ss, Ms) => (0, Xa.w)(ig.f.get().getCurrentLanguageCode(), ss, Ms),
          setMenuOpen: ss => {
            ss ? (0, Ns.A)() : (0, Ns.n)()
          },
          dismissMenu: Ns.o,
          publishSkills: ss => {
            us.l.ez(CM, ss, !0)
          },
          publishQuests: ss => {
            us.l.ez(uM, ss, !0)
          },
          publishQuestNotification: ss => {
            us.l.ez(VM, ss, !0)
          },
          publishDungeons: ss => {
            us.l.ez(jM, ss, !0)
          },
          publishCollections: ss => {
            us.l.ez(tq, ss, !0)
          },
          publishMap: ss => {
            us.l.ez(zs, ss, !0)
          },
          publishHud: ss => {
            us.l.ez(mP, ss, !0)
          },
          publishPortalTransit: ss => {
            us.l.ez(Zq, ss, !0)
          },
          isLoadingScreenUp: () => Ya.d.get("loadingOverlayVisible"),
          publishDailyReward: ss => {
            us.l.ez(Wq, ss, !0)
          },
          publishMailbox: ss => {
            us.l.ez(Hq, ss, !0)
          },
          publishQuestGraph: ss => {
            us.l.ez(nq, ss, !0)
          },
          publishForge: ss => {
            us.l.ez(mq, ss, !0)
          },
          publishSmuggler: ss => {
            us.l.ez(qP, ss, !0)
          },
          publishKeepersChair: ss => {
            us.l.ez(zP, ss, !0)
          },
          publishReachLog: ss => {
            us.l.ez(dP, ss, !0)
          },
          publishLampLight: ss => {
            us.l.ez(DP, ss, !0)
          },
          publishMagmaward: ss => {
            us.l.ez(GP, ss, !0)
          },
          publishGlowtide: ss => {
            us.l.ez(UP, ss, !0)
          },
          publishGlowMeter: ss => {
            us.l.ez(WP, ss, !0)
          },
          publishHushWait: ss => {
            us.l.ez(cP, ss, !0)
          },
          publishPassage: ss => {
            us.l.ez(YP, ss, !0)
          },
          publishTideCharts: ss => {
            us.l.ez(pP, ss, !0)
          },
          publishRegulars: ss => {
            us.l.ez(TP, ss, !0)
          },
          publishHiddenWaters: ss => {
            us.l.ez(yP, ss, !0)
          },
          publishDialogue: ss => {
            us.l.ez(eP, ss, !0)
          },
          publishAutographs: ss => {
            us.l.ez(wP, ss, !0)
          },
          onDailyRewardStarted: ss => {
            ns.playSound(Ys, ss.day === Ss ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ss, Ms) => {
            ns.playSound(Ys, "exp_collect", .35, 1 + .6 * ss / (Ms - 1)), us.l.ez(Eq, ss === Ms - 1)
          },
          onDailyRewardItemLanded: ss => {
            ns.playSound(Ys, "pickUp", .6, 1 + .15 * ss)
          },
          onMailboxStarted: () => {
            ns.playSound(Ys, "rpgMetalClick", .6, 1), ns.playSound(Ys, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            ns.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: tg.l,
          requestTracking: ss => {
            ns.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ss
            })
          },
          requestDungeonEnter: (ss, Ms) => {
            ns.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ss,
              dungeonEnterDifficulty: Ms
            })
          },
          requestQuestJump: ss => {
            ns.sendMessageToServer(ks, {
              devQuestsAction: "jump",
              devQuestsQuestId: ss
            })
          },
          requestQuestArrive: (ss, Ms) => {
            ns.sendMessageToServer(ks, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ss,
              devQuestsCompletes: Ms
            })
          },
          requestForge: ss => {
            let {
              blade: Ms,
              guard: qs,
              handle: Ps
            } = ss;
            ns.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: Ms,
              forgeGuard: qs,
              forgeHandle: Ps
            })
          },
          requestDialogue: () => {
            ns.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ss, Ms) => {
            ns.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ss,
              smugglerSlot: Ms
            })
          },
          requestKeepersChairAim: ss => {
            ns.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: ss
            })
          },
          requestReachLogOpen: () => {
            ns.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: ss => {
            ns.sendMessageToServer("skyblockLampLightCommand", ss)
          },
          requestTravel: ss => {
            ns.sendMessageToServer("skyblockMapTravel", ss)
          }
        });
        let gs, vs, Fs, Xs, os, Bs, Gs, Zs, Us, Qs, cs, ps, Ks, ns, Is = null;
        const xs = ng[null !== qs && void 0 !== qs ? qs : ""],
          As = (ss, Ms) => {
            null !== xs && void 0 !== xs && xs.raises(Ms) && ns.setNametagOffset(ss, xs.rise)
          },
          ys = new Jg({
            getLocalHookPosition: () => {
              const ss = Cs.getLocalHook();
              return null !== ss && ns.checkValid(ss) ? ns.wG(ss) : null
            },
            playParticles: ss => {
              ns.playParticleEffect(ss)
            },
            vibrate: ss => {
              Vs.c.play("fishBite", ss)
            },
            now: () => performance.now()
          }),
          Cs = new dg({
            getLineOwner: ss => ns.checkValid(ss) ? ns.getLineOwner(ss) : null,
            isLocalPlayer: ss => ns.isLocalPlayer(ss),
            getHookPosition: ss => {
              const [Ms, , qs] = ns.wG(ss);
              return [Ms, qs]
            },
            isHushWaiting: () => {
              var ss;
              return "waiting" === (null === (ss = bs.hushWait.getSnapshot()) || void 0 === ss ? void 0 : ss.phase)
            },
            onCastLanded: (ss, Ms) => {
              bs.tideCharts.castLanded(ss, Ms)
            },
            onLocalHookSettled: () => {
              ys.onLocalHookSettled()
            },
            onLocalWaitEnded: ss => {
              ys.onLocalWaitEnded(ss)
            },
            now: () => performance.now()
          }),
          ws = new Qg({
            now: () => performance.now(),
            playerPosition: () => ns.checkValid(Ys) ? ns.wG(Ys) : null,
            play: (ss, Ms, qs, Ps, as, bs) => ns.playSound(Ys, ss, Ms, 1, {
              NY: qs,
              maxHearDist: Ps,
              refDistance: as
            }, bs)
          }),
          rs = new Map;
        let ms;
        return {
          onCreate: ss => {
            ns = ss, Is = new Eg.SkyblockEntityFacing(ss, xs ? As : null), bs.portalTransit.resumeArrival(null !== qs && void 0 !== qs ? qs : null), (null !== qs && void 0 !== qs ? qs : as) === as && (ms = us.l.subscribe("toggleMenu", (ss => {
              "inventory|Workbench" === ss && "cross_to_hub" === bs.quests.getTrackedQuestId() && ns.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [Ps, as] of Object.entries(null !== (Ms = Ls[null !== qs && void 0 !== qs ? qs : ""]) && void 0 !== Ms ? Ms : {})) {
              var Ms;
              rs.set(Ps, new Hg({
                hasChunk: (Ms, qs, Ps) => ss.isBlockInLoadedChunk(Ms, qs, Ps),
                vG: (Ms, qs, Ps) => ss.blockIdToBlockName(ss.getBlockId(Ms, qs, Ps)),
                NJ: (Ms, qs, Ps, as) => {
                  ss.NJ(Ms, qs, Ps, as)
                },
                playParticles: Ms => {
                  ss.playParticleEffect(Ms)
                }
              }, as))
            }
            Ks = (0, Wg.e)((ss => (0, SM.d)(ss) ? (0, SM.c)(ss) : null)), bs.resolveItemName = (Ms, qs) => {
              const Ps = ss.getItemStat(Ys, Ms, "displayName");
              return Ps && "object" === typeof Ps && "translationKey" in Ps ? qs(Ps.translationKey, (0, Xa.t)(Ps.params, Dg.c.shown)) : "string" === typeof Ps ? qs(Ps) : Ms
            }, bs.quests.notifications.onShown = ss => {
              "quest" === ss ? ns.playSound(Ys, "magicAccent1", 1, 1) : "skillLevel" === ss ? ns.playSound(Ys, "magicAccent1", 1, .6) : "landmark" === ss ? ns.playSound(Ys, "trumpetFlare", 1, .6) : "npcNote" === ss ? ns.playSound(Ys, "magicAccent2", .8, 1.1) : "started" === ss ? ns.playSound(Ys, (0, Fg.g)("bigDrumSwish"), 1, 1) : ns.playSound(Ys, (0, Fg.g)("rpgHandleSmallLeather"), 1, 1)
            }, bs.forge.onPartSelected = () => {
              ns.playSound(Ys, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, bs.forge.onOpened = () => {
              ! function(ss) {
                ss.preloadSounds(Xg(4, !0).map((ss => ss.sound)))
              }(ss)
            }, bs.forge.onForgeStarted = (Ms, qs, Ps) => function(ss, Ms, qs, Ps, as) {
              const Ys = [],
                bs = [],
                gs = qs => {
                  const Ps = ss.playSound(Ms, qs.Jo ? (0, Fg.g)(qs.sound) : qs.sound, qs.volume, qs.rate);
                  Ps && (bs.push(Ps), void 0 !== qs.cutAfter && Ys.push(setTimeout((() => {
                    Ps.fade(Ps.getVolume(), 0, 300)
                  }), qs.cutAfter)))
                };
              for (const vs of Xg(qs, Ps)) as ? Ys.push(setTimeout((() => {
                gs(vs)
              }), Math.max(0, vs.beat - vs.lead / vs.rate))) : vs.beat !== lq && "magicAccent2" !== vs.sound && "trumpetFlare" !== vs.sound || gs(vs);
              return () => {
                for (const ss of Ys) clearTimeout(ss);
                for (const ss of bs) ss.fade(ss.getVolume(), 0, 120)
              }
            }(ss, Ys, Ms, qs, Ps), bs.smuggler.onBought = () => {
              (0, Gg.e)(ns, Ys)
            }, bs.compass.register(new Os(bs.map, !0)), bs.compass.register(new Os(bs.map, !1)), bs.compass.register(new Ds(bs.map)), bs.compass.register(new ts((() => bs.quests.getSnapshot().compassTarget)));
            for (const qs of ["enemy", "npc"]) bs.compass.register(new is(bs.map, qs, (Ms => ss.checkValid(Ms) ? ss.wG(Ms) : void 0), (Ms => ss.isAlive(Ms))))
          },
          onAfterRender: (ss, Ms) => {
            const qs = ns.checkValid(Ys) ? ns.wG(Ys) : null;
            bs.navigation.afterRender(qs, performance.now(), Ms), bs.glowtide.afterRender(qs, Ms.cameraHeading), bs.tideCharts.afterRender(qs), Cs.afterRender()
          },
          onClose: () => {
            var ss, Ms, qs, Ps, as, Ys, zs, ds, Bs, Os, is, Ds, ts, Ws, Es;
            ms && us.l.unsubscribe(ms), null === (ss = Ks) || void 0 === ss || ss(), ws.dispose(), null === (Ms = Is) || void 0 === Ms || Ms.dispose(), Cs.dispose(), bs.dispose(), null === (qs = gs) || void 0 === qs || qs(), null === (Ps = vs) || void 0 === Ps || Ps(), null === (as = Fs) || void 0 === as || as(), null === (Ys = Xs) || void 0 === Ys || Ys(), null === (zs = os) || void 0 === zs || zs(), null === (ds = Gs) || void 0 === ds || ds(), null === (Bs = undefined) || void 0 === Bs || Bs(), null === (Os = Zs) || void 0 === Os || Os(), null === (is = Us) || void 0 === is || is(), null === (Ds = Qs) || void 0 === Ds || Ds(), null === (ts = cs) || void 0 === ts || ts(), null === (Ws = undefined) || void 0 === Ws || Ws(), null === (Es = ps) || void 0 === Es || Es()
          },
          onPlayerChangeBlock: (ss, Ms, Ps, as, gs, vs) => {
            if (ss === Ys && "Air" === vs) {
              const ss = ns.getClientOption(Ys, "creative");
              bs.skills.predictBlock([Ms, Ps, as], gs, ss);
              const vs = function(ss, Ms) {
                  if ("hub" === Ms || "farming_1" === Ms || "mining_1" === Ms) return !fs.has(ss) || "hub" !== Ms && "mining_1" !== Ms ? Object.hasOwn(ls, ss) ? ls[ss] : void 0 : Ts
                }(gs, qs),
                Fs = ("hub" === qs || "mining_1" === qs) && (ds.Pd.some((ss => ss === gs)) || Object.hasOwn(Rs, gs) || "mining_1" === qs && "Block of Coal" === gs);
              ss || void 0 === vs && !Fs || ns.NJ(Ms, Ps, as, null !== vs && void 0 !== vs ? vs : Ts)
            }
          },
          onPlayerAttackEntity: (ss, Ms) => {
            if (ss !== Ys || "Player" !== ns.getEntityType(Ms)) return;
            const [qs, Ps, as] = ns.wG(Ms);
            ns.burstParticlePreset("critical", [qs, Ps + 1, as], 10)
          },
          onChangeBlockFail: ss => {
            for (const {
                aq: Ms
              }
              of ss) bs.skills.rejectBlock(Ms)
          },
          onReceivedMessageFromServer: (ss, Ms) => {
            if ("skyblockGatedPortal" === ss) {
              var qs;
              const [ss, Ps] = Ms;
              return void(null === (qs = rs.get(ss)) || void 0 === qs || qs.BX(Ps))
            }
            if ("skyblockDailyReward" === ss) return void bs.dailyReward.BX(Ms);
            if ("skyblockMailbox" === ss) return void bs.mailbox.BX(Ms);
            if ("skyblockPortalTransit" === ss) return void bs.portalTransit.BX(Ms);
            if ("skyblockLava" === ss) return void ws.BX(Ms);
            if ("skyblockForge" === ss) return void bs.forge.BX(Ms);
            if ("skyblockMagmaward" === ss) return void bs.magmaward.BX(Ms);
            if ("skyblockGlowtide" === ss) return void bs.glowtide.BX(Ms);
            if ("skyblockGlowMeter" === ss) return void bs.glowMeter.BX(Ms);
            if ("skyblockHushWait" === ss) return void bs.hushWait.BX(Ms);
            if ("skyblockPassage" === ss) {
              const ss = Ms;
              return bs.passage.BX(ss), bs.reachLog.receivePassagePhase(ss.passagePhase), Qs ??= (0, Ws.u)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: bs.passage.show
              }), void bs.keepersChair.receivePassage({
                keepersChairPassagePhase: ss.passagePhase,
                keepersChairPassageNextPhase: ss.passageNextPhase,
                keepersChairPassageTurnsInMs: ss.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ss) {
              const ss = Ms;
              return bs.tideCharts.BX(ss), void(ss.tideCharts.length > 0 && (cs ??= (0, Ws.u)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: bs.tideCharts.show
              })))
            }
            if (ss === es.y) {
              var Ps;
              const {
                hookId: ss,
                waiting: qs
              } = Ms;
              return void Cs.hookWaiting(ss, null !== (Ps = null === qs || void 0 === qs ? void 0 : qs.remainingMs) && void 0 !== Ps ? Ps : null)
            }
            if ("skyblockBiteTell" === ss) return void ys.receiveTell(Ms);
            if ("skyblockSmuggler" === ss) return void bs.smuggler.BX(Ms);
            if ("skyblockKeepersChair" === ss) return bs.keepersChair.BX(Ms), void bs.lampLight.setAtChair(bs.keepersChair.isAtChair());
            if ("skyblockLampLight" === ss) {
              const ss = Ms;
              var as;
              if (bs.lampLight.BX(ss), ss.lampLightReleasing) Us ??= (0, Ws.u)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  bs.lampLight.setRelease(!1)
                }
              });
              else null === (as = Us) || void 0 === as || as(), Us = void 0;
              return
            }
            if ("skyblockRegulars" === ss) return void bs.regulars.BX(Ms);
            if ("skyblockHiddenWaters" === ss) return void bs.hiddenWaters.BX(Ms);
            if ("skyblockReachLog" === ss) return bs.reachLog.BX(Ms), void(Zs ??= (0, Ws.u)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: BP
              },
              onClick: bs.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ss) {
              for (const [ss, qs, Ps, as] of Ms) ns.NJ(ss, qs, Ps, as);
              return
            }
            if ("skyblockHud" === ss) bs.receiveHud(Ms);
            else if ("skyblockMap" === ss) bs.map.BX(Ms);
            else if (ss === hs.h) bs.skills.BX(Ms);
            else if (ss === Hs && "dialogue" === Ms.kind) bs.dialogue.BX(Ms);
            else if (ss === Hs) bs.quests.BX(Ms);
            else if ("skyblockDungeons" === ss) bs.dungeons.BX(Ms);
            else if ("sbCollections" === ss) bs.collections.BX(Ms);
            else if ("skyblockQuestGraph" === ss) bs.questGraph.BX(Ms);
            else {
              if ("skyblockAutographs" !== ss) return;
              bs.autographs.BX(Ms)
            }
            if (!vs && bs.map.getSnapshot().enabled) {
              const ss = (0, Ws.u)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: bs.map.show
                }),
                Ms = (0, Ns.I)(bs.map.show);
              vs = () => {
                ss(), Ms()
              }
            }!Fs && bs.skills.getSnapshot().enabled && (Fs = (0, Ws.u)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: bs.skills.show
            })), !Gs && bs.collections.getSnapshot().enabled && (Gs = (0, Ws.u)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: bs.collections.show
            })), !Xs && bs.quests.getSnapshot().enabled && (Xs = (0, Ws.u)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: bs.quests.show
            })), !ps && bs.autographs.getSnapshot().enabled && (ps = (0, Ws.u)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: bs.autographs.show
            }));
            const Ys = bs.dungeons.getSnapshot().enabled;
            var zs;
            (Fs || Xs || Ys) && Bs !== Ys && (Bs = Ys, null === (zs = os) || void 0 === zs || zs(), os = (0, Ws.u)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: Kg
              },
              disabled: !Ys,
              panel: !0,
              onClick: bs.dungeons.show
            }));
            gs || (gs = (0, Ns.L)((0, Es.createElement)(gg, {
              controller: bs
            }), {
              content: (0, Es.createElement)(vg, {
                controller: bs
              }),
              onClose: bs.close
            }))
          },
          iX: () => {
            var ss;
            for (const Ms of rs.values()) Ms.iX();
            ws.iX(), null === (ss = Is) || void 0 === ss || ss.iX(), bs.skills.iX(), bs.quests.iX(), bs.dailyReward.iX(), bs.mailbox.iX(), bs.map.iX()
          }
        }
      }
  },
  41589: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      f: () => as
    });
    var Ps = qs(450);
    const as = (0, Ps.Wb)([0, 0, -1]),
      Ys = [{
        name: "S",
        bearing: (0, Ps.Wb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Ps.Wb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: as
      }, {
        name: "W",
        bearing: (0, Ps.Wb)([1, 0, 0])
      }]
  },
  41581: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      d: () => Ys
    });
    var Ps = qs(41589);

    function as(ss, Ms, qs) {
      return [100 * (qs.mapMaxX - ss) / (qs.mapMaxX - qs.mapMinX), 100 * (Ms - qs.mapMinZ) / (qs.mapMaxZ - qs.mapMinZ)]
    }

    function Ys(ss, Ms, qs, Ys) {
      const [bs, gs] = as(ss, Ms, Ys), vs = Ps.f - qs;
      return {
        rotation: vs,
        transform: `rotate(${vs}rad) translate(-${bs}%, -${gs}%)`
      }
    }
  },
  39106: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as,
      h: () => Ps
    });
    const Ps = "skyblockSkills",
      as = "skills_test_gym"
  },
  41634: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  41642: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  41650: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  41659: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  41665: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  41668: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  41674: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  41682: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  41687: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  41696: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  41700: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  41703: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  41706: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41715: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);