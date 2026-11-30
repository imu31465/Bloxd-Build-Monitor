export const id = 257;
export const ids = [61, 257];
export const modules = {
  40609: (ss, Qs, fs) => {
    var Ts = {
      "./combat_1.png": 40616,
      "./dungeon_crumbling_crypt.png": 40622,
      "./dungeon_frozen_hollow.png": 40631,
      "./dungeon_wildwood_grove.png": 40635,
      "./dungeons.png": 40641,
      "./farming_1.png": 40647,
      "./fishing_1.png": 40655,
      "./hub.png": 40661,
      "./island.png": 40667,
      "./mining_1.png": 40669,
      "./mining_1_bridge.png": 40672,
      "./mining_1_gallery.png": 40678,
      "./mining_1_hollow.png": 40687,
      "./mining_1_village.png": 40695
    };

    function ws(ss) {
      var Qs = Ds(ss);
      return fs(Qs)
    }

    function Ds(ss) {
      if (!fs.o(Ts, ss)) {
        var Qs = new Error("Cannot find module '" + ss + "'");
        throw Qs.code = "MODULE_NOT_FOUND", Qs
      }
      return Ts[ss]
    }
    ws.keys = function() {
      return Object.keys(Ts)
    }, ws.resolve = Ds, ss.exports = ws, ws.id = 40609
  },
  40713: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      g: () => Ds
    });
    const Ts = new WeakMap;

    function ws(ss, Qs) {
      return Ts.set(ss, Qs), ss
    }

    function Ds(ss) {
      var Qs;
      return null !== (Qs = Ts.get(ss)) && void 0 !== Qs ? Qs : null
    }
  },
  40560: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor(ss, Qs, fs) {
        this.oU = ss, this.beforeOpen = Qs, this.afterClose = fs, this.open = !1, this.nO = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.nO && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.nO = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.nO || (this.snapshot = this.buildSnapshot(), this.oU(this.snapshot))
      }
    }
  },
  40730: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      SkyblockEntityFacing: () => ls,
      needsSkyblockEntityFacing: () => Ks
    });
    var Ts = fs(636),
      ws = fs(3052),
      Ds = fs(40736);

    function Ks(ss, Qs) {
      if (ss.metaInfo === Ts.e || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
      if ("Pig" === ss.type) return "sitting" === ss.pose;
      if ("Person" !== ss.meshKind || void 0 === ss.meshOpts) return !1;
      let fs = null === Qs || void 0 === Qs ? void 0 : Qs.get(ss.meshOpts);
      if (void 0 === fs) {
        var Ds, Ks;
        const Ts = (0, ws.j)(ss);
        fs = !1, "pig_napoleon" === (null === Ts || void 0 === Ts || null === (Ds = Ts.opts.textures) || void 0 === Ds ? void 0 : Ds.head) ? fs = !0 : "npc_pig_head" === (null === Ts || void 0 === Ts || null === (Ks = Ts.opts.textures) || void 0 === Ks ? void 0 : Ks.head) && (fs = "sitting" === Ts.opts.pose || "sitting"), Qs && (Qs.size >= 256 && Qs.clear(), Qs.set(ss.meshOpts, fs))
      }
      return "sitting" === fs ? "sitting" === ss.pose : fs
    }(0, Ds.g)("skyblock", ((ss, Qs) => {
      Qs.setFacingTolerance(Ks(ss) ? 0 : null)
    }));
    class ls {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ss, this.alsoVisit = Qs, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ss => {
          var Qs;
          const fs = this.api.getEntityInfo(ss);
          fs && (Ks(fs, this.meshFacingCache) && (this.api.setFacingTolerance(ss, 0), this.nextFacing.add(ss)), null === (Qs = this.alsoVisit) || void 0 === Qs || Qs.call(this, ss, fs))
        }
      }
      kH() {
        const {
          api: ss
        } = this, Qs = this.nextFacing;
        ss.forEachEntity(this.visit);
        for (const fs of this.facing) Qs.has(fs) || ss.setFacingTolerance(fs, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Qs
      }
      dispose() {
        for (const ss of this.facing) this.api.setFacingTolerance(ss, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  40539: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => Jl
    });
    const Ts = "island";
    var ws = fs(40546);

    function Ds(ss, Qs, fs) {
      const Ds = "local" === Qs,
        ls = ss.background,
        Fs = Qs => ls ? (0, ws.e)(Qs[0] - ss.mapOrigin[0], Qs[2] - ss.mapOrigin[2], ls.bounds) : [50, 50],
        vs = (ss.insideDungeon ? [] : ss.landmarks).map((ss => {
          var Qs, Ts;
          return {
            id: ss.id,
            name: fs(ss.visited && ss.nameKey ? null !== (Qs = ss.mapLabelKey) && void 0 !== Qs ? Qs : ss.nameKey : "skyblockGame:mapUnknown"),
            icon: ss.visited && null !== (Ts = ss.icon) && void 0 !== Ts ? Ts : "unknown",
            visited: ss.visited,
            current: !1,
            position: Fs(ss.position),
            travelKind: "landmark",
            travelId: ss.id
          }
        })),
        Us = ss.zones.map((Qs => {
          var Ts;
          return {
            id: Qs.id,
            name: fs(Qs.visited && Qs.nameKey ? Qs.nameKey : "skyblockGame:mapUnknown"),
            icon: Qs.visited && null !== (Ts = Qs.icon) && void 0 !== Ts ? Ts : "unknown",
            visited: Qs.visited,
            current: Qs.id === ss.zoneId,
            position: Qs.position,
            thumbnail: Qs.visited ? Qs.id : void 0,
            travelKind: "zone",
            travelId: Qs.id
          }
        })),
        Hs = ss.insideDungeon || !ls ? [] : ss.portals.map((ss => {
          var Qs;
          return {
            id: ss.id,
            name: fs(null !== (Qs = ss.nameKey) && void 0 !== Qs ? Qs : "skyblockGame:mapUnknown"),
            icon: ss.visited ? "dungeons" === ss.destination ? "portal_orange" : "portal" : "unknown",
            visited: ss.visited,
            current: !1,
            position: Fs(ss.position),
            colour: ss.colour,
            travelKind: "zone",
            travelId: ss.destination
          }
        })),
        as = Ds ? vs : Us,
        Bs = as.filter((ss => ss.visited)).length,
        Os = ls ? (ls.bounds.mapMaxX - ls.bounds.mapMinX) / (ls.bounds.mapMaxZ - ls.bounds.mapMinZ) : 2,
        As = ls ? JSON.stringify([ls.bounds, ss.mapOrigin]) : "";
      return {
        local: Ds,
        points: as,
        portals: Ds ? Hs : [],
        progress: as.length ? fs("skyblockGame:mapDiscovered", {
          current: String(Bs),
          total: String(as.length)
        }) : null,
        percent: as.length ? 100 * Bs / as.length : 0,
        canTravel: [...as, ...Ds ? Hs : []].some((ss => ss.visited && !ss.current)),
        noLandmarks: Ds && !ss.insideDungeon && 0 === vs.length,
        background: ls ? {
          imageKey: ls.imageKey,
          fallbackImageKey: ss.zoneId,
          geometryKey: As,
          label: fs(ls.labelKey),
          colour: ls.backgroundColour,
          ratio: Os
        } : null,
        connections: Ks(ss.zones),
        minimap: ls ? {
          imageKey: ls.imageKey,
          fallbackImageKey: ss.zoneId,
          geometryKey: As,
          label: fs(ls.labelKey),
          colour: ls.backgroundColour,
          caption: fs(ss.zoneId === Ts ? "skyblockGame:zoneIsland" : ls.labelKey),
          width: (ls.bounds.mapMaxX - ls.bounds.mapMinX) / ls.minimapSpan * 100 + "%",
          height: (ls.bounds.mapMaxZ - ls.bounds.mapMinZ) / ls.minimapSpan * 100 + "%",
          markers: [...vs, ...Hs]
        } : null
      }
    }

    function Ks(ss) {
      const Qs = new Set;
      return ss.flatMap((fs => fs.connections.flatMap((Ts => {
        const ws = ss.find((ss => ss.id === Ts)),
          Ds = [fs.id, Ts].sort().join("|");
        return !ws || Qs.has(Ds) ? [] : (Qs.add(Ds), [{
          id: `${fs.id}-${Ts}`,
          start: fs.position,
          end: ws.position,
          explored: fs.visited && ws.visited
        }])
      }))))
    }
    var ls = fs(40560);
    class Fs extends ls.d {}
    const vs = "skyblockMapView";
    class Us extends Fs {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ss, Ts, ws), this.requestTravel = Qs, this.translate = fs, this.now = Ds, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (ss, Qs) => {
          if (!this.map || this.pending || this.nO) return;
          const fs = ("zone" === ss ? this.map.zones : this.map.landmarks).find((ss => ss.id === Qs));
          if (fs) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in fs && !fs.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (fs.visited)
              if ("zone" === ss && Qs === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const fs = ++this.nextRequestId;
                this.pending = {
                  requestId: fs,
                  expiresAt: this.now() + 1e4
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  kind: ss,
                  id: Qs,
                  requestId: fs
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
      GH(ss) {
        var Qs;
        if (!this.nO)
          if ("entities" !== ss.kind)
            if ("open" !== ss.kind) {
              var fs, Ts;
              if ("snapshot" === ss.kind)(null === (fs = ss.snapshot) || void 0 === fs ? void 0 : fs.zoneId) !== (null === (Ts = this.map) || void 0 === Ts ? void 0 : Ts.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ss.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ss.kind) {
                var ws;
                ss.requestId === (null === (ws = this.pending) || void 0 === ws ? void 0 : ws.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ss.requestId === (null === (Qs = this.pending) || void 0 === Qs ? void 0 : Qs.requestId)) {
                var Ds;
                this.pending = null, this.feedbackKey = null !== (Ds = ss.errorKey) && void 0 !== Ds ? Ds : "", null === ss.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ss.entities
      }
      kH() {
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
          presentation: this.map ? Ds(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Hs = fs(351);
    const as = 67.5 * Math.PI / 180;

    function Bs(ss, Qs) {
      const fs = Math.abs(ss);
      if (fs > as || Qs.trackHalfWidth <= 0) return null;
      const Ts = Qs.trackHalfWidth,
        ws = Qs.screenHalfWidth / (Qs.tanHalfFovX * Math.max(.5, Math.cos(Qs.pitch))),
        Ds = Math.min(Math.atan(.6 * Ts / ws), .75 * as),
        Ks = ws * Math.tan(Ds);
      let ls;
      if (fs <= Ds) ls = ws * Math.tan(fs);
      else {
        const ss = as - Ds,
          Qs = Math.max(0, ws * ss / (Math.cos(Ds) ** 2 * (Ts - Ks)) - 1),
          Fs = (fs - Ds) / ss;
        ls = Ks + (Ts - Ks) * (1 + Qs) * Fs / (1 + Qs * Fs)
      }
      return 50 + Math.sign(ss) * ls * 50 / Ts
    }
    class Os {
      constructor(ss, Qs) {
        this.map = ss, this.visited = Qs, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Qs ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ss = this.map.getSnapshot().map;
        return !ss || ss.insideDungeon ? [] : ss.landmarks.filter((ss => ss.visited === this.visited)).map((ss => {
          var Qs, fs;
          return {
            id: `landmark:${ss.id}`,
            position: ss.position,
            icon: null !== (Qs = ss.icon) && void 0 !== Qs ? Qs : "unknown",
            nameKey: null !== (fs = ss.nameKey) && void 0 !== fs ? fs : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class As {
      constructor(ss, Qs, fs, Ts) {
        this.map = ss, this.kind = Qs, this.position = fs, this.alive = Ts, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Qs, this.range = "enemy" === Qs ? 48 : 64, this.limit = 12
      }
      oN(ss) {
        if ("enemy" !== this.kind || this.alive(ss.MD)) return this.position(ss.MD)
      }
      getPoints() {
        const ss = [];
        for (const Ts of this.map.getEntities()) {
          if (Ts.kind !== this.kind || "enemy" === this.kind && !this.alive(Ts.compassEntityId)) continue;
          const ws = this.position(Ts.compassEntityId);
          var Qs, fs;
          if (ws) ss.push({
            id: `${this.kind}:${Ts.compassEntityId}`,
            MD: Ts.compassEntityId,
            kind: this.kind,
            icon: null !== (Qs = Ts.icon) && void 0 !== Qs ? Qs : Ts.npcSkin ? `npc_${Ts.npcSkin}` : this.kind,
            displayName: Ts.displayName,
            position: ws,
            nameKey: null !== (fs = Ts.nameKey) && void 0 !== fs ? fs : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ss
      }
    }
    class Ms {
      constructor(ss) {
        this.map = ss, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ss = this.map.getSnapshot().map;
        return !ss || ss.insideDungeon ? [] : ss.portals.map((ss => {
          var Qs;
          return {
            id: "portal:" + ss.id,
            kind: "portal",
            position: ss.position,
            nameKey: null !== (Qs = ss.nameKey) && void 0 !== Qs ? Qs : "skyblockGame:compassUnvisitedZone",
            icon: ss.visited ? "dungeons" === ss.destination ? "portal_orange" : "portal" : "unknown",
            colour: ss.colour
          }
        }))
      }
    }
    class ys {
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

    function es(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.position;
      const ws = Ts[0] - Qs[0],
        Ds = Ts[2] - Qs[2];
      return {
        ...ss,
        position: Ts,
        offset: Hs.b.computeShortestRotation(fs, (0, Hs.Qb)([ws, 0, Ds])),
        distance: Math.hypot(ws, Ts[1] - Qs[1], Ds)
      }
    }
    let ns;

    function Ns(ss, Qs) {
      var fs;
      return (null === (fs = ns) || void 0 === fs ? void 0 : fs.locale) !== Qs && (ns = {
        locale: Qs,
        near: new Intl.NumberFormat(Qs, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Qs, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ss < 10 ? ns.near : ns.far).format(ss)
    }
    class cs {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ss) {
        return this.providers.set(ss.id, ss), this.refreshAt = 0, () => {
          this.providers.get(ss.id) === ss && (this.providers.delete(ss.id), this.refreshAt = 0)
        }
      }
      frame(ss, Qs, fs) {
        if (fs >= this.refreshAt) {
          this.refreshAt = fs + 200, this.candidates = [];
          for (const Qs of this.providers.values()) {
            if (!Qs.enabled) continue;
            const fs = Qs.getPoints().map((Qs => {
              const fs = Qs.position;
              return {
                point: Qs,
                distance: Math.hypot(fs[0] - ss[0], fs[1] - ss[1], fs[2] - ss[2])
              }
            })).filter((ss => ss.distance <= Qs.range)).sort(((ss, Qs) => ss.distance - Qs.distance)).slice(0, Qs.limit);
            for (const {
                point: ss
              }
              of fs) this.candidates.push({
              provider: Qs,
              point: ss
            })
          }
        }
        const Ts = [];
        for (const {
            point: ws,
            provider: Ds
          }
          of this.candidates) {
          if (!Ds.enabled) continue;
          const fs = Ds.oN ? Ds.oN(ws) : ws.position;
          if (fs) {
            const Ds = es(ws, ss, Qs, fs);
            Math.abs(Ds.offset) <= as && Ts.push(Ds)
          }
        }
        return Ts
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Gs = fs(3557),
      Cs = fs(53);
    const ks = [{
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
      hs = ks.length;

    function Zs(ss) {
      return ss >= hs ? 1 : ss + 1
    }
    const Ls = "skyblockQuests",
      ds = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      ts = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function rs(ss) {
      let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const fs = Math.max(0, Math.floor(ss)),
        Ts = Math.floor(fs % 1e3 / 100),
        ws = Math.floor(fs / 1e3),
        Ds = ws % 60,
        Ks = Math.floor(ws / 60),
        ls = Ks % 60,
        Fs = Math.floor(Ks / 60),
        vs = ss => ss < 10 ? `0${ss}` : String(ss),
        Us = Qs ? `.${Ts}` : "";
      return Fs > 0 ? `${Fs}:${vs(ls)}:${vs(Ds)}${Us}` : `${ls}:${vs(Ds)}${Us}`
    }
    const us = "devquests",
      Is = "none",
      ps = {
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
      xs = "Compressed Messy Stone",
      qs = {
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
      ms = ["Stone", "Diorite", "Andesite", "Granite"],
      is = new Set(ms),
      Vs = (Object.keys(qs), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const Es = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function zs(ss, Qs) {
      const fs = Math.floor(5 * ss / (2 * Qs + 1));
      return Math.min(4, Math.max(0, fs))
    }
    var Ys = fs(1319);
    var gs = fs(38379);
    var bs = fs(3551),
      Ws = fs(28),
      Xs = fs(10270);
    const Rs = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      Ps = 1e3;

    function os(ss) {
      return Math.max(0, ss)
    }

    function Ss(ss) {
      return 1 + .01 * os(ss)
    }

    function sQ(ss) {
      return 1 + .005 * os(ss)
    }

    function QQ(ss) {
      return 1 + .005 * os(ss)
    }

    function fQ(ss) {
      return .01 * os(ss)
    }

    function TQ(ss) {
      return 150 / (150 + os(ss))
    }

    function wQ(ss) {
      return 1 + .002 * os(ss)
    }

    function DQ(ss) {
      return Math.round(10 * ss) / 10
    }

    function KQ(ss, Qs) {
      switch (ss) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: DQ(100 * (sQ(Qs) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: DQ(100 * (Ss(Qs) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: DQ(100 * (QQ(Qs) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: DQ(100 * fQ(Qs))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: DQ(100 * (1 - TQ(Qs)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: DQ(100 * (wQ(Qs) - 1))
          }
      }
    }

    function lQ(ss) {
      return "farming" === ss ? 200 : 100
    }

    function FQ(ss, Qs) {
      if (!Number.isSafeInteger(ss) || ss < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const fs = lQ(Qs),
        Ts = ss => function(ss, Qs) {
          return lQ(ss) * Qs * (Qs + 1) / 2
        }(Qs, ss);
      let ws = Math.min(Ps, Math.floor((Math.sqrt(8 * ss / fs + 1) - 1) / 2));
      return ws < Ps && Ts(ws + 1) <= ss ? ws++ : Ts(ws) > ss && ws--, {
        totalXp: ss,
        level: ws,
        xpIntoLevel: ss - Ts(ws),
        xpForNextLevel: ws === Ps ? null : fs * (ws + 1)
      }
    }
    const vQ = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function UQ(ss) {
      return vQ.has(ss)
    }
    const HQ = new Set(Hs.Db);

    function aQ(ss) {
      return HQ.has(ss)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const BQ = {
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
      OQ = {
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
      AQ = {
        ...OQ,
        ...Object.fromEntries(Object.entries(Vs).map((ss => {
          let [Qs, fs] = ss;
          return [Qs, 9 * OQ[fs]]
        })))
      },
      MQ = {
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
      yQ = {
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
    const eQ = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      nQ = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function NQ(ss) {
      return `rgb(${nQ[ss].join(", ")})`
    }

    function cQ(ss, Qs, fs) {
      if (!fs) return ss(Qs);
      const Ts = {};
      for (const [ws, Ds] of Object.entries(fs)) Ts[ws] = "string" === typeof Ds ? Ds : ss(Ds.translationKey);
      return ss(Qs, Ts)
    }
    class GQ {
      constructor(ss, Qs) {
        this.now = ss, this.getJournal = Qs, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.Vl = !1, this.onShown = () => {}
      }
      enqueue(ss) {
        const Qs = jQ(ss);
        if (Qs) this.pending.push(ss);
        else {
          const Qs = this.pending.findIndex(jQ);
          this.pending.splice(-1 === Qs ? this.pending.length : Qs, 0, ss)
        }
        return (null === this.current || null !== this.followUp && !Qs) && (this.advance(), !0)
      }
      setHeld(ss) {
        return this.Vl = ss, !ss && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      kH() {
        const ss = this.getJournal(),
          Qs = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Qs ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Qs || void 0 === Qs ? void 0 : Qs.kind) && ss && ss.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Qs || void 0 === Qs ? void 0 : Qs.kind)) {
          const ss = this.findFollowUp(this.current);
          if ("step" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || ss.questId !== Qs.questId || ss.step.id !== Qs.step.id) return this.showFollowUp(ss, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ss, Qs, fs) {
        var Ts, ws, Ds, Ks;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ss, fs);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ss);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ss, Qs);
        const {
          questCompletionKind: ls,
          questCompletionNameKey: Fs
        } = this.current, vs = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Us = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Hs = "step" === (null === (Ts = this.followUp) || void 0 === Ts ? void 0 : Ts.kind) ? this.followUp : null, as = "explore" === (null === (ws = this.followUp) || void 0 === ws ? void 0 : ws.kind);
        let Bs;
        return Bs = as ? ss("skyblockGame:questExploreTitle") : null !== Hs ? "quest" === ls ? ss("skyblockGame:questNextQuestTitle", {
          quest: ss(Hs.questNameKey)
        }) : ss("skyblockGame:questNextStepTitle") : ss("started" === ls ? "skyblockGame:questStartedTitle" : "quest" === ls ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? ls : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Bs,
          name: as ? Qs("skyblockGame:questExploreName") : null !== Hs ? cQ(Qs, Hs.step.nameKey, Hs.step.nameParams) : cQ(Qs, Fs, vs),
          description: as ? Qs("skyblockGame:questExploreDescription") : null === Hs ? null : cQ(Qs, Hs.step.descriptionKey, Hs.step.descriptionParams),
          reward: null === this.followUp && Us > 0 ? Qs("skyblockGame:questCoinRewardSuffix", {
            amount: Us.toLocaleString(fs)
          }) : null,
          iconItem: null !== (Ds = null === Hs || void 0 === Hs ? void 0 : Hs.step.questIconItem) && void 0 !== Ds ? Ds : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Hs && (null === (Ks = this.getJournal()) || void 0 === Ks ? void 0 : Ks.trackedQuestId) === Hs.questId ? Hs.step.nameKey : null
        }
      }
      getSkillLevelView(ss, Qs, fs) {
        let {
          skill: Ts,
          beforeLevel: ws,
          level: Ds
        } = ss;
        const Ks = KQ(Ts, ws),
          ls = KQ(Ts, Ds);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Qs(`skyblockGame:${Ts}`),
          name: Qs("skyblockGame:skillLevelUp", {
            to: Ds.toLocaleString(fs)
          }),
          description: Ks.percent === ls.percent ? null : Qs(`${ls.translationKey}Change`, {
            before: Ks.percent.toLocaleString(fs),
            after: ls.percent.toLocaleString(fs)
          }),
          reward: null,
          iconItem: eQ[Ts],
          accent: NQ(Ts),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ss, Qs) {
        let {
          landmarkNameKey: fs
        } = ss;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Qs("skyblockGame:landmarkDiscovered"),
          name: Qs(fs),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ss, Qs, fs) {
        let {
          titleKey: Ts,
          textKey: ws,
          params: Ds = {},
          nameKeys: Ks = {},
          iconItem: ls = null
        } = ss;
        const Fs = {
          ...Ds
        };
        for (const [vs, Us] of Object.entries(Ks)) Fs[vs] = Qs(Us);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Qs(Ts),
          name: fs(ws, Fs),
          description: null,
          reward: null,
          iconItem: ls,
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
      showFollowUp(ss, Qs) {
        null === ss || this.Vl ? this.advance() : (this.followUp = ss, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Qs && void 0 !== Qs ? Qs : this.shownAt + this.durationMs())
      }
      findFollowUp(ss) {
        var Qs;
        const fs = this.getJournal();
        if (!fs || this.hasPendingQuestPopup() || jQ(ss)) return null;
        const Ts = "started" === ss.questCompletionKind ? fs.active.some((Qs => Qs.id === ss.questCompletionQuestId)) : "quest" === ss.questCompletionKind ? fs.completed.some((Qs => Qs.id === ss.questCompletionQuestId)) : [...fs.active, ...fs.completed].some((Qs => Qs.id === ss.questCompletionQuestId && Qs.subquests.some((Qs => Qs.id === ss.questCompletionStepId && "completed" === Qs.status))));
        if (!Ts) return null;
        if ("quest" === ss.questCompletionKind && 0 === fs.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const ws = fs.active.find((ss => ss.id === fs.trackedQuestId)),
          Ds = null !== (Qs = null === ws || void 0 === ws ? void 0 : ws.subquests.find((ss => "ready" === ss.status))) && void 0 !== Qs ? Qs : null === ws || void 0 === ws ? void 0 : ws.subquests.find((ss => "active" === ss.status));
        return Ds ? {
          kind: "step",
          questId: ws.id,
          questNameKey: ws.nameKey,
          step: Ds
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ss => !jQ(ss)))
      }
      advance() {
        var ss;
        this.current = this.Vl ? null : null !== (ss = this.pending.shift()) && void 0 !== ss ? ss : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function jQ(ss) {
      return CQ(ss.questCompletionKind)
    }

    function CQ(ss) {
      return "skillLevel" === ss || "landmark" === ss || "npcNote" === ss
    }
    var kQ = fs(40562),
      hQ = fs(40565),
      ZQ = fs(40528),
      LQ = fs(3072);
    const dQ = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function tQ(ss) {
      const Qs = new LQ.j(ss);
      return {
        radius: 45,
        squareness: 3,
        wobbles: dQ.map((ss => {
          let {
            lobes: fs,
            amount: Ts
          } = ss;
          return {
            lobes: fs[Math.floor(Qs.next() * fs.length)],
            amount: Ts[0] + Qs.next() * (Ts[1] - Ts[0]),
            phase: 2 * Qs.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function JQ(ss) {
      let {
        radius: Qs,
        squareness: fs,
        wobbles: Ts,
        samples: ws
      } = ss;
      const Ds = [];
      for (let Ks = 0; Ks < ws; Ks++) {
        const ss = 2 * Math.PI * Ks / ws,
          ls = Math.cos(ss),
          Fs = Math.sin(ss),
          vs = Qs * (Math.abs(ls) ** fs + Math.abs(Fs) ** fs) ** (-1 / fs) * Ts.reduce(((Qs, fs) => {
            let {
              lobes: Ts,
              amount: ws,
              phase: Ds
            } = fs;
            return Qs + ws * Math.sin(Ts * ss + Ds)
          }), 1);
        Ds.push(`${(50+vs*ls).toFixed(2)} ${(50+vs*Fs).toFixed(2)}`)
      }
      return `M${Ds.join("L")}Z`
    }
    const rQ = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class uQ {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.nO = !1, this.mountCompass = ss => {
          var Qs;
          if (null === (Qs = this.stopLayout) || void 0 === Qs || Qs.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ss || this.nO) return;
          const fs = ss.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ss,
            track: fs,
            label: ss.querySelector(".SkyblockCompassLabel")
          }, fs.replaceChildren();
          for (let ws = 0; ws < 4; ws++) {
            const ss = document.createElement("span");
            ss.className = "SkyblockCompassCardinal", fs.appendChild(ss), this.cardinals.push(ss)
          }
          const Ts = (0, ZQ.e)(rQ, [ss], this.layout);
          this.stopLayout = () => {
            Ts(), fs.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ss => {
          this.terrain = this.nO ? null : ss, this.render(this.frame)
        }, this.mountMinimapSearchArea = ss => {
          this.mountSearchArea("minimap", ss)
        }, this.mountMapSearchArea = ss => {
          this.mountSearchArea("map", ss)
        }, this.mountPlayer = ss => {
          this.player = this.nO ? null : ss, this.render(this.frame)
        }, this.mountWaypoint = ss => {
          var Qs, fs;
          if (null === (Qs = this.stopWaypoint) || void 0 === Qs || Qs.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ss || this.nO) return;
          const Ts = ss.querySelector(".SkyblockQuestWaypointMarker");
          Ts.replaceChildren((0, hQ.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ss,
            marker: Ts,
            clip: ss.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ss.querySelector(".SkyblockQuestWaypointText"),
            label: ss.querySelector(".SkyblockQuestWaypointLabel"),
            distance: ss.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ss.querySelector(".SkyblockQuestWaypointHint")
          };
          const ws = () => {
              this.waypointMarkerSize = {
                width: Ts.offsetWidth,
                height: Ts.offsetHeight
              }, this.waypointInset = {
                x: Ts.offsetWidth / 2 + 8,
                top: Ts.offsetHeight + 8,
                bottom: 8
              }
            },
            Ds = new ResizeObserver((() => {
              ws(), this.render(this.frame)
            }));
          Ds.observe(Ts, {
            box: "border-box"
          });
          const Ks = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Ks), null === (fs = window.visualViewport) || void 0 === fs || fs.addEventListener("resize", Ks), this.stopWaypoint = () => {
            var ss;
            Ds.disconnect(), window.removeEventListener("resize", Ks), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", Ks)
          }, Ks(), ws(), this.render(this.frame)
        }, this.mountWaypointOrigin = ss => {
          var Qs;
          if (null === (Qs = this.stopWaypointOrigin) || void 0 === Qs || Qs.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ss && !this.nO ? Number(ss.dataset.notificationToken) : null, ss && !this.nO && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const Qs = {
              nameKey: ss.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Qs;
            const fs = () => {
                const fs = ss.getBoundingClientRect();
                Qs.x = (fs.left + fs.width / 2) / window.innerWidth * 100, Qs.y = (fs.top + fs.height / 2) / window.innerHeight * 100
              },
              Ts = new ResizeObserver(fs);
            Ts.observe(ss.parentElement), Ts.observe(ss), window.addEventListener("resize", fs), this.stopWaypointOrigin = () => {
              Ts.disconnect(), window.removeEventListener("resize", fs)
            }, fs()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ss = this.compass.root,
            Qs = getComputedStyle(ss),
            fs = getComputedStyle(document.documentElement),
            Ts = parseFloat(fs.fontSize),
            ws = parseFloat(Qs.getPropertyValue("--compass-icon-size")) * Ts,
            Ds = "1" === Qs.getPropertyValue("--compass-fit-top").trim(),
            Ks = Ds ? 1 : 8,
            ls = Array.from(document.querySelectorAll(rQ), (ss => {
              var Qs;
              return (null !== (Qs = ss.querySelector(".MiddleTextTop")) && void 0 !== Qs ? Qs : ss).getBoundingClientRect()
            })).filter((ss => ss.width > 0 && ss.height > 0));
          let Fs = (parseFloat(fs.getPropertyValue("--notchTop")) || 0) + Ks,
            vs = "";
          if (Ds) {
            const Qs = window.innerWidth / 2,
              fs = ss.getBoundingClientRect().height,
              Ds = [Fs, ...ls.map((ss => Math.max(Fs, ss.bottom + Ks)))].sort(((ss, Qs) => ss - Qs));
            for (const ss of Ds) {
              let Ds = Qs - 8;
              for (const Ts of ls) Ts.bottom + Ks <= ss || Ts.top >= ss + fs + Ks || (Ds = Math.min(Ds, Ts.right <= Qs ? Qs - Ts.right - 8 : Ts.left - Qs - 8));
              const Us = 2 * Ds - ws;
              if (Us >= 16 * Ts) {
                vs = `${Us}px`, Fs = ss;
                break
              }
            }
          }
          ss.style.maxWidth !== vs && (ss.style.maxWidth = vs);
          const Us = ss.getBoundingClientRect(),
            Hs = this.compassSize.trackHalfWidth;
          if (Us.width > 0) {
            const ss = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ss.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * ws / ss.width
          }
          if (!vs)
            for (const as of ls) as.right > Us.left - 8 && as.left < Us.right + 8 && (Fs = Math.max(Fs, as.bottom + Ks));
          ss.style.top = `${Fs}px`, this.compassSize.trackHalfWidth !== Hs && this.render(this.frame)
        }
      }
      mountSearchArea(ss, Qs) {
        this.searchAreas[ss] = this.nO ? null : Qs, this.render(this.frame)
      }
      render(ss) {
        if (this.nO) return;
        if (this.frame = ss, this.compass && (IQ(this.compass.root, !ss), ss)) {
          const Qs = this.compassSize.trackHalfWidth / 50;
          ss.compass.cardinals.forEach(((ss, fs) => {
            const Ts = this.cardinals[fs];
            Ts.textContent !== ss.name && (Ts.textContent = ss.name), IQ(Ts, ss.hidden), Ts.style.translate = ss.left * Qs + "px"
          }));
          const fs = new Set;
          ss.compass.markers.forEach(((Ts, ws) => {
            var Ds;
            fs.add(Ts.id);
            let Ks = this.markers.get(Ts.id);
            Ks || (Ks = document.createElement("span"), Ks.className = "SkyblockCompassMarker", this.markers.set(Ts.id, Ks), this.compass.track.appendChild(Ks)), Ks.dataset.icon !== Ts.icon && (Ks.dataset.icon = Ts.icon, Ks.replaceChildren((0, hQ.c)(Ts.icon))), Ks.style.color = null !== (Ds = Ts.colour) && void 0 !== Ds ? Ds : "", Ks.style.translate = Ts.left * Qs + "px", Ks.style.zIndex = String(ss.compass.markers.length - ws), Ks.title !== Ts.name && (Ks.title = Ts.name)
          }));
          for (const [ss, Ts] of this.markers) fs.has(ss) || (Ts.remove(), this.markers.delete(ss));
          this.compass.label.textContent !== ss.compass.label && (this.compass.label.textContent = ss.compass.label)
        }
        this.terrain && (IQ(this.terrain, !(null !== ss && void 0 !== ss && ss.minimap)), null !== ss && void 0 !== ss && ss.minimap && (this.terrain.style.transform = ss.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ss.minimap.iconRotation)));
        const Qs = null === ss || void 0 === ss ? void 0 : ss.searchArea;
        for (const fs of [this.searchAreas.minimap, this.searchAreas.map])
          if (fs && (IQ(fs, !Qs), Qs)) {
            if (this.searchAreaPath.seed !== Qs.shapeSeed && (this.searchAreaPath = {
                seed: Qs.shapeSeed,
                d: JQ(tQ(Qs.shapeSeed))
              }), fs.dataset.shapeSeed !== Qs.shapeSeed) {
              fs.dataset.shapeSeed = Qs.shapeSeed;
              for (const ss of fs.querySelectorAll("path")) ss.setAttribute("d", this.searchAreaPath.d)
            }
            fs.style.left = `${Qs.left}%`, fs.style.top = `${Qs.top}%`, fs.style.width = `${Qs.width}%`, fs.style.height = `${Qs.height}%`
          } if (this.player && (IQ(this.player, !(null !== ss && void 0 !== ss && ss.player) || ss.player.hidden), null !== ss && void 0 !== ss && ss.player && (this.player.style.left = `${ss.player.left}%`, this.player.style.top = `${ss.player.top}%`, this.player.style.setProperty("--map-player-rotation", ss.player.rotation))), this.waypoint) {
          const {
            root: Qs,
            marker: fs,
            clip: Ts,
            text: ws,
            label: Ds,
            distance: Ks,
            hint: ls
          } = this.waypoint, Fs = !(null !== ss && void 0 !== ss && ss.waypoint) || null !== ss.waypoint.popupToken && ss.waypoint.popupToken !== this.waypointOriginToken;
          IQ(Qs, Fs);
          let vs = 1;
          const Us = this.waypointLaunch;
          if (!Fs && Us && ss.waypoint.nameKey === Us.nameKey) {
            const ss = performance.now();
            Us.startedAt ??= ss, vs = Math.min(1, Math.max(0, (ss - Us.startedAt - 450) / 1e3)), fs.style.opacity = String(Math.min(1, (ss - Us.startedAt) / 150)), 1 === vs && (this.waypointLaunch = null)
          } else fs.style.opacity = "", Us && null !== Us.startedAt && (this.waypointLaunch = null);
          if (Qs.classList.toggle("Launching", vs < 1), null !== ss && void 0 !== ss && ss.waypoint) {
            const Qs = this.waypointInset,
              Fs = "quest_talk" === ss.waypoint.markerIcon ? function(ss, Qs, fs) {
                if (!ss.text || null === ss.blockHeight || 0 === ss.nearness) return ss;
                const Ts = ss.blockHeight / 100 * fs.height,
                  ws = -ss.nearness * (pQ * Ts + Qs.width / 2),
                  Ds = ss.nearness * (xQ * Ts + Qs.height / 2);
                return {
                  ...ss,
                  text: {
                    x: ss.text.x + ws / fs.width * 100,
                    y: ss.text.y + Ds / fs.height * 100
                  }
                }
              }(ss.waypoint, this.waypointMarkerSize, this.viewport) : ss.waypoint,
              Hs = (0, kQ.c)(Fs, Qs, this.viewport),
              as = vs * vs * (3 - 2 * vs),
              Bs = vs < 1 ? Us.x + (Hs.x - Us.x) * as : Hs.x,
              Os = vs < 1 ? Us.y + (Hs.y - Us.y) * as : Hs.y;
            fs.style.translate = `${Bs}vw ${Os}vh`, Ts.style.clipPath = `inset(${Qs.top}px ${Qs.x}px ${Qs.bottom}px)`, IQ(ws, vs < 1 || !ss.waypoint.text), ws.style.opacity = String(1 - ss.waypoint.nearness), ss.waypoint.text && (ws.style.translate = `${ss.waypoint.text.x}vw ${ss.waypoint.text.y}vh`), Ds.textContent !== ss.waypoint.name && (Ds.textContent = ss.waypoint.name), this.markerIcon !== ss.waypoint.markerIcon && (this.markerIcon = ss.waypoint.markerIcon, fs.replaceChildren((0, hQ.c)(this.markerIcon))), Ks.textContent !== ss.waypoint.distance && (Ks.textContent = ss.waypoint.distance), IQ(ls, null === ss.waypoint.hint), null !== ss.waypoint.hint && ls.textContent !== ss.waypoint.hint && (ls.textContent = ss.waypoint.hint)
          }
        }
      }
      dispose() {
        var ss, Qs;
        this.mountWaypointOrigin(null), this.render(null), null === (ss = this.stopLayout) || void 0 === ss || ss.call(this), this.stopLayout = null, null === (Qs = this.stopWaypoint) || void 0 === Qs || Qs.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.nO = !0
      }
    }

    function IQ(ss, Qs) {
      ss.hidden !== Qs && (ss.hidden = Qs)
    }
    const pQ = .55,
      xQ = .6;
    var qQ = fs(40552);
    const mQ = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class iQ {
      constructor(ss, Qs, fs, Ts) {
        this.map = ss, this.quests = Qs, this.compass = fs, this.display = new uQ, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.nO = !1, this.snapshot = null, this.texts = new Map, this.translate = Ts
      }
      setTranslator(ss, Qs) {
        this.translate = ss, this.locale = Qs, this.metresFormat = new Intl.NumberFormat(Qs), this.texts.clear()
      }
      translateCached(ss, Qs) {
        const fs = void 0 === Qs ? ss : `${ss} ${Qs}`;
        let Ts = this.texts.get(fs);
        return void 0 === Ts && (this.texts.size >= 500 && this.texts.clear(), Ts = this.translate(ss, void 0 === Qs ? void 0 : {
          distance: Qs
        }), this.texts.set(fs, Ts)), Ts
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ss, Qs, fs) {
        if (this.nO) return;
        if (!ss) return this.snapshot = null, void this.display.render(null);
        const Ts = this.map.getSnapshot().map,
          Ds = fs.cameraHeading,
          Ks = {
            ...this.display.compassSize,
            tanHalfFovX: fs.tanHalfFovX,
            pitch: fs.cameraPitch
          },
          ls = [];
        if (Ts)
          for (const ws of this.compass.frame(ss, Ds, Qs)) {
            const ss = Bs(ws.offset, Ks);
            null !== ss && ls.push({
              ...ws,
              left: ss
            })
          }
        const Fs = function(ss, Qs) {
            const fs = [],
              Ts = ss => "quest" === ss.kind ? ss.distance - 1 : ss.distance,
              ws = [...ss].sort(((ss, Qs) => Ts(ss) - Ts(Qs) || ss.id.localeCompare(Qs.id)));
            for (const Ds of ws) {
              let ss = !1;
              if ("quest" !== Ds.kind)
                for (const Ts of fs)
                  if (Math.abs(Ts.left - Ds.left) < Qs) {
                    ss = !0;
                    break
                  } ss || fs.push(Ds)
            }
            return fs
          }(ls, this.display.compassSpacing),
          vs = function(ss) {
            let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              fs = null;
            for (const Ts of ss) Math.abs(Ts.offset) <= Qs && (!fs || Ts.distance < fs.distance || Ts.distance === fs.distance && Math.abs(Ts.offset) < Math.abs(fs.offset)) && (fs = Ts);
            return fs
          }(Fs),
          Us = ss => {
            var Qs;
            return null !== (Qs = ss.displayName) && void 0 !== Qs ? Qs : this.translateCached(ss.nameKey)
          },
          as = {
            compass: {
              markers: Fs.map((ss => ({
                id: ss.id,
                icon: ss.icon,
                colour: ss.colour,
                name: Us(ss),
                left: ss.left
              }))),
              cardinals: qQ.b.map((ss => {
                let {
                  name: Qs,
                  bearing: fs
                } = ss;
                const Ts = Bs(Hs.b.computeShortestRotation(Ds, fs), Ks);
                return {
                  name: Qs,
                  left: null !== Ts && void 0 !== Ts ? Ts : 0,
                  hidden: null === Ts
                }
              })),
              label: vs ? `${Us(vs)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Ns(vs.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Ts && void 0 !== Ts && Ts.background) {
          const Qs = ss[0] - Ts.mapOrigin[0],
            fs = ss[2] - Ts.mapOrigin[2],
            {
              rotation: Ks,
              transform: ls
            } = (0, ws.h)(Qs, fs, Ds, Ts.background.bounds);
          as.minimap = {
            transform: ls,
            iconRotation: -Ks + "rad"
          };
          const [Fs, vs] = (0, ws.e)(Qs, fs, Ts.background.bounds);
          as.player = {
            left: Fs,
            top: vs,
            hidden: Fs < 0 || vs < 0 || Fs > 100 || vs > 100,
            rotation: -Ks + "rad"
          }
        }
        const {
          waypoint: Os
        } = this.quests.getSnapshot();
        if ("search" === (null === Os || void 0 === Os ? void 0 : Os.questMarkerIcon) && null !== Ts && void 0 !== Ts && Ts.background) {
          const {
            bounds: ss
          } = Ts.background, [Qs, fs] = (0, ws.e)(Os.position[0] - Ts.mapOrigin[0], Os.position[2] - Ts.mapOrigin[2], ss);
          as.searchArea = {
            left: Qs,
            top: fs,
            width: 6400 / (ss.mapMaxX - ss.mapMinX),
            height: 6400 / (ss.mapMaxZ - ss.mapMinZ),
            shapeSeed: Os.nameKey
          }
        }
        const As = this.quests.getNotificationSnapshot(),
          Ms = "completion" === (null === As || void 0 === As ? void 0 : As.phase) && !CQ(As.kind);
        if (Os && !Ms) {
          const Qs = Math.hypot(...Os.position.map(((Qs, fs) => Qs - ss[fs]))),
            Ts = Math.round(Qs),
            ws = "talk" === Os.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Qs) / 5)) : 0,
            Ds = fs.projectWorldPosToViewport(Os.position),
            Ks = Ds && fs.projectWorldPosToViewport([Os.position[0], Os.position[1] - 1, Os.position[2]]);
          as.waypoint = {
            ...fs.projectWorldPosToScreenPos(Os.position),
            text: Ds,
            nearness: ws * ws * (3 - 2 * ws),
            blockHeight: Ds && Ks ? Ks.y - Ds.y : null,
            name: this.translateCached(Os.nameKey),
            nameKey: Os.nameKey,
            markerIcon: Os.questMarkerIcon ? mQ[Os.questMarkerIcon] : "quest",
            popupToken: (null === As || void 0 === As ? void 0 : As.waypointNameKey) === Os.nameKey ? As.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Ts)),
            hint: "search" === Os.questMarkerIcon && Math.hypot(Os.position[0] - ss[0], Os.position[2] - ss[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = as, this.display.render(as)
      }
      dispose() {
        this.nO = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const VQ = "skyblockSkillsView";
    class EQ extends Fs {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss,
          Ts = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          ws = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => ss;
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Qs, this.translate = fs, this.locale = Ts, this.itemName = ws, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = ss => {
          this.selected = ss, this.emit()
        }
      }
      setTranslator(ss, Qs, fs) {
        this.translate = ss, this.locale = Qs, this.itemName = fs, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ss) {
        let Qs = this.skillText.get(ss);
        return Qs || (Qs = {
          label: this.translate(`skyblockGame:${ss}`),
          description: this.translate(`skyblockGame:${ss}Description`)
        }, this.skillText.set(ss, Qs)), Qs
      }
      sources(ss) {
        if ("mining" === ss || "fishing" === ss) return this.buildSources(ss);
        let Qs = this.sourceText.get(ss);
        return Qs || (Qs = this.buildSources(ss), this.sourceText.set(ss, Qs)), Qs
      }
      buildSources(ss) {
        const Qs = this.translate;
        return "exploration" === ss ? [Qs("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Qs("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ss ? [Qs("skyblockGame:logSource", {
          xp: this.number(BQ["Maple Log"])
        })] : "combat" === ss ? [Qs("skyblockGame:creatureKillSource"), Qs("skyblockGame:noEnvironmentalXp")] : "farming" === ss ? [Qs("skyblockGame:cropSource", {
          xp: this.number(MQ["Wheat|FreshlyGrown"])
        }), Qs("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Qs("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ss ? AQ : yQ).map((ss => {
          let [fs, Ts] = ss;
          return Qs("skyblockGame:itemXpSource", {
            item: this.itemName(fs),
            xp: this.number(Ts)
          })
        }))
      }
      number(ss) {
        return ss.toLocaleString(this.locale)
      }
      benefit(ss, Qs) {
        const fs = KQ(ss, Qs);
        return this.translate(fs.translationKey, {
          bonus: this.number(fs.percent)
        })
      }
      GH(ss) {
        if (!this.nO) {
          if ("snapshot" === ss.kind) this.progress = ss.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ss.kind && this.progress) {
            const {
              award: Qs
            } = ss;
            this.progress = {
              ...this.progress,
              [Qs.skill]: Qs.after
            };
            for (const [ss, Ts] of this.pending) Ts.skill === Qs.skill && this.pending.delete(ss);
            const fs = Qs.after.level > Qs.before.level;
            this.recordGain(Qs.skill, Qs.amount, fs ? ++this.nextLevelUpToken : null), fs && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Qs.skill,
              beforeLevel: Qs.before.level,
              level: Qs.after.level
            })
          } else {
            if ("rejectBlock" === ss.kind) return void this.rejectBlock(ss.position);
            if ("open" === ss.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ss, Qs, fs) {
        if (!this.progress || this.nO || fs) return;
        const Ts = function(ss, Qs) {
          const fs = ss.split("|")[0];
          return "Air" === Qs || Qs === `Barkless ${ss}` ? Object.hasOwn(BQ, fs) ? {
            skill: "foraging",
            amount: BQ[fs]
          } : "Air" !== Qs ? null : Object.hasOwn(AQ, ss) ? {
            skill: "mining",
            amount: AQ[ss]
          } : UQ(ss) ? {
            skill: "farming",
            amount: 10
          } : aQ(ss) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(MQ, ss) ? {
            skill: "farming",
            amount: MQ[ss]
          } : Object.hasOwn(qs, ss) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Qs, "Air");
        if (!Ts) return;
        const ws = ss.join(",");
        if (this.pending.has(ws)) return;
        const Ds = this.predictedProgress(Ts.skill).totalXp + Ts.amount;
        Number.isSafeInteger(Ds) && (this.pending.set(ws, {
          ...Ts,
          expires: this.now() + 2e3
        }), this.recordGain(Ts.skill, 0), this.emit())
      }
      rejectBlock(ss) {
        this.pending.delete(ss.join(",")) && this.emit()
      }
      kH() {
        if (this.nO) return;
        let ss = !1;
        for (const [Qs, fs] of this.pending) fs.expires <= this.now() && (this.pending.delete(Qs), ss = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ss = !0), ss && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ss, Qs) {
        var fs, Ts;
        let ws = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Ds = (null === (fs = this.recent) || void 0 === fs ? void 0 : fs.skill) === ss && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Ks = (null === (Ts = this.recent) || void 0 === Ts ? void 0 : Ts.skill) === ss && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ss,
          confirmed: Ds + Qs,
          expires: this.now() + 3e3,
          levelUpToken: null !== ws && void 0 !== ws ? ws : Ks
        }
      }
      pendingXp(ss) {
        let Qs = 0;
        for (const fs of this.pending.values()) fs.skill === ss && (Qs += fs.amount);
        return Qs
      }
      predictedProgress(ss) {
        const Qs = this.progress[ss],
          fs = this.pendingXp(ss);
        return fs ? FQ(Qs.totalXp + fs, ss) : Qs
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ss, Qs, fs;
        const Ts = this.progress ? Rs.map((ss => {
            const Qs = this.predictedProgress(ss);
            return {
              ...this.text(ss),
              icon: eQ[ss],
              benefit: this.benefit(ss, Qs.level),
              sources: this.sources(ss),
              id: ss,
              selected: ss === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Qs.level)
              }),
              xp: null === Qs.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Qs.xpIntoLevel),
                target: this.number(Qs.xpForNextLevel)
              }),
              percent: null === Qs.xpForNextLevel ? 100 : Math.min(100, Qs.xpIntoLevel / Qs.xpForNextLevel * 100)
            }
          })) : [],
          ws = Ts.find((ss => {
            var Qs;
            return ss.id === (null === (Qs = this.recent) || void 0 === Qs ? void 0 : Qs.skill)
          })),
          Ds = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Ts,
          detail: null !== (ss = Ts.find((ss => ss.selected))) && void 0 !== ss ? ss : null,
          overallLevel: this.progress ? Rs.reduce(((ss, Qs) => ss + this.predictedProgress(Qs).level), 0) : null,
          hud: ws && Ds > 0 ? {
            skill: ws,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Ds)
            }),
            levelUpToken: null !== (Qs = null === (fs = this.recent) || void 0 === fs ? void 0 : fs.levelUpToken) && void 0 !== Qs ? Qs : null,
            colour: NQ(ws.id)
          } : null
        }
      }
    }
    const zQ = Math.max(1600, 600, 950) + 400,
      YQ = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      gQ = "skyblockQuestsView",
      bQ = "skyblockQuestNotificationView";
    class WQ extends Fs {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ss, Ts, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Qs, this.translate = fs, this.now = ws, this.locale = Ds, this.publishNotification = Ks, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ss, Qs;
          this.selected = null !== (ss = null === (Qs = this.authoritative) || void 0 === Qs ? void 0 : Qs.trackedQuestId) && void 0 !== ss ? ss : null, this.show()
        }, this.select = ss => {
          this.selected = ss, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ss = this.snapshot.detail;
          !this.nO && null !== ss && void 0 !== ss && ss.canTrack && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = this.now() + 2500, this.waitingForTrack = !0, this.requestTracking(ss.id), this.emit())
        }, this.viewDialogue = () => {
          const ss = this.snapshot.detail;
          var Qs;
          ss && (null === (Qs = this.onViewDialogue) || void 0 === Qs || Qs.call(this, ss.id))
        }, this.notifications = new GQ(ws, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.authoritative) || void 0 === Qs ? void 0 : Qs.trackedQuestId) && void 0 !== ss ? ss : null
      }
      notify(ss) {
        !this.nO && this.notifications.enqueue(ss) && this.emitNotification()
      }
      setNotificationsHeld(ss) {
        (this.notifications.setHeld(ss) || ss) && this.emitNotification()
      }
      kH() {
        var ss, Qs;
        if (this.nO) return;
        this.notifications.kH() && this.emitNotification();
        let fs = !1;
        this.trackAvailableAt && this.now() >= this.trackAvailableAt && (this.trackAvailableAt = 0, this.waitingForTrack = !1, fs = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, fs = !0);
        const Ts = XQ(this.authoritative);
        null !== Ts && void 0 !== Ts && null !== (ss = Ts.questClock) && void 0 !== ss && ss.running && this.clockText(Ts) !== (null === (Qs = this.snapshot.tracked) || void 0 === Qs ? void 0 : Qs.clock) && (fs = !0), fs && this.emit()
      }
      setTranslator(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ss, this.locale = Qs, this.emitNotification(), this.emit()
      }
      GH(ss) {
        if (!this.nO)
          if ("completion" === ss.kind) this.notify(ss.questCompletion);
          else if ("landmark" === ss.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ss.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ss.kind) {
          var Qs, fs, Ts;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ss.npcNoteTitleKey,
            textKey: ss.npcNoteTextKey,
            params: null !== (Qs = ss.npcNoteParams) && void 0 !== Qs ? Qs : {},
            nameKeys: null !== (fs = ss.npcNoteNameKeys) && void 0 !== fs ? fs : {},
            iconItem: null !== (Ts = ss.npcNoteIconItem) && void 0 !== Ts ? Ts : null
          })
        } else if ("open" === ss.kind) this.show();
        else if ("guidance" === ss.kind) this.waypoint = ss.waypoint, this.compassTarget = ss.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ss.kind) {
          this.authoritative = ss.snapshot, this.notifications.kH() && this.emitNotification(), this.receivedAt = this.now(), this.waitingForTrack = !1;
          const Qs = this.trackedStepPulse;
          this.updateTrackedStepPulse(ss.snapshot), this.emit(), this.trackedStepPulse > Qs && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackAvailableAt = 0, this.waitingForTrack = !1, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.nO || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ss;
        return null !== (ss = this.translateWithIcons) && void 0 !== ss ? ss : this.translate
      }
      clockText(ss) {
        const Qs = ss.questClock;
        if (!Qs) return null;
        const fs = Qs.elapsedMs + (Qs.running ? this.now() - this.receivedAt : 0);
        return void 0 === Qs.countdownFromMs ? rs(fs, !1) : rs(1e3 * Math.ceil(Math.max(0, Qs.countdownFromMs - fs) / 1e3), !1)
      }
      updateTrackedStepPulse(ss) {
        var Qs, fs, Ts;
        const ws = XQ(ss);
        if (!ws) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Ds = ss => ws.subquests.filter((Qs => ss(Qs.status))).map((ss => ss.id)),
          Ks = Ds((ss => "completed" === ss || "skipped" === ss)),
          ls = Ds((ss => "locked" !== ss)),
          Fs = (null === (Qs = this.trackedSteps) || void 0 === Qs ? void 0 : Qs.questId) === ws.id && ws.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Fs) {
          const ss = Ks.filter((ss => !Fs.finished.has(ss))),
            Qs = Ds((ss => "active" === ss || "ready" === ss)).filter((ss => !Fs.unlocked.has(ss)));
          ss.length > 0 && this.trackedStepPulse++, (ss.length > 0 || Qs.length > 0) && (this.trackedChange = {
            finished: new Set(ss),
            unlocked: new Set(Qs),
            expiresAt: this.now() + zQ
          })
        } else {
          var vs;
          this.trackedStepPulse = (null === (vs = this.trackedSteps) || void 0 === vs ? void 0 : vs.questId) === ws.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: ws.id,
          progress: ws.progress,
          finished: new Set([...null !== (fs = null === Fs || void 0 === Fs ? void 0 : Fs.finished) && void 0 !== fs ? fs : [], ...Ks]),
          unlocked: new Set([...null !== (Ts = null === Fs || void 0 === Fs ? void 0 : Fs.unlocked) && void 0 !== Ts ? Ts : [], ...ls])
        }
      }
      entry(ss, Qs) {
        var fs, Ts;
        const ws = ss.id === (null === (fs = this.authoritative) || void 0 === fs ? void 0 : fs.trackedQuestId),
          Ds = this.now() < this.trackAvailableAt,
          Ks = this.questTextTranslator(),
          ls = ss.subquests.map((Qs => {
            var fs, Ts, Ds, ls, Fs, vs;
            const Us = null !== (fs = Qs.handInNpcName) && void 0 !== fs ? fs : ss.giverName,
              Hs = this.translate("skyblockGame:progress", {
                current: Qs.progress.toLocaleString(this.locale),
                target: Qs.target.toLocaleString(this.locale)
              }),
              as = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Us ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Qs.status],
              Bs = "active" === Qs.status || "ready" === Qs.status;
            return {
              id: Qs.id,
              name: cQ(Ks, Qs.nameKey, Qs.nameParams),
              description: cQ(Ks, Qs.descriptionKey, Qs.descriptionParams),
              progress: Hs,
              status: Qs.status,
              statusLabel: as ? this.translate(as, {
                npc: Us
              }) : Hs,
              iconItem: Bs && null !== (Ts = Qs.questIconItem) && void 0 !== Ts ? Ts : null,
              barPercent: "active" === Qs.status && Qs.showsProgressBar ? Math.min(100, 100 * Qs.progress / Qs.target) : null,
              justFinished: ws && null !== (Ds = null === (ls = this.trackedChange) || void 0 === ls ? void 0 : ls.finished.has(Qs.id)) && void 0 !== Ds && Ds,
              justUnlocked: ws && null !== (Fs = null === (vs = this.trackedChange) || void 0 === vs ? void 0 : vs.unlocked.has(Qs.id)) && void 0 !== Fs && Fs
            }
          }));
        return {
          id: ss.id,
          name: cQ(Ks, ss.nameKey, ss.nameParams),
          description: cQ(Ks, ss.descriptionKey, ss.descriptionParams),
          progress: Qs ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ss.progress.toLocaleString(this.locale),
            target: ss.target.toLocaleString(this.locale)
          }),
          completed: Qs,
          tracked: ws,
          selected: ss.id === this.selected,
          canTrack: !Qs && !ws && !Ds,
          trackLabel: this.translate(ws ? "skyblockGame:trackingQuest" : this.waitingForTrack ? "skyblockGame:updating" : Ds ? "skyblockGame:pleaseWait" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ss.id,
          subquests: ls,
          focusStep: null !== (Ts = ls.find((ss => null !== ss.barPercent))) && void 0 !== Ts ? Ts : null,
          clock: this.clockText(ss)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs;
        const Us = [...null !== (ss = null === (Qs = this.authoritative) || void 0 === Qs ? void 0 : Qs.active) && void 0 !== ss ? ss : [], ...null !== (fs = null === (Ts = this.authoritative) || void 0 === Ts ? void 0 : Ts.completed) && void 0 !== fs ? fs : []];
        var Hs, as, Bs, Os;
        Us.some((ss => ss.id === this.selected)) || (this.selected = null !== (Hs = null !== (as = null === (Bs = this.authoritative) || void 0 === Bs ? void 0 : Bs.trackedQuestId) && void 0 !== as ? as : null === (Os = Us[0]) || void 0 === Os ? void 0 : Os.id) && void 0 !== Hs ? Hs : null);
        const As = null !== (ws = null === (Ds = this.authoritative) || void 0 === Ds ? void 0 : Ds.active.map((ss => this.entry(ss, !1)))) && void 0 !== ws ? ws : [];
        As.sort(((ss, Qs) => Number(Qs.tracked) - Number(ss.tracked)));
        const Ms = null !== (Ks = null === (ls = this.authoritative) || void 0 === ls ? void 0 : ls.completed.map((ss => this.entry(ss, !0)))) && void 0 !== Ks ? Ks : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: As,
          completed: Ms,
          completedExpanded: this.completedExpanded,
          detail: null !== (Fs = [...As, ...Ms].find((ss => ss.selected))) && void 0 !== Fs ? Fs : null,
          tracked: null !== (vs = As.find((ss => ss.tracked))) && void 0 !== vs ? vs : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function XQ(ss) {
      var Qs;
      return null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.active.find((Qs => Qs.id === ss.trackedQuestId))) && void 0 !== Qs ? Qs : null
    }
    const RQ = "skyblockDungeonsView";
    class PQ extends Fs {
      constructor(ss, Qs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Ts = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Qs, this.locale = fs, this.requestEnter = Ts, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            Qs = null === ss || void 0 === ss ? void 0 : ss.difficulties[this.pageIndex];
          void 0 !== Qs && null !== Qs.unlockedBoss && (this.close(), this.requestEnter(ss.id, Qs.difficulty))
        }
      }
      setTranslator(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ss, this.locale = Qs, this.emit()
      }
      GH(ss) {
        var Qs, fs;
        if (!this.nO) return "open" === ss.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ss.kind ? "snapshot" === ss.kind && (this.authoritative = ss.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Qs = null === (fs = this.pickerEntry()) || void 0 === fs ? void 0 : fs.difficulties.length) && void 0 !== Qs ? Qs : 1) - 1)), null === ss.snapshot && this.open ? this.close() : this.emit()) : this.choose(ss.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ss) {
        var Qs;
        const fs = null === (Qs = this.authoritative) || void 0 === Qs ? void 0 : Qs.dungeons.find((Qs => Qs.id === ss));
        void 0 !== fs ? this.open && this.pickerDungeonId === ss || (this.pickerDungeonId = ss, this.pageIndex = Math.max(0, fs.difficulties.findLastIndex((ss => null !== ss.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ss}`)
      }
      turnTo(ss) {
        var Qs, fs;
        const Ts = null !== (Qs = null === (fs = this.pickerEntry()) || void 0 === fs ? void 0 : fs.difficulties.length) && void 0 !== Qs ? Qs : 0;
        ss < 0 || ss >= Ts || ss === this.pageIndex || (this.pageIndex = ss, this.emit())
      }
      pickerEntry() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.authoritative) || void 0 === Qs ? void 0 : Qs.dungeons.find((ss => ss.id === this.pickerDungeonId))) && void 0 !== ss ? ss : null
      }
      difficulty(ss) {
        const Qs = ss.completions > 0,
          fs = null === ss.bestMs ? null : rs(ss.bestMs);
        return {
          difficulty: ss.difficulty,
          label: this.translate(ds[ss.difficulty]),
          colour: ts[ss.difficulty],
          beaten: Qs,
          bestTime: fs,
          completions: ss.completions,
          summary: Qs ? [null === fs ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: fs
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ss.completions.toLocaleString(this.locale)
          })].filter((ss => null !== ss)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ss) {
        const Qs = ss.difficulties.map((ss => this.difficulty(ss))),
          fs = Qs.filter((ss => ss.beaten)).length;
        return {
          id: ss.id,
          name: this.translate(ss.nameKey),
          selected: ss.id === this.selected,
          beatenSummary: `${fs} / ${Qs.length}`,
          difficulties: Qs
        }
      }
      picker() {
        const ss = this.pickerEntry();
        if (null === ss || 0 === ss.difficulties.length) return null;
        const Qs = ss.difficulties.map(((Qs, fs) => {
          var Ts, ws, Ds, Ks;
          const ls = Qs.unlockedBoss,
            Fs = null === ls ? this.lockedHint(ss, fs) : null;
          return {
            ...this.difficulty(Qs),
            unlocked: null !== ls,
            bossName: null === ls ? null : this.translate(ls.bossNameKey),
            bossMobType: null !== (Ts = null === ls || void 0 === ls ? void 0 : ls.bossMobType) && void 0 !== Ts ? Ts : null,
            bossMobVariation: null !== (ws = null === ls || void 0 === ls ? void 0 : ls.bossMobVariation) && void 0 !== ws ? ws : null,
            lockedHint: null !== (Ds = null === Fs || void 0 === Fs ? void 0 : Fs.text) && void 0 !== Ds ? Ds : null,
            lockedHintHighlight: null !== (Ks = null === Fs || void 0 === Fs ? void 0 : Fs.highlight) && void 0 !== Ks ? Ks : null,
            current: fs === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ss.nameKey),
          pages: Qs,
          page: Qs[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Qs.length - 1
        }
      }
      lockedHint(ss, Qs) {
        var fs, Ts, ws;
        if (0 === Qs && "number" === typeof ss.combatLevelLock) {
          const Qs = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ss.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Qs,
            colour: NQ("combat"),
            icon: eQ.combat
          })
        }
        const Ds = null !== (fs = null === (Ts = this.authoritative) || void 0 === Ts ? void 0 : Ts.dungeons) && void 0 !== fs ? fs : [],
          Ks = Qs > 0 ? ss : null !== (ws = Ds[Ds.indexOf(ss) - 1]) && void 0 !== ws ? ws : null,
          ls = Qs > 0 ? ss.difficulties[Qs - 1] : null === Ks || void 0 === Ks ? void 0 : Ks.difficulties[0];
        if (null === Ks || void 0 === ls) return null;
        const Fs = this.translate(Ks.nameKey);
        if (null === ls.unlockedBoss) return Ks === ss ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, ls.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Fs
        }, ls.difficulty);
        const vs = this.translate(ls.unlockedBoss.bossNameKey);
        return Ks === ss ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: vs
        }, ls.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: vs,
            dungeon: Fs
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ss, Qs, fs) {
        return this.hintHighlighting(ss, Qs, "difficulty", {
          name: this.translate(ds[fs]),
          colour: ts[fs],
          icon: null
        })
      }
      hintHighlighting(ss, Qs, fs, Ts) {
        let {
          name: ws,
          colour: Ds,
          icon: Ks
        } = Ts;
        const ls = this.translate(ss, {
          ...Qs,
          [fs]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ss, {
            ...Qs,
            [fs]: ws
          }),
          highlight: 2 === ls.length ? {
            before: ls[0],
            name: ws,
            after: ls[1],
            colour: Ds,
            icon: Ks
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ss, Qs, fs;
        const Ts = null !== (ss = null === (Qs = this.authoritative) || void 0 === Qs ? void 0 : Qs.dungeons) && void 0 !== ss ? ss : [];
        var ws, Ds;
        Ts.some((ss => ss.id === this.selected)) || (this.selected = null !== (ws = null === (Ds = Ts[0]) || void 0 === Ds ? void 0 : Ds.id) && void 0 !== ws ? ws : null);
        const Ks = Ts.map((ss => this.entry(ss)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Ks,
          detail: null !== (fs = Ks.find((ss => ss.selected))) && void 0 !== fs ? fs : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const oQ = ["mining", "farming", "foraging", "fishing", "combat"],
      SQ = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      sf = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function Qf() {
      for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
      return Qs.map(((ss, Qs) => ({
        amount: ss,
        coins: SQ[Qs],
        xp: sf[Qs]
      })))
    }
    const ff = Qf(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Tf = Qf(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      wf = Qf(50, 100, 250, 500, 1e3, 2500, 5e3),
      Df = Qf(25, 50, 100, 250, 500, 1e3),
      Kf = Qf(10, 25, 50, 100, 250, 500, 1e3),
      lf = Qf(1, 5, 10, 25, 50);

    function Ff(ss, Qs) {
      return {
        id: ss,
        category: "fishing",
        item: Qs,
        drops: [Qs],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kf
      }
    }
    const vf = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Tf
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: wf
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: wf
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Df
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Df
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Tf
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: ff
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: ff
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: ff
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: wf
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Tf
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Tf
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Tf
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: wf
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: wf
      }, Ff("wheatfish", "Wheatfish"), Ff("darter", "Darter"), Ff("sunset_minnow", "Sunset Minnow"), Ff("root_flounder", "Root Flounder"), Ff("greenfin_loach", "Greenfin Loach"), Ff("red_strongfish", "Red Strongfish"), Ff("green_strongfish", "Green Strongfish"), Ff("boomerang_fish", "Boomerang Fish"), Ff("seahorse", "Seahorse"), Ff("spined_stickleback", "Spined Stickleback"), Ff("moon_strongfish", "Moon Strongfish"), Ff("boulder_bass", "Boulder Bass"), Ff("grass_snapper", "Grass Snapper"), Ff("crystal_wheatfish", "Crystalized Wheatfish", lf), Ff("moonstone_pupfish", "Moonstone Pupfish", lf), Ff("reedglass_minnow", "Reedglass Minnow"), Ff("mangrove_herring", "Mangrove Herring"), Ff("mudline_perch", "Mudline Perch"), Ff("coastal_mullet", "Coastal Mullet"), Ff("reef_sardine", "Reef Sardine"), Ff("root_perch", "Root Perch"), Ff("driftwood_catfish", "Driftwood Catfish"), Ff("aether_minnow", "Aether Minnow"), Ff("needlefish", "Tri-Pointed Needlefish"), Ff("threadfin_bream", "Threadfin Bream"), Ff("mudbelly_tilapia", "Mudbelly Tilapia"), Ff("rotslab_eel", "Rotslab Eel"), Ff("polarflash_electron", "Polarflash Electron"), Ff("mireback_carp", "Mireback Carp"), Ff("blackwater_bream", "Blackwater Bream"), Ff("stone_grouper", "Stone Grouper"), Ff("shadeback_ray", "Shadeback Ray"), Ff("glacial_silverfish", "Glacial Silverfish"), Ff("hatchetfish", "Hatchetfish"), Ff("moonlit_boomerang", "Moonlit Boomerang Fish"), Ff("murkborne_ray", "Murkborne Ray"), Ff("bamboo_catfish", "Bamboo Catfish"), Ff("mossback_arapaima", "Mossback Arapaima"), Ff("murk_stingray", "Murk Stingray"), Ff("channel_sawfish", "Channel Sawfish"), Ff("boned_sturgeon", "Boned Sturgeon"), Ff("oarfish", "Oarfish"), Ff("snakehead", "Snakehead", lf), Ff("eldertide_leviathan", "Eldertide Leviathan", lf), Ff("pithead", "Pithead"), Ff("electric_eel", "Electric Eel"), Ff("shadow_darter", "Shadow Darter"), Ff("abyss_carp", "Abyss Carp"), Ff("nomai_moray", "Nomai Moray"), Ff("silver_dragonfish", "Silver Dragonfish"), Ff("giant_moray", "Giant Moray"), Ff("coelacanth", "Coelacanth", lf), Ff("frost_herring", "Frost Herring"), Ff("permafrost_halibut", "Permafrost Halibut"), Ff("glacial_lanternfish", "Glacial Lanternfish"), Ff("frozen_grenadier", "Frozen Grenadier"), Ff("blackfin_icefish", "Blackfin Icefish"), Ff("moonfish", "Moonfish"), Ff("alpha_strongfish", "Alpha Moon Strongfish"), Ff("deep_lanternfish", "Deepwater Lanternfish", lf), Ff("pearlescent_moonfish", "Pearlescent Moonfish", lf), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Tf
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Df
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Df
      }],
      Uf = (new Map(vf.map((ss => [ss.id, ss]))), new Map),
      Hf = new Map;
    for (const rl of vf) {
      for (const [ss, Qs] of Object.entries(null !== (af = rl.blocks) && void 0 !== af ? af : {})) {
        var af;
        Uf.set(ss, {
          collection: rl,
          amount: Qs
        })
      }
      for (const ss of null !== (Bf = rl.drops) && void 0 !== Bf ? Bf : []) {
        var Bf;
        Hf.set(ss, rl)
      }
    }

    function Of(ss, Qs) {
      let fs = 0;
      for (; fs < ss.tiers.length && Qs >= ss.tiers[fs].amount;) fs++;
      return fs
    }
    const Af = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Mf(ss) {
      return Af[ss - 1]
    }
    const yf = "skyblockCollectionsView";
    class ef extends Fs {
      constructor(ss, Qs) {
        let fs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Ts = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => ss;
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Qs, this.locale = fs, this.itemName = Ts, this.counts = null, this.category = "mining", this.selected = vf[0].id, this.snapshot = {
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
      setTranslator(ss, Qs, fs) {
        this.translate = ss, this.locale = Qs, this.itemName = fs, this.emit()
      }
      GH(ss) {
        if (!this.nO)
          if ("collOpen" !== ss.kind) {
            (ss.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Qs, fs] of ss.collCounts) this.counts.set(Qs, fs);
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
        const Qs = this.inCategory(this.category).map((ss => this.collectionView(ss))),
          fs = vf.reduce(((ss, Qs) => ss + this.tierOf(Qs)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: oQ.map((ss => this.categoryView(ss))),
          collections: Qs,
          detail: null !== (ss = Qs.find((ss => ss.selected))) && void 0 !== ss ? ss : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(fs)
          })
        }
      }
      categoryView(ss) {
        const Qs = this.inCategory(ss),
          fs = Qs.reduce(((ss, Qs) => ss + this.tierOf(Qs)), 0),
          Ts = Qs.reduce(((ss, Qs) => ss + Qs.tiers.length), 0);
        return {
          id: ss,
          label: this.translate(`skyblockGame:${ss}`),
          icon: eQ[ss],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(fs),
            target: this.number(Ts)
          }),
          selected: ss === this.category
        }
      }
      collectionView(ss) {
        var Qs, fs;
        const Ts = null !== (Qs = this.counts.get(ss.id)) && void 0 !== Qs ? Qs : 0,
          ws = Of(ss, Ts),
          Ds = null !== (fs = ss.tiers[ws]) && void 0 !== fs ? fs : null,
          Ks = 0 === ws ? 0 : ss.tiers[ws - 1].amount;
        return {
          id: ss.id,
          name: this.itemName(ss.item),
          icon: ss.item,
          selected: ss.id === this.selected,
          locked: 0 === Ts,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Ts)
          }),
          tier: 0 === ws ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(ws),
          percent: null === Ds ? 100 : Math.min(100, (Ts - Ks) / (Ds.amount - Ks) * 100),
          progress: null === Ds ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Ts),
            target: this.number(Ds.amount)
          }),
          nextReward: null === Ds ? null : this.reward(ss, Ds.coins, Ds.xp)
        }
      }
      reward(ss, Qs, fs) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Qs),
          xp: this.number(fs),
          skill: this.translate(`skyblockGame:${ss.category}`)
        })
      }
      tierLabel(ss) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Mf(ss)
        })
      }
      tierOf(ss) {
        var Qs;
        return Of(ss, null !== (Qs = this.counts.get(ss.id)) && void 0 !== Qs ? Qs : 0)
      }
      inCategory(ss) {
        return vf.filter((Qs => Qs.category === ss))
      }
      number(ss) {
        return ss.toLocaleString(this.locale)
      }
    }
    const nf = "skyblockPortalTransitView",
      Nf = "skyblockPortalArrival";
    class Gf {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.oU = ss, this.storage = Qs, this.now = fs, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      GH(ss) {
        const Qs = {
          zoneNameKey: ss.transitZoneNameKey,
          variation: ss.transitZoneVariation,
          colour: ss.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Nf, Qs), this.show("departure", Qs.zoneNameKey, Qs.colour, ss.transitDurationMs, ss.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Nf)
        }))
      }
      resumeArrival(ss) {
        const Qs = this.storage.getItem(Nf);
        this.storage.removeItem(Nf), null === Qs || Qs.variation !== ss || this.now() - Qs.departedAt > 3e4 || this.show("arrival", Qs.zoneNameKey, Qs.colour, 3200, 2e4)
      }
      finishArrival(ss) {
        var Qs;
        "arrival" === (null === (Qs = this.view) || void 0 === Qs ? void 0 : Qs.phase) && this.view.token === ss && (this.clearTimer(), this.view = null, this.oU(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ss, Qs, fs, Ts, ws, Ds) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ss,
          zoneNameKey: Qs,
          colour: fs,
          durationMs: Ts
        }, this.oU(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.oU(null), null === Ds || void 0 === Ds || Ds()
        }), ws)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const jf = "skyblockDailyRewardView",
      Cf = "skyblockDailyRewardCoin";
    class kf {
      constructor(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Fs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.oU = ss, this.isBusy = Qs, this.holdQuestPopups = fs, this.onHeldCoinsChanged = Ts, this.onCoinLanded = ws, this.onStarted = Ds, this.onFinished = Ks, this.onItemLanded = ls, this.now = Fs, this.Vl = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.playing) || void 0 === Qs ? void 0 : Qs.view) && void 0 !== ss ? ss : null
      }
      getHeldCoins() {
        var ss, Qs;
        let fs = 0;
        for (const Ts of this.Vl) fs += Ts.coins;
        return fs - (null !== (ss = null === (Qs = this.playing) || void 0 === Qs ? void 0 : Qs.released) && void 0 !== ss ? ss : 0)
      }
      GH(ss) {
        "dailyRewardClaimed" !== ss.kind ? (this.queue.push(ss), this.kH()) : this.Vl.push({
          coins: ss.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      kH() {
        const ss = this.now();
        if (null === this.playing) return this.releaseUnshown(ss), void this.startNext(ss);
        const Qs = this.playing,
          fs = ss - Qs.startedAt,
          Ts = Qs.view.flyingCoins,
          ws = function(ss, Qs) {
            let fs = 0;
            for (; fs < Qs && Zf(fs, Qs) <= ss;) fs++;
            return fs
          }(fs, Ts);
        if (ws !== Qs.landed) {
          for (let ss = ws - Qs.landed > 2 ? ws - 1 : Qs.landed; ss < ws; ss++) this.onCoinLanded(ss, Ts);
          Qs.landed = ws, Qs.released = Math.round(Qs.view.coins * ws / Ts), this.onHeldCoinsChanged()
        }
        for (; Qs.itemsLanded < Qs.view.items.length && 2e3 + 160 * Qs.itemsLanded + 630 <= fs;) this.onItemLanded(Qs.itemsLanded), Qs.itemsLanded++;
        fs >= Qs.view.durationMs && (this.finish(), this.startNext(ss))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.Vl = [], this.oU(null)
      }
      startNext(ss) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Qs = this.queue.shift();
        this.token++;
        const fs = {
          token: this.token,
          day: Qs.dailyRewardDay,
          coins: Qs.dailyRewardCoins,
          items: Qs.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Qs.dailyRewardDay === hs ? 24 : 14
        };
        this.playing = {
          view: fs,
          startedAt: ss,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.oU(fs), this.onStarted(fs)
      }
      finish() {
        this.Vl.shift(), this.playing = null, this.holdQuestPopups(!1), this.oU(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ss) {
        if (this.queue.length > 0 || 0 === this.Vl.length) return;
        const Qs = this.Vl.length;
        this.Vl = this.Vl.filter((Qs => ss - Qs.receivedAt < 6e4)), this.Vl.length !== Qs && this.onHeldCoinsChanged()
      }
    }

    function hf(ss, Qs) {
      return 450 + 715 * ss / (Qs - 1)
    }

    function Zf(ss, Qs) {
      return hf(ss, Qs) + 650
    }
    const Lf = "skyblockMailboxView";
    class df {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.oU = ss, this.isBusy = Qs, this.onStarted = fs, this.now = Ts, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ss => ss
      }
      getSnapshot() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.playing) || void 0 === Qs ? void 0 : Qs.view) && void 0 !== ss ? ss : null
      }
      setItemName(ss) {
        this.itemName = ss
      }
      GH(ss) {
        this.waiting.push(...ss.mailLetters), this.kH()
      }
      kH() {
        const ss = this.now();
        null !== this.playing && ss - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.oU(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ss)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.oU(null)
      }
      start(ss) {
        const Qs = this.waiting.slice(0, 3);
        this.token++;
        const fs = {
          token: this.token,
          letters: Qs.map((ss => this.toView(ss))),
          more: this.waiting.length - Qs.length,
          durationMs: 4500 + 700 * Qs.length
        };
        this.waiting = [], this.playing = {
          view: fs,
          startedAt: ss
        }, this.oU(fs), this.onStarted(fs)
      }
      toView(ss) {
        return {
          coins: ss.mailCoins,
          items: ss.mailItems.map((ss => {
            var Qs;
            return {
              itemName: ss.mailItemName,
              amount: ss.mailItemAmount,
              label: null !== (Qs = ss.mailItemLabel) && void 0 !== Qs ? Qs : this.itemName(ss.mailItemName)
            }
          })),
          reasonKey: ss.mailReasonKey,
          reasonParams: ss.mailReasonParams
        }
      }
    }
    const tf = "skyblockQuestGraphView",
      Jf = "skyblockDevQuestJump";

    function rf(ss) {
      if (0 === ss.length) return "";
      const Qs = [`M ${ss[0].x} ${ss[0].y}`];
      for (let Ts = 1; Ts < ss.length - 1; Ts++) {
        const fs = ss[Ts + 1];
        Qs.push(`Q ${ss[Ts].x} ${ss[Ts].y} ${(ss[Ts].x+fs.x)/2} ${(ss[Ts].y+fs.y)/2}`)
      }
      const fs = ss[ss.length - 1];
      return Qs.push(`L ${fs.x} ${fs.y}`), Qs.join(" ")
    }

    function uf(ss, Qs) {
      return ss < Qs ? `${ss}|${Qs}` : `${Qs}|${ss}`
    }
    class If extends Fs {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          ls = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ss, fs, Ts), this.translate = Qs, this.requestJump = ws, this.requestArrive = Ds, this.storage = Ks, this.now = ls, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      GH(ss) {
        if (!this.nO)
          if ("graph" !== ss.kind) {
            if ("jumping" === ss.kind) {
              const Qs = {
                questId: ss.graphQuestId,
                variation: ss.graphVariation,
                completes: ss.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Jf, Qs)
            }
          } else {
            const Qs = ++this.graphCount;
            fs.e(136).then((() => fs(7582))).then((fs => {
              let {
                default: Ts
              } = fs;
              this.nO || Qs !== this.graphCount || (this.layout = function(ss, Qs, fs) {
                var Ts, ws;
                const Ds = new ss.graphlib.Graph;
                Ds.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Ds.setDefaultEdgeLabel((() => ({})));
                const Ks = new Set;
                for (const Us of Qs) Ks.add(Us.graphQuestId), Ds.setNode(Us.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const ls = fs.filter((ss => Ks.has(ss.graphFromId) && Ks.has(ss.graphToId) && ss.graphFromId !== ss.graphToId)),
                  Fs = new Map;
                for (const Us of [...ls].sort(((ss, Qs) => Number("awaits" === ss.graphEdgeKind) - Number("awaits" === Qs.graphEdgeKind)))) {
                  const ss = uf(Us.graphFromId, Us.graphToId);
                  Fs.has(ss) || (Fs.set(ss, Us), Ds.setEdge(Us.graphFromId, Us.graphToId))
                }
                ss.layout(Ds);
                const vs = Ds.graph();
                return {
                  width: Math.ceil(null !== (Ts = vs.width) && void 0 !== Ts ? Ts : 0),
                  height: Math.ceil(null !== (ws = vs.height) && void 0 !== ws ? ws : 0),
                  nodes: Qs.map((ss => {
                    var Qs, fs;
                    const Ts = Ds.node(ss.graphQuestId);
                    return {
                      node: ss,
                      left: (null !== (Qs = Ts.x) && void 0 !== Qs ? Qs : 0) - 95,
                      top: (null !== (fs = Ts.y) && void 0 !== fs ? fs : 0) - 26
                    }
                  })),
                  edges: ls.map((ss => {
                    var Qs;
                    const fs = Fs.get(uf(ss.graphFromId, ss.graphToId)),
                      Ts = null !== (Qs = Ds.edge(fs.graphFromId, fs.graphToId).points) && void 0 !== Qs ? Qs : [];
                    return {
                      edge: ss,
                      key: `${ss.graphFromId}|${ss.graphToId}|${ss.graphEdgeKind}`,
                      path: rf(fs.graphFromId === ss.graphFromId ? Ts : [...Ts].reverse())
                    }
                  })),
                  plans: new Map(Qs.map((ss => [ss.graphQuestId, new Set([ss.graphQuestId, ...ss.graphPlanIds])])))
                }
              }(Ts, ss.graphNodes, ss.graphEdges), this.show())
            })).catch((ss => {
              console.error("The quest graph could not be laid out", ss)
            }))
          }
      }
      resumeJump(ss) {
        const Qs = this.storage.getItem(Jf);
        this.storage.removeItem(Jf), null === Qs || Qs.variation !== ss || this.now() - Qs.departedAt > 6e4 || this.requestArrive(Qs.questId, Qs.completes)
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
        var ss, Qs;
        return null !== (ss = null === this.hoveredId || null === (Qs = this.layout) || void 0 === Qs ? void 0 : Qs.plans.get(this.hoveredId)) && void 0 !== ss ? ss : new Set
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
        const Qs = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ss.width,
          height: ss.height,
          nodes: ss.nodes.map((ss => {
            let {
              node: fs,
              left: Ts,
              top: ws
            } = ss;
            return {
              id: fs.graphQuestId,
              name: this.translate(fs.graphNameKey),
              detail: null === fs.graphGiverName ? fs.graphZoneId : `${fs.graphGiverName} \xb7 ${fs.graphZoneId}`,
              state: fs.graphState,
              left: Ts,
              top: ws,
              inPlan: Qs.has(fs.graphQuestId),
              hovered: fs.graphQuestId === this.hoveredId
            }
          })),
          edges: ss.edges.map((ss => {
            let {
              edge: fs,
              key: Ts,
              path: ws
            } = ss;
            return {
              key: Ts,
              kind: fs.graphEdgeKind,
              path: ws,
              inPlan: Qs.has(fs.graphFromId) && Qs.has(fs.graphToId)
            }
          })),
          planning: Qs.size > 0
        }
      }
    }
    var pf = fs(39022);
    const xf = 250,
      qf = 2150,
      mf = -2.8,
      Vf = 2.2,
      Ef = -27,
      zf = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Yf = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      gf = Math.round(50 + 1e3 * (Yf.delay + Yf.period / 2)),
      bf = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Wf = Array.from({
        length: 26
      }, ((ss, Qs) => {
        const fs = 2.39996 * Qs,
          Ts = .5 + .618034 * Qs % 1 * .23,
          ws = Qs % 3 !== 2;
        return {
          rune: ws ? bf[7 * Qs % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(fs)*Ts).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(fs)*Ts).toFixed(3)})`,
            "--spin": 40 * (Qs % 5 - 2) + "deg",
            "--size": (ws ? 1 + Qs % 4 * .2 : .3 + Qs % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Qs%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Qs%3).toFixed(2)}s`
          }
        }
      }));

    function Xf(ss, Qs) {
      return Array.from({
        length: 30 + 3 * ss + (Qs ? 10 : 0)
      }, ((ss, Qs) => {
        const fs = Qs < 4,
          Ts = fs ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          ws = fs ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Ds = fs ? 2.2 : .6 + Math.random(),
          Ks = fs ? .3 : Math.random() < .5 ? .16 : .24,
          ls = fs ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Ts,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${ws.toFixed(2)}rem`,
          "--length": `${Ds.toFixed(2)}rem`,
          "--width": `${Ks}rem`,
          "--duration": `${Math.round(ls)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Rf(ss) {
      let {
        zeta: Qs,
        period: fs
      } = ss;
      const Ts = 2 * Math.PI / fs;
      return {
        w: Ts,
        decay: Qs * Ts / Math.sqrt(1 - Qs * Qs)
      }
    }
    let Pf = !1;

    function of() {
      if (Pf) return;
      Pf = !0;
      const ss = document.createElement("style");
      ss.textContent = function() {
        const ss = Rf(zf),
          Qs = Rf(Yf),
          fs = Qs => Math.exp(-ss.decay * Qs) * Math.sin(ss.w * Qs),
          Ts = fs(Math.atan(ss.w / ss.decay) / ss.w),
          ws = .25,
          Ds = 2.15,
          Ks = Math.round(215),
          ls = [];
        for (let Fs = 0; Fs <= Ks; Fs++) {
          const ss = Fs / Ks * Ds;
          let vs = Math.sin(Math.min(ss, ws) / ws * Math.PI / 2) ** 2,
            Us = 0,
            Hs = 1,
            as = 1 - .2 * vs,
            Bs = 1;
          if (ss >= ws) {
            const Ks = ss - ws,
              ls = Math.max(0, Ks - .05);
            vs = Math.exp(-ls / .05), Us = fs(ls + zf.lead * (1 - Math.exp(-ls / zf.rush))) / Ts;
            const Fs = ls - Yf.delay,
              Os = Fs <= 0 ? 0 : 1 - Math.exp(-Qs.decay * Fs) * (Math.cos(Qs.w * Fs) + Qs.decay / Qs.w * Math.sin(Qs.w * Fs)),
              As = Math.max(0, (ss - 1.77) / (Ds - 1.77));
            Hs = (1 + (Yf.to - 1) * Os) * (1 + .08 * As), as = 1.1 + 1.5 * Math.exp(-Ks / .07) + .3 * Math.exp(-(((1e3 * Ks - gf) / 100) ** 2)) + .8 * As, Bs = 1 - As ** 1.5
          }
          const Os = .15 * vs + mf * Us,
            As = -.1 * vs + Vf * Us,
            Ms = 3 * vs + Ef * Us;
          ls.push(`${(Fs/Ks*100).toFixed(3)}% { opacity: ${Bs.toFixed(3)}; transform: translate(${Os.toFixed(3)}rem, ${As.toFixed(3)}rem) rotate(${Ms.toFixed(2)}deg) scale(${Hs.toFixed(3)}); filter: brightness(${as.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${ls.join(" ")} }`
      }(), document.head.append(ss)
    }
    const Sf = "skyblockForgeView",
      sT = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class QT extends Fs {
      constructor(ss, Qs, fs, Ts, ws) {
        super(ss, fs, Ts), this.translate = Qs, this.requestForge = ws, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ss, Qs) => {
          var fs, Ts;
          null !== this.forging || (null !== (fs = this.owned[(0, pf.l)(Qs, ss)]) && void 0 !== fs ? fs : 0) <= 0 || (this.selected[ss] = this.selected[ss] === Qs ? null : Qs, this.status = null, null === (Ts = this.onPartSelected) || void 0 === Ts || Ts.call(this), this.emit())
        }, this.forge = ss => {
          var Qs, fs;
          const Ts = this.selectedParts();
          if (null === Ts || this.isPending() || !this.open) return;
          const ws = (0, pf.i)(Ts);
          if (null === ws || ws.coalCost > this.coal) return;
          const Ds = this.preview(ws),
            Ks = null !== (Qs = null === (fs = this.onForgeStarted) || void 0 === fs ? void 0 : fs.call(this, Ds.tier, Ds.named, ss)) && void 0 !== Qs ? Qs : () => {};
          if (this.dropArrival(), ss) {
            const ss = {
              id: ++this.forgeId,
              preview: Ds,
              timers: [],
              stopSounds: Ks,
              landed: !1,
              reply: null
            };
            ss.timers.push(setTimeout((() => {
              ss.landed = !0, null !== ss.reply && (this.apply(ss.reply), ss.reply = null, this.emit())
            }), xf), setTimeout((() => {
              this.finishForge(ss)
            }), qf)), this.forging = ss
          }
          this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestForge(Ts)
        }, this.snapshot = this.buildSnapshot()
      }
      GH(ss) {
        var Qs;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.forgeMessageKind) return this.dropForge(), this.apply(ss), this.status = null, this.show(), void(null === (Qs = this.onOpened) || void 0 === Qs || Qs.call(this));
        const fs = this.forging;
        if (null !== fs && null !== ss.forgeRefusalKey) this.dropForge();
        else if (null !== fs && !fs.landed) return void(fs.reply = ss);
        this.apply(ss), this.emit()
      }
      apply(ss) {
        if (this.owned = ss.forgeOwnedParts, this.coal = ss.forgeCoalOwned, this.keepSelectionOwned("open" === ss.forgeMessageKind), null !== ss.forgeForgedSwordId) {
          var Qs;
          const fs = (0, pf.i)(ss.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.displayName) && void 0 !== Qs ? Qs : ""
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
        var Qs;
        this.forging = null;
        const fs = this.selectedParts(),
          Ts = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ss.id,
          sameSword: null !== fs && (null === (Qs = (0, pf.i)(fs)) || void 0 === Qs ? void 0 : Qs.displayName) === ss.preview.name,
          timer: Ts
        }, this.emit()
      }
      dropForge() {
        const ss = this.forging;
        if (null !== ss) {
          this.forging = null;
          for (const Qs of ss.timers) clearTimeout(Qs);
          ss.stopSounds(), null !== ss.reply && this.apply(ss.reply)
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
        var ss, Qs, fs;
        const Ts = this.selectedParts(),
          ws = null === Ts ? null : (0, pf.i)(Ts),
          Ds = null !== (ss = null === (Qs = this.forging) || void 0 === Qs ? void 0 : Qs.preview) && void 0 !== ss ? ss : null === ws ? null : this.preview(ws);
        return {
          enabled: this.received,
          open: this.open,
          slots: pf.h.map((ss => ({
            kind: ss,
            label: this.translate(sT[ss]),
            parts: this.partsFor(ss)
          }))),
          coalOwned: this.coal,
          preview: Ds,
          unformedSword: pf.g[null !== (fs = this.selected.Blade) && void 0 !== fs ? fs : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ss => ss > 0)),
          canForge: null !== Ds && !Ds.coalShort && !this.isPending(),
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
        const Qs = [];
        for (const Ts of pf.f) {
          var fs;
          const ws = (0, pf.l)(Ts, ss),
            Ds = null !== (fs = this.owned[ws]) && void 0 !== fs ? fs : 0;
          Ds > 0 && Qs.push({
            material: Ts,
            itemName: ws,
            owned: Ds,
            selected: this.selected[ss] === Ts,
            placeholder: !1
          })
        }
        if (0 === Qs.length) {
          const fs = pf.f[0];
          Qs.push({
            material: fs,
            itemName: (0, pf.l)(fs, ss),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Qs
      }
      stats(ss) {
        const Qs = [{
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
        return ss.reachBonus > 0 && Qs.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ss.reachBonus.toFixed(1)}`,
          better: !0
        }), ss.damageReduction > 0 && Qs.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ss.damageReduction)}%`,
          better: !0
        }), Qs
      }
      selectedParts() {
        const {
          Blade: ss,
          Guard: Qs,
          Handle: fs
        } = this.selected;
        return null === ss || null === Qs || null === fs ? null : {
          blade: ss,
          guard: Qs,
          handle: fs
        }
      }
      keepSelectionOwned(ss) {
        for (const fs of pf.h) {
          var Qs;
          const Ts = this.selected[fs];
          if (null !== Ts && (null !== (Qs = this.owned[(0, pf.l)(Ts, fs)]) && void 0 !== Qs ? Qs : 0) > 0) continue;
          if (!ss) {
            this.selected[fs] = null;
            continue
          }
          const ws = [...pf.f].reverse().find((ss => {
            var Qs;
            return (null !== (Qs = this.owned[(0, pf.l)(ss, fs)]) && void 0 !== Qs ? Qs : 0) > 0
          }));
          this.selected[fs] = null !== ws && void 0 !== ws ? ws : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), null !== this.pacing && (clearTimeout(this.pacing), this.pacing = null), super.dispose()
      }
    }
    const fT = "skyblockSmugglerView",
      TT = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class wT extends Fs {
      constructor(ss, Qs, fs, Ts, ws) {
        super(ss, fs, Ts), this.translate = Qs, this.requestBuy = ws, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.pacing = null, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ss => ss, this.onBought = null, this.buy = ss => {
          const Qs = this.deals[ss];
          void 0 !== Qs && !this.isPending() && this.open && !this.soldOut.has(ss) && this.canAfford(Qs) && (this.awaitingReply = !0, this.pacing = setTimeout((() => {
            this.pacing = null, this.emit()
          }), 2500), this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestBuy(this.day, ss))
        }, this.snapshot = this.buildSnapshot()
      }
      GH(ss) {
        if (this.received = !0, this.day = ss.smugglerDay, this.deals = ss.smugglerDeals, this.rivets = ss.smugglerRivetsOwned, this.crests = ss.smugglerCrestsOwned, this.soldOut = new Set(ss.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ss.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ss.smugglerBoughtSlot, null !== ss.smugglerBoughtSlot) {
          var Qs, fs;
          const Ts = this.deals[ss.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Ts ? "" : this.dealName(Ts),
              amount: String(null !== (Qs = null === Ts || void 0 === Ts ? void 0 : Ts.smugglerDealAmount) && void 0 !== Qs ? Qs : 0)
            }
          }, this.boughtCount++, null === (fs = this.onBought) || void 0 === fs || fs.call(this)
        } else null !== ss.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ss.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ss, Qs, fs) {
        this.translate = ss, void 0 !== fs && (this.itemName = fs), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ss) {
        if (null !== ss.smugglerDealUniqueName) return ss.smugglerDealUniqueName;
        const Qs = TT[ss.smugglerDealItem];
        return void 0 === Qs ? this.itemName(ss.smugglerDealItem) : this.translate(Qs)
      }
      canAfford(ss) {
        return ss.smugglerDealRivets <= this.rivets && ss.smugglerDealCrests <= this.crests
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
          deals: this.deals.map(((ss, Qs) => ({
            slot: Qs,
            itemName: ss.smugglerDealItem,
            displayName: this.dealName(ss),
            enchantmentTier: ss.smugglerDealEnchantmentTier,
            amount: ss.smugglerDealAmount,
            rivets: ss.smugglerDealRivets,
            crests: ss.smugglerDealCrests,
            soldOut: this.soldOut.has(Qs),
            justBought: this.boughtSlot === Qs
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
    const DT = "skyblockPassageView",
      KT = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function lT(ss, Qs) {
      return ss(KT[Qs])
    }

    function FT(ss, Qs, fs, Ts) {
      const ws = Math.ceil((fs - Ts) / 864e5),
        Ds = lT(ss, Qs);
      return ws > 1 ? ss("skyblockGame:passageNextDays", {
        phase: Ds,
        days: String(ws)
      }) : ss("skyblockGame:passageNextSoon", {
        phase: Ds
      })
    }
    class vT extends Fs {
      constructor(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ss, fs, Ts), this.translate = Qs, this.now = ws, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ss => ss, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      GH(ss) {
        this.message = ss, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ss, Qs, fs) {
        this.translate = ss, void 0 !== fs && (this.itemName = fs), this.emit()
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
          phaseName: lT(this.translate, ss.passagePhase),
          visitors: ss.passageVisitors.map((ss => this.describe(ss))),
          resting: this.describe(ss.passageResting),
          nextPhase: ss.passageNextPhase,
          next: FT(this.translate, ss.passageNextPhase, ss.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    var UT = fs(40593);
    const HT = "skyblockKeepersChairView";
    class aT extends Fs {
      constructor(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : new UT.b;
        super(ss, fs, Ts), this.translate = Qs, this.requestAim = ws, this.now = Ds, this.pacer = Ks, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.unsubscribePacer = void 0, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ss => ss, this.aim = ss => {
          !this.awaitingReply && this.open && this.atChair && ss !== this.favoured && (null === ss || this.islands.some((Qs => Qs.keepersChairIslandId === ss && Qs.keepersChairIslandRelit))) && this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestAim(null !== ss && void 0 !== ss ? ss : "none"))
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = Ks.subscribe((() => {
          this.emit()
        }))
      }
      GH(ss) {
        var Qs, fs;
        this.received = !0;
        const Ts = this.favoured,
          ws = this.atChair;
        var Ds;
        return this.islands = ss.keepersChairIslands, this.favoured = ss.keepersChairFavoured, this.passage = null !== (Qs = ss.keepersChairPassage) && void 0 !== Qs ? Qs : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (fs = ss.keepersChairAtChair) || void 0 === fs || fs, "place" === ss.keepersChairMessageKind ? (!ws && this.atChair && "refused" === (null === (Ds = this.status) || void 0 === Ds ? void 0 : Ds.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ss.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ss.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Ts && (this.status = null === this.favoured ? {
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
      setTranslator(ss, Qs, fs) {
        this.translate = ss, void 0 !== fs && (this.itemName = fs), this.emit()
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
      islandName(ss) {
        const Qs = this.islands.find((Qs => Qs.keepersChairIslandId === ss));
        return void 0 === Qs ? ss : this.translate(Qs.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ss = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Qs = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ss => {
            const Qs = ss.keepersChairFeaturedFish;
            return {
              id: ss.keepersChairIslandId,
              name: this.translate(ss.keepersChairIslandNameKey),
              relit: ss.keepersChairIslandRelit,
              featuredFish: null === Qs ? null : {
                itemName: Qs,
                displayName: this.itemName(Qs)
              },
              favoured: ss.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.isPending(),
          status: null === ss ? null : {
            tone: ss.tone,
            text: this.translate(ss.key, null === ss.island ? void 0 : {
              island: this.islandName(ss.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Qs ? null : {
            phase: Qs.keepersChairPassagePhase,
            phaseName: lT(this.translate, Qs.keepersChairPassagePhase),
            nextPhase: Qs.keepersChairPassageNextPhase,
            next: FT(this.translate, Qs.keepersChairPassageNextPhase, Qs.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const BT = "skyblockReachLogView",
      OT = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      AT = "Caught Fish",
      MT = [1, 2, 4];

    function yT(ss, Qs) {
      return ss.map((ss => ({
        ...ss,
        reachLogPageFish: ss.reachLogPageFish.map((ss => ({
          ...ss,
          reachLogFishFresh: Qs(ss)
        })))
      })))
    }
    class eT extends Fs {
      constructor(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : new UT.b;
        super(ss, fs, Ts), this.translate = Qs, this.requestOpen = ws, this.pacer = Ds, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.unsubscribePacer = void 0, this.itemName = ss => ss, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : this.pacer.tryStart() && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), 8e3), this.emit(), this.requestOpen()))
        }, this.selectPage = ss => {
          this.pages.some((Qs => Qs.reachLogIslandId === ss)) && (this.selected = ss, this.emit())
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = Ds.subscribe((() => {
          this.emit()
        }))
      }
      GH(ss) {
        if (this.received = !0, "status" === ss.reachLogMessageKind) return !0 === ss.reachLogNews && this.markNews(), this.serverFresh = ss.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Qs = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ss.reachLogMessageKind)
          if (this.pageViews = null, this.pages = yT(ss.reachLogPages, (ss => ss.reachLogFishFresh || this.heldFresh.has(ss.reachLogFishItem))), this.letGoShown = ss.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Qs) this.showPages();
          else {
            for (const ss of this.pages)
              for (const Qs of ss.reachLogPageFish) Qs.reachLogFishFresh && this.heldFresh.add(Qs.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ss, Qs, fs) {
        this.translate = ss, this.pageViews = null, void 0 !== fs && (this.itemName = fs), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = yT(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ss, Qs, fs, Ts;
        const ws = this.pages.find((ss => ss.reachLogPageFish.some((ss => ss.reachLogFishFresh))));
        if (void 0 !== ws) return ws.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ss => ss.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ss = null !== (Qs = null === (fs = this.pages.filter((ss => ss.reachLogIslandAwake)).at(-1)) || void 0 === fs ? void 0 : fs.reachLogIslandId) && void 0 !== Qs ? Qs : null === (Ts = this.pages[0]) || void 0 === Ts ? void 0 : Ts.reachLogIslandId) && void 0 !== ss ? ss : null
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
        return this.pages.map((ss => {
          var Qs;
          return {
            id: ss.reachLogIslandId,
            name: this.translate(ss.reachLogIslandNameKey),
            awake: ss.reachLogIslandAwake,
            gold: ss.reachLogPageGold,
            caught: ss.reachLogPageFish.filter((ss => ss.reachLogFishCaught && !ss.reachLogFishVisitor)).length,
            total: ss.reachLogPageFish.filter((ss => !ss.reachLogFishVisitor)).length,
            fish: ss.reachLogPageFish.map((ss => {
              const Qs = ss.reachLogFishBestKg;
              return {
                itemName: ss.reachLogFishItem,
                name: ss.reachLogFishCaught ? this.itemName(ss.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ss.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ss.reachLogFishChance))
                }),
                best: ss.reachLogFishCaught ? null === Qs ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Qs.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ss.reachLogFishMarks,
                ribbons: MT.map((Qs => 0 !== (ss.reachLogFishRibbons & Qs))),
                glimmer: 0 !== (8 & ss.reachLogFishRibbons),
                halo: 0 !== (32 & ss.reachLogFishRibbons),
                fresh: ss.reachLogFishFresh,
                visitor: ss.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Qs = ss.reachLogPageReturner) && void 0 !== Qs ? Qs : null)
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
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), this.unsubscribePacer(), super.dispose()
      }
    }
    const nT = "skyblockLampLightView";
    class NT {
      constructor(ss, Qs, fs, Ts) {
        this.oU = ss, this.translate = Qs, this.requestCommand = fs, this.pacer = Ts, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.awaitingTag = null, this.awaitingOff = !1, this.offQueued = !1, this.offTag = null, this.lastTag = 0, this.replyTimeout = null, this.offTimeout = null, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.nO = !1, this.unsubscribePacer = void 0, this.removePriority = void 0, this.getSnapshot = () => this.snapshot, this.setRelease = ss => {
          ss ? this.send("release on") : this.awaitingOff || (this.awaitingOff = !0, this.offQueued = !0, this.sendQueuedOff(), this.emit())
        }, this.buy = ss => {
          this.send(`buy ${ss}`)
        }, this.socket = ss => {
          this.send(`socket ${null!==ss&&void 0!==ss?ss:Is}`)
        }, this.wearTint = ss => {
          this.send(`tint ${null!==ss&&void 0!==ss?ss:Is}`)
        }, this.setSituation = ss => {
          this.situation = ss, this.emit()
        }, this.snapshot = this.buildSnapshot(), this.unsubscribePacer = Ts.subscribe((() => {
          this.sendQueuedOff(), this.emit()
        })), this.removePriority = Ts.addPriority({
          waiting: () => this.offQueued,
          flush: () => {
            this.sendQueuedOff()
          }
        })
      }
      GH(ss) {
        if (this.message = ss, null !== ss.lampLightShop && (this.shop = ss.lampLightShop), "open" === ss.lampLightKind && (this.refusalKey = null), "reply" === ss.lampLightKind) {
          var Qs;
          const ws = null !== (Qs = ss.lampLightReplyTag) && void 0 !== Qs ? Qs : null,
            Ds = null !== ws && ws === this.offTag;
          var fs, Ts;
          if (Ds ? this.settleOff() : null !== ws && ws !== this.awaitingTag || this.settleReply(), this.refusalKey = ss.lampLightRefusalKey, null !== ss.lampLightBought && !Ds) this.sparkle = {
            id: ss.lampLightBought,
            count: (null !== (fs = null === (Ts = this.sparkle) || void 0 === Ts ? void 0 : Ts.count) && void 0 !== fs ? fs : 0) + 1
          }
        }
        ss.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ss.lampLightKind && (this.lastGained = ss.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ss) {
        ss !== this.atChair && (this.atChair = ss, ss && (this.refusalKey = null), this.emit())
      }
      setTranslator(ss, Qs) {
        this.translate = ss, this.locale = null !== Qs && void 0 !== Qs ? Qs : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.clearReplyTimeout(), this.settleOff(), this.unsubscribePacer(), this.removePriority(), this.message = null, this.shop = null, this.emit(), this.nO = !0
      }
      send(ss) {
        var Qs;
        if (null !== this.awaitingTag || "ready" !== (null === (Qs = this.message) || void 0 === Qs ? void 0 : Qs.lampLightStatus) || !this.atChair) return;
        if (this.sendQueuedOff(), this.offQueued || !this.pacer.tryStart()) return;
        const fs = this.nextTag();
        this.awaitingTag = fs, this.replyTimeout = setTimeout((() => {
          this.replyTimeout = null, this.awaitingTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-${ss} ${fs}`), this.emit()
      }
      sendQueuedOff() {
        if (!this.offQueued || !this.pacer.canSendPriority()) return;
        this.offQueued = !1;
        const ss = this.nextTag();
        this.offTag = ss, this.pacer.start(), this.offTimeout = setTimeout((() => {
          this.offTimeout = null, this.awaitingOff = !1, this.offTag = null, this.emit()
        }), 8e3), this.requestCommand(`lamplight-release off ${ss}`)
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
        this.nO || (this.snapshot = this.buildSnapshot(), this.oU(this.snapshot))
      }
      formatLight(ss) {
        return Math.floor(ss).toLocaleString(this.locale)
      }
      formatPercent(ss) {
        const Qs = 100 * ss;
        return Qs >= 10 ? Math.round(Qs).toLocaleString(this.locale) : Qs.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ss, Qs) {
        if ("bite" === ss) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Qs.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ss) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Qs.lampLightRareChance)
        });
        if ("notice" === ss) return null === Qs.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Qs.lampLightNoticeChance)
        });
        const fs = "meter" === ss ? Qs.lampLightMeterCatches : Qs.lampLightBloomCatches;
        return null === fs ? null : this.translate("meter" === ss ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(fs))
        })
      }
      oddsLines(ss, Qs) {
        const fs = (ss, Qs) => {
            var fs;
            return null !== (fs = {
              bite: Qs.lampLightBiteMs,
              rare: Qs.lampLightRareChance,
              meter: Qs.lampLightMeterCatches,
              bloom: Qs.lampLightBloomCatches,
              notice: Qs.lampLightNoticeChance
            } [ss]) && void 0 !== fs ? fs : 0
          },
          Ts = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          ws = [];
        for (const Ds of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Ks = this.formatOdds(Ds, ss),
            ls = this.formatOdds(Ds, Qs);
          if (null === Ks || null === ls || "bite" !== Ds && "rare" !== Ds && Ks === ls) continue;
          const Fs = fs(Ds, Qs) - fs(Ds, ss),
            vs = Ts[Ds] ? Fs < 0 : Fs > 0;
          ws.push({
            label: Ds,
            before: Ks,
            after: ls,
            tone: Ks === ls ? "same" : vs ? "better" : "worse"
          })
        }
        return ws
      }
      charmView(ss, Qs, fs) {
        const Ts = ss.lampLightCharmId.charAt(0).toUpperCase() + ss.lampLightCharmId.slice(1),
          ws = "bloom" === this.situation;
        return {
          id: ss.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Ts}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Ts}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ss.lampLightCharmCost)
          }),
          owned: ss.lampLightCharmOwned,
          affordable: fs >= ss.lampLightCharmCost,
          socketed: Qs.lampLightSocketed === ss.lampLightCharmId,
          lines: this.oddsLines(ws ? Qs.lampLightBareBloom : Qs.lampLightBareOpen, ws ? ss.lampLightCharmBloom : ss.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ss, Qs, fs, Ts;
        const ws = this.message,
          Ds = "ready" === (null === ws || void 0 === ws ? void 0 : ws.lampLightStatus) ? this.shop : null,
          Ks = null !== (ss = null === ws || void 0 === ws ? void 0 : ws.lampLightBalance) && void 0 !== ss ? ss : 0,
          ls = this.atChair,
          Fs = "loading" === (null === ws || void 0 === ws ? void 0 : ws.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === ws || void 0 === ws ? void 0 : ws.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          vs = "ready" !== (null === ws || void 0 === ws ? void 0 : ws.lampLightStatus) || ls ? null !== (Qs = this.refusalKey) && void 0 !== Qs ? Qs : Fs : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== ws && "locked" !== ws.lampLightStatus,
          status: null !== (fs = null === ws || void 0 === ws ? void 0 : ws.lampLightStatus) && void 0 !== fs ? fs : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Ks)
          }),
          releasing: null !== (Ts = null === ws || void 0 === ws ? void 0 : ws.lampLightReleasing) && void 0 !== Ts && Ts,
          gained: null === ws || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === ws || void 0 === ws ? void 0 : ws.lampLightStatus) && ls && !this.isPending(),
          situation: this.situation,
          shop: null === Ds ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Ds.lampLightOddsRod,
              island: this.translate(Ds.lampLightIslandNameKey)
            }),
            heldRod: null !== Ds.lampLightHeldRod,
            charms: Ds.lampLightCharms.map((ss => this.charmView(ss, Ds, Ks))),
            tints: Ds.lampLightTints.map((ss => {
              const Qs = ss.lampLightTintId,
                [fs, Ts, ws] = ss.lampLightTintColour;
              return {
                id: Qs,
                name: this.translate(`skyblockGame:lampLightTint${Qs.charAt(0).toUpperCase()}${Qs.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ss.lampLightTintCost)
                }),
                owned: ss.lampLightTintOwned,
                affordable: Ks >= ss.lampLightTintCost,
                wearing: Ds.lampLightTint === Qs,
                colour: `rgb(${fs}, ${Ts}, ${ws})`
              }
            })),
            wearingIslandColours: null === Ds.lampLightTint
          },
          notice: null === vs ? null : this.translate(vs),
          sparkle: this.sparkle
        }
      }
    }
    const cT = "skyblockMagmawardView";
    class GT {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.oU = ss, this.now = Qs, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = Es.map((() => 0)), this.wornAt = Es.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      GH(ss) {
        var Qs, fs;
        const Ts = Es.map(((Qs, fs) => !0 === ss.magmawardPiecesWorn[fs]));
        if (!Ts.includes(!0)) return this.snapshot = null, void this.oU(null);
        const ws = this.now(),
          Ds = this.snapshot;
        null === Ds && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Ks = ss.magmawardFuelCarried,
          ls = !Ts.includes(!1);
        let Fs = null !== (Qs = null === Ds || void 0 === Ds ? void 0 : Ds.pulse) && void 0 !== Qs ? Qs : null,
          vs = null !== (fs = null === Ds || void 0 === Ds ? void 0 : Ds.flare) && void 0 !== fs ? fs : null;
        ss.magmawardFuelBurned ? (Fs = "burn", vs = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = ws, this.flareAt = ws) : null !== Ds && Ks > Ds.fuel && (Fs = "gain", this.pulseToken++, this.pulseAt = ws), ls && null !== Ds && !Ds.fullSet && (vs = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = ws, this.setLitAt = ws);
        const Us = Es.map(((ss, Qs) => (Ts[Qs] && null !== Ds && !Ds.pieces[Qs].worn && (this.wornTokens[Qs]++, this.wornAt[Qs] = ws), {
          itemName: ss,
          worn: Ts[Qs],
          wornToken: this.wornTokens[Qs],
          justWorn: Ts[Qs] && this.isPlaying(this.wornAt[Qs], ws)
        })));
        this.snapshot = {
          pieces: Us,
          wornCount: Ts.filter(Boolean).length,
          fullSet: ls,
          fuel: Ks,
          fuelState: Ks <= 0 ? "empty" : Ks <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, ws) ? Fs : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, ws) ? vs : null,
          flareToken: this.flareToken,
          setLit: ls && this.isPlaying(this.setLitAt, ws),
          setLitToken: this.setLitToken
        }, this.oU(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.oU(null)
      }
      isPlaying(ss, Qs) {
        return Qs - ss < 1200
      }
    }
    const jT = "skyblockGlowtideView";
    class CT {
      constructor(ss) {
        this.oU = ss, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ss => {
          this.arrow = ss, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      GH(ss) {
        this.bloom = ss.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.oU(null))
      }
      afterRender(ss, Qs) {
        const fs = this.bloom;
        if (null === fs || null === ss) return;
        const Ts = fs.glowtideBloomX - ss[0],
          ws = fs.glowtideBloomZ - ss[2],
          Ds = Math.hypot(Ts, ws),
          Ks = this.snapshot,
          ls = null !== Ks && void 0 !== Ks && Ks.inRange ? 1 : 0,
          Fs = Ds <= 12.5 + ls && ss[1] - fs.glowtideBloomY <= 10 + ls;
        !Fs || null !== Ks && void 0 !== Ks && Ks.inRange || this.inRangeToken++;
        const vs = {
          colour: fs.glowtideBloomColour,
          inRange: Fs,
          distance: Math.round(Ds),
          inRangeToken: this.inRangeToken
        };
        (null === Ks || vs.colour !== Ks.colour || vs.inRange !== Ks.inRange || !Fs && vs.distance !== Ks.distance) && (this.snapshot = vs, this.oU(vs));
        const Us = Hs.b.computeShortestRotation(Qs, (0, Hs.Qb)([Ts, 0, ws]));
        null === this.arrow || Math.abs(Us - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Us}rad)`, this.arrowTurn = Us)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.oU(null)
      }
    }
    const kT = "skyblockGlowMeterView";
    class hT {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.oU = ss, this.now = Qs, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      GH(ss) {
        const Qs = this.now(),
          {
            glowMeterFill: fs,
            glowMeterCapacity: Ts
          } = ss,
          ws = fs >= Ts,
          Ds = this.snapshot;
        null !== Ds && (ws && !Ds.full && (this.fullToken++, this.fullAt = Qs), Ds.full && !ws ? (this.burstToken++, this.burstAt = Qs) : fs > Ds.fill && (this.gainToken++, this.gainAt = Qs)), this.snapshot = {
          fill: fs,
          gH: Ts,
          ratio: Math.min(1, Math.max(0, fs / Ts)),
          full: ws,
          rares: ss.glowMeterRares,
          ready: ws && this.isPlaying(this.fullAt, Qs),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Qs),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Qs),
          gainToken: this.gainToken
        }, this.oU(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.oU(null)
      }
      isPlaying(ss, Qs) {
        return Qs - ss < 2e3
      }
    }
    const ZT = "skyblockHushWaitView";
    class LT {
      constructor(ss) {
        this.oU = ss, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      GH(ss) {
        let {
          hushWaitMs: Qs,
          hushWaitTotalMs: fs,
          hushWaitLines: Ts
        } = ss;
        if (this.clearTimers(), this.token++, 0 === Ts.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Qs <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Ts[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const ws = Math.max(null !== fs && void 0 !== fs ? fs : Qs, Qs),
          Ds = ws - Qs,
          Ks = ss => ws * ss / Ts.length,
          ls = ss => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: ws,
              elapsedMs: Ds,
              line: Ts[ss],
              lineIndex: ss
            })
          };
        let Fs = 0;
        for (; Fs + 1 < Ts.length && Ks(Fs + 1) <= Ds;) Fs++;
        ls(Fs);
        for (let vs = Fs + 1; vs < Ts.length; vs++) this.later(Ks(vs) - Ds, (() => {
          ls(vs)
        }));
        this.later(Qs, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ss) {
        this.snapshot = ss, this.oU(ss)
      }
      later(ss, Qs) {
        this.timers.push(setTimeout(Qs, ss))
      }
      clearTimers() {
        for (const ss of this.timers) clearTimeout(ss);
        this.timers = []
      }
    }
    const dT = "skyblockTideChartsView",
      tT = 36e5,
      JT = 864e5;

    function rT(ss, Qs, fs) {
      const [Ts, ws, Ds, Ks] = ss.tideChartArea, ls = Math.floor(Qs), Fs = Math.floor(fs);
      return ls >= Ts && ls <= Ds && Fs >= ws && Fs <= Ks
    }

    function uT(ss, Qs, fs) {
      const [Ts, ws, Ds, Ks] = ss.tideChartWater;
      return function(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = 4 - zs(Math.floor(ws) - (ss - fs), fs);
        return 5 * zs(Math.floor(Ds) - (Qs - Ts), Ts) + Ks
      }(Ts, ws, Ds, Ks, Qs, fs)
    }

    function IT(ss, Qs, fs) {
      const Ts = ss.tideCharts;
      for (let ws = 0; ws < Ts.length; ws++)
        if (rT(Ts[ws], Qs, fs)) return Ts[ws];
      return null
    }

    function pT(ss, Qs, fs) {
      const Ts = Math.max(0, Qs - fs);
      return Ts > JT ? ss("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Ts / JT))
      }) : Ts > tT ? ss("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Ts / tT))
      }) : ss("skyblockGame:tideChartsTurnSoon")
    }
    class xT extends Fs {
      constructor(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ss, fs, Ts), this.translate = Qs, this.now = ws, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.aB = ss => {
          this.picked = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      GH(ss) {
        const Qs = this.message;
        if (null !== Qs)
          for (const Ts of ss.tideCharts) {
            var fs;
            const ss = Qs.tideCharts.find((ss => ss.tideChartIsland === Ts.tideChartIsland)),
              ws = Ts.tideChartLit & ~(null !== (fs = null === ss || void 0 === ss ? void 0 : ss.tideChartLit) && void 0 !== fs ? fs : 0);
            void 0 !== ss && 0 !== ws && (this.pulse = {
              island: Ts.tideChartIsland,
              cells: ws,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ss, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ss, Qs) {
        var fs;
        const Ts = null === this.message || Number.isNaN(ss) ? null : IT(this.message, ss, Qs),
          ws = null !== (fs = null === Ts || void 0 === Ts ? void 0 : Ts.tideChartIsland) && void 0 !== fs ? fs : null,
          Ds = null === Ts ? -1 : function(ss, Qs, fs) {
            const [Ts, ws, Ds, Ks] = ss.tideChartWater;
            return function(ss, Qs, fs, Ts, ws, Ds, Ks) {
              return ((ws - ss) / (fs + Ks)) ** 2 + ((Ds - Qs) / (Ts + Ks)) ** 2 <= 1
            }(Ts, ws, Ds, Ks, Qs, fs, 2) ? uT(ss, Qs, fs) : -1
          }(Ts, ss, Qs);
        return (ws !== this.hereIsland || Ds !== this.hereCell) && (this.hereIsland = ws, this.hereCell = Ds, null !== ws && (this.lastIsland = ws), !0)
      }
      afterRender(ss) {
        if (null === this.message) return;
        this.lastX = null === ss ? Number.NaN : ss[0], this.lastZ = null === ss ? Number.NaN : ss[2];
        const Qs = this.locate(this.lastX, this.lastZ),
          fs = this.expirePulses();
        (Qs || fs || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ss = this.now();
        return !(!this.open || ss - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ss, pT(this.translate, this.message.tideChartTurnsInMs, ss - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ss, Qs) {
        const fs = null === this.message ? null : IT(this.message, ss, Qs);
        if (null === fs) return;
        const Ts = uT(fs, ss, Qs);
        0 === (fs.tideChartPreBlank & 1 << Ts) && (this.cast = {
          island: fs.tideChartIsland,
          cell: Ts,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ss = this.now();
        let Qs = !1;
        return 0 !== this.pulse.cells && ss - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Qs = !0), null !== this.cast && ss - this.cast.atMs >= 1500 && (this.cast = null, Qs = !0), Qs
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
      findChart(ss, Qs) {
        var fs;
        return null !== (fs = ss.tideCharts.find((ss => ss.tideChartIsland === Qs))) && void 0 !== fs ? fs : null
      }
      describe(ss) {
        var Qs, fs, Ts;
        const ws = ss.tideChartIsland,
          Ds = [];
        for (let Bs = 0; Bs < 25; Bs++) {
          const Qs = 1 << Bs;
          0 !== (ss.tideChartLit & Qs) ? Ds.push("lit") : 0 !== (ss.tideChartClear & Qs) ? Ds.push("clear") : 0 !== (ss.tideChartPreBlank & Qs) ? Ds.push("shore") : Ds.push("water")
        }
        const Ks = function(ss) {
            let Qs = 0;
            for (let fs = ss >>> 0; 0 !== fs; fs &= fs - 1) Qs++;
            return Qs
          }(ss.tideChartLit),
          ls = ss.tideChartInkCount,
          Fs = this.translate(ss.tideChartIslandNameKey),
          vs = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Ks),
            ink: String(ls)
          }),
          Us = null === ss.tideChartPictureNameKey ? null : this.translate(ss.tideChartPictureNameKey),
          Hs = this.hereIsland === ws && -1 !== this.hereCell ? this.hereCell : null,
          as = [`${Fs}: ${vs}.`];
        if (null !== Us && as.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Us
          })), null !== Hs) {
          const ss = Math.floor(Hs / 5) + 1,
            Qs = Hs % 5 + 1;
          as.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ss),
            column: String(Qs)
          }))
        }
        return {
          island: ws,
          islandName: Fs,
          cells: Ds,
          hereCell: Hs,
          lit: Ks,
          ink: ls,
          litText: vs,
          pictureName: Us,
          gridLabel: as.join(" "),
          pulseCells: this.pulse.island === ws ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Qs = this.cast) || void 0 === Qs ? void 0 : Qs.island) === ws ? this.cast.cell : null,
          castToken: null !== (fs = null === (Ts = this.cast) || void 0 === Ts ? void 0 : Ts.token) && void 0 !== fs ? fs : 0
        }
      }
      buildSnapshot() {
        var ss, Qs, fs;
        const Ts = this.message;
        if (null === Ts || 0 === Ts.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const ws = this.findChart(Ts, this.hereIsland),
          Ds = null !== (ss = null !== (Qs = null !== (fs = this.findChart(Ts, this.open ? this.picked : null)) && void 0 !== fs ? fs : ws) && void 0 !== Qs ? Qs : this.findChart(Ts, this.lastIsland)) && void 0 !== ss ? ss : Ts.tideCharts[0],
          Ks = null === ws ? null : this.describe(ws);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Ks,
          card: Ds === ws ? Ks : this.describe(Ds),
          turnsText: pT(this.translate, Ts.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Ts.tideChartBookCount)
          }),
          tabs: Ts.tideCharts.map((ss => ({
            island: ss.tideChartIsland,
            name: this.translate(ss.tideChartIslandNameKey),
            selected: ss.tideChartIsland === Ds.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const qT = "skyblockRegularsView",
      mT = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      iT = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function VT(ss, Qs) {
      return "given" === ss ? Qs.given : "owed" === ss ? Qs.owed : Qs.goal
    }
    class ET extends Fs {
      constructor(ss, Qs, fs, Ts) {
        super(ss, fs, Ts), this.translate = Qs, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ss => ss, this.openIsland = ss => {
          this.selected = ss, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ss => {
          this.selected = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      GH(ss) {
        this.message = ss, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ss = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ss
      }
      setTranslator(ss, Qs, fs) {
        this.translate = ss, void 0 !== fs && (this.itemName = fs), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ss, Qs, fs) {
        return {
          text: this.translate(VT(ss, Qs), fs),
          given: "given" === ss
        }
      }
      describeRegular(ss, Qs) {
        const fs = this.translate,
          Ts = null !== ss.regularKg,
          ws = ss.regularMeetings,
          Ds = Ts ? 0 === ws ? fs("skyblockGame:regularsNotMet") : 1 === ws ? fs("skyblockGame:regularsMeetingsOne") : fs("skyblockGame:regularsMeetings", {
            count: ws
          }) : "";
        return {
          id: ss.regularId,
          name: fs(ss.regularNameKey),
          line: fs(ss.regularLineKey),
          itemName: ss.regularFishItem,
          fishName: this.itemName(ss.regularFishItem),
          tagged: Ts,
          size: null === ss.regularKg ? fs("skyblockGame:regularsNotTagged") : fs("skyblockGame:regularsSize", {
            kg: ss.regularKg.toFixed(1)
          }),
          meetings: Ds,
          chance: fs("skyblockGame:regularsChance", {
            count: ss.regularOneInCasts
          }),
          resting: ss.regularRestingToday,
          gifts: [{
            text: fs("skyblockGame:regularsGiftFlare"),
            given: ws >= 3
          }, this.describeGift(ss.regularTintGift, mT, {
            tint: fs(ss.regularTintNameKey)
          })],
          history: [...ss.regularHistory].reverse().map((ss => {
            const Ts = ss.regularMeetingKg.toFixed(1),
              ws = Qs - ss.regularMeetingDay;
            return ws <= 0 ? fs("skyblockGame:regularsToday", {
              kg: Ts
            }) : fs("skyblockGame:regularsDaysAgo", {
              days: ws,
              kg: Ts
            })
          }))
        }
      }
      describeIsland(ss, Qs) {
        return {
          id: ss.regularsIslandId,
          name: this.translate(ss.regularsIslandNameKey),
          charm: this.describeGift(ss.regularsCharmGift, iT, {
            charm: this.translate(ss.regularsCharmNameKey)
          }),
          regulars: ss.regularsList.map((ss => this.describeRegular(ss, Qs)))
        }
      }
      buildSnapshot() {
        var ss, Qs, fs, Ts;
        const ws = this.message;
        if (null === ws) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Ds = ws.regularsIslands.map((ss => this.describeIsland(ss, ws.regularsToday))),
          Ks = null !== (ss = null !== (Qs = null === (fs = Ds.find((ss => ss.id === this.selected))) || void 0 === fs ? void 0 : fs.id) && void 0 !== Qs ? Qs : null === (Ts = Ds[0]) || void 0 === Ts ? void 0 : Ts.id) && void 0 !== ss ? ss : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Ks,
          islands: Ds
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const zT = "skyblockHiddenWatersView";
    class YT {
      constructor(ss) {
        this.oU = ss, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      GH(ss) {
        this.snapshot = function(ss) {
          const [Qs, fs] = ss.hiddenWatersMapSize, Ts = (ss, Ts) => ({
            left: 1 - ss / Qs,
            top: Ts / fs
          }), ws = new Map;
          for (const [Ks, ls] of ss.hiddenWatersGlimpses) {
            var Ds;
            const ss = null !== (Ds = ws.get(Ks)) && void 0 !== Ds ? Ds : [];
            ss.push(ls), ws.set(Ks, ss)
          }
          return {
            found: ss.hiddenWatersFound,
            total: ss.hiddenWatersTotal,
            aspect: fs / Qs,
            pins: ss.hiddenWatersPins.map((ss => {
              let [Qs, fs] = ss;
              return Ts(Qs, fs)
            })),
            islands: ss.hiddenWatersIslands.map((ss => {
              let [ws, Ds, Ks, ls] = ss;
              const {
                left: Fs,
                top: vs
              } = Ts(Ks + 1, Ds);
              return {
                left: Fs,
                top: vs,
                width: (Ks + 1 - ws) / Qs,
                height: (ls + 1 - Ds) / fs
              }
            })),
            glimpses: ws
          }
        }(ss), this.oU(this.snapshot)
      }
    }
    const gT = "skyblockDialogueView";
    class bT extends Fs {
      constructor(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ss, fs, Ts), this.translate = Qs, this.requestDialogue = ws, this.now = Ds, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.requestAvailableAt = 0, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.request(), this.show()
        }, this.showQuest = ss => {
          this.selection = {
            kind: "quest",
            questId: ss
          }, this.request(), this.show()
        }, this.selectCharacter = ss => {
          this.selection = {
            kind: "character",
            npcId: ss
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      GH(ss) {
        this.received = !0, this.scripts = ss.questDialogueScripts, this.speakers = new Map(ss.questDialogueSpeakers.map((ss => [ss.dialogueSpeakerId, ss]))), this.emit()
      }
      setTranslator(ss) {
        this.translate = ss, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      request() {
        const ss = this.now();
        ss >= this.requestAvailableAt && (this.requestAvailableAt = ss + 3e3, this.requestDialogue())
      }
      buildSnapshot() {
        var ss;
        const Qs = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Qs,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const fs = this.selection;
        if ("quest" === fs.kind) {
          const ss = this.scripts.find((ss => ss.dialogueQuestId === fs.questId));
          return {
            ...Qs,
            characters: [],
            questFocus: fs.questId,
            conversations: ss ? [this.conversation(ss)] : []
          }
        }
        const Ts = [];
        for (let Ds = this.scripts.length - 1; Ds >= 0; Ds--) {
          const ss = this.scripts[Ds].dialogueLines;
          for (let Qs = ss.length - 1; Qs >= 0; Qs--) Ts.includes(ss[Qs].dialogueSpeakerId) || Ts.push(ss[Qs].dialogueSpeakerId)
        }
        const ws = null !== fs.npcId && Ts.includes(fs.npcId) ? fs.npcId : null !== (ss = Ts[0]) && void 0 !== ss ? ss : null;
        return {
          ...Qs,
          characters: Ts.map((ss => {
            var Qs, fs;
            return {
              id: ss,
              styling: null !== (Qs = null === (fs = this.speakers.get(ss)) || void 0 === fs ? void 0 : fs.dialogueSpeakerStyling) && void 0 !== Qs ? Qs : ss,
              selected: ss === ws
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ss => ss.dialogueLines.some((ss => ss.dialogueSpeakerId === ws)))).map((ss => this.conversation(ss))).reverse()
        }
      }
      conversation(ss) {
        let Qs = null;
        return {
          questId: ss.dialogueQuestId,
          questName: this.translate(ss.dialogueQuestNameKey),
          completed: ss.dialogueQuestCompleted,
          lines: ss.dialogueLines.map(((ss, fs) => {
            var Ts;
            const ws = ss.dialogueSpeakerId === Qs || null === (Ts = this.speakers.get(ss.dialogueSpeakerId)) || void 0 === Ts ? void 0 : Ts.dialogueSpeakerStyling;
            return Qs = ss.dialogueSpeakerId, {
              key: fs,
              display: {
                line: {
                  translationKey: ss.dialogueLineKey,
                  params: this.params(ss.dialogueLineParams)
                },
                speakerName: ws,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ss) {
        if (void 0 !== ss) return Object.fromEntries(Object.entries(ss).map((ss => {
          let [Qs, fs] = ss;
          return [Qs, "string" === typeof fs ? fs : this.translate(fs.translationKey)]
        })))
      }
    }
    var WT = fs(629),
      XT = fs(1338),
      RT = fs(101);
    const PT = "skyblockAutographsView";

    function oT(ss) {
      const Qs = WT.g[ss];
      return {
        label: Qs.chatTag.map((ss => ss.str)).join(""),
        icon: Qs.icon,
        colour: Qs.mainRGB
      }
    }
    class ST extends Fs {
      constructor(ss) {
        let Qs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Qs, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      GH(ss) {
        this.signatures = ss.autographSignatures, ss.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Qs, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ss;
        const Qs = null !== (ss = this.signatures) && void 0 !== ss ? ss : [],
          fs = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Ts = [...Qs].sort(((ss, Qs) => Number(null !== Qs.autographRank) - Number(null !== ss.autographRank) || Qs.autographSignedAtMs - ss.autographSignedAtMs)).map((ss => ({
            key: `${ss.autographSignedAtMs}|${ss.autographSignerName}`,
            name: (0, XT.d)(ss.autographSignerName, !RT.featureFlags.canSeeRealPlayerNames),
            rank: null === ss.autographRank ? null : oT(ss.autographRank),
            signedOn: fs.format(ss.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Ts,
          total: Ts.length,
          rankTotal: Ts.filter((ss => null !== ss.rank)).length
        }
      }
    }
    const sw = "skyblockHudView",
      Qw = () => {},
      fw = {
        getItem: () => null,
        setItem: Qw,
        removeItem: Qw
      };
    class Tw {
      constructor(ss) {
        let {
          translate: Qs,
          translateWithIcons: fs,
          setMenuOpen: Ts = Qw,
          dismissMenu: ws = () => {
            Ts(!1)
          },
          publishSkills: Ds = Qw,
          publishQuests: Ks = Qw,
          publishQuestNotification: ls = Qw,
          publishDungeons: Fs = Qw,
          publishCollections: vs = Qw,
          publishMap: Hs = Qw,
          publishHud: as = Qw,
          publishPortalTransit: Bs = Qw,
          publishDailyReward: Os = Qw,
          publishMailbox: As = Qw,
          publishQuestGraph: Ms = Qw,
          publishForge: ys = Qw,
          publishSmuggler: es = Qw,
          publishKeepersChair: ns = Qw,
          publishReachLog: Ns = Qw,
          publishLampLight: Gs = Qw,
          publishMagmaward: Cs = Qw,
          publishGlowtide: ks = Qw,
          publishGlowMeter: hs = Qw,
          publishHushWait: Zs = Qw,
          publishPassage: Ls = Qw,
          publishTideCharts: ds = Qw,
          publishRegulars: ts = Qw,
          publishHiddenWaters: rs = Qw,
          publishDialogue: us = Qw,
          publishAutographs: Is = Qw,
          isLoadingScreenUp: ps = () => !1,
          onDailyRewardCoinLanded: xs = Qw,
          onDailyRewardStarted: qs = Qw,
          onDailyRewardFinished: ms = Qw,
          onDailyRewardItemLanded: is = Qw,
          onMailboxStarted: Vs = Qw,
          journeyStorage: Es = fw,
          requestTracking: zs = Qw,
          requestTravel: Ys = Qw,
          requestDungeonEnter: gs = Qw,
          requestQuestJump: bs = Qw,
          requestQuestArrive: Ws = Qw,
          requestForge: Xs = Qw,
          requestSmuggle: Rs = Qw,
          requestKeepersChairAim: Ps = Qw,
          requestReachLogOpen: os = Qw,
          requestLampLight: Ss = Qw,
          requestDialogue: sQ = Qw
        } = ss;
        this.navigation = void 0, this.map = void 0, this.compass = new cs, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.commandPacer = new UT.b, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ss => ss, this.close = () => {
          for (const ss of this.panels) ss.close()
        }, this.setMenuOpen = Ts, this.publishHud = as, this.portalTransit = new Gf(Bs, Es), this.magmaward = new GT(Cs), this.glowtide = new CT(ks), this.glowMeter = new hT(hs), this.hushWait = new LT(Zs), this.dailyReward = new kf(Os, (() => ps() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ss => {
          this.quests.setNotificationsHeld(ss)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), xs, qs, ms, is);
        const QQ = ss => {
          this.panels.some((ss => ss.isOpen())) || (ss ? ws() : this.setMenuOpen(!1))
        };
        this.skills = new EQ(Ds, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Qs, void 0, void 0, QQ), this.quests = new WQ(Ks, zs, Qs, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, QQ, ls), this.dungeons = new PQ(Fs, Qs, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, QQ, gs), this.collections = new ef(vs, Qs, (() => {
          this.beforePanelOpen(this.collections)
        }), QQ), this.map = new Us(Hs, Ys, Qs, (() => {
          this.beforePanelOpen(this.map)
        }), QQ), this.questGraph = new If(Ms, Qs, (() => {
          this.beforePanelOpen(this.questGraph)
        }), QQ, bs, Ws, Es), this.forge = new QT(ys, Qs, (() => {
          this.beforePanelOpen(this.forge)
        }), QQ, Xs), this.smuggler = new wT(es, Qs, (() => {
          this.beforePanelOpen(this.smuggler)
        }), QQ, Rs), this.lampLight = new NT(Gs, Qs, Ss, this.commandPacer), this.keepersChair = new aT(ns, Qs, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ss => {
          this.lampLight.onChairClosed(), QQ(ss)
        }), Ps, Date.now, this.commandPacer), this.reachLog = new eT(Ns, Qs, (() => {
          this.beforePanelOpen(this.reachLog)
        }), QQ, os, this.commandPacer), this.passage = new vT(Ls, Qs, (() => {
          this.beforePanelOpen(this.passage)
        }), QQ), this.tideCharts = new xT(ds, Qs, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), QQ), this.regulars = new ET(ts, Qs, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ss => {
          this.regulars.takeReturnToReachLog() && !ss && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), QQ(ss)
        })), this.hiddenWaters = new YT(rs), this.dialogue = new bT(us, Qs, (() => {
          this.beforePanelOpen(this.dialogue)
        }), QQ, sQ), this.autographs = new ST(Is, (() => {
          this.beforePanelOpen(this.autographs)
        }), QQ), this.mailbox = new df(As, (() => ps() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Vs), this.quests.translateWithIcons = null !== fs && void 0 !== fs ? fs : null, this.skills.onLevelUp = ss => {
          this.quests.notify(ss)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new iQ(this.map, this.quests, this.compass, Qs)
      }
      getHudSnapshot() {
        const ss = this.hudSnapshot,
          Qs = this.dailyReward.getHeldCoins();
        return null === ss || Qs <= 0 || !("hudPurseCoins" in ss) ? ss : {
          ...ss,
          hudPurseCoins: Math.max(0, ss.hudPurseCoins - Qs)
        }
      }
      receiveHud(ss) {
        this.hudSnapshot = ss, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ss) {
        this.setMenuOpen(!0);
        const Qs = ss === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ss;
        for (const fs of this.panels) fs === ss || Qs && fs === this.reachLog || fs.close();
        this.openingPanel = null
      }
      setTranslator(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Qs => this.resolveItemName(Qs, ss);
        this.quests.translateWithIcons = null !== fs && void 0 !== fs ? fs : null, this.navigation.setTranslator(ss, Qs), this.lampLight.setTranslator(ss, Qs), this.mailbox.setItemName(Ts);
        for (const ws of this.panels) ws.setTranslator(ss, Qs, Ts)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose(), this.commandPacer.dispose();
        for (const ss of this.panels) ss.dispose()
      }
    }
    var ww = fs(1165),
      Dw = fs.n(ww),
      Kw = fs(20),
      lw = fs(38680),
      Fw = fs(4898),
      vw = fs(2137),
      Uw = fs(2118),
      Hw = fs(35752),
      aw = fs(1260),
      Bw = fs(1600),
      Ow = fs(1357);

    function Aw(ss) {
      let {
        controller: Qs,
        minimap: fs,
        children: Ts
      } = ss;
      const ws = (0, Bw.i)(sw, Qs.getHudSnapshot()),
        [Ds, Ks] = (0, Cs.useState)(Qs.skills.getSnapshot().overallLevel);
      (0, Bw.f)(VQ, (ss => {
        Ks(ss.overallLevel)
      }));
      const ls = (0, Cs.useRef)(null);
      (0, Bw.f)(Cf, (ss => {
        ! function(ss, Qs) {
          if (null === ss || "function" !== typeof ss.animate) return;
          const fs = Qs ? 1.35 : 1.15;
          ss.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${fs})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Qs ? 320 : 160,
            easing: "ease-out"
          }), ss.classList.toggle("Receiving", !Qs), Qs && (ss.classList.remove("Shine"), ss.offsetWidth, ss.classList.add("Shine"))
        }(ls.current, ss)
      }));
      const {
        t: Fs
      } = (0, aw.D)(), {
        isTouchScreen: vs
      } = (0, Kw.o)(["isTouchScreen"]), [Us, as] = (0, Cs.useState)(null);
      return (0, Fw.h)(Us, ".SkyblockRightHud"), null !== ws || fs ? (0, Ow.jsx)(lw.f, {
        placement: "topRight",
        children: (0, Ow.jsxs)("div", {
          className: Dw()("SkyblockRightHud", {
            TouchScreen: vs
          }),
          children: [fs, null !== ws && (0, Ow.jsxs)("div", {
            ref: as,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in ws ? (0, Ow.jsx)("div", {
              className: "SkyblockHudHelp",
              children: ws.hudHelpText
            }) : (0, Ow.jsxs)(Ow.Fragment, {
              children: [(0, Ow.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, Ow.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, Ow.jsx)("strong", {
                    style: {
                      color: Hs.J.cyanUiText
                    },
                    children: Fs(ws.hudZoneNameKey)
                  }), null !== Ds && (0, Ow.jsx)("span", {
                    style: {
                      color: Hs.J.goldUiText
                    },
                    children: Fs("skyblockGame:level", {
                      level: (0, Hw.f)(Ds)
                    })
                  })]
                }), (0, Ow.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: ls,
                  children: [(0, Ow.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, Ow.jsx)(vw.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, Hw.f)(ws.hudPurseCoins)]
                })]
              }), ws.hudClockText.length > 0 && (0, Ow.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, Ow.jsx)(Uw.e, {
                  text: ws.hudClockText
                })
              })]
            }), Ts, "hudZoneNameKey" in ws && (0, Ow.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Mw = fs(40600);

    function yw(ss) {
      let {
        controller: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)();
      return (0, Ow.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Qs.display.mountPlayer,
        title: fs("skyblockGame:mapYouAreHere"),
        children: (0, Ow.jsx)(Mw.c, {
          icon: "player"
        })
      })
    }
    const ew = fs(40609),
      nw = Object.fromEntries(ew.keys().map((ss => [ss.replace(/^\.\/(.*)\.png$/, "$1"), ew(ss)])));

    function Nw(ss, Qs) {
      var fs;
      return null !== (fs = nw[ss]) && void 0 !== fs ? fs : nw[Qs]
    }

    function Gw(ss) {
      let {
        imageKey: Qs,
        fallbackImageKey: fs,
        geometryKey: Ts,
        alt: ws,
        className: Ds
      } = ss;
      const [Ks, ls] = (0, Cs.useState)((() => function(ss, Qs) {
        return [{
          id: 0,
          imageKey: ss,
          geometryKey: Qs,
          phase: "shown"
        }]
      }(Qs, Ts))), Fs = function(ss, Qs, fs) {
        const Ts = ss[ss.length - 1];
        if (Ts.imageKey === Qs && Ts.geometryKey === fs) return ss;
        const ws = {
          id: Ts.id + 1,
          imageKey: Qs,
          geometryKey: fs,
          phase: "entering"
        };
        return Ts.geometryKey === fs ? [{
          ...Ts,
          phase: "leaving"
        }, ws] : [ws]
      }(Ks, Qs, Ts);
      return Fs !== Ks && ls(Fs), (0, Ow.jsx)(Ow.Fragment, {
        children: Fs.map((ss => (0, Ow.jsx)("img", {
          className: Dw()("SkyblockMapTerrainImage", Ds, {
            Entering: "entering" === ss.phase,
            Leaving: "leaving" === ss.phase
          }),
          src: Nw(ss.imageKey, fs),
          alt: "leaving" === ss.phase ? "" : ws,
          onAnimationEnd: () => {
            ls((Qs => function(ss, Qs) {
              return ss.flatMap((ss => ss.id !== Qs ? [ss] : "leaving" === ss.phase ? [] : [{
                ...ss,
                phase: "shown"
              }]))
            }(Qs, ss.id)))
          }
        }, ss.id)))
      })
    }
    var jw = fs(5582),
      Cw = fs(1602);

    function kw(ss) {
      if ("Tab" !== ss.key) return;
      const Qs = Array.from(ss.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        fs = Qs.indexOf(document.activeElement);
      var Ts;
      if (ss.shiftKey && fs <= 0) ss.preventDefault(), null === (Ts = Qs.at(-1)) || void 0 === Ts || Ts.focus();
      else if (!ss.shiftKey && (-1 === fs || fs === Qs.length - 1)) {
        var ws;
        ss.preventDefault(), null === (ws = Qs[0]) || void 0 === ws || ws.focus()
      }
    }

    function hw() {
      const ss = (0, Cs.useRef)(null);
      return (0, Cs.useCallback)((Qs => {
        var fs;
        Qs ? (ss.current = document.activeElement, Qs.focus()) : null === (fs = ss.current) || void 0 === fs || fs.focus()
      }), [])
    }

    function Zw(ss) {
      let {
        percent: Qs,
        label: fs,
        levelUpToken: Ts,
        colour: ws
      } = ss;
      return (0, Ow.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": fs,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Qs,
        "aria-valuetext": fs,
        children: [(0, Ow.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Qs/100})`
          }
        }), null !== Ts && void 0 !== Ts && (0, Ow.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": ws
          }
        }, Ts)]
      })
    }

    function Lw(ss) {
      let {
        mount: Qs
      } = ss;
      return (0, Ow.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Qs,
        hidden: !0,
        children: (0, Ow.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, Ow.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, Ow.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function dw(ss, Qs, fs, Ts) {
      (0, Cs.useLayoutEffect)((() => {
        const ws = ss.current;
        if (!fs || null === Qs || void 0 === Qs || !Qs.local || !ws) return;
        const Ds = Array.from(ws.querySelectorAll(".SkyblockMapNode")),
          Ks = [...Qs.points, ...Qs.portals],
          ls = () => {
            const ss = ws.clientWidth,
              fs = ws.clientHeight,
              ls = Ds.map(((ws, Ds) => {
                const ls = Ks[Ds];
                return {
                  id: ls.id,
                  portal: Ds >= Qs.points.length,
                  x: ls.position[0] * ss / 100,
                  y: ls.position[1] * fs / 100,
                  width: ws.offsetWidth / Ts,
                  height: ws.offsetHeight / Ts
                }
              })),
              Fs = new Map(Ks.map(((ss, Qs) => [ss.id, Ds[Qs]])));
            for (const Qs of function(ss, Qs, fs) {
                const Ts = [],
                  ws = [...ss].sort(((ss, Qs) => Number(Qs.portal) - Number(ss.portal) || ss.id.localeCompare(Qs.id)));
                for (const Ds of ws) {
                  const ss = ss => Math.max(Ds.width / 2, Math.min(Qs - Ds.width / 2, ss)),
                    ws = ss => Math.max(Ds.height / 2, Math.min(fs - Ds.height / 2, ss)),
                    Ks = [ss(Ds.x)],
                    ls = [ws(Ds.y)];
                  for (const Qs of Ts) Ks.push(ss(Qs.x - (Qs.width + Ds.width) / 2 - 4), ss(Qs.x + (Qs.width + Ds.width) / 2 + 4)), ls.push(ws(Qs.y - (Qs.height + Ds.height) / 2 - 4), ws(Qs.y + (Qs.height + Ds.height) / 2 + 4));
                  let Fs = {
                      ...Ds,
                      x: Ks[0],
                      y: ls[0]
                    },
                    vs = 1 / 0,
                    Us = 1 / 0;
                  for (const Qs of new Set(Ks))
                    for (const ss of new Set(ls)) {
                      let fs = 0;
                      for (const Ks of Ts) fs += Math.max(0, (Ds.width + Ks.width) / 2 + 4 - Math.abs(Qs - Ks.x)) * Math.max(0, (Ds.height + Ks.height) / 2 + 4 - Math.abs(ss - Ks.y));
                      const ws = (Qs - Ds.x) ** 2 + (ss - Ds.y) ** 2;
                      (fs < vs || fs === vs && ws < Us) && (Fs = {
                        ...Ds,
                        x: Qs,
                        y: ss
                      }, vs = fs, Us = ws)
                    }
                  Ts.push(Fs)
                }
                return Ts
              }(ls, ss, fs)) {
              const ss = Fs.get(Qs.id);
              ss.style.left = `${Qs.x}px`, ss.style.top = `${Qs.y}px`
            }
          };
        ls();
        const Fs = new ResizeObserver(ls);
        Fs.observe(ws);
        for (const ss of Ds) Fs.observe(ss);
        return () => {
          Fs.disconnect()
        }
      }), [ss, Qs, fs, Ts])
    }
    var tw = fs(40702),
      Jw = fs(40710);

    function rw(ss) {
      var Qs, fs, Ts, ws;
      let {
        controller: Ds,
        navigation: Ks
      } = ss;
      const ls = (0, Bw.i)(vs, Ds.getSnapshot()),
        {
          t: Fs
        } = (0, aw.D)(),
        Us = hw(),
        Hs = ls.presentation,
        as = (0, Cs.useRef)(null),
        Bs = (0, Cs.useRef)(null),
        Os = Boolean(ls.open && (null === Hs || void 0 === Hs ? void 0 : Hs.local) && Hs.background),
        As = (0, tw.b)(as, Os, `${ls.open}|${ls.tab}|${null===Hs||void 0===Hs||null===(Qs=Hs.background)||void 0===Qs?void 0:Qs.geometryKey}`, null !== (fs = null === Hs || void 0 === Hs || null === (Ts = Hs.background) || void 0 === Ts ? void 0 : Ts.ratio) && void 0 !== fs ? fs : 2);
      if (dw(Bs, Hs, ls.open, As.view.zoom), !Hs || !ls.open) return null;
      const Ms = Hs.local ? Hs.background : null,
        ys = {
          "--map-ratio": String(null !== (ws = null === Ms || void 0 === Ms ? void 0 : Ms.ratio) && void 0 !== ws ? ws : 2),
          backgroundColor: null === Ms || void 0 === Ms ? void 0 : Ms.colour
        },
        es = {
          "--map-zoom": String(As.view.zoom),
          transform: `translate(${100*As.view.x}%, ${100*As.view.y}%) scale(${As.view.zoom})`
        };
      return (0, Ow.jsx)(jw.d, {
        show: ls.open,
        close: Ds.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Us,
          onKeyDown: kw,
          children: [(0, Ow.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ow.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Fs("skyblockGame:map")
              }), Hs.minimap && (0, Ow.jsx)("p", {
                children: Hs.minimap.caption
              })]
            }), (0, Ow.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ss => (0, Ow.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ss === ls.tab ? "true" : void 0,
                className: Dw()({
                  Selected: ss === ls.tab
                }),
                "aria-pressed": ss === ls.tab,
                onClick: () => {
                  Ds.selectTab(ss)
                },
                children: Fs("local" === ss ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ss)))
            }), (0, Ow.jsx)(Cw.l, {
              padIgnore: !0,
              onClick: Ds.dismiss
            })]
          }), (0, Ow.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, Ow.jsxs)("div", {
              ref: as,
              className: Dw()("SkyblockMapCanvas", {
                Local: Hs.local,
                Overview: !Hs.local,
                Zoomed: As.view.zoom > 1
              }),
              style: ys,
              children: [(0, Ow.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Os ? es : void 0,
                children: (0, Ow.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Bs,
                  children: [Ms && (0, Ow.jsx)(Gw, {
                    className: "SkyblockMapTerrain",
                    imageKey: Ms.imageKey,
                    fallbackImageKey: Ms.fallbackImageKey,
                    geometryKey: Ms.geometryKey,
                    alt: Ms.label
                  }), Hs.local && (0, Ow.jsx)(Lw, {
                    mount: Ks.display.mountMapSearchArea
                  }), !Hs.local && (0, Ow.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Hs.connections.map((ss => (0, Ow.jsx)("line", {
                      className: Dw()({
                        Explored: ss.explored
                      }),
                      x1: ss.start[0],
                      y1: ss.start[1],
                      x2: ss.end[0],
                      y2: ss.end[1]
                    }, ss.id)))
                  }), Hs.points.map((ss => {
                    const Qs = !Hs.local && ss.thumbnail ? nw[ss.thumbnail] : void 0;
                    return (0, Ow.jsxs)("div", {
                      className: Dw()("SkyblockMapNode", {
                        Current: ss.current
                      }),
                      style: {
                        left: `${ss.position[0]}%`,
                        top: `${ss.position[1]}%`
                      },
                      children: [(0, Ow.jsxs)(Cw.h, {
                        className: Dw()("SkyblockMapPin", {
                          Unknown: !ss.visited,
                          Current: ss.current
                        }),
                        disabled: ls.pending,
                        onClick: () => {
                          Ds.travel(ss.travelKind, ss.travelId)
                        },
                        children: [Qs && (0, Ow.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Qs,
                          alt: ""
                        }), !Qs && (0, Ow.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, Ow.jsx)(Mw.c, {
                            icon: ss.icon
                          })
                        }), (0, Ow.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ss.name
                        })]
                      }), ss.current && (0, Ow.jsx)("span", {
                        className: Dw()("SkyblockMapHereBadge", {
                          Above: ss.position[1] > 50
                        }),
                        children: Fs("skyblockGame:mapYouAreHere")
                      })]
                    }, ss.id)
                  })), Hs.portals.map((ss => (0, Ow.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ss.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ss.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, Ow.jsxs)(Cw.h, {
                      className: "SkyblockMapPin",
                      disabled: ls.pending,
                      onClick: () => {
                        Ds.travel(ss.travelKind, ss.travelId)
                      },
                      children: [(0, Ow.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ss.colour
                        },
                        "aria-hidden": "true",
                        children: (0, Ow.jsx)(Mw.c, {
                          icon: ss.icon
                        })
                      }), (0, Ow.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ss.name
                      })]
                    })
                  }, ss.id))), Hs.local && (0, Ow.jsx)(yw, {
                    controller: Ks
                  })]
                })
              }), Os && (0, Ow.jsx)(Jw.e, {
                zoom: As,
                zoomInLabel: Fs("skyblockGame:mapZoomIn"),
                zoomOutLabel: Fs("skyblockGame:mapZoomOut")
              }), (0, Ow.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: ls.feedback
              })]
            })
          }), (0, Ow.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Hs.progress && (0, Ow.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, Ow.jsx)("span", {
                children: Hs.progress
              }), (0, Ow.jsx)(Zw, {
                percent: Hs.percent,
                label: Hs.progress
              })]
            }), Hs.noLandmarks && (0, Ow.jsx)("span", {
              children: Fs("skyblockGame:mapNoLandmarks")
            }), Hs.canTravel && (0, Ow.jsx)("span", {
              className: "SkyblockMapHint",
              children: Fs("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function uw(ss) {
      let {
        view: Qs,
        controller: fs,
        navigation: Ts
      } = ss;
      const {
        t: ws
      } = (0, aw.D)(), {
        isTouchScreen: Ds
      } = (0, Kw.o)(["isTouchScreen"]);
      return (0, Ow.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": ws("skyblockGame:mapLocal"),
        children: [Ds && (0, Ow.jsx)(Cw.h, {
          className: "SkyblockMinimapOpen",
          onClick: fs.showLocal,
          children: ws("skyblockGame:map")
        }), (0, Ow.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Qs.colour
          },
          children: [(0, Ow.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Ts.display.mountTerrain,
            style: {
              width: Qs.width,
              height: Qs.height
            },
            children: [(0, Ow.jsx)(Gw, {
              imageKey: Qs.imageKey,
              fallbackImageKey: Qs.fallbackImageKey,
              geometryKey: Qs.geometryKey,
              alt: Qs.label
            }), (0, Ow.jsx)(Lw, {
              mount: Ts.display.mountMinimapSearchArea
            }), Qs.markers.map((ss => (0, Ow.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ss.position[0]}%`,
                top: `${ss.position[1]}%`,
                color: ss.colour
              },
              title: ss.name,
              children: (0, Ow.jsx)(Mw.c, {
                icon: ss.icon
              })
            }, ss.id)))]
          }), (0, Ow.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: ws("skyblockGame:mapYouAreHere"),
            children: (0, Ow.jsx)(Mw.c, {
              icon: "player"
            })
          })]
        }), (0, Ow.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Qs.caption
        })]
      })
    }

    function Iw(ss) {
      let {
        controller: Qs
      } = ss;
      return (0, Ow.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Qs.display.mountCompass,
        children: [(0, Ow.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, Ow.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, Ow.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function pw(ss) {
      let {
        controller: Qs,
        surface: fs
      } = ss;
      const {
        t: Ts
      } = (0, aw.D)(), ws = (0, Bw.i)(VQ, Qs.getSnapshot()), Ds = hw();
      return ws.enabled ? (0, Ow.jsxs)(Ow.Fragment, {
        children: ["hud" === fs && (0, Ow.jsx)(lw.f, {
          placement: "statBars",
          children: ws.hud && (0, Ow.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": ws.hud.colour
            },
            children: [(0, Ow.jsx)(Zw, {
              percent: ws.hud.skill.percent,
              label: ws.hud.skill.xp,
              levelUpToken: ws.hud.levelUpToken,
              colour: ws.hud.colour
            }), (0, Ow.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, Ow.jsxs)("span", {
                children: [ws.hud.skill.label, " \xb7 ", ws.hud.skill.level]
              }), (0, Ow.jsx)("span", {
                children: ws.hud.gain
              })]
            })]
          })
        }), "hud" === fs && (0, Ow.jsx)(lw.f, {
          children: ws.hud && (0, Ow.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, Ow.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, Ow.jsx)("strong", {
                children: ws.hud.skill.label
              }), (0, Ow.jsx)("span", {
                children: ws.hud.gain
              })]
            }), (0, Ow.jsx)(Zw, {
              percent: ws.hud.skill.percent,
              label: ws.hud.skill.xp,
              levelUpToken: ws.hud.levelUpToken,
              colour: ws.hud.colour
            }), (0, Ow.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, Ow.jsx)("span", {
                children: ws.hud.skill.level
              }), (0, Ow.jsx)("span", {
                children: ws.hud.skill.xp
              })]
            })]
          })
        }), "menu" === fs && (0, Ow.jsx)(jw.d, {
          show: ws.open,
          close: Qs.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Ow.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Ds,
            onKeyDown: kw,
            children: [(0, Ow.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Ow.jsxs)("div", {
                children: [(0, Ow.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Ts("skyblockGame:skills")
                }), (0, Ow.jsx)("p", {
                  children: Ts("skyblockGame:skillsIntro")
                })]
              }), (0, Ow.jsx)(Cw.l, {
                padIgnore: !0,
                onClick: Qs.dismiss
              })]
            }), (0, Ow.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, Ow.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: ws.skills.map((ss => (0, Ow.jsxs)(Cw.h, {
                  className: Dw()("SkyblockSkillCard", {
                    Selected: ss.selected
                  }),
                  ariaPressed: ss.selected,
                  onClick: () => {
                    Qs.select(ss.id)
                  },
                  children: [(0, Ow.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, Ow.jsx)(vw.e, {
                      itemName: ss.icon,
                      amount: 0
                    })
                  }), (0, Ow.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, Ow.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, Ow.jsx)("strong", {
                        children: ss.label
                      }), (0, Ow.jsx)("span", {
                        children: ss.level
                      })]
                    }), (0, Ow.jsx)(Zw, {
                      percent: ss.percent,
                      label: `${ss.label}: ${ss.xp}`
                    }), (0, Ow.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ss.xp
                    })]
                  })]
                }, ss.id)))
              }), ws.detail && (0, Ow.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, Ow.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, Ow.jsx)(vw.e, {
                    itemName: ws.detail.icon,
                    amount: 0
                  })
                }), (0, Ow.jsx)("h3", {
                  children: ws.detail.label
                }), (0, Ow.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: ws.detail.level
                }), (0, Ow.jsx)("p", {
                  children: ws.detail.description
                }), (0, Ow.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, Ow.jsx)("strong", {
                    children: Ts("skyblockGame:currentBenefit")
                  }), (0, Ow.jsx)("span", {
                    children: ws.detail.benefit
                  })]
                }), (0, Ow.jsx)(Zw, {
                  percent: ws.detail.percent,
                  label: ws.detail.xp
                }), (0, Ow.jsx)("p", {
                  children: ws.detail.xp
                }), (0, Ow.jsx)("h4", {
                  children: Ts("skyblockGame:earnXp")
                }), (0, Ow.jsx)("ul", {
                  children: ws.detail.sources.map((ss => (0, Ow.jsx)("li", {
                    children: ss
                  }, ss)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var xw = fs(1531),
      qw = fs(5967),
      mw = fs(340);

    function iw(ss) {
      let {
        item: Qs
      } = ss;
      return (0, Ow.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, Ow.jsx)(vw.e, {
          itemName: Qs,
          amount: 0
        })
      })
    }

    function Vw(ss) {
      let {
        name: Qs,
        percent: fs,
        progress: Ts
      } = ss;
      return (0, Ow.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, Ow.jsx)(Zw, {
          percent: fs,
          label: `${(0,mw.Kb)(Qs)}: ${Ts}`
        }), (0, Ow.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Ts
        })]
      })
    }

    function Ew(ss) {
      let {
        subquests: Qs,
        showDescriptions: fs = !1
      } = ss;
      return (0, Ow.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Qs.map((ss => {
          const Qs = fs && "completed" === ss.status,
            Ts = (0, Ow.jsxs)("li", {
              className: Dw()("SkyblockQuestStep", ss.status, {
                JustFinished: ss.justFinished,
                JustUnlocked: ss.justUnlocked
              }),
              tabIndex: Qs ? 0 : void 0,
              children: [null !== ss.iconItem && (0, Ow.jsx)(iw, {
                item: ss.iconItem
              }), null === ss.iconItem && (0, Ow.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ss.status ? "\u2713" : "skipped" === ss.status ? "\u2212" : "\u25cb"
              }), (0, Ow.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, Ow.jsx)("strong", {
                  children: (0, Ow.jsx)(qw.d, {
                    text: ss.name
                  })
                }), fs && !Qs && (0, Ow.jsx)("span", {
                  children: (0, Ow.jsx)(qw.d, {
                    text: ss.description
                  })
                }), null !== ss.barPercent && (0, Ow.jsx)(Vw, {
                  name: ss.name,
                  percent: ss.barPercent,
                  progress: ss.progress
                }), null === ss.barPercent && !Qs && (0, Ow.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ss.statusLabel
                })]
              })]
            }, ss.id);
          return Qs ? (0, Ow.jsx)(xw.h, {
            delayShow: 200,
            tooltipInner: (0, Ow.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, Ow.jsx)("span", {
                children: (0, Ow.jsx)(qw.d, {
                  text: ss.description
                })
              }), (0, Ow.jsx)("strong", {
                children: ss.statusLabel
              })]
            }),
            children: Ts
          }, ss.id) : Ts
        }))
      })
    }

    function zw(ss) {
      let {
        quest: Qs,
        select: fs
      } = ss;
      const {
        t: Ts
      } = (0, aw.D)(), ws = Qs.focusStep;
      return (0, Ow.jsxs)(Cw.h, {
        className: Dw()("SkyblockQuestCard", {
          Selected: Qs.selected,
          Tracked: Qs.tracked
        }),
        onClick: () => {
          fs(Qs.id)
        },
        children: [(0, Ow.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, Ow.jsx)("strong", {
            children: (0, Ow.jsx)(qw.d, {
              text: Qs.name
            })
          }), Qs.tracked && (0, Ow.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Ts("skyblockGame:currentQuest")
          })]
        }), ws && (0, Ow.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== ws.iconItem && (0, Ow.jsx)(iw, {
            item: ws.iconItem
          }), (0, Ow.jsx)(Vw, {
            name: ws.name,
            percent: ws.barPercent,
            progress: ws.progress
          })]
        }), (0, Ow.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Qs.progress
        })]
      })
    }

    function Yw(ss) {
      let {
        controller: Qs,
        surface: fs
      } = ss;
      const Ts = (0, Bw.i)(gQ, Qs.getSnapshot()),
        {
          t: ws
        } = (0, aw.D)(),
        Ds = hw();
      return Ts.enabled ? (0, Ow.jsxs)(Ow.Fragment, {
        children: ["hud" === fs && (0, Ow.jsx)(Ow.Fragment, {
          children: Ts.tracked && (0, Ow.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: YQ,
            children: (0, Ow.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Ts.trackedStepPulse > 0 && (0, Ow.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Ts.trackedStepPulse), (0, Ow.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: ws("skyblockGame:currentQuest")
              }), (0, Ow.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, Ow.jsx)("strong", {
                  children: (0, Ow.jsx)(qw.d, {
                    text: Ts.tracked.name
                  })
                }), null !== Ts.tracked.clock && (0, Ow.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Ts.tracked.clock
                })]
              }), (0, Ow.jsx)(Ew, {
                subquests: Ts.tracked.subquests
              })]
            })
          })
        }), "menu" === fs && (0, Ow.jsx)(jw.d, {
          show: Ts.open,
          close: Qs.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, Ow.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Ds,
            onKeyDown: kw,
            children: [(0, Ow.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, Ow.jsx)("div", {
                children: (0, Ow.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: ws("skyblockGame:quests")
                })
              }), (0, Ow.jsx)(Cw.l, {
                padIgnore: !0,
                onClick: Qs.dismiss
              })]
            }), (0, Ow.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, Ow.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, Ow.jsx)("h3", {
                  children: ws("skyblockGame:current")
                }), 0 === Ts.active.length && (0, Ow.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: ws("skyblockGame:noActiveQuests")
                }), Ts.active.map((ss => (0, Ow.jsx)(zw, {
                  quest: ss,
                  select: Qs.select
                }, ss.id))), (0, Ow.jsx)("h3", {
                  children: (0, Ow.jsxs)("button", {
                    type: "button",
                    className: Dw()("SkyblockQuestSectionToggle", {
                      Expanded: Ts.completedExpanded
                    }),
                    "aria-expanded": Ts.completedExpanded,
                    onClick: Qs.toggleCompleted,
                    children: [(0, Ow.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), ws("skyblockGame:completed"), (0, Ow.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Ts.completed.length
                    })]
                  })
                }), Ts.completedExpanded && 0 === Ts.completed.length && (0, Ow.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: ws("skyblockGame:noCompletedQuests")
                }), Ts.completedExpanded && Ts.completed.map((ss => (0, Ow.jsx)(zw, {
                  quest: ss,
                  select: Qs.select
                }, ss.id)))]
              }), Ts.detail && (0, Ow.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Ts.detail.completed && (0, Ow.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: ws("skyblockGame:completedQuest")
                }), (0, Ow.jsx)("h3", {
                  children: (0, Ow.jsx)(qw.d, {
                    text: Ts.detail.name
                  })
                }), (0, Ow.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, Ow.jsx)(qw.d, {
                    text: Ts.detail.description
                  })
                }), (0, Ow.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Ts.detail.progress, null !== Ts.detail.clock && (0, Ow.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Ts.detail.clock
                  })]
                }), (0, Ow.jsx)(Ew, {
                  subquests: Ts.detail.subquests,
                  showDescriptions: !0
                }), Ts.detail.tracked && (0, Ow.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Ts.detail.trackLabel
                }), !Ts.detail.completed && !Ts.detail.tracked && (0, Ow.jsx)(Cw.o, {
                  onClick: Qs.trackSelected,
                  disabled: !Ts.detail.canTrack,
                  children: Ts.detail.trackLabel
                }), Ts.detail.canViewDialogue && (0, Ow.jsx)(Cw.h, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Qs.viewDialogue,
                  children: ws("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var gw = fs(1500),
      bw = fs(3847);

    function Ww(ss, Qs, fs, Ts, ws) {
      const Ds = ss => "linear" === ws ? ss : {
          LD: ws,
          point: ss
        },
        Ks = {};
      for (const [ls, Fs] of Ts)
        for (const [Qs, fs] of Object.entries(ss(ls, Fs, Ds))) Ks[Qs] ??= {
          timeline: []
        }, Ks[Qs].timeline.push(fs);
      return {
        jD: Qs,
        loop: fs,
        kD: Ks
      }
    }
    const Xw = .547,
      Rw = .022,
      Pw = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      ow = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function Sw(ss, Qs, fs) {
      const {
        drop: Ts = 0,
        shift: ws = 0,
        torso: Ds = 0,
        nod: Ks = 0,
        tilt: ls = 0,
        legs: Fs = [0, 0],
        arms: vs = 0,
        spread: Us = 0
      } = Qs, Hs = Xw * Math.cos(Ds) - Rw * Math.sin(Ds), as = Xw * Math.sin(Ds) + Rw * Math.cos(Ds), Bs = fs([0, -Ts, ws]);
      return {
        LowerBody: {
          timeFraction: ss,
          position: Bs,
          rotation: fs([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ss,
          position: Bs,
          rotation: fs([Ds, 0, ls])
        },
        HeadMesh: {
          timeFraction: ss,
          position: fs([0, Hs - Xw - Ts, as - Rw + ws]),
          rotation: fs([Ds + Ks, 0, ls])
        },
        LegLeftMesh: {
          timeFraction: ss,
          rotation: fs([Fs[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ss,
          rotation: fs([Fs[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: fs([vs, 0, Us])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: fs([vs, 0, -Us])
        }
      }
    }

    function sD(ss, Qs, fs) {
      return Ww(Sw, ss, Qs, fs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function QD(ss) {
      return "number" === typeof ss ? [ss, ss] : ss
    }

    function fD(ss, Qs, fs) {
      const {
        rise: Ts = 0,
        shift: ws = 0,
        torso: Ds = 0,
        twist: Ks = 0,
        tilt: ls = 0,
        nod: Fs = 0,
        cock: vs = 0,
        arms: Us = 0,
        spread: Hs = 0
      } = Qs, [as, Bs] = QD(Us), [Os, As] = QD(Hs);
      return {
        TorsoNode: {
          timeFraction: ss,
          position: fs([0, Ts, ws]),
          rotation: fs([Ds, Ks, ls])
        },
        HeadMesh: {
          timeFraction: ss,
          rotation: fs([Fs, 0, vs])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: fs([as, 0, Os])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: fs([Bs, 0, -As])
        }
      }
    }
    const TD = [1.0625, -1, 0];

    function wD(ss) {
      return "number" === typeof ss ? [ss, ss] : ss
    }

    function DD(ss, Qs, fs) {
      const {
        drop: Ts = 0,
        shift: ws = 0,
        torso: Ds = 0,
        tilt: Ks = 0,
        nod: ls = 0,
        cock: Fs = 0,
        legs: vs = [0, 0],
        arms: Us = 0,
        spread: Hs = 0
      } = Qs, [as, Bs] = wD(Us), [Os, As] = wD(Hs), Ms = -Ds, ys = -Ks, [es, ns, Ns] = function(ss, Qs) {
        const [fs, Ts, ws] = [-TD[0], TD[1], -TD[2]], Ds = fs * Math.cos(Qs) - Ts * Math.sin(Qs), Ks = fs * Math.sin(Qs) + Ts * Math.cos(Qs);
        return [Ds - fs, -(Ks * Math.cos(ss) - ws * Math.sin(ss) - Ts), Ks * Math.sin(ss) + ws * Math.cos(ss) - ws]
      }(Ms, ys), cs = fs([0, -Ts, ws]);
      return {
        TorsoNode: {
          timeFraction: ss,
          position: fs([es, ns - Ts, Ns + ws]),
          rotation: fs([Ms, 0, ys])
        },
        HeadMesh: {
          timeFraction: ss,
          rotation: fs([-ls, 0, -Fs])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: fs([-as, 0, -Os])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: fs([-Bs, 0, As])
        },
        LegLeftMesh: {
          timeFraction: ss,
          position: cs,
          rotation: fs([-vs[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ss,
          position: cs,
          rotation: fs([-vs[1], 0, 0])
        }
      }
    }
    var KD = fs(39115),
      lD = fs(40483),
      FD = fs(40713);

    function vD(ss, Qs, fs) {
      var Ts, ws;
      const Ds = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ss + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ss) * fs
        },
        [Ks, ls] = null !== (Ts = ss.legs) && void 0 !== Ts ? Ts : [0, 0],
        [Fs, vs] = null !== (ws = Qs.legs) && void 0 !== ws ? ws : [0, 0];
      return {
        drop: Ds(ss.drop, Qs.drop),
        shift: Ds(ss.shift, Qs.shift),
        torso: Ds(ss.torso, Qs.torso),
        nod: Ds(ss.nod, Qs.nod),
        tilt: Ds(ss.tilt, Qs.tilt),
        legs: [Ds(Ks, Fs), Ds(ls, vs)],
        arms: Ds(ss.arms, Qs.arms),
        spread: Ds(ss.spread, Qs.spread)
      }
    }
    const UD = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      HD = sD(4400, !0, [
        [0, UD],
        [.16, {
          ...UD,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, UD],
        [.44, {
          ...UD,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, vD(UD, Pw, .7)],
        [.66, vD(UD, Pw, .78)],
        [.74, vD(UD, ow, .65)],
        [.86, {
          ...UD,
          drop: .14
        }],
        [1, UD]
      ], "catmull-rom-spline"),
      aD = {
        ...UD,
        drop: .14,
        torso: .3,
        spread: .4
      },
      BD = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      OD = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      AD = {
        caveGolem: HD,
        magmaGolem: sD(3600, !0, [
          [0, aD],
          [.12, {
            ...aD,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...aD,
            tilt: -.08
          }],
          [.4, {
            ...aD,
            tilt: .06,
            drop: .11
          }],
          [.52, vD(aD, Pw, .9)],
          [.62, vD(aD, ow, .8)],
          [.7, vD(aD, ow, .45)],
          [.78, vD(aD, ow, .85)],
          [.9, {
            ...aD,
            drop: .17
          }],
          [1, aD]
        ], "catmull-rom-spline"),
        frostWraith: function(ss, Qs, fs) {
          return Ww(fD, ss, Qs, fs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, BD],
          [.14, {
            ...BD,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...BD,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...BD,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...BD,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...BD,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...BD,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...BD,
            rise: .16,
            tilt: -.04
          }],
          [1, BD]
        ], "catmull-rom-spline"),
        tikiTerror: function(ss, Qs, fs) {
          return Ww(DD, ss, Qs, fs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, OD],
          [.16, {
            ...OD,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, OD],
          [.44, {
            ...OD,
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
            ...OD,
            drop: .1
          }],
          [1, OD]
        ], "catmull-rom-spline")
      },
      MD = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      yD = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      eD = Object.fromEntries(Object.entries(AD).map((ss => {
        let [Qs, fs] = ss;
        return [Qs, (0, FD.d)((0, KD.f)(fs), Qs)]
      })));

    function nD(ss) {
      const Qs = function(ss) {
        var Qs;
        const fs = (0, lD.b)(ss).poseRig;
        return null !== (Qs = yD[ss]) && void 0 !== Qs ? Qs : void 0 === fs ? null : MD[fs]
      }(ss);
      return null === Qs ? null : eD[Qs]
    }

    function ND(ss) {
      return {
        "--difficulty-colour": ss
      }
    }
    const cD = (0, Cs.lazy)((() => (0, bw.e)(fs.e(233).then((() => fs(54370))), (ss => ss.MobPreview))));

    function GD(ss) {
      var Qs, fs, Ts;
      let {
        picker: ws,
        controller: Ds
      } = ss;
      const {
        t: Ks
      } = (0, aw.D)(), ls = hw(), {
        page: Fs
      } = ws;
      return (0, Ow.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: ls,
        onKeyDown: ss => {
          "ArrowLeft" === ss.key ? (ss.preventDefault(), ss.stopPropagation(), Ds.previous()) : "ArrowRight" === ss.key ? (ss.preventDefault(), ss.stopPropagation(), Ds.next()) : kw(ss)
        },
        style: ND(Fs.colour),
        children: [(0, Ow.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, Ow.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: ws.dungeonName
          }), (0, Ow.jsx)(Cw.l, {
            padIgnore: !0,
            onClick: Ds.dismiss
          })]
        }), (0, Ow.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, Ow.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, Ow.jsx)(Cw.h, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !ws.canPrevious,
              onClick: Ds.previous,
              children: (0, Ow.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Ow.jsx)(gw.e, {
                  name: "angle-up"
                })
              })
            }), (0, Ow.jsxs)("div", {
              className: Dw()("SkyblockBossPickerBoss", {
                Locked: !Fs.unlocked
              }),
              children: [null !== Fs.bossMobType && (0, Ow.jsx)(Cs.Suspense, {
                fallback: (0, Ow.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, Ow.jsx)(cD, {
                  className: "SkyblockBossPickerModel",
                  mobType: Fs.bossMobType,
                  variation: Fs.bossMobVariation,
                  animation: null !== (Qs = nD(Fs.bossMobType)) && void 0 !== Qs ? Qs : void 0
                })
              }), null === Fs.bossMobType && (0, Ow.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, Ow.jsx)(Cw.h, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !ws.canNext,
              onClick: Ds.next,
              children: (0, Ow.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, Ow.jsx)(gw.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, Ow.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Fs.beaten && (0, Ow.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Fs.label]
            }), (0, Ow.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (fs = Fs.bossName) && void 0 !== fs ? fs : "???"
            }), (0, Ow.jsxs)("span", {
              className: Dw()("SkyblockBossPickerRecord", {
                Locked: null !== Fs.lockedHint
              }),
              children: [null !== Fs.lockedHintHighlight && (0, Ow.jsxs)(Ow.Fragment, {
                children: [Fs.lockedHintHighlight.before, (0, Ow.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: ND(Fs.lockedHintHighlight.colour),
                  children: [null !== Fs.lockedHintHighlight.icon && (0, Ow.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, Ow.jsx)(vw.e, {
                      itemName: Fs.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Fs.lockedHintHighlight.name]
                }), Fs.lockedHintHighlight.after]
              }), null === Fs.lockedHintHighlight && (null !== (Ts = Fs.lockedHint) && void 0 !== Ts ? Ts : Fs.summary)]
            })]
          }), (0, Ow.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: ws.pages.map((ss => (0, Ow.jsx)("span", {
              className: Dw()("SkyblockBossPickerDot", {
                Current: ss.current,
                Locked: !ss.unlocked
              }),
              style: ND(ss.colour)
            }, ss.difficulty)))
          }), (0, Ow.jsx)(Cw.v, {
            className: "SkyblockBossPickerFight",
            disabled: !Fs.unlocked,
            onClick: Ds.enter,
            children: Ks("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function jD(ss) {
      let {
        dungeon: Qs,
        select: fs
      } = ss;
      return (0, Ow.jsxs)(Cw.h, {
        className: Dw()("SkyblockDungeonCard", {
          Selected: Qs.selected
        }),
        onClick: () => {
          fs(Qs.id)
        },
        children: [(0, Ow.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, Ow.jsx)("strong", {
            children: Qs.name
          }), (0, Ow.jsx)("span", {
            children: Qs.beatenSummary
          })]
        }), (0, Ow.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Qs.difficulties.map((ss => (0, Ow.jsxs)("span", {
            className: Dw()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ss.beaten
            }),
            style: ND(ss.colour),
            title: ss.summary,
            children: [ss.beaten && (0, Ow.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ss.label]
          }, ss.difficulty)))
        })]
      })
    }

    function CD(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(RQ, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, aw.D)(),
        ws = hw();
      return fs.enabled ? (0, Ow.jsxs)(jw.d, {
        show: fs.open,
        close: Qs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [fs.picker && (0, Ow.jsx)(GD, {
          picker: fs.picker,
          controller: Qs
        }), !fs.picker && (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: ws,
          onKeyDown: kw,
          children: [(0, Ow.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Ts("skyblockGame:dungeons")
              }), (0, Ow.jsx)("p", {
                children: Ts("skyblockGame:dungeonsIntro")
              })]
            }), (0, Ow.jsx)(Cw.l, {
              padIgnore: !0,
              onClick: Qs.dismiss
            })]
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, Ow.jsx)("div", {
              className: "SkyblockDungeonList",
              children: fs.dungeons.map((ss => (0, Ow.jsx)(jD, {
                dungeon: ss,
                select: Qs.select
              }, ss.id)))
            }), fs.detail && (0, Ow.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, Ow.jsx)("h3", {
                children: fs.detail.name
              }), (0, Ow.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: fs.detail.difficulties.map((ss => (0, Ow.jsxs)("li", {
                  className: Dw()("SkyblockDungeonRecord", {
                    Beaten: ss.beaten
                  }),
                  children: [(0, Ow.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: ND(ss.colour),
                    children: [ss.beaten && (0, Ow.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ss.label]
                  }), (0, Ow.jsx)("span", {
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

    function kD(ss) {
      let {
        collection: Qs,
        select: fs
      } = ss;
      return (0, Ow.jsxs)(Cw.h, {
        className: Dw()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Qs.selected,
          Locked: Qs.locked
        }),
        ariaPressed: Qs.selected,
        onClick: () => {
          fs(Qs.id)
        },
        children: [(0, Ow.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, Ow.jsx)(vw.e, {
            itemName: Qs.icon,
            amount: 0
          })
        }), (0, Ow.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, Ow.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, Ow.jsx)("strong", {
              children: Qs.name
            }), (0, Ow.jsx)("span", {
              children: Qs.tier
            })]
          }), (0, Ow.jsx)(Zw, {
            percent: Qs.percent,
            label: `${Qs.name}: ${Qs.progress}`
          }), (0, Ow.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Qs.progress
          })]
        })]
      })
    }

    function hD(ss) {
      let {
        collection: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)();
      return (0, Ow.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, Ow.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, Ow.jsx)(vw.e, {
            itemName: Qs.icon,
            amount: 0
          })
        }), (0, Ow.jsx)("h3", {
          children: Qs.name
        }), (0, Ow.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Qs.tier
        }), (0, Ow.jsx)("p", {
          children: Qs.locked ? fs("skyblockGame:collectionLocked") : Qs.count
        }), null !== Qs.nextReward && (0, Ow.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, Ow.jsx)("strong", {
            children: fs("skyblockGame:collectionNextReward")
          }), (0, Ow.jsx)("span", {
            children: Qs.nextReward
          })]
        }), (0, Ow.jsx)(Zw, {
          percent: Qs.percent,
          label: Qs.progress
        }), (0, Ow.jsx)("p", {
          children: Qs.progress
        })]
      })
    }

    function ZD(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(yf, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, aw.D)(),
        ws = hw();
      return fs.enabled ? (0, Ow.jsx)(jw.d, {
        show: fs.open,
        close: Qs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: ws,
          onKeyDown: kw,
          children: [(0, Ow.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Ts("skyblockGame:collections")
              }), (0, Ow.jsxs)("p", {
                children: [Ts("skyblockGame:collectionsIntro"), " ", fs.tiersUnlocked]
              })]
            }), (0, Ow.jsx)(Cw.l, {
              padIgnore: !0,
              onClick: Qs.dismiss
            })]
          }), (0, Ow.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: fs.categories.map((ss => (0, Ow.jsxs)(Cw.h, {
              className: Dw()("SkyblockCollectionCategory", {
                Selected: ss.selected
              }),
              ariaPressed: ss.selected,
              padTabSelected: ss.selected,
              onClick: () => {
                Qs.selectCategory(ss.id)
              },
              children: [(0, Ow.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, Ow.jsx)(vw.e, {
                  itemName: ss.icon,
                  amount: 0
                })
              }), (0, Ow.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, Ow.jsx)("strong", {
                  children: ss.label
                }), (0, Ow.jsx)("span", {
                  children: ss.tiers
                })]
              })]
            }, ss.id)))
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, Ow.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: fs.collections.map((ss => (0, Ow.jsx)(kD, {
                collection: ss,
                select: Qs.select
              }, ss.id)))
            }), fs.detail && (0, Ow.jsx)(hD, {
              collection: fs.detail
            })]
          })]
        })
      }) : null
    }
    const LD = ["completed", "active", "available", "locked"],
      dD = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function tD(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(tf, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, aw.D)(),
        ws = hw();
      return fs.enabled ? (0, Ow.jsx)(jw.d, {
        show: fs.open,
        close: Qs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: ws,
          onKeyDown: kw,
          children: [(0, Ow.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Ts("skyblockDevQuests:title")
              }), (0, Ow.jsx)("p", {
                children: Ts("skyblockDevQuests:intro")
              })]
            }), (0, Ow.jsx)(Cw.l, {
              onClick: Qs.dismiss
            })]
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [LD.map((ss => (0, Ow.jsx)("span", {
              className: Dw()("SkyblockQuestGraphLegendState", ss),
              children: Ts(`skyblockDevQuests:state_${ss}`)
            }, ss))), dD.map((ss => (0, Ow.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, Ow.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, Ow.jsx)("line", {
                  className: Dw()("SkyblockQuestGraphEdge", ss),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Ts(`skyblockDevQuests:edge_${ss}`)]
            }, ss)))]
          }), (0, Ow.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, Ow.jsxs)("div", {
              className: Dw()("SkyblockQuestGraphCanvas", {
                Planning: fs.planning
              }),
              style: {
                width: fs.width,
                height: fs.height
              },
              children: [(0, Ow.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: fs.width,
                height: fs.height,
                "aria-hidden": "true",
                children: [(0, Ow.jsx)("defs", {
                  children: (0, Ow.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, Ow.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), fs.edges.map((ss => (0, Ow.jsx)("path", {
                  className: Dw()("SkyblockQuestGraphEdge", ss.kind, {
                    InPlan: ss.inPlan
                  }),
                  d: ss.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ss.key)))]
              }), fs.nodes.map((ss => (0, Ow.jsxs)("button", {
                type: "button",
                className: Dw()("SkyblockQuestGraphNode", ss.state, {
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
                  Qs.hover(ss.id)
                },
                onMouseLeave: () => {
                  Qs.hover(null)
                },
                onFocus: () => {
                  Qs.hover(ss.id)
                },
                onBlur: () => {
                  Qs.hover(null)
                },
                onClick: () => {
                  Qs.jump(ss.id)
                },
                children: [(0, Ow.jsx)("strong", {
                  children: ss.name
                }), (0, Ow.jsx)("span", {
                  children: ss.detail
                })]
              }, ss.id)))]
            })
          })]
        })
      }) : null
    }
    const JD = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      rD = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${gf}ms`,
        "--forge-duration": "2150ms"
      },
      uD = Array.from({
        length: 18
      }, ((ss, Qs) => ({
        "--ember-left": `${(4+92*(.618034*Qs%1)).toFixed(1)}%`,
        "--ember-size": 3 + Qs % 3 * 2 + "px",
        "--ember-drift": 14 * (Qs % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Qs%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Qs%8).toFixed(2)}s`
      })));

    function ID(ss) {
      if (ss.style.removeProperty("--part-size"), null === ss.parentElement || "wrap" === getComputedStyle(ss.parentElement).flexWrap) return;
      const Qs = [...ss.children],
        fs = getComputedStyle(ss),
        Ts = parseFloat(fs.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        ws = (ss.clientHeight - parseFloat(fs.rowGap) * (Qs.length - 1)) / Qs.length,
        Ds = Qs.map((ss => {
          const Qs = getComputedStyle(ss),
            fs = ss.querySelector("h3"),
            Ds = ss.querySelector(".SkyblockForgeParts");
          if (null === fs || null === Ds) return Ts;
          const Ks = ws - parseFloat(Qs.paddingTop) - parseFloat(Qs.paddingBottom) - fs.offsetHeight - parseFloat(getComputedStyle(fs).marginBottom),
            ls = parseFloat(getComputedStyle(Ds).columnGap),
            Fs = Ds.children.length;
          let vs = 0;
          for (let Ts = 1; Ts <= Fs; Ts++) {
            const ss = Math.ceil(Fs / Ts);
            vs = Math.max(vs, Math.min((Ds.clientWidth - ls * (Ts - 1)) / Ts, (Ks - ls * (ss - 1)) / ss))
          }
          return vs
        }));
      ss.style.setProperty("--part-size", `${Math.floor(Math.max(Ts,Math.min(...Ds)))}px`)
    }

    function pD(ss) {
      var Qs, fs, Ts, ws, Ds;
      let {
        controller: Ks
      } = ss;
      const ls = (0, Bw.i)(Sf, Ks.getSnapshot()),
        {
          t: Fs
        } = (0, aw.D)(),
        vs = hw(),
        Us = function() {
          const ss = (0, Cs.useRef)(null),
            Qs = (0, Cs.useRef)(null);
          return (0, Cs.useLayoutEffect)((() => {
            null !== ss.current && ID(ss.current)
          })), (0, Cs.useCallback)((fs => {
            var Ts;
            null === (Ts = Qs.current) || void 0 === Ts || Ts.disconnect(), Qs.current = null, ss.current = fs, null !== fs && (Qs.current = new ResizeObserver((() => {
              ID(fs)
            })), Qs.current.observe(fs))
          }), [])
        }(),
        as = function(ss) {
          const Qs = (0, Cs.useRef)(null);
          return (0, Cs.useLayoutEffect)((() => {
            const ss = Qs.current;
            if (null !== ss) {
              ss.style.removeProperty("font-size");
              for (let Qs = 1.7; Qs > 1.1 && ss.scrollWidth > ss.clientWidth; Qs -= .1) ss.style.fontSize = Qs - .1 + "rem"
            }
          }), [ss]), (0, Cs.useCallback)((ss => {
            Qs.current = ss
          }), [])
        }(null === (Qs = ls.preview) || void 0 === Qs ? void 0 : Qs.name),
        Bs = (0, Cs.useRef)(null),
        Os = (0, Cs.useRef)({}),
        As = ls.forging,
        Ms = null !== (fs = null === As || void 0 === As ? void 0 : As.preview.tier) && void 0 !== fs ? fs : 0,
        ys = null !== (Ts = null === As || void 0 === As ? void 0 : As.preview.named) && void 0 !== Ts && Ts,
        es = (0, Cs.useMemo)((() => {
          return null === As ? null : {
            flames: (ss = Ms, Qs = ys, Array.from({
              length: 26 + 6 * ss + (Qs ? 20 : 0)
            }, ((ss, Qs) => {
              const fs = Qs < 6,
                Ts = Math.random() * Math.PI * 2,
                ws = fs ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Ds = Math.cos(Ts) * ws,
                Ks = Math.sin(Ts) * ws - 2 - 3 * Math.random(),
                ls = Math.random(),
                [Fs, vs, Us] = fs ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : ls < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : ls < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [ls < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Fs,
                "--x0": `${(.15*Ds).toFixed(2)}rem`,
                "--y0": `${(.15*Ks).toFixed(2)}rem`,
                "--x": `${Ds.toFixed(2)}rem`,
                "--y": `${Ks.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${vs.toFixed(2)}rem`,
                "--duration": `${Math.round(Us)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: Xf(Ms, ys)
          };
          var ss, Qs
        }), [null === As || void 0 === As ? void 0 : As.id]);
      if (!ls.enabled) return null;
      const ns = ls.preview,
        Ns = ls.arriving,
        cs = null !== Ns && !Ns.sameSword,
        Gs = null !== ns && (0, Ow.jsx)(vw.e, {
          itemName: ns.baseSword,
          amount: 0,
          enchantmentTier: ns.enchantmentTier
        });
      return (0, Ow.jsx)(jw.d, {
        show: ls.open,
        close: Ks.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: vs,
          onKeyDown: kw,
          children: [(0, Ow.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: uD.map(((ss, Qs) => (0, Ow.jsx)("span", {
              style: ss
            }, Qs)))
          }), (0, Ow.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Fs("skyblockGame:forgeTitle")
              }), (0, Ow.jsx)("p", {
                children: Fs("skyblockGame:forgeIntro")
              })]
            }), (0, Ow.jsx)(Cw.l, {
              onClick: Ks.dismiss
            })]
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, Ow.jsx)("div", {
              ref: Us,
              className: Dw()("SkyblockForgeSlots", {
                Locked: null !== As
              }),
              children: ls.slots.map((ss => (0, Ow.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, Ow.jsx)("h3", {
                  children: ss.label
                }), (0, Ow.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ss.parts.map((Qs => (0, Ow.jsx)("button", {
                    type: "button",
                    className: Dw()("SkyblockForgePart", {
                      Selected: Qs.selected,
                      Missing: Qs.placeholder
                    }),
                    disabled: Qs.placeholder,
                    title: Qs.placeholder ? Fs("skyblockGame:forgePickParts") : Qs.itemName,
                    "aria-pressed": Qs.selected,
                    onClick: () => {
                      Ks.select(ss.kind, Qs.material)
                    },
                    children: (0, Ow.jsx)(vw.e, {
                      itemName: Qs.itemName,
                      amount: Qs.owned
                    })
                  }, Qs.material)))
                })]
              }, ss.kind)))
            }), (0, Ow.jsxs)("div", {
              className: Dw()("SkyblockForgeAnvil", {
                Named: null === ns || void 0 === ns ? void 0 : ns.named
              }),
              style: {
                "--tier": null === ns ? "transparent" : Hs.yb[ns.enchantmentTier]
              },
              children: [(0, Ow.jsxs)("div", {
                className: Dw()("SkyblockForgeAltar", {
                  Forging: null !== As
                }),
                style: null === As ? void 0 : rD,
                children: [(0, Ow.jsxs)("div", {
                  className: Dw()("SkyblockForgeMount", {
                    Arrive: null !== Ns
                  }),
                  children: [null === ns && (0, Ow.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, Ow.jsx)(vw.e, {
                      itemName: ls.unformedSword,
                      amount: 0
                    })
                  }), null !== ns && (0, Ow.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== ns && null === As && (0, Ow.jsx)("div", {
                    ref: Bs,
                    className: "SkyblockForgeFloat",
                    children: (0, Ow.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Gs
                    })
                  }), null !== ns && (0, Ow.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Wf.map(((ss, Qs) => (0, Ow.jsx)("span", {
                      className: Dw()({
                        Rune: "" !== ss.rune
                      }),
                      style: ss.style,
                      children: ss.rune
                    }, Qs)))
                  }), null !== As && null !== es && (0, Ow.jsxs)(Ow.Fragment, {
                    children: [(0, Ow.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, Ow.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: es.flames.map(((ss, Qs) => (0, Ow.jsx)("span", {
                        style: ss
                      }, Qs)))
                    }), (0, Ow.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Os.current,
                      children: (0, Ow.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Gs
                      })
                    }), (0, Ow.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, Ow.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Ms >= 4 || ys) && (0, Ow.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, Ow.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: es.sparks.map(((ss, Qs) => (0, Ow.jsx)("span", {
                        style: ss
                      }, Qs)))
                    }), (0, Ow.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, Ow.jsx)("p", {
                  className: Dw()("SkyblockForgeStatus", null === (ws = ls.status) || void 0 === ws ? void 0 : ws.tone),
                  children: null === (Ds = ls.status) || void 0 === Ds ? void 0 : Ds.text
                })]
              }), null === ns && (0, Ow.jsx)("p", {
                className: Dw()("SkyblockForgeName Waiting", {
                  ArriveText: cs
                }),
                children: Fs(ls.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== ns && (0, Ow.jsx)("h3", {
                ref: as,
                className: Dw()("SkyblockForgeName", {
                  ArriveText: cs
                }),
                title: ns.name,
                children: ns.name
              }), (null === ns || void 0 === ns ? void 0 : ns.named) && (0, Ow.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Fs("skyblockGame:forgeSecret")
              }), (0, Ow.jsxs)(Cw.v, {
                className: "SkyblockForgeButton",
                disabled: !ls.canForge,
                title: null === ns ? void 0 : Fs("skyblockGame:forgeCoalOwned", {
                  owned: String(ls.coalOwned)
                }),
                onClick: () => {
                  Os.current = function(ss) {
                    const Qs = null === ss ? "none" : getComputedStyle(ss).transform,
                      fs = new DOMMatrixReadOnly("none" === Qs ? void 0 : Qs);
                    return {
                      "--settle-y": `${fs.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(fs.b,fs.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Bs.current), of(), Ks.forge(!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
                },
                children: [Fs("skyblockGame:forgeButton"), null !== ns && (0, Ow.jsxs)("span", {
                  className: Dw()("SkyblockForgeCost", {
                    Short: ns.coalShort
                  }),
                  children: [(0, Ow.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, Ow.jsx)(vw.e, {
                      itemName: pf.b,
                      amount: 0
                    })
                  }), ns.coalCost]
                })]
              })]
            }), (0, Ow.jsxs)("div", {
              className: Dw()("SkyblockForgeDetails", {
                Named: null === ns || void 0 === ns ? void 0 : ns.named
              }),
              children: [(0, Ow.jsx)("p", {
                className: Dw()("SkyblockForgeLore", {
                  ArriveText: cs
                }),
                title: null === ns || void 0 === ns ? void 0 : ns.lore,
                children: null === ns || void 0 === ns ? void 0 : ns.lore
              }), (0, Ow.jsxs)("dl", {
                className: Dw()("SkyblockForgeStats", {
                  ArriveText: cs
                }),
                children: [null === ns && JD.map((ss => (0, Ow.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, Ow.jsx)("dt", {
                    children: Fs(ss)
                  }), (0, Ow.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ss))), null === ns || void 0 === ns ? void 0 : ns.stats.map((ss => (0, Ow.jsxs)("div", {
                  className: Dw()("SkyblockForgeStat", {
                    Better: ss.better
                  }),
                  children: [(0, Ow.jsx)("dt", {
                    children: ss.label
                  }), (0, Ow.jsx)("dd", {
                    children: ss.value
                  })]
                }, ss.label)))]
              }), (0, Ow.jsx)("ul", {
                className: Dw()("SkyblockForgeEffects", {
                  ArriveText: cs
                }),
                children: null === ns || void 0 === ns ? void 0 : ns.effects.map((ss => (0, Ow.jsx)("li", {
                  children: ss
                }, ss)))
              })]
            })]
          })]
        })
      })
    }
    var xD = fs(40719);
    const qD = "Doom Rivet",
      mD = "Doom Crest",
      iD = {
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

    function VD(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(fT, Qs.getSnapshot()),
        Ts = hw();
      return fs.enabled ? (0, Ow.jsx)(xD.e, {
        keys: iD,
        open: fs.open,
        onDismiss: Qs.dismiss,
        wallet: [{
          itemName: qD,
          amount: fs.rivetsOwned
        }, {
          itemName: mD,
          amount: fs.crestsOwned
        }],
        deals: fs.deals.map((ss => ({
          ...ss,
          prices: [{
            itemName: qD,
            amount: ss.rivets,
            owned: fs.rivetsOwned
          }, {
            itemName: mD,
            amount: ss.crests,
            owned: fs.crestsOwned
          }].filter((ss => {
            let {
              amount: Qs
            } = ss;
            return Qs > 0
          }))
        }))),
        rotatesAtMs: fs.rotatesAtMs,
        status: fs.status,
        pending: fs.pending,
        boughtCount: fs.boughtCount,
        onBuy: Qs.buy,
        panelRef: Ts,
        onKeyDown: kw
      }) : null
    }

    function ED(ss) {
      let {
        phase: Qs,
        className: fs
      } = ss;
      return (0, Ow.jsx)("span", {
        className: Dw()("SkyblockMoon", `Moon-${Qs}`, fs),
        "aria-hidden": "true"
      })
    }

    function zD(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(DT, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, aw.D)();
      return fs.enabled ? (0, Ow.jsx)(lw.f, {
        placement: "statBars",
        children: (0, Ow.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Dw()("SkyblockPassageChip", fs.open && "Open"),
          "aria-label": Ts("skyblockGame:passageChipLabel", {
            phase: fs.phaseName
          }),
          title: Ts("skyblockGame:passageChipLabel", {
            phase: fs.phaseName
          }),
          onMouseDown: ss => {
            ss.preventDefault()
          },
          onClick: Qs.toggle,
          children: (0, Ow.jsx)(ED, {
            phase: fs.phase
          }, fs.phase)
        })
      }) : null
    }

    function YD(ss) {
      let {
        fish: Qs
      } = ss;
      return (0, Ow.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, Ow.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, Ow.jsx)(vw.e, {
            itemName: Qs.itemName,
            amount: 0
          })
        }), (0, Ow.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Qs.displayName
          }), (0, Ow.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Qs.where
          })]
        })]
      })
    }

    function gD(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(DT, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, aw.D)(),
        ws = hw();
      return fs.enabled ? (0, Ow.jsx)(jw.d, {
        show: fs.open,
        close: Qs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: ws,
          onKeyDown: kw,
          children: [(0, Ow.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, Ow.jsx)(ED, {
              phase: fs.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Ts("skyblockGame:passageTitle")
              }), (0, Ow.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: fs.phaseName
              })]
            }), (0, Ow.jsx)(Cw.l, {
              padIgnore: !0,
              onClick: Qs.dismiss
            })]
          }), (0, Ow.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Ts("skyblockGame:passageIntro")
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, Ow.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, Ow.jsx)("h3", {
                children: Ts("skyblockGame:passageVisiting")
              }), (0, Ow.jsx)("ul", {
                className: "SkyblockPassageList",
                children: fs.visitors.map((ss => (0, Ow.jsx)(YD, {
                  fish: ss
                }, ss.itemName)))
              })]
            }), (0, Ow.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== fs.resting && (0, Ow.jsxs)(Ow.Fragment, {
                children: [(0, Ow.jsx)("h3", {
                  children: Ts("skyblockGame:passageResting")
                }), (0, Ow.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, Ow.jsx)(YD, {
                    fish: fs.resting
                  })
                })]
              }), (0, Ow.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, Ow.jsx)(ED, {
                  phase: fs.nextPhase
                }), (0, Ow.jsx)("span", {
                  children: fs.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function bD() {
      return (0, Ow.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ss => (0, Ow.jsx)("i", {
          style: {
            "--sparkle-index": ss
          }
        }, ss)))
      })
    }

    function WD(ss) {
      var Qs;
      let {
        charm: fs,
        view: Ts,
        controller: ws
      } = ss;
      const {
        t: Ds
      } = (0, aw.D)(), Ks = Ts.shop, ls = (null === (Qs = Ts.sparkle) || void 0 === Qs ? void 0 : Qs.id) === fs.id;
      return (0, Ow.jsxs)("li", {
        className: Dw()("SkyblockLampLightCharm", fs.owned && "Owned", fs.socketed && "Socketed"),
        children: [ls && (0, Ow.jsx)(bD, {}, Ts.sparkle.count), (0, Ow.jsx)("h4", {
          children: fs.name
        }), (0, Ow.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: fs.effect
        }), (0, Ow.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: fs.lines.map((ss => (0, Ow.jsxs)("li", {
            className: Dw()("SkyblockLampLightOddsLine", "better" === ss.tone ? "Better" : "worse" === ss.tone ? "Worse" : "Same"),
            children: [(0, Ow.jsx)("span", {
              className: "Before",
              children: ss.before
            }), (0, Ow.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, Ow.jsx)("span", {
              className: "After",
              children: ss.after
            })]
          }, ss.label)))
        }), (0, Ow.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: fs.owned ? fs.socketed ? (0, Ow.jsxs)(Ow.Fragment, {
            children: [(0, Ow.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Ds("skyblockGame:lampLightSocketed")
            }), (0, Ow.jsx)(Cw.P, {
              disabled: !Ts.canCommand,
              ariaLabel: Ds("skyblockGame:lampLightRemoveLabel", {
                charm: fs.name
              }),
              onClick: () => {
                ws.socket(null)
              },
              children: Ds("skyblockGame:lampLightRemove")
            })]
          }) : (0, Ow.jsx)(Cw.h, {
            disabled: !Ts.canCommand || !Ks.heldRod,
            ariaLabel: Ds("skyblockGame:lampLightSocketLabel", {
              charm: fs.name
            }),
            onClick: () => {
              ws.socket(fs.id)
            },
            children: Ds("skyblockGame:lampLightSocket")
          }) : (0, Ow.jsx)(Cw.h, {
            disabled: !Ts.canCommand || !fs.affordable,
            ariaLabel: Ds("skyblockGame:lampLightBuyLabel", {
              item: fs.name,
              cost: fs.cost
            }),
            onClick: () => {
              ws.buy(fs.id)
            },
            children: fs.cost
          })
        })]
      })
    }

    function XD(ss) {
      var Qs;
      let {
        tint: fs,
        view: Ts,
        controller: ws
      } = ss;
      const {
        t: Ds
      } = (0, aw.D)();
      return (0, Ow.jsxs)("li", {
        className: Dw()("SkyblockLampLightTint", fs.wearing && "Wearing"),
        style: {
          "--tint-colour": fs.colour
        },
        children: [(null === (Qs = Ts.sparkle) || void 0 === Qs ? void 0 : Qs.id) === fs.id && (0, Ow.jsx)(bD, {}, Ts.sparkle.count), (0, Ow.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, Ow.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: fs.name
        }), fs.wearing ? (0, Ow.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Ds("skyblockGame:lampLightWearing")
        }) : (0, Ow.jsx)(Cw.h, {
          disabled: !Ts.canCommand || !fs.owned && !fs.affordable,
          ariaLabel: fs.owned ? Ds("skyblockGame:lampLightWearLabel", {
            tint: fs.name
          }) : Ds("skyblockGame:lampLightBuyLabel", {
            item: fs.name,
            cost: fs.cost
          }),
          onClick: () => {
            fs.owned ? ws.wearTint(fs.id) : ws.buy(fs.id)
          },
          children: fs.owned ? Ds("skyblockGame:lampLightWear") : fs.cost
        })]
      })
    }

    function RD(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(nT, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, aw.D)(),
        ws = fs.shop;
      return (0, Ow.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, Ow.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: fs.balance
          }), (0, Ow.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": fs.releasing,
            className: Dw()("SkyblockLampLightSwitch", fs.releasing && "On"),
            disabled: fs.releasing ? "ready" !== fs.status : !fs.canCommand,
            onClick: () => {
              Qs.setRelease(!fs.releasing)
            },
            children: [(0, Ow.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, Ow.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Ts("skyblockGame:lampLightRelease")]
          }), (0, Ow.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Ts("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== fs.notice && (0, Ow.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: fs.notice
        }), null !== ws && (0, Ow.jsxs)(Ow.Fragment, {
          children: [(0, Ow.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, Ow.jsx)("h3", {
              children: Ts("skyblockGame:lampLightCharms")
            }), (0, Ow.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: ws.oddsFor
            }), (0, Ow.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ss => (0, Ow.jsx)("button", {
                type: "button",
                "aria-pressed": fs.situation === ss,
                className: Dw()("SkyblockLampLightSituation", fs.situation === ss && "Selected"),
                onClick: () => {
                  Qs.setSituation(ss)
                },
                children: Ts("open" === ss ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ss)))
            })]
          }), !ws.heldRod && (0, Ow.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Ts("skyblockGame:lampLightHoldRod")
          }), (0, Ow.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: ws.charms.map((ss => (0, Ow.jsx)(WD, {
              charm: ss,
              view: fs,
              controller: Qs
            }, ss.id)))
          }), (0, Ow.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, Ow.jsx)("h3", {
              children: Ts("skyblockGame:lampLightTints")
            })
          }), (0, Ow.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, Ow.jsxs)("li", {
              className: Dw()("SkyblockLampLightTint", "Islands", ws.wearingIslandColours && "Wearing"),
              children: [(0, Ow.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, Ow.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Ts("skyblockGame:lampLightIslandColours")
              }), ws.wearingIslandColours ? (0, Ow.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Ts("skyblockGame:lampLightWearing")
              }) : (0, Ow.jsx)(Cw.h, {
                disabled: !fs.canCommand,
                ariaLabel: Ts("skyblockGame:lampLightWearLabel", {
                  tint: Ts("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Qs.wearTint(null)
                },
                children: Ts("skyblockGame:lampLightWear")
              })]
            }), ws.tints.map((ss => (0, Ow.jsx)(XD, {
              tint: ss,
              view: fs,
              controller: Qs
            }, ss.id)))]
          })]
        })]
      })
    }

    function PD(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(nT, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, aw.D)();
      return fs.releasing ? (0, Ow.jsx)(lw.f, {
        children: (0, Ow.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Qs.setRelease(!1)
          },
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, Ow.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Ts("skyblockGame:lampLightReleasing"), " \xb7 ", fs.balance]
          }), (0, Ow.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Ts("skyblockGame:lampLightKeepCatches")
          }), null !== fs.gained && (0, Ow.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: fs.gained.text
          }, fs.gained.count)]
        })
      }) : null
    }

    function oD(ss) {
      let {
        island: Qs,
        view: fs,
        aim: Ts
      } = ss;
      const {
        t: ws
      } = (0, aw.D)(), Ds = Qs.featuredFish;
      return (0, Ow.jsxs)("li", {
        className: Dw()("SkyblockKeepersChairIsland", `Island-${Qs.id}`, Qs.favoured && "Aimed", !Qs.relit && "Dark"),
        children: [(0, Ow.jsx)("h3", {
          children: Qs.name
        }), Qs.relit && null !== Ds ? (0, Ow.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: ws("skyblockGame:keepersChairTideNotice")
          }), (0, Ow.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, Ow.jsx)(vw.e, {
              itemName: Ds.itemName,
              amount: 0
            })
          }), (0, Ow.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Ds.displayName
          })]
        }) : (0, Ow.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, Ow.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: ws("skyblockGame:keepersChairDark")
          })
        }), Qs.relit && (Qs.favoured ? (0, Ow.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: ws("skyblockGame:keepersChairAimed")
        }) : (0, Ow.jsx)(Cw.h, {
          className: "SkyblockKeepersChairAim",
          disabled: !fs.canAim,
          ariaLabel: ws("skyblockGame:keepersChairAimLabel", {
            island: Qs.name
          }),
          onClick: () => {
            Ts(Qs.id)
          },
          children: ws("skyblockGame:keepersChairAim")
        }))]
      }, Qs.favoured ? fs.aimedCount : 0)
    }

    function SD(ss) {
      let {
        controller: Qs,
        lampLight: fs
      } = ss;
      const Ts = (0, Bw.i)(HT, Qs.getSnapshot()),
        ws = (0, Bw.i)(nT, fs.getSnapshot()),
        [Ds, Ks] = (0, Cs.useState)("lamp"),
        {
          t: ls
        } = (0, aw.D)(),
        Fs = hw();
      if (!Ts.enabled) return null;
      const vs = "light" === Ds && ws.enabled;
      return (0, Ow.jsx)(jw.d, {
        show: Ts.open,
        close: Qs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ow.jsxs)("section", {
          className: Dw()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", vs && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Fs,
          onKeyDown: kw,
          children: [(0, Ow.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: ls("skyblockGame:keepersChairTitle")
              }), (0, Ow.jsx)("p", {
                children: ls(vs ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, Ow.jsx)(Cw.l, {
              padIgnore: !0,
              ariaLabel: ls("skyblockGame:keepersChairClose"),
              onClick: Qs.dismiss
            })]
          }), ws.enabled && (0, Ow.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ss => (0, Ow.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ss === vs,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ss === vs ? "true" : void 0,
              className: Dw()("SkyblockKeepersChairTab", "light" === ss === vs && "Selected"),
              onClick: () => {
                Ks(ss)
              },
              children: [ls("lamp" === ss ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ss && (0, Ow.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: ws.balance
              })]
            }, ss)))
          }), vs ? (0, Ow.jsx)(RD, {
            controller: fs
          }) : (0, Ow.jsx)(sK, {
            view: Ts,
            controller: Qs
          })]
        })
      })
    }

    function sK(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, aw.D)();
      return (0, Ow.jsxs)(Ow.Fragment, {
        children: [(0, Ow.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Qs.islands.map((ss => (0, Ow.jsx)(oD, {
            island: ss,
            view: Qs,
            aim: fs.aim
          }, ss.id)))
        }), null !== Qs.almanac && (0, Ow.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Ts("skyblockGame:passageTitle")
          }), (0, Ow.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, Ow.jsx)(ED, {
              phase: Qs.almanac.phase
            }), Qs.almanac.phaseName]
          }), (0, Ow.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, Ow.jsx)(ED, {
              phase: Qs.almanac.nextPhase
            }), Qs.almanac.next]
          })]
        }), (0, Ow.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Ts("skyblockGame:keepersChairFavour")
          }), Qs.aimed && (0, Ow.jsx)(Cw.P, {
            className: "SkyblockKeepersChairRest",
            disabled: !Qs.canAim,
            onClick: () => {
              fs.aim(null)
            },
            children: Ts("skyblockGame:keepersChairRest")
          })]
        }), null !== Qs.status && (0, Ow.jsx)("p", {
          className: Dw()("SkyblockKeepersChairStatus", "refused" === Qs.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Qs.status.text
        })]
      })
    }

    function QK(ss) {
      let {
        controller: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)(), Ts = (0, Bw.i)(BT, Qs.getSnapshot());
      if (!Ts.enabled) return null;
      const ws = Ts.freshCount > 0 ? fs("skyblockGame:reachLogOpenNews", {
        count: Ts.freshCount
      }) : fs("skyblockGame:reachLogOpen");
      return (0, Ow.jsx)(lw.f, {
        placement: "statBars",
        children: (0, Ow.jsxs)("button", {
          type: "button",
          className: Dw()("SkyblockReachLogButton", Ts.freshCount > 0 && "HasNews", Ts.pending && "Pending"),
          "aria-label": ws,
          title: ws,
          onClick: Qs.ask,
          children: [Ts.news && (0, Ow.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Ts.newsToken}`), (0, Ow.jsx)("span", {
            className: Dw()("SkyblockReachLogIcon", Ts.news && "Jump"),
            "aria-hidden": "true",
            children: (0, Ow.jsx)(vw.e, {
              itemName: AT,
              amount: 0
            })
          }, `icon:${Ts.newsToken}`), Ts.freshCount > 0 && (0, Ow.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Ts.freshCount
          })]
        })
      })
    }

    function fK(ss) {
      let {
        gift: Qs
      } = ss;
      return (0, Ow.jsx)("li", {
        className: Dw()("SkyblockRegularsGift", Qs.given && "Given"),
        children: Qs.text
      })
    }

    function TK(ss) {
      let {
        regular: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)();
      return (0, Ow.jsxs)("li", {
        className: Dw()("SkyblockRegularsCard", Qs.tagged ? "Tagged" : "Untagged", Qs.resting && "Resting"),
        children: [(0, Ow.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Qs.fishName,
            children: (0, Ow.jsx)(vw.e, {
              itemName: Qs.itemName,
              amount: 0
            })
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, Ow.jsx)("h3", {
              children: Qs.name
            }), (0, Ow.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Qs.fishName
            })]
          })]
        }), (0, Ow.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Qs.line
        }), (0, Ow.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Qs.size
          }), Qs.tagged && (0, Ow.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Qs.resting ? fs("skyblockGame:regularsResting") : Qs.meetings
          })]
        }), (0, Ow.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Qs.chance
        }), (0, Ow.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Qs.gifts.map((ss => (0, Ow.jsx)(fK, {
            gift: ss
          }, ss.text)))
        }), Qs.history.length > 0 && (0, Ow.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Qs.history.map(((ss, Qs) => (0, Ow.jsx)("li", {
            children: ss
          }, Qs)))
        })]
      })
    }

    function wK(ss) {
      let {
        controller: Qs,
        island: fs
      } = ss;
      const {
        t: Ts
      } = (0, aw.D)(), ws = (0, Bw.i)(qT, Qs.getSnapshot()), Ds = ws.islands.find((ss => ss.id === fs));
      if (!ws.enabled || void 0 === Ds) return null;
      const Ks = Ts("skyblockGame:regularsOpen");
      return (0, Ow.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Ks,
        title: Ks,
        onClick: () => {
          Qs.openIsland(fs)
        },
        children: [(0, Ow.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Ts("skyblockGame:regularsTitle")
        }), Ds.regulars.map((ss => (0, Ow.jsx)("span", {
          className: Dw()("SkyblockRegularsStripIcon", ss.tagged && "Tagged"),
          title: ss.name,
          children: (0, Ow.jsx)(vw.e, {
            itemName: ss.itemName,
            amount: 0
          })
        }, ss.id)))]
      })
    }

    function DK(ss) {
      var Qs;
      let {
        controller: fs
      } = ss;
      const Ts = (0, Bw.i)(qT, fs.getSnapshot()),
        {
          t: ws
        } = (0, aw.D)(),
        Ds = hw();
      if (!Ts.enabled) return null;
      const Ks = null !== (Qs = Ts.islands.find((ss => ss.id === Ts.selected))) && void 0 !== Qs ? Qs : null;
      return (0, Ow.jsx)(jw.d, {
        show: Ts.open,
        close: fs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Ds,
          onKeyDown: kw,
          children: [(0, Ow.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: ws("skyblockGame:regularsTitle")
              }), (0, Ow.jsx)("p", {
                children: ws("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, Ow.jsx)(Cw.l, {
              padIgnore: !0,
              onClick: fs.dismiss
            })]
          }), (0, Ow.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Ts.islands.map((ss => {
              const Qs = ss.id === Ts.selected;
              return (0, Ow.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Qs,
                "data-pad-tab": !0,
                "data-pad-selected": Qs ? "true" : void 0,
                className: Dw()("SkyblockReachLogTab", `Island-${ss.id}`, Qs && "Selected", ss.charm.given && "GoldPage"),
                onClick: () => {
                  fs.selectIsland(ss.id)
                },
                children: (0, Ow.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ss.name
                })
              }, ss.id)
            }))
          }), (0, Ow.jsxs)("div", {
            className: Dw()("SkyblockRegularsPage", null !== Ks && `Island-${Ks.id}`),
            role: "tabpanel",
            children: [(0, Ow.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: ws("skyblockGame:regularsHow")
            }), null !== Ks && (0, Ow.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Ks.regulars.map((ss => (0, Ow.jsx)(TK, {
                regular: ss
              }, ss.id)))
            })]
          }), null !== Ks && (0, Ow.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, Ow.jsx)("span", {
              className: Dw()("SkyblockRegularsCharm", Ks.charm.given && "Given"),
              children: Ks.charm.text
            })
          })]
        })
      })
    }
    const KK = [{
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
      lK = Array.from({
        length: 6
      }, ((ss, Qs) => ({
        "--x": `${(88*(.618034*Qs%1)).toFixed(1)}%`,
        "--y": `${(10+37*Qs%70).toFixed(1)}%`,
        "--size": 7 + Qs % 3 * 3 + "rem",
        "--drift-x": 3 * (Qs % 3 - 1) + "rem",
        "--drift-y": 2 * (Qs % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Qs % 4 * 3 + "s",
        "--delay": 2.5 * -Qs + "s"
      }))),
      FK = Array.from({
        length: 14
      }, ((ss, Qs) => ({
        "--left": `${(3+94*((.618034*Qs+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Qs % 4 * 2 + "px",
        "--sway": Qs % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Qs%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Qs%12).toFixed(2)}s`
      }))),
      vK = (0, Cs.memo)((function(ss) {
        let {
          island: Qs
        } = ss;
        return (0, Ow.jsxs)("div", {
          className: Dw()("SkyblockReachLogDepths", null !== Qs && `Island-${Qs}`),
          "aria-hidden": "true",
          children: [KK.map(((ss, Qs) => (0, Ow.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ss
          }, `shaft${Qs}`))), lK.map(((ss, Qs) => (0, Ow.jsx)("span", {
            className: Dw()("SkyblockReachLogMote", Qs % 2 === 1 && "Violet"),
            style: ss
          }, `mote${Qs}`))), FK.map(((ss, Qs) => (0, Ow.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ss
          }, `bubble${Qs}`)))]
        })
      })),
      UK = 100;

    function HK(ss) {
      let {
        view: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)();
      if (null === Qs || 0 === Qs.total) return null;
      const Ts = UK * Qs.aspect,
        ws = fs("skyblockGame:hiddenWatersCount", {
          found: Qs.found,
          total: Qs.total
        });
      return (0, Ow.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${fs("skyblockGame:hiddenWatersTitle")}: ${ws}`,
        children: [(0, Ow.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Ts}`,
          "aria-hidden": "true",
          children: [Qs.islands.map(((ss, Qs) => (0, Ow.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ss.left + ss.width / 2) * UK,
            cy: (ss.top + ss.height / 2) * Ts,
            rx: ss.width / 2 * UK,
            ry: ss.height / 2 * Ts
          }, Qs))), Qs.pins.map(((ss, Qs) => (0, Ow.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ss.left * UK,
            cy: ss.top * Ts,
            r: 13
          }, Qs)))]
        }), (0, Ow.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: fs("skyblockGame:hiddenWatersTitle")
          }), (0, Ow.jsx)("span", {
            className: Qs.found === Qs.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: ws
          })]
        })]
      })
    }

    function aK(ss) {
      let {
        view: Qs,
        island: fs
      } = ss;
      const {
        t: Ts
      } = (0, aw.D)(), ws = null === Qs || void 0 === Qs ? void 0 : Qs.glimpses.get(fs);
      return void 0 === ws || 0 === ws.length ? null : (0, Ow.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, Ow.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Ts("skyblockGame:hiddenWatersGlimpsed")
        }), (0, Ow.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: ws.map((ss => (0, Ow.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, Ow.jsx)(vw.e, {
              itemName: ss,
              amount: 0
            })
          }, ss)))
        })]
      })
    }
    const BK = ["Bronze", "Silver", "Gold"],
      OK = [{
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
      AK = OK.slice(0, 2);

    function MK(ss) {
      return ss ? OK : AK
    }

    function yK(ss) {
      let {
        fish: Qs,
        letGoShown: fs
      } = ss;
      const {
        t: Ts
      } = (0, aw.D)();
      return (0, Ow.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [BK.map(((ss, fs) => {
          const ws = fs < Qs.marks;
          return (0, Ow.jsx)("span", {
            className: Dw()("SkyblockReachLogPip", ss, ws && "Earned", ws && Qs.fresh && fs === Qs.marks - 1 && "Newest"),
            title: Ts(OT[fs])
          }, ss)
        })), (0, Ow.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), MK(fs).map(((ss, fs) => (0, Ow.jsx)("span", {
          className: Dw()("SkyblockReachLogRibbon", ss.className, !0 === Qs.ribbons[fs] && "Earned"),
          title: Ts(ss.titleKey)
        }, ss.className)))]
      })
    }

    function eK(ss) {
      let {
        letGoShown: Qs,
        haloShown: fs
      } = ss;
      const {
        t: Ts
      } = (0, aw.D)();
      return (0, Ow.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, Ow.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Ts("skyblockGame:reachLogMarks"),
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Ts("skyblockGame:reachLogLegendMarks")]
        }), MK(Qs).map((ss => (0, Ow.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Ts(ss.titleKey),
          children: [(0, Ow.jsx)("span", {
            className: Dw()("SkyblockReachLogRibbon", ss.className, "Earned")
          }), Ts(ss.legendKey)]
        }, ss.className))), (0, Ow.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Ts("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Ts("skyblockGame:reachLogLegendGlimmer")]
        }), fs && (0, Ow.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Ts("skyblockGame:reachLogHaloTitle"),
          children: [(0, Ow.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Ts("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function nK(ss) {
      let {
        returner: Qs
      } = ss;
      return (0, Ow.jsxs)("div", {
        className: Dw()("SkyblockReachLogReturner", Qs.back && "Back"),
        children: [(0, Ow.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, Ow.jsx)(vw.e, {
            itemName: Qs.itemName,
            amount: 0
          })
        }), (0, Ow.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Qs.line
        })]
      })
    }

    function NK(ss) {
      let {
        fish: Qs,
        letGoShown: fs
      } = ss;
      const {
        t: Ts
      } = (0, aw.D)();
      return (0, Ow.jsxs)("li", {
        className: Dw()("SkyblockReachLogCard", Qs.caught ? "Caught" : "Unknown", Qs.marks >= 3 && "GoldCard", Qs.fresh && "Fresh", Qs.visitor && "Visitor"),
        children: [Qs.visitor && (0, Ow.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Ts("skyblockGame:reachLogVisitor")
        }), Qs.fresh && Array.from({
          length: 4
        }, ((ss, Qs) => (0, Ow.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Qs))), (0, Ow.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Qs.halo && (0, Ow.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Ts("skyblockGame:reachLogHaloTitle")
          }), (0, Ow.jsx)(vw.e, {
            itemName: Qs.itemName,
            amount: 0
          }), Qs.glimmer && (0, Ow.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Ts("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, Ow.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Qs.name
        }), (0, Ow.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Qs.chance
        }), (0, Ow.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Qs.best
        }), (0, Ow.jsx)(yK, {
          fish: Qs,
          letGoShown: fs
        })]
      })
    }

    function cK(ss) {
      let {
        page: Qs,
        letGoShown: fs,
        hiddenWaters: Ts
      } = ss;
      const {
        t: ws
      } = (0, aw.D)();
      return Qs.awake ? (0, Ow.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Qs.fish.map((ss => (0, Ow.jsx)(NK, {
          fish: ss,
          letGoShown: fs
        }, ss.itemName)))
      }) : (0, Ow.jsxs)(Ow.Fragment, {
        children: [(0, Ow.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: ws("skyblockGame:reachLogAsleep")
        }), (0, Ow.jsx)(aK, {
          view: Ts,
          island: Qs.id
        })]
      })
    }

    function GK(ss) {
      var Qs, fs;
      let {
        controller: Ts,
        regulars: ws,
        hiddenWaters: Ds
      } = ss;
      const Ks = (0, Bw.i)(BT, Ts.getSnapshot()),
        ls = function(ss) {
          return (0, Bw.i)(zT, ss.getSnapshot())
        }(Ds),
        Fs = (0, Bw.i)(qT, ws.getSnapshot()),
        {
          t: vs
        } = (0, aw.D)(),
        Us = hw();
      if (!Ks.enabled) return null;
      const Hs = null !== (Qs = Ks.pages.find((ss => ss.id === Ks.selected))) && void 0 !== Qs ? Qs : null;
      return (0, Ow.jsx)(jw.d, {
        show: Ks.open,
        close: Ts.dismiss,
        togglePointerLock: !1,
        className: Dw()("SkyblockSkillsOverlay", Fs.open && "SkyblockReachLogUnderLedger"),
        children: (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Us,
          onKeyDown: kw,
          children: [(0, Ow.jsx)(vK, {
            island: null !== (fs = null === Hs || void 0 === Hs ? void 0 : Hs.id) && void 0 !== fs ? fs : null
          }), (0, Ow.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: vs("skyblockGame:reachLogTitle")
              }), (0, Ow.jsx)("p", {
                children: vs("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, Ow.jsx)(HK, {
              view: ls
            }), (0, Ow.jsx)(Cw.l, {
              padIgnore: !0,
              onClick: Ts.dismiss
            })]
          }), (0, Ow.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Ks.pages.map((ss => {
              const Qs = ss.id === Ks.selected,
                fs = ss.fish.some((ss => ss.fresh));
              return (0, Ow.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Qs,
                "data-pad-tab": !0,
                "data-pad-selected": Qs ? "true" : void 0,
                className: Dw()("SkyblockReachLogTab", `Island-${ss.id}`, Qs && "Selected", !ss.awake && "Asleep", ss.gold && "GoldPage", fs && "HasNews"),
                onClick: () => {
                  Ts.selectPage(ss.id)
                },
                children: [(0, Ow.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ss.name
                }), ss.awake && (0, Ow.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: vs("skyblockGame:reachLogCaughtCount", {
                    caught: ss.caught,
                    total: ss.total
                  })
                })]
              }, ss.id)
            }))
          }), (0, Ow.jsxs)("div", {
            className: Dw()("SkyblockReachLogPage", null !== Hs && `Island-${Hs.id}`),
            role: "tabpanel",
            children: [null !== Hs && (0, Ow.jsx)(cK, {
              page: Hs,
              letGoShown: Ks.letGoShown,
              hiddenWaters: ls
            }), !0 === (null === Hs || void 0 === Hs ? void 0 : Hs.awake) && null !== Hs.returner && (0, Ow.jsx)(nK, {
              returner: Hs.returner
            }), !0 === (null === Hs || void 0 === Hs ? void 0 : Hs.awake) && (0, Ow.jsx)(wK, {
              controller: ws,
              island: Hs.id
            })]
          }), (0, Ow.jsx)("footer", {
            className: Dw()("SkyblockReachLogFooter", null !== Hs && `Island-${Hs.id}`, !0 === (null === Hs || void 0 === Hs ? void 0 : Hs.gold) && "GoldPage"),
            children: !0 === (null === Hs || void 0 === Hs ? void 0 : Hs.gold) ? (0, Ow.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: vs("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, Ow.jsxs)(Ow.Fragment, {
              children: [(0, Ow.jsx)(eK, {
                letGoShown: Ks.letGoShown,
                haloShown: !0 === (null === Hs || void 0 === Hs ? void 0 : Hs.fish.some((ss => ss.halo)))
              }), (0, Ow.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: vs("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var jK = fs(5958);

    function CK(ss) {
      let {
        conversation: Qs,
        completedLabel: fs
      } = ss;
      return (0, Ow.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, Ow.jsxs)("header", {
          children: [(0, Ow.jsx)("h3", {
            children: Qs.questName
          }), Qs.completed && (0, Ow.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: fs
          })]
        }), Qs.lines.map((ss => (0, Ow.jsx)(jK.c, {
          display: ss.display
        }, ss.key)))]
      })
    }

    function kK(ss) {
      let {
        controller: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)(), Ts = (0, Bw.i)(gT, Qs.getSnapshot()), ws = hw();
      if (!Ts.enabled) return null;
      const Ds = !Ts.loading && 0 === Ts.conversations.length;
      return (0, Ow.jsx)(jw.d, {
        show: Ts.open,
        close: Qs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: ws,
          onKeyDown: kw,
          children: [(0, Ow.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: fs("skyblockDialogue:title")
              }), (0, Ow.jsx)("p", {
                children: fs("skyblockDialogue:intro")
              })]
            }), (0, Ow.jsx)(Cw.l, {
              padIgnore: !0,
              onClick: Qs.dismiss
            })]
          }), (0, Ow.jsxs)("div", {
            className: Dw()("SkyblockDialogueBody", {
              SingleColumn: null !== Ts.questFocus || 0 === Ts.characters.length
            }),
            children: [null === Ts.questFocus && Ts.characters.length > 0 && (0, Ow.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Ts.characters.map((ss => (0, Ow.jsx)(Cw.h, {
                className: Dw()("SkyblockDialogueCharacter", {
                  Selected: ss.selected
                }),
                onClick: () => {
                  Qs.selectCharacter(ss.id)
                },
                children: (0, Ow.jsx)(Uw.e, {
                  text: ss.styling
                })
              }, ss.id)))
            }), (0, Ow.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Ts.questFocus && (0, Ow.jsx)(Cw.h, {
                className: "SkyblockDialogueBack",
                onClick: Qs.showCharacters,
                children: fs("skyblockDialogue:allCharacters")
              }), Ts.loading && (0, Ow.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: fs("skyblockDialogue:loading")
              }), Ds && (0, Ow.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: fs(null === Ts.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Ts.conversations.map((ss => (0, Ow.jsx)(CK, {
                conversation: ss,
                completedLabel: Ts.completedLabel
              }, ss.questId)))]
            })]
          })]
        })
      })
    }

    function hK(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(PT, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, aw.D)(),
        ws = hw();
      return fs.enabled ? (0, Ow.jsx)(jw.d, {
        show: fs.open,
        close: Qs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: ws,
          onKeyDown: kw,
          children: [(0, Ow.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Ts("skyblockGame:autographBook")
              }), (0, Ow.jsx)("p", {
                children: Ts("skyblockGame:autographBookIntro")
              })]
            }), (0, Ow.jsx)(Cw.l, {
              padIgnore: !0,
              onClick: Qs.dismiss
            })]
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, Ow.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, Ow.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, Ow.jsx)("strong", {
                  children: fs.total
                }), (0, Ow.jsx)("span", {
                  children: Ts("skyblockGame:autographTotal")
                })]
              }), (0, Ow.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, Ow.jsx)("strong", {
                  children: fs.rankTotal
                }), (0, Ow.jsx)("span", {
                  children: Ts("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === fs.entries.length ? (0, Ow.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Ts("skyblockGame:autographBookEmpty")
            }) : (0, Ow.jsx)("ul", {
              className: "SkyblockAutographList",
              children: fs.entries.map((ss => (0, Ow.jsxs)("li", {
                className: Dw()("SkyblockAutograph", {
                  Ranked: null !== ss.rank
                }),
                style: null === ss.rank ? void 0 : {
                  color: ss.rank.colour
                },
                children: [null !== ss.rank && (0, Ow.jsx)(gw.e, {
                  className: "SkyblockAutographRankIcon",
                  name: ss.rank.icon,
                  kit: (0, gw.i)(ss.rank.icon)
                }), (0, Ow.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, Ow.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ss.name
                  }), (0, Ow.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ss.rank && (0, Ow.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ss.rank.label
                    }), (0, Ow.jsx)("span", {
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
    const ZK = (0, Cs.memo)((function(ss) {
        let {
          controller: Qs
        } = ss;
        return (0, Ow.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Qs.display.mountWaypoint,
          children: [(0, Ow.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, Ow.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, Ow.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, Ow.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, Ow.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, Ow.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      LK = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function dK(ss) {
      return "next" === ss.phase ? "\u2192" : LK[ss.kind]
    }
    const tK = (0, Cs.memo)((function(ss) {
      let {
        controller: Qs,
        display: fs
      } = ss;
      const Ts = (0, Bw.i)(bQ, Qs.getNotificationSnapshot()),
        [ws, Ds] = (0, Cs.useState)(!1);
      return (0, Bw.f)("qteStateUpdated", (ss => {
        Ds(ss.isActive)
      })), (0, Ow.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (ws ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Ts && (0, Ow.jsxs)("div", {
          className: `SkyblockQuestNotification ${Ts.kind} ${Ts.phase}`,
          style: {
            "--quest-notification-duration": `${Ts.durationMs}ms`,
            ...Ts.accent && {
              "--quest-notification-accent": Ts.accent
            }
          },
          children: [(0, Ow.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Ts.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, Ow.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: dK(Ts)
            }), Ts.iconItem && (0, Ow.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, Ow.jsx)(vw.e, {
                itemName: Ts.iconItem,
                amount: 0
              })
            })]
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, Ow.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Ts.title
            }), (0, Ow.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, Ow.jsx)(qw.d, {
                text: Ts.name
              })
            }), Ts.description && (0, Ow.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, Ow.jsx)(qw.d, {
                text: Ts.description
              })
            }), Ts.reward && (0, Ow.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, Ow.jsx)(qw.d, {
                text: Ts.reward
              })
            })]
          })]
        }, Ts.token), (null === Ts || void 0 === Ts ? void 0 : Ts.waypointNameKey) && (0, Ow.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Ts.waypointNameKey,
          "data-notification-token": Ts.token,
          ref: fs.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Ts.token}`)]
      })
    }));

    function JK(ss) {
      const Qs = parseInt(ss.replace("#", ""), 16);
      return `${Qs>>16&255}, ${Qs>>8&255}, ${255&Qs}`
    }
    const rK = (0, Cs.memo)((function(ss) {
      let {
        controller: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)(), Ts = (0, Bw.i)(nf, Qs.getSnapshot());
      if (!Ts) return null;
      const ws = "arrival" === Ts.phase;
      return (0, Ow.jsxs)("div", {
        className: Dw()("SkyblockPortalTransit", {
          Departure: !ws,
          Arrival: ws
        }),
        style: {
          "--portal-rgb": JK(Ts.colour),
          "--portal-duration": `${Ts.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Ow.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, Ow.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Qs.finishArrival(Ts.token)
          }
        }), (0, Ow.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, Ow.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !ws && (0, Ow.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: fs("skyblockGame:portalTransitHeading")
          }), (0, Ow.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: fs(Ts.zoneNameKey)
          })]
        })]
      }, Ts.token)
    }));

    function uK() {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    }

    function IK() {
      const ss = document.querySelector(".SkyblockHudCoins"),
        Qs = null === ss || void 0 === ss ? void 0 : ss.getBoundingClientRect();
      return Qs && Qs.width > 0 ? {
        x: Qs.left + Math.min(Qs.width, 24) / 2,
        y: Qs.top + Qs.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function pK(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2
      }
    }

    function xK() {
      var ss;
      const Qs = null === (ss = document.querySelector(".HotBar")) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
      return Qs && Qs.width > 0 ? pK(Qs) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function qK(ss) {
      let {
        items: Qs,
        origins: fs,
        target: Ts
      } = ss;
      return (0, Ow.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Qs.map(((ss, Qs) => {
          const ws = fs[Qs];
          return (0, Ow.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${ws.x}px`,
              top: `${ws.y}px`,
              "--item-dx": Ts.x - ws.x + "px",
              "--item-dy": Ts.y - ws.y + "px",
              "--item-delay": 2e3 + 160 * Qs + "ms",
              "--item-flight": "700ms"
            },
            children: (0, Ow.jsx)(vw.e, {
              itemName: ss.dailyRewardItemName,
              amount: 0
            })
          }, ss.dailyRewardItemName)
        }))
      })
    }

    function mK(ss, Qs) {
      const fs = -Math.PI / 2 + 1.25 * (ss / (Qs - 1) * 2 - 1),
        Ts = 70 + ss % 3 * 22;
      return {
        x: Math.cos(fs) * Ts,
        y: Math.sin(fs) * Ts * .7
      }
    }

    function iK(ss) {
      let {
        origin: Qs,
        target: fs,
        count: Ts
      } = ss;
      const ws = [];
      for (let Ds = 0; Ds < Ts; Ds++) {
        const ss = mK(Ds, Ts);
        ws.push((0, Ow.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Qs.x}px`,
            top: `${Qs.y}px`,
            "--coin-bx": `${ss.x}px`,
            "--coin-by": `${ss.y}px`,
            "--coin-dx": fs.x - Qs.x + "px",
            "--coin-dy": fs.y - Qs.y + "px",
            "--coin-delay": `${hf(Ds,Ts)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, Ow.jsx)(vw.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Ds))
      }
      return (0, Ow.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: ws
      })
    }

    function VK(ss) {
      let {
        day: Qs
      } = ss;
      const fs = ks[Qs - 1];
      return (0, Ow.jsxs)(Ow.Fragment, {
        children: [(0, Ow.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Ow.jsx)(vw.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, Hw.f)(fs.dailyRewardCoins)]
        }), fs.dailyRewardItems.map((ss => (0, Ow.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, Ow.jsx)(vw.e, {
            itemName: ss.dailyRewardItemName,
            amount: 0
          }), "\xd7", ss.dailyRewardItemAmount]
        }, ss.dailyRewardItemName)))]
      })
    }

    function EK(ss) {
      let {
        day: Qs
      } = ss;
      const fs = Zs(Qs);
      return (0, Ow.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: ks.map(((ss, Ts) => {
          const ws = Ts + 1;
          return (0, Ow.jsxs)("li", {
            className: Dw()("SkyblockDailyRewardTile", {
              Claimed: ws < Qs && ws !== fs,
              Today: ws === Qs,
              Tomorrow: ws === fs,
              Jackpot: ws === hs
            }),
            children: [(0, Ow.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: ws
            }), (0, Ow.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, Ow.jsx)(vw.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, Hw.f)(ss.dailyRewardCoins)]
            }), ss.dailyRewardItems.map((ss => (0, Ow.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, Ow.jsx)(vw.e, {
                itemName: ss.dailyRewardItemName,
                amount: 0
              }), "\xd7", ss.dailyRewardItemAmount]
            }, ss.dailyRewardItemName)))]
          }, ws)
        }))
      })
    }

    function zK(ss) {
      let {
        view: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)(), Ts = (0, Cs.useRef)(null), ws = (0, Cs.useRef)(null), [Ds, Ks] = (0, Cs.useState)(null);
      (0, Cs.useLayoutEffect)((() => {
        var ss;
        const Qs = null === (ss = Ts.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
        if (Qs) {
          var fs, Ds;
          const ss = Array.from(null !== (fs = null === (Ds = ws.current) || void 0 === Ds ? void 0 : Ds.children) && void 0 !== fs ? fs : [], (ss => pK(ss.getBoundingClientRect())));
          Ks({
            origin: pK(Qs),
            target: IK(),
            itemOrigins: ss,
            itemTarget: xK()
          })
        }
      }), []);
      const ls = Zs(Qs.day),
        Fs = function(ss, Qs) {
          const [fs, Ts] = (0, Cs.useState)((() => uK() ? ss : 0));
          return (0, Cs.useEffect)((() => {
            if (uK()) return;
            const fs = performance.now();
            let ws = 0;
            const Ds = Ks => {
              const ls = Math.min(Math.max((Ks - fs) / Qs, 0), 1);
              Ts(Math.round(ss * (1 - (1 - ls) ** 3))), ls < 1 && (ws = requestAnimationFrame(Ds))
            };
            return ws = requestAnimationFrame(Ds), () => {
              cancelAnimationFrame(ws)
            }
          }), [ss, Qs]), fs
        }(Qs.coins, 450);
      return (0, Ow.jsxs)("div", {
        className: Dw()("SkyblockDailyReward", {
          Jackpot: Qs.day === hs
        }),
        style: {
          "--daily-duration": `${Qs.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Ow.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, Ow.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, Ow.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, Ow.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: fs("skyblockGame:dailyRewardTitle")
            }), (0, Ow.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: fs("skyblockGame:dailyRewardDay", {
                day: String(Qs.day)
              })
            })]
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Ts,
            children: [(0, Ow.jsx)(vw.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, Ow.jsxs)("span", {
              children: ["+", (0, Hw.f)(Fs)]
            })]
          }), Qs.items.length > 0 && (0, Ow.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: ws,
            children: Qs.items.map((ss => (0, Ow.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, Ow.jsx)(vw.e, {
                itemName: ss.dailyRewardItemName,
                amount: 0
              }), "\xd7", ss.dailyRewardItemAmount]
            }, ss.dailyRewardItemName)))
          }), (0, Ow.jsx)(EK, {
            day: Qs.day
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [fs("skyblockGame:dailyRewardComeBack"), (0, Ow.jsx)(VK, {
              day: ls
            })]
          })]
        }), null !== Ds && (0, Ow.jsx)(iK, {
          origin: Ds.origin,
          target: Ds.target,
          count: Qs.flyingCoins
        }), null !== Ds && Ds.itemOrigins.length === Qs.items.length && (0, Ow.jsx)(qK, {
          items: Qs.items,
          origins: Ds.itemOrigins,
          target: Ds.itemTarget
        })]
      })
    }
    const YK = (0, Cs.memo)((function(ss) {
        let {
          controller: Qs
        } = ss;
        const fs = (0, Bw.i)(jf, Qs.getSnapshot());
        return fs ? (0, Ow.jsx)(zK, {
          view: fs
        }, fs.token) : null
      })),
      gK = "Gold Coin";

    function bK(ss) {
      return 650 + 220 * ss
    }

    function WK(ss) {
      return {
        "--letter-delay": `${bK(ss)}ms`,
        "--letter-land": `${bK(ss)+300}ms`
      }
    }

    function XK(ss) {
      let {
        letterCount: Qs
      } = ss;
      return (0, Ow.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, Ow.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Ow.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, Ow.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Qs
        }, ((ss, Qs) => (0, Ow.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: WK(Qs),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Qs)))]
      })
    }

    function RK(ss) {
      var Qs, fs, Ts;
      let {
        letter: ws,
        index: Ds
      } = ss;
      const {
        t: Ks
      } = (0, aw.D)(), ls = null !== (Qs = null === (fs = ws.items[0]) || void 0 === fs ? void 0 : fs.itemName) && void 0 !== Qs ? Qs : gK;
      return (0, Ow.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: WK(Ds),
        children: [(0, Ow.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, Ow.jsx)(vw.e, {
            itemName: ls,
            amount: 0
          })
        }), (0, Ow.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Ks(ws.reasonKey, null !== (Ts = ws.reasonParams) && void 0 !== Ts ? Ts : void 0)
        }), (0, Ow.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [ws.coins > 0 && (0, Ow.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, Ow.jsx)(vw.e, {
              itemName: gK,
              amount: 0
            }), "+", (0, Hw.f)(ws.coins)]
          }), ws.items.map(((ss, Qs) => (0, Ow.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, Ow.jsx)(vw.e, {
              itemName: ss.itemName,
              amount: 0
            }), ss.label, " \xd7", ss.amount]
          }, Qs)))]
        })]
      })
    }

    function PK(ss) {
      let {
        view: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)();
      return (0, Ow.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Qs.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${bK(Qs.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, Ow.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, Ow.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, Ow.jsx)(XK, {
              letterCount: Qs.letters.length
            }), (0, Ow.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: fs("skyblockGame:mailboxTitle")
            })]
          }), (0, Ow.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Qs.letters.map(((ss, Qs) => (0, Ow.jsx)(RK, {
              letter: ss,
              index: Qs
            }, Qs)))
          }), Qs.more > 0 && (0, Ow.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: fs("skyblockGame:mailboxMore", {
              count: String(Qs.more)
            })
          })]
        })
      })
    }
    const oK = (0, Cs.memo)((function(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(Lf, Qs.getSnapshot());
      return fs ? (0, Ow.jsx)(PK, {
        view: fs
      }, fs.token) : null
    }));

    function SK(ss) {
      let {
        controller: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)(), Ts = (0, Bw.i)(cT, Qs.getSnapshot());
      if (null === Ts) return null;
      const ws = Ts.fullSet ? "empty" === Ts.fuelState ? {
        text: fs("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: fs("skyblockGame:magmawardHudFullSet", {
          worn: String(Ts.wornCount)
        }),
        tone: "partial"
      };
      return (0, Ow.jsx)(lw.f, {
        placement: "statBars",
        children: (0, Ow.jsxs)("div", {
          className: Dw()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Ts.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Ts.fullSet,
            "SkyblockMagmawardHud-armed": Ts.fullSet && "empty" !== Ts.fuelState
          }),
          children: [null !== Ts.flare && (0, Ow.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Ts.flare}`
          }, `flare:${Ts.flareToken}`), (0, Ow.jsx)("div", {
            className: Dw()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Ts.setLit
            }),
            children: Ts.pieces.map(((ss, Qs) => (0, Ow.jsx)("div", {
              className: Dw()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ss.worn,
                SkyblockMagmawardPieceJustWorn: ss.justWorn
              }),
              children: (0, Ow.jsx)(vw.e, {
                itemName: ss.itemName,
                amount: 0
              })
            }, `${Qs}:${ss.wornToken}`)))
          }, `pieces:${Ts.setLitToken}`), (0, Ow.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, Ow.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, Ow.jsxs)("div", {
              className: Dw()("SkyblockMagmawardFuelCounter", Ts.pulse && `SkyblockMagmawardFuelCounter-${Ts.pulse}`),
              children: [(0, Ow.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, Ow.jsx)(vw.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, Ow.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Ts.fuel
              })]
            }, `counter:${Ts.pulseToken}`), "burn" === Ts.pulse && (0, Ow.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Ts.pulseToken}`)]
          }), ws && (0, Ow.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${ws.tone} SmallTextBold`,
            children: ws.text
          })]
        })
      })
    }

    function sl(ss) {
      let {
        controller: Qs
      } = ss;
      const {
        t: fs,
        selectedLanguage: Ts
      } = (0, aw.D)(), ws = (0, Bw.i)(jT, Qs.getSnapshot());
      return null === ws ? null : (0, Ow.jsx)(lw.f, {
        placement: "statBars",
        children: (0, Ow.jsxs)("div", {
          className: Dw()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: ws.inRange
          }),
          style: {
            "--glowtide-colour": ws.colour
          },
          "aria-label": fs("skyblockGame:glowtideChipLabel"),
          children: [(0, Ow.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), ws.inRange ? (0, Ow.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: fs("skyblockGame:glowtideChipInRange")
          }, `call:${ws.inRangeToken}`) : (0, Ow.jsxs)(Ow.Fragment, {
            children: [(0, Ow.jsx)("div", {
              ref: Qs.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, Ow.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: fs("skyblockGame:waypointDistance", {
                distance: Ns(ws.distance, Ts.code)
              })
            })]
          })]
        })
      })
    }

    function Ql(ss) {
      let {
        controller: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)(), Ts = (0, Bw.i)(kT, Qs.getSnapshot());
      return null === Ts ? null : (0, Ow.jsx)(lw.f, {
        placement: "statBars",
        children: (0, Ow.jsxs)("div", {
          className: Dw()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Ts.full
          }),
          "aria-label": fs("skyblockGame:glowMeterLabel", {
            fill: String(Ts.fill),
            gH: String(Ts.gH)
          }),
          children: [Ts.burst && (0, Ow.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Ts.burstToken}`), (0, Ow.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, Ow.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Ts.ratio})`
              }
            }), Ts.gained && (0, Ow.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Ts.gainToken}`), Ts.full && Array.from({
              length: 5
            }, ((ss, Qs) => (0, Ow.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Qs)))]
          }), Ts.full && Ts.rares.map((ss => (0, Ow.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, Ow.jsx)(vw.e, {
              itemName: ss,
              amount: 0
            })
          }, ss))), Ts.ready && (0, Ow.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, Ow.jsx)("span", {
              children: fs("skyblockGame:glowMeterReady")
            })
          }, `ready:${Ts.fullToken}`)]
        })
      })
    }

    function fl(ss) {
      let {
        controller: Qs
      } = ss;
      const {
        t: fs
      } = (0, aw.D)(), Ts = (0, Bw.i)(ZT, Qs.getSnapshot());
      if (null === Ts) return null;
      const ws = "waiting" === Ts.phase,
        Ds = {
          animationDuration: `${Ts.waitMs}ms`,
          animationDelay: -Ts.elapsedMs + "ms"
        },
        Ks = ws ? void 0 : {
          animationDuration: `${Ts.waitMs}ms`
        };
      return (0, Ow.jsxs)("div", {
        className: ws ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [ws && (0, Ow.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ss, Qs) => (0, Ow.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Qs))), (0, Ow.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Ds
          }), (0, Ow.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, Ow.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, Ow.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Ds
            })]
          }), (0, Ow.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, Ow.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Ks,
          children: fs(Ts.line)
        }, Ts.lineIndex)]
      }, Ts.token)
    }

    function Tl(ss) {
      let {
        chart: Qs,
        showHere: fs,
        className: Ts
      } = ss;
      return (0, Ow.jsx)("div", {
        className: Dw()("SkyblockTideChartGrid", Ts, null !== Qs.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Qs.cells.map(((ss, Ts) => {
          const ws = 0 !== (Qs.pulseCells & 1 << Ts),
            Ds = Qs.castCell === Ts;
          return (0, Ow.jsx)("span", {
            className: Dw()("SkyblockTideChartCell", `Cell-${ss}`, ws && "Pulse", Ds && "Cast", fs && Qs.hereCell === Ts && "Here")
          }, `${Ts}:${ws?`p${Qs.pulseToken}`:""}:${Ds?`c${Qs.castToken}`:""}`)
        }))
      })
    }

    function wl(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(dT, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, aw.D)(),
        ws = fs.chip;
      if (!fs.enabled || null === ws) return null;
      const Ds = Ts("skyblockGame:tideChartsChipLabel", {
        island: ws.islandName,
        lit: String(ws.lit),
        ink: String(ws.ink)
      });
      return (0, Ow.jsx)(lw.f, {
        placement: "statBars",
        children: (0, Ow.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Dw()("SkyblockTideChartsChip", fs.open && "Open", null !== ws.pictureName && "Complete"),
          "aria-label": Ds,
          title: Ds,
          onMouseDown: ss => {
            ss.preventDefault()
          },
          onClick: Qs.toggle,
          children: [(0, Ow.jsx)(Tl, {
            chart: ws,
            showHere: !1,
            className: "Mini"
          }), (0, Ow.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [ws.lit, "/", ws.ink]
          })]
        })
      })
    }

    function Dl(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Bw.i)(dT, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, aw.D)(),
        ws = hw(),
        Ds = fs.card;
      return fs.enabled && null !== Ds ? (0, Ow.jsx)(jw.d, {
        show: fs.open,
        close: Qs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, Ow.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: ws,
          onKeyDown: kw,
          children: [(0, Ow.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, Ow.jsxs)("div", {
              children: [(0, Ow.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Ts("skyblockGame:tideChartsTitle")
              }), (0, Ow.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Ts("skyblockGame:tideChartsIntro")
              })]
            }), (0, Ow.jsx)(Cw.l, {
              padIgnore: !0,
              ariaLabel: Ts("skyblockGame:tideChartsClose"),
              onClick: Qs.dismiss
            })]
          }), fs.tabs.length > 1 && (0, Ow.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Ts("skyblockGame:tideChartsIslands"),
            children: fs.tabs.map((ss => (0, Ow.jsx)("button", {
              type: "button",
              className: Dw()("SkyblockTideChartsTab", ss.selected && "Selected"),
              "aria-pressed": ss.selected,
              onClick: () => {
                Qs.aB(ss.island)
              },
              children: ss.name
            }, ss.island)))
          }), (0, Ow.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, Ow.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Ds.gridLabel,
              children: (0, Ow.jsx)(Tl, {
                chart: Ds,
                showHere: !0,
                className: "Large"
              })
            }), (0, Ow.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, Ow.jsx)("h3", {
                children: Ds.islandName
              }), (0, Ow.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Ds.litText
              }), null === Ds.pictureName ? (0, Ow.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Ts("skyblockGame:tideChartsPictureHidden")
              }) : (0, Ow.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Ts("skyblockGame:tideChartsPictureRevealed", {
                  picture: Ds.pictureName
                })
              }, Ds.pictureName), (0, Ow.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, Ow.jsxs)("li", {
                  children: [(0, Ow.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Ts("skyblockGame:tideChartsLegendLit")]
                }), (0, Ow.jsxs)("li", {
                  children: [(0, Ow.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Ts("skyblockGame:tideChartsLegendClear")]
                }), null !== Ds.hereCell && (0, Ow.jsxs)("li", {
                  children: [(0, Ow.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Ts("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, Ow.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, Ow.jsx)("span", {
                  children: fs.turnsText
                }), (0, Ow.jsx)("span", {
                  children: fs.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Kl(ss) {
      var Qs;
      let {
        controller: fs
      } = ss;
      const {
        selectedLanguage: Ts
      } = (0, aw.D)(), ws = Ts.code;
      (0, Cs.useEffect)((() => {
        fs.setTranslator(((ss, Qs) => (0, aw.A)(ws, ss, Qs)), ws, ((ss, Qs) => (0, aw.v)(ws, ss, Qs)))
      }), [fs, ws]);
      const Ds = (0, Bw.i)(vs, fs.map.getSnapshot()),
        {
          openInGameMenuName: Ks
        } = (0, Kw.o)(["openInGameMenuName"]);
      return (0, Ow.jsxs)(Ow.Fragment, {
        children: [(0, Ow.jsx)(tK, {
          controller: fs.quests,
          display: fs.navigation.display
        }), Ds.enabled && !Ks && (0, Ow.jsx)(Iw, {
          controller: fs.navigation
        }), (0, Ow.jsx)(Aw, {
          controller: fs,
          minimap: Ds.enabled && (null === (Qs = Ds.presentation) || void 0 === Qs ? void 0 : Qs.minimap) && (0, Ow.jsx)(uw, {
            view: Ds.presentation.minimap,
            navigation: fs.navigation,
            controller: fs.map
          }),
          children: (0, Ow.jsx)(Yw, {
            controller: fs.quests,
            surface: "hud"
          })
        }), (0, Ow.jsx)(ZK, {
          controller: fs.navigation
        }), (0, Ow.jsx)(rK, {
          controller: fs.portalTransit
        }), (0, Ow.jsx)(YK, {
          controller: fs.dailyReward
        }), (0, Ow.jsx)(oK, {
          controller: fs.mailbox
        }), (0, Ow.jsx)(SK, {
          controller: fs.magmaward
        }), (0, Ow.jsx)(sl, {
          controller: fs.glowtide
        }), (0, Ow.jsx)(zD, {
          controller: fs.passage
        }), (0, Ow.jsx)(wl, {
          controller: fs.tideCharts
        }), (0, Ow.jsx)(Ql, {
          controller: fs.glowMeter
        }), (0, Ow.jsx)(QK, {
          controller: fs.reachLog
        }), (0, Ow.jsx)(fl, {
          controller: fs.hushWait
        }), (0, Ow.jsx)(PD, {
          controller: fs.lampLight
        }), (0, Ow.jsx)(pw, {
          controller: fs.skills,
          surface: "hud"
        })]
      })
    }

    function ll(ss) {
      let {
        controller: Qs
      } = ss;
      return (0, Ow.jsxs)(Ow.Fragment, {
        children: [(0, Ow.jsx)(rw, {
          controller: Qs.map,
          navigation: Qs.navigation
        }), (0, Ow.jsx)(pw, {
          controller: Qs.skills,
          surface: "menu"
        }), (0, Ow.jsx)(Yw, {
          controller: Qs.quests,
          surface: "menu"
        }), (0, Ow.jsx)(CD, {
          controller: Qs.dungeons
        }), (0, Ow.jsx)(ZD, {
          controller: Qs.collections
        }), (0, Ow.jsx)(tD, {
          controller: Qs.questGraph
        }), (0, Ow.jsx)(pD, {
          controller: Qs.forge
        }), (0, Ow.jsx)(VD, {
          controller: Qs.smuggler
        }), (0, Ow.jsx)(SD, {
          controller: Qs.keepersChair,
          lampLight: Qs.lampLight
        }), (0, Ow.jsx)(GK, {
          controller: Qs.reachLog,
          regulars: Qs.regulars,
          hiddenWaters: Qs.hiddenWaters
        }), (0, Ow.jsx)(DK, {
          controller: Qs.regulars
        }), (0, Ow.jsx)(gD, {
          controller: Qs.passage
        }), (0, Ow.jsx)(Dl, {
          controller: Qs.tideCharts
        }), (0, Ow.jsx)(kK, {
          controller: Qs.dialogue
        }), (0, Ow.jsx)(hK, {
          controller: Qs.autographs
        })]
      })
    }
    var Fl = fs(38435);
    const vl = xf + gf;

    function Ul(ss, Qs) {
      const fs = [{
        sound: "rpgKnifeSlice1",
        beat: xf,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: xf,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: xf,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: xf,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: xf,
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
        aB: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: vl + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        aB: !0,
        beat: vl + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: vl + 60,
        lead: 180,
        volume: .5 + .06 * ss,
        rate: .82 + .07 * ss
      }];
      return ss >= 4 && fs.push({
        sound: "exp_levelup",
        beat: vl + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Qs && fs.push({
        sound: "trumpetFlare",
        beat: vl + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), fs.push({
        sound: "harp_pling",
        beat: qf,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), fs
    }
    class Hl {
      constructor(ss) {
        this.deps = ss, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ss, Qs) {
        this.pending.delete(ss);
        const fs = this.deps.now();
        if (null === Qs) {
          var Ts;
          if ((null === (Ts = this.localHook) || void 0 === Ts ? void 0 : Ts.hookId) === ss) {
            const ss = fs >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ss)
          }
          return
        }
        const ws = fs + Qs;
        this.settle(ss, ws) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ss, {
          untilMs: fs + 1e3,
          biteAtMs: ws
        }))
      }
      getLocalHook() {
        var ss, Qs;
        return null !== (ss = null === (Qs = this.localHook) || void 0 === Qs ? void 0 : Qs.hookId) && void 0 !== ss ? ss : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ss = this.deps.now();
        for (const [Qs, {
            untilMs: fs,
            biteAtMs: Ts
          }] of this.pending)(this.settle(Qs, Ts) || ss > fs) && this.pending.delete(Qs)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ss, Qs) {
        const fs = this.deps.getLineOwner(ss);
        if (null === fs) return !1;
        if (!this.deps.isLocalPlayer(fs)) return !0;
        if (this.localHook = {
            hookId: ss,
            biteAtMs: Qs
          }, !this.deps.isHushWaiting()) {
          const [Qs, fs] = this.deps.getHookPosition(ss);
          this.deps.onCastLanded(Qs, fs)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var al = fs(3052);
    const Bl = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Ol = {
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
    class Al {
      constructor(ss) {
        this.deps = ss, this.tell = null
      }
      receiveTell(ss) {
        let {
          biteTellTier: Qs
        } = ss;
        this.tell = {
          tier: Qs,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ss) {
        const Qs = this.tell;
        if (this.tell = null, !ss) return;
        const fs = null !== Qs && this.deps.now() - Qs.atMs <= 3e3 ? Qs.tier : 0;
        this.deps.vibrate(Bl[fs])
      }
      burstAtHook() {
        const ss = this.tell,
          Qs = this.deps.getLocalHookPosition();
        null === ss || ss.burst || null === Qs || (ss.burst = !0, this.deps.playParticles(function(ss, Qs) {
          let [fs, Ts, ws] = Qs;
          const {
            count: Ds,
            rise: Ks,
            colour: ls
          } = Ol[ss], [Fs, vs, Us] = ls;
          return {
            texture: "glint",
            pos1: [fs - .3, Ts, ws - .3],
            pos2: [fs + .3, Ts + .2, ws + .3],
            dir1: [-.6, Ks, -.6],
            dir2: [.6, 1.4 * Ks, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Ds,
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
              minColor: [Fs, vs, Us, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Fs, vs, Us, 0],
              maxColor: [Fs, vs, Us, 0]
            }],
            blendMode: al.g.Add,
            hideDist: 48
          }
        }(ss.tier, Qs)))
      }
    }
    var Ml = fs(1326),
      yl = fs(2153),
      el = fs(34),
      nl = fs(40728),
      Nl = fs(192);
    const cl = Nl.i.Dy * Nl.i.playerEyeToHeightRatio;
    class Gl {
      constructor(ss) {
        this.host = ss, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      GH(ss) {
        this.lava = ss, this.nextUpdateAt = 0
      }
      kH() {
        var ss;
        const Qs = this.host.now();
        if (Qs < this.nextUpdateAt) return;
        this.nextUpdateAt = Qs + 250;
        const fs = this.host.playerPosition(),
          Ts = fs && this.findNearest([fs[0], fs[1] + cl, fs[2]]);
        if (!Ts || Ts.distance >= 40) return void this.stop();
        const ws = .5 * Math.min(1, (40 - Ts.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(ws) : this.loop = this.host.play("lavaFlow", ws, Ts.position, 40 + cl, 9, !0), null === (ss = this.loop) || void 0 === ss || ss.setPosition(Ts.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ss;
        null === (ss = this.loop) || void 0 === ss || ss.stop(), this.loop = null
      }
      findNearest(ss) {
        let Qs = -1,
          fs = 1 / 0;
        for (let Ts = 0; Ts < this.lava.length; Ts += 3) {
          const ws = this.lava[Ts] - ss[0],
            Ds = this.lava[Ts + 1] - ss[1],
            Ks = this.lava[Ts + 2] - ss[2],
            ls = ws * ws + Ds * Ds + Ks * Ks;
          ls < fs && (fs = ls, Qs = Ts)
        }
        return Qs < 0 ? null : {
          position: [this.lava[Qs], this.lava[Qs + 1], this.lava[Qs + 2]],
          distance: Math.sqrt(fs)
        }
      }
    }
    var jl = fs(2130),
      Cl = fs(40730);
    const kl = {
      "Grey Portal": "Gray"
    };
    for (const rl of Hs.Zc) kl[`${rl} Portal`] = rl;
    const hl = Object.keys(kl),
      Zl = Object.fromEntries(hl.map((ss => [ss, (0, Hs.Z)(Hs.J[`${(0,Hs.Ee)(kl[ss])}Team`])])));
    Object.fromEntries(hl.map((ss => [ss, Hs.J[`${(0,Hs.Ee)(kl[ss])}UiText`]])));
    class Ll {
      constructor(ss, Qs) {
        this.presentation = ss, this.portal = Qs, this.unlocked = void 0
      }
      GH(ss) {
        const Qs = !1 === this.unlocked && ss;
        this.unlocked = ss, this.kH();
        const {
          min: fs,
          max: Ts,
          unlockedBlock: ws
        } = this.portal;
        if (Qs && this.presentation.hasChunk(...fs)) {
          const [ss, Qs, Ds] = Zl[ws];
          this.presentation.playParticles({
            pos1: [...fs],
            pos2: Ts.map((ss => ss + 1)),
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
              minColor: [ss, Qs, Ds, 1],
              maxColor: [Math.min(255, ss + 55), Math.min(255, Qs + 55), Math.min(255, Ds + 90), 1]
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
      kH() {
        var ss;
        const Qs = this.unlocked ? this.portal.unlockedBlock : null !== (ss = this.portal.lockedBlock) && void 0 !== ss ? ss : "Light Gray Portal",
          {
            min: fs,
            max: Ts
          } = this.portal;
        for (let ws = fs[0]; ws <= Ts[0]; ws++)
          for (let ss = fs[1]; ss <= Ts[1]; ss++)
            for (let Ds = fs[2]; Ds <= Ts[2]; Ds++) this.presentation.hasChunk(ws, ss, Ds) && this.presentation.pN(ws, ss, Ds) !== Qs && this.presentation.xM(ws, ss, Ds, Qs)
      }
    }
    var dl = fs(40589);
    fs(40573);
    const tl = {
        farming_1: {
          raises: ss => "NPC" === ss.type && "chef" === ss.variation,
          rise: .4
        },
        fishing_1: {
          raises: ss => "Draugr Warper" === ss.type,
          rise: .4
        }
      },
      Jl = (ss, Qs, fs, ws) => {
        let {
          localPlayerId: Ds
        } = ws;
        const Ks = new Tw({
          translate: (ss, Qs) => (0, aw.A)(Ml.e.get().getCurrentLanguageCode(), ss, Qs),
          translateWithIcons: (ss, Qs) => (0, aw.v)(Ml.e.get().getCurrentLanguageCode(), ss, Qs),
          setMenuOpen: ss => {
            ss ? (0, bs.y)() : (0, bs.k)()
          },
          dismissMenu: bs.o,
          publishSkills: ss => {
            Ws.k.oU(VQ, ss, !0)
          },
          publishQuests: ss => {
            Ws.k.oU(gQ, ss, !0)
          },
          publishQuestNotification: ss => {
            Ws.k.oU(bQ, ss, !0)
          },
          publishDungeons: ss => {
            Ws.k.oU(RQ, ss, !0)
          },
          publishCollections: ss => {
            Ws.k.oU(yf, ss, !0)
          },
          publishMap: ss => {
            Ws.k.oU(vs, ss, !0)
          },
          publishHud: ss => {
            Ws.k.oU(sw, ss, !0)
          },
          publishPortalTransit: ss => {
            Ws.k.oU(nf, ss, !0)
          },
          isLoadingScreenUp: () => Kw.d.get("loadingOverlayVisible"),
          publishDailyReward: ss => {
            Ws.k.oU(jf, ss, !0)
          },
          publishMailbox: ss => {
            Ws.k.oU(Lf, ss, !0)
          },
          publishQuestGraph: ss => {
            Ws.k.oU(tf, ss, !0)
          },
          publishForge: ss => {
            Ws.k.oU(Sf, ss, !0)
          },
          publishSmuggler: ss => {
            Ws.k.oU(fT, ss, !0)
          },
          publishKeepersChair: ss => {
            Ws.k.oU(HT, ss, !0)
          },
          publishReachLog: ss => {
            Ws.k.oU(BT, ss, !0)
          },
          publishLampLight: ss => {
            Ws.k.oU(nT, ss, !0)
          },
          publishMagmaward: ss => {
            Ws.k.oU(cT, ss, !0)
          },
          publishGlowtide: ss => {
            Ws.k.oU(jT, ss, !0)
          },
          publishGlowMeter: ss => {
            Ws.k.oU(kT, ss, !0)
          },
          publishHushWait: ss => {
            Ws.k.oU(ZT, ss, !0)
          },
          publishPassage: ss => {
            Ws.k.oU(DT, ss, !0)
          },
          publishTideCharts: ss => {
            Ws.k.oU(dT, ss, !0)
          },
          publishRegulars: ss => {
            Ws.k.oU(qT, ss, !0)
          },
          publishHiddenWaters: ss => {
            Ws.k.oU(zT, ss, !0)
          },
          publishDialogue: ss => {
            Ws.k.oU(gT, ss, !0)
          },
          publishAutographs: ss => {
            Ws.k.oU(PT, ss, !0)
          },
          onDailyRewardStarted: ss => {
            rs.playSound(Ds, ss.day === hs ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ss, Qs) => {
            rs.playSound(Ds, "exp_collect", .35, 1 + .6 * ss / (Qs - 1)), Ws.k.oU(Cf, ss === Qs - 1)
          },
          onDailyRewardItemLanded: ss => {
            rs.playSound(Ds, "pickUp", .6, 1 + .15 * ss)
          },
          onMailboxStarted: () => {
            rs.playSound(Ds, "rpgMetalClick", .6, 1), rs.playSound(Ds, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            rs.sendCommand("skyblockDailyRewardDone")
          },
          journeyStorage: el.o,
          requestTracking: ss => {
            rs.sendCommand(`quests track ${ss}`)
          },
          requestDungeonEnter: (ss, Qs) => {
            rs.sendCommand(`dungeonEnter ${ss} ${Qs}`)
          },
          requestQuestJump: ss => {
            rs.sendCommand(`${us} jump ${ss}`)
          },
          requestQuestArrive: (ss, Qs) => {
            const fs = `${us} arrive ${ss}`;
            rs.sendCommand(Qs ? `${fs} complete` : fs)
          },
          requestForge: ss => {
            let {
              blade: Qs,
              guard: fs,
              handle: Ts
            } = ss;
            rs.sendCommand(`forge ${Qs} ${fs} ${Ts}`)
          },
          requestDialogue: () => {
            rs.sendCommand("quests dialogue")
          },
          requestSmuggle: (ss, Qs) => {
            rs.sendCommand(`smuggle ${ss} ${Qs}`)
          },
          requestKeepersChairAim: ss => {
            rs.sendCommand(`keeperschair-aim ${ss}`)
          },
          requestReachLogOpen: () => {
            rs.sendCommand("reachlog-open")
          },
          requestLampLight: ss => {
            rs.sendCommand(`${ss}`)
          },
          requestTravel: ss => {
            rs.sendCommand(`map travel ${ss.kind} ${ss.id} ${ss.requestId}`)
          }
        });
        let ls, Fs, Us, as, Bs, es, ns, Ns, cs, ks, Zs, ds, ts, rs, Is = null;
        const ms = tl[null !== fs && void 0 !== fs ? fs : ""],
          Es = (ss, Qs) => {
            null !== ms && void 0 !== ms && ms.raises(Qs) && rs.setNametagOffset(ss, ms.rise)
          },
          zs = new Al({
            getLocalHookPosition: () => {
              const ss = Rs.getLocalHook();
              return null !== ss && rs.checkValid(ss) ? rs.oN(ss) : null
            },
            playParticles: ss => {
              rs.playParticleEffect(ss)
            },
            vibrate: ss => {
              Xs.g.play("fishBite", ss)
            },
            now: () => performance.now()
          }),
          Rs = new Hl({
            getLineOwner: ss => rs.checkValid(ss) ? rs.getLineOwner(ss) : null,
            isLocalPlayer: ss => rs.isLocalPlayer(ss),
            getHookPosition: ss => {
              const [Qs, , fs] = rs.oN(ss);
              return [Qs, fs]
            },
            isHushWaiting: () => {
              var ss;
              return "waiting" === (null === (ss = Ks.hushWait.getSnapshot()) || void 0 === ss ? void 0 : ss.phase)
            },
            onCastLanded: (ss, Qs) => {
              Ks.tideCharts.castLanded(ss, Qs)
            },
            onLocalHookSettled: () => {
              zs.onLocalHookSettled()
            },
            onLocalWaitEnded: ss => {
              zs.onLocalWaitEnded(ss)
            },
            now: () => performance.now()
          }),
          Ps = new Gl({
            now: () => performance.now(),
            playerPosition: () => rs.checkValid(Ds) ? rs.oN(Ds) : null,
            play: (ss, Qs, fs, Ts, ws, Ks) => rs.playSound(Ds, ss, Qs, 1, {
              bs: fs,
              maxHearDist: Ts,
              refDistance: ws
            }, Ks)
          }),
          os = new Map;
        let Ss;
        return {
          onCreate: ss => {
            if (rs = ss, Is = new Cl.SkyblockEntityFacing(ss, ms ? Es : null), Ks.portalTransit.resumeArrival(null !== fs && void 0 !== fs ? fs : null), (null !== fs && void 0 !== fs ? fs : Ts) === Ts) {
              let ss = -1 / 0;
              Ss = Ws.k.subscribe("toggleMenu", (Qs => {
                const fs = performance.now();
                "inventory|Workbench" !== Qs || "cross_to_hub" !== Ks.quests.getTrackedQuestId() || fs - ss < 1e4 || (ss = fs, rs.sendCommand("skyblockWorkbenchOpened"))
              }))
            }
            for (const [Ts, ws] of Object.entries(null !== (Qs = ps[null !== fs && void 0 !== fs ? fs : ""]) && void 0 !== Qs ? Qs : {})) {
              var Qs;
              os.set(Ts, new Ll({
                hasChunk: (Qs, fs, Ts) => ss.isBlockInLoadedChunk(Qs, fs, Ts),
                pN: (Qs, fs, Ts) => ss.blockIdToBlockName(ss.getBlockId(Qs, fs, Ts)),
                xM: (Qs, fs, Ts, ws) => {
                  ss.xM(Qs, fs, Ts, ws)
                },
                playParticles: Qs => {
                  ss.playParticleEffect(Qs)
                }
              }, ws))
            }
            ts = (0, jl.c)((ss => (0, hQ.d)(ss) ? (0, hQ.c)(ss) : null)), Ks.resolveItemName = (Qs, fs) => {
              const Ts = ss.getItemStat(Ds, Qs, "displayName");
              return Ts && "object" === typeof Ts && "translationKey" in Ts ? fs(Ts.translationKey, (0, aw.u)(Ts.params, yl.d.shown)) : "string" === typeof Ts ? fs(Ts) : Qs
            }, Ks.quests.notifications.onShown = ss => {
              "quest" === ss ? rs.playSound(Ds, "magicAccent1", 1, 1) : "skillLevel" === ss ? rs.playSound(Ds, "magicAccent1", 1, .6) : "landmark" === ss ? rs.playSound(Ds, "trumpetFlare", 1, .6) : "npcNote" === ss ? rs.playSound(Ds, "magicAccent2", .8, 1.1) : "started" === ss ? rs.playSound(Ds, (0, Fl.f)("bigDrumSwish"), 1, 1) : rs.playSound(Ds, (0, Fl.f)("rpgHandleSmallLeather"), 1, 1)
            }, Ks.forge.onPartSelected = () => {
              rs.playSound(Ds, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Ks.forge.onOpened = () => {
              ! function(ss) {
                ss.preloadSounds(Ul(4, !0).map((ss => ss.sound)))
              }(ss)
            }, Ks.forge.onForgeStarted = (Qs, fs, Ts) => function(ss, Qs, fs, Ts, ws) {
              const Ds = [],
                Ks = [],
                ls = fs => {
                  const Ts = ss.playSound(Qs, fs.aB ? (0, Fl.f)(fs.sound) : fs.sound, fs.volume, fs.rate);
                  Ts && (Ks.push(Ts), void 0 !== fs.cutAfter && Ds.push(setTimeout((() => {
                    Ts.fade(Ts.getVolume(), 0, 300)
                  }), fs.cutAfter)))
                };
              for (const Fs of Ul(fs, Ts)) ws ? Ds.push(setTimeout((() => {
                ls(Fs)
              }), Math.max(0, Fs.beat - Fs.lead / Fs.rate))) : Fs.beat !== xf && "magicAccent2" !== Fs.sound && "trumpetFlare" !== Fs.sound || ls(Fs);
              return () => {
                for (const ss of Ds) clearTimeout(ss);
                for (const ss of Ks) ss.fade(ss.getVolume(), 0, 120)
              }
            }(ss, Ds, Qs, fs, Ts), Ks.smuggler.onBought = () => {
              (0, nl.d)(rs, Ds)
            }, Ks.compass.register(new Os(Ks.map, !0)), Ks.compass.register(new Os(Ks.map, !1)), Ks.compass.register(new Ms(Ks.map)), Ks.compass.register(new ys((() => Ks.quests.getSnapshot().compassTarget)));
            for (const fs of ["enemy", "npc"]) Ks.compass.register(new As(Ks.map, fs, (Qs => ss.checkValid(Qs) ? ss.oN(Qs) : void 0), (Qs => ss.isAlive(Qs))))
          },
          onAfterRender: (ss, Qs) => {
            const fs = rs.checkValid(Ds) ? rs.oN(Ds) : null;
            Ks.navigation.afterRender(fs, performance.now(), Qs), Ks.glowtide.afterRender(fs, Qs.cameraHeading), Ks.tideCharts.afterRender(fs), Rs.afterRender()
          },
          onClose: () => {
            var ss, Qs, fs, Ts, ws, Ds, vs, Hs, Os, As, Ms, ys, es, Gs, Cs;
            Ss && Ws.k.unsubscribe(Ss), null === (ss = ts) || void 0 === ss || ss(), Ps.dispose(), null === (Qs = Is) || void 0 === Qs || Qs.dispose(), Rs.dispose(), Ks.dispose(), null === (fs = ls) || void 0 === fs || fs(), null === (Ts = Fs) || void 0 === Ts || Ts(), null === (ws = Us) || void 0 === ws || ws(), null === (Ds = as) || void 0 === Ds || Ds(), null === (vs = Bs) || void 0 === vs || vs(), null === (Hs = ns) || void 0 === Hs || Hs(), null === (Os = undefined) || void 0 === Os || Os(), null === (As = Ns) || void 0 === As || As(), null === (Ms = cs) || void 0 === Ms || Ms(), null === (ys = ks) || void 0 === ys || ys(), null === (es = Zs) || void 0 === es || es(), null === (Gs = undefined) || void 0 === Gs || Gs(), null === (Cs = ds) || void 0 === Cs || Cs()
          },
          onPlayerChangeBlock: (ss, Qs, Ts, ws, ls, Fs) => {
            if (ss === Ds && "Air" === Fs) {
              const ss = rs.getClientOption(Ds, "creative");
              Ks.skills.predictBlock([Qs, Ts, ws], ls, ss);
              const Fs = function(ss, Qs) {
                  if ("hub" === Qs || "farming_1" === Qs || "mining_1" === Qs) return !is.has(ss) || "hub" !== Qs && "mining_1" !== Qs ? Object.hasOwn(qs, ss) ? qs[ss] : void 0 : xs
                }(ls, fs),
                vs = ("hub" === fs || "mining_1" === fs) && (Hs.Jd.some((ss => ss === ls)) || Object.hasOwn(Vs, ls) || "mining_1" === fs && "Block of Coal" === ls);
              ss || void 0 === Fs && !vs || rs.xM(Qs, Ts, ws, null !== Fs && void 0 !== Fs ? Fs : xs)
            }
          },
          onPlayerAttackEntity: (ss, Qs) => {
            if (ss !== Ds || "Player" !== rs.getEntityType(Qs)) return;
            const [fs, Ts, ws] = rs.oN(Qs);
            rs.burstParticlePreset("critical", [fs, Ts + 1, ws], 10)
          },
          onChangeBlockFail: ss => {
            for (const {
                nT: Qs
              }
              of ss) Ks.skills.rejectBlock(Qs)
          },
          onReceivedMessageFromServer: (ss, Qs) => {
            if ("skyblockGatedPortal" === ss) {
              var fs;
              const [ss, Ts] = Qs;
              return void(null === (fs = os.get(ss)) || void 0 === fs || fs.GH(Ts))
            }
            if ("skyblockDailyReward" === ss) return void Ks.dailyReward.GH(Qs);
            if ("skyblockMailbox" === ss) return void Ks.mailbox.GH(Qs);
            if ("skyblockPortalTransit" === ss) return void Ks.portalTransit.GH(Qs);
            if ("skyblockLava" === ss) return void Ps.GH(Qs);
            if ("skyblockForge" === ss) return void Ks.forge.GH(Qs);
            if ("skyblockMagmaward" === ss) return void Ks.magmaward.GH(Qs);
            if ("skyblockGlowtide" === ss) return void Ks.glowtide.GH(Qs);
            if ("skyblockGlowMeter" === ss) return void Ks.glowMeter.GH(Qs);
            if ("skyblockHushWait" === ss) return void Ks.hushWait.GH(Qs);
            if ("skyblockPassage" === ss) {
              const ss = Qs;
              return Ks.passage.GH(ss), Ks.reachLog.receivePassagePhase(ss.passagePhase), ks ??= (0, Gs.u)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Ks.passage.show
              }), void Ks.keepersChair.receivePassage({
                keepersChairPassagePhase: ss.passagePhase,
                keepersChairPassageNextPhase: ss.passageNextPhase,
                keepersChairPassageTurnsInMs: ss.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ss) {
              const ss = Qs;
              return Ks.tideCharts.GH(ss), void(ss.tideCharts.length > 0 && (Zs ??= (0, Gs.u)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Ks.tideCharts.show
              })))
            }
            if (ss === Ys.A) {
              var Ts;
              const {
                hookId: ss,
                waiting: fs
              } = Qs;
              return void Rs.hookWaiting(ss, null !== (Ts = null === fs || void 0 === fs ? void 0 : fs.remainingMs) && void 0 !== Ts ? Ts : null)
            }
            if ("skyblockBiteTell" === ss) return void zs.receiveTell(Qs);
            if ("skyblockSmuggler" === ss) return void Ks.smuggler.GH(Qs);
            if ("skyblockKeepersChair" === ss) return Ks.keepersChair.GH(Qs), void Ks.lampLight.setAtChair(Ks.keepersChair.isAtChair());
            if ("skyblockLampLight" === ss) {
              const ss = Qs;
              var ws;
              if (Ks.lampLight.GH(ss), ss.lampLightReleasing) cs ??= (0, Gs.u)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Ks.lampLight.setRelease(!1)
                }
              });
              else null === (ws = cs) || void 0 === ws || ws(), cs = void 0;
              return
            }
            if ("skyblockRegulars" === ss) return void Ks.regulars.GH(Qs);
            if ("skyblockHiddenWaters" === ss) return void Ks.hiddenWaters.GH(Qs);
            if ("skyblockReachLog" === ss) return Ks.reachLog.GH(Qs), void(Ns ??= (0, Gs.u)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: AT
              },
              onClick: Ks.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ss) {
              for (const [ss, fs, Ts, ws] of Qs) rs.xM(ss, fs, Ts, ws);
              return
            }
            if ("skyblockHud" === ss) Ks.receiveHud(Qs);
            else if ("skyblockMap" === ss) Ks.map.GH(Qs);
            else if (ss === gs.f) Ks.skills.GH(Qs);
            else if (ss === Ls && "dialogue" === Qs.kind) Ks.dialogue.GH(Qs);
            else if (ss === Ls) Ks.quests.GH(Qs);
            else if ("skyblockDungeons" === ss) Ks.dungeons.GH(Qs);
            else if ("sbCollections" === ss) Ks.collections.GH(Qs);
            else if ("skyblockQuestGraph" === ss) Ks.questGraph.GH(Qs);
            else {
              if ("skyblockAutographs" !== ss) return;
              Ks.autographs.GH(Qs)
            }
            if (!Fs && Ks.map.getSnapshot().enabled) {
              const ss = (0, Gs.u)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Ks.map.show
                }),
                Qs = (0, bs.D)(Ks.map.show);
              Fs = () => {
                ss(), Qs()
              }
            }!Us && Ks.skills.getSnapshot().enabled && (Us = (0, Gs.u)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Ks.skills.show
            })), !ns && Ks.collections.getSnapshot().enabled && (ns = (0, Gs.u)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Ks.collections.show
            })), !as && Ks.quests.getSnapshot().enabled && (as = (0, Gs.u)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Ks.quests.show
            })), !ds && Ks.autographs.getSnapshot().enabled && (ds = (0, Gs.u)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Ks.autographs.show
            }));
            const Ds = Ks.dungeons.getSnapshot().enabled;
            var vs;
            (Us || as || Ds) && es !== Ds && (es = Ds, null === (vs = Bs) || void 0 === vs || vs(), Bs = (0, Gs.u)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: dl
              },
              disabled: !Ds,
              panel: !0,
              onClick: Ks.dungeons.show
            }));
            ls || (ls = (0, bs.L)((0, Cs.createElement)(Kl, {
              controller: Ks
            }), {
              content: (0, Cs.createElement)(ll, {
                controller: Ks
              }),
              onClose: Ks.close
            }))
          },
          kH: () => {
            var ss;
            for (const Qs of os.values()) Qs.kH();
            Ps.kH(), null === (ss = Is) || void 0 === ss || ss.kH(), Ks.skills.kH(), Ks.quests.kH(), Ks.dailyReward.kH(), Ks.mailbox.kH(), Ks.map.kH()
          }
        }
      }
  },
  40552: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      f: () => ws
    });
    var Ts = fs(351);
    const ws = (0, Ts.Qb)([0, 0, -1]),
      Ds = [{
        name: "S",
        bearing: (0, Ts.Qb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Ts.Qb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: ws
      }, {
        name: "W",
        bearing: (0, Ts.Qb)([1, 0, 0])
      }]
  },
  40546: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ws,
      h: () => Ds
    });
    var Ts = fs(40552);

    function ws(ss, Qs, fs) {
      return [100 * (fs.mapMaxX - ss) / (fs.mapMaxX - fs.mapMinX), 100 * (Qs - fs.mapMinZ) / (fs.mapMaxZ - fs.mapMinZ)]
    }

    function Ds(ss, Qs, fs, Ds) {
      const [Ks, ls] = ws(ss, Qs, Ds), Fs = Ts.f - fs;
      return {
        rotation: Fs,
        transform: `rotate(${Fs}rad) translate(-${Ks}%, -${ls}%)`
      }
    }
  },
  38379: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      f: () => Ts
    });
    const Ts = "skyblockSkills",
      ws = "skills_test_gym"
  },
  40616: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  40622: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  40631: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  40635: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  40641: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  40647: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  40655: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  40661: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  40667: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  40669: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  40672: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  40678: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  40687: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  40695: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);