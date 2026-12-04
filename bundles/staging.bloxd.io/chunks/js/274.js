export const id = 274;
export const ids = [66, 274];
export const modules = {
  41869: (ss, ds, xs) => {
    var fs = {
      "./combat_1.png": 41871,
      "./dungeon_crumbling_crypt.png": 41874,
      "./dungeon_frozen_hollow.png": 41878,
      "./dungeon_wildwood_grove.png": 41885,
      "./dungeons.png": 41889,
      "./farming_1.png": 41897,
      "./fishing_1.png": 41904,
      "./hub.png": 41911,
      "./island.png": 41915,
      "./mining_1.png": 41922,
      "./mining_1_bridge.png": 41925,
      "./mining_1_gallery.png": 41930,
      "./mining_1_hollow.png": 41932,
      "./mining_1_village.png": 41939
    };

    function Bs(ss) {
      var ds = Gs(ss);
      return xs(ds)
    }

    function Gs(ss) {
      if (!xs.o(fs, ss)) {
        var ds = new Error("Cannot find module '" + ss + "'");
        throw ds.code = "MODULE_NOT_FOUND", ds
      }
      return fs[ss]
    }
    Bs.keys = function() {
      return Object.keys(fs)
    }, Bs.resolve = Gs, ss.exports = Bs, Bs.id = 41869
  },
  41966: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      f: () => Gs
    });
    const fs = new WeakMap;

    function Bs(ss, ds) {
      return fs.set(ss, ds), ss
    }

    function Gs(ss) {
      var ds;
      return null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : null
    }
  },
  41824: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor(ss, ds, xs) {
        this.EE = ss, this.beforeOpen = ds, this.afterClose = xs, this.open = !1, this.UK = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.UK && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.UK = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.UK || (this.snapshot = this.buildSnapshot(), this.EE(this.snapshot))
      }
    }
  },
  41984: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      SkyblockEntityFacing: () => Xs,
      needsSkyblockEntityFacing: () => Ys
    });
    var fs = xs(735),
      Bs = xs(3409),
      Gs = xs(41991);

    function Ys(ss, ds) {
      if (ss.metaInfo === fs.d || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
      if ("Pig" === ss.type) return "sitting" === ss.pose;
      if ("Person" !== ss.meshKind || void 0 === ss.meshOpts) return !1;
      let xs = null === ds || void 0 === ds ? void 0 : ds.get(ss.meshOpts);
      if (void 0 === xs) {
        var Gs, Ys;
        const fs = (0, Bs.g)(ss);
        xs = !1, "pig_napoleon" === (null === fs || void 0 === fs || null === (Gs = fs.opts.textures) || void 0 === Gs ? void 0 : Gs.head) ? xs = !0 : "npc_pig_head" === (null === fs || void 0 === fs || null === (Ys = fs.opts.textures) || void 0 === Ys ? void 0 : Ys.head) && (xs = "sitting" === fs.opts.pose || "sitting"), ds && (ds.size >= 256 && ds.clear(), ds.set(ss.meshOpts, xs))
      }
      return "sitting" === xs ? "sitting" === ss.pose : xs
    }(0, Gs.e)("skyblock", ((ss, ds) => {
      ds.setFacingTolerance(Ys(ss) ? 0 : null)
    }));
    class Xs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ss, this.alsoVisit = ds, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ss => {
          var ds;
          const xs = this.api.getEntityInfo(ss);
          xs && (Ys(xs, this.meshFacingCache) && (this.api.setFacingTolerance(ss, 0), this.nextFacing.add(ss)), null === (ds = this.alsoVisit) || void 0 === ds || ds.call(this, ss, xs))
        }
      }
      zE() {
        const {
          api: ss
        } = this, ds = this.nextFacing;
        ss.forEachEntity(this.visit);
        for (const xs of this.facing) ds.has(xs) || ss.setFacingTolerance(xs, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ds
      }
      dispose() {
        for (const ss of this.facing) this.api.setFacingTolerance(ss, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  41801: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => CG
    });
    var fs = xs(41751);
    const Bs = "island";
    var Gs = xs(41809);

    function Ys(ss, ds, xs) {
      const fs = "local" === ds,
        Ys = ss.background,
        rs = ds => Ys ? (0, Gs.b)(ds[0] - ss.mapOrigin[0], ds[2] - ss.mapOrigin[2], Ys.bounds) : [50, 50],
        Es = (ss.insideDungeon ? [] : ss.landmarks).map((ss => {
          var ds, fs;
          return {
            id: ss.id,
            name: xs(ss.visited && ss.nameKey ? null !== (ds = ss.mapLabelKey) && void 0 !== ds ? ds : ss.nameKey : "skyblockGame:mapUnknown"),
            icon: ss.visited && null !== (fs = ss.icon) && void 0 !== fs ? fs : "unknown",
            visited: ss.visited,
            current: !1,
            position: rs(ss.position),
            travelKind: "landmark",
            travelId: ss.id
          }
        })),
        qs = ss.zones.map((ds => {
          var fs;
          return {
            id: ds.id,
            name: xs(ds.visited && ds.nameKey ? ds.nameKey : "skyblockGame:mapUnknown"),
            icon: ds.visited && null !== (fs = ds.icon) && void 0 !== fs ? fs : "unknown",
            visited: ds.visited,
            current: ds.id === ss.zoneId,
            position: ds.position,
            thumbnail: ds.visited ? ds.id : void 0,
            travelKind: "zone",
            travelId: ds.id
          }
        })),
        Ns = ss.insideDungeon || !Ys ? [] : ss.portals.map((ss => {
          var ds;
          return {
            id: ss.id,
            name: xs(null !== (ds = ss.nameKey) && void 0 !== ds ? ds : "skyblockGame:mapUnknown"),
            icon: ss.visited ? "dungeons" === ss.destination ? "portal_orange" : "portal" : "unknown",
            visited: ss.visited,
            current: !1,
            position: rs(ss.position),
            colour: ss.colour,
            travelKind: "zone",
            travelId: ss.destination
          }
        })),
        Ks = fs ? Es : qs,
        ws = Ks.filter((ss => ss.visited)).length,
        Ls = Ys ? (Ys.bounds.mapMaxX - Ys.bounds.mapMinX) / (Ys.bounds.mapMaxZ - Ys.bounds.mapMinZ) : 2,
        Vs = Ys ? JSON.stringify([Ys.bounds, ss.mapOrigin]) : "";
      return {
        local: fs,
        points: Ks,
        portals: fs ? Ns : [],
        progress: Ks.length ? xs("skyblockGame:mapDiscovered", {
          current: String(ws),
          total: String(Ks.length)
        }) : null,
        percent: Ks.length ? 100 * ws / Ks.length : 0,
        canTravel: [...Ks, ...fs ? Ns : []].some((ss => ss.visited && !ss.current)),
        noLandmarks: fs && !ss.insideDungeon && 0 === Es.length,
        background: Ys ? {
          imageKey: Ys.imageKey,
          fallbackImageKey: ss.zoneId,
          geometryKey: Vs,
          label: xs(Ys.labelKey),
          colour: Ys.backgroundColour,
          ratio: Ls
        } : null,
        connections: Xs(ss.zones),
        minimap: Ys ? {
          imageKey: Ys.imageKey,
          fallbackImageKey: ss.zoneId,
          geometryKey: Vs,
          label: xs(Ys.labelKey),
          colour: Ys.backgroundColour,
          caption: xs(ss.zoneId === Bs ? "skyblockGame:zoneIsland" : Ys.labelKey),
          width: (Ys.bounds.mapMaxX - Ys.bounds.mapMinX) / Ys.minimapSpan * 100 + "%",
          height: (Ys.bounds.mapMaxZ - Ys.bounds.mapMinZ) / Ys.minimapSpan * 100 + "%",
          markers: [...Es, ...Ns]
        } : null
      }
    }

    function Xs(ss) {
      const ds = new Set;
      return ss.flatMap((xs => xs.connections.flatMap((fs => {
        const Bs = ss.find((ss => ss.id === fs)),
          Gs = [xs.id, fs].sort().join("|");
        return !Bs || ds.has(Gs) ? [] : (ds.add(Gs), [{
          id: `${xs.id}-${fs}`,
          start: xs.position,
          end: Bs.position,
          explored: xs.visited && Bs.visited
        }])
      }))))
    }
    var rs = xs(41824);
    class Es extends rs.c {}
    const qs = "skyblockMapView";
    class Ns extends Es {
      constructor(ss, ds, xs) {
        let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ss, Bs, Gs), this.requestTravel = ds, this.translate = xs, this.now = Ys, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (ss, ds) => {
          if (!this.map || this.pending || this.UK) return;
          const xs = ("zone" === ss ? this.map.zones : this.map.landmarks).find((ss => ss.id === ds));
          if (xs) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in xs && !xs.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (xs.visited)
              if ("zone" === ss && ds === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const xs = ++this.nextRequestId;
                this.pending = {
                  requestId: xs,
                  expiresAt: this.now() + fs.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ss,
                  mapTravelTargetId: ds,
                  mapTravelRequestId: xs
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
      ZE(ss) {
        var ds;
        if (!this.UK)
          if ("entities" !== ss.kind)
            if ("open" !== ss.kind) {
              var xs, fs;
              if ("snapshot" === ss.kind)(null === (xs = ss.snapshot) || void 0 === xs ? void 0 : xs.zoneId) !== (null === (fs = this.map) || void 0 === fs ? void 0 : fs.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ss.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ss.kind) {
                var Bs;
                ss.requestId === (null === (Bs = this.pending) || void 0 === Bs ? void 0 : Bs.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ss.requestId === (null === (ds = this.pending) || void 0 === ds ? void 0 : ds.requestId)) {
                var Gs;
                this.pending = null, this.feedbackKey = null !== (Gs = ss.errorKey) && void 0 !== Gs ? Gs : "", null === ss.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ss.entities
      }
      zE() {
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
          presentation: this.map ? Ys(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Ks = xs(456);
    const ws = 67.5 * Math.PI / 180;

    function Ls(ss, ds) {
      const xs = Math.abs(ss);
      if (xs > ws || ds.trackHalfWidth <= 0) return null;
      const fs = ds.trackHalfWidth,
        Bs = ds.screenHalfWidth / (ds.tanHalfFovX * Math.max(.5, Math.cos(ds.pitch))),
        Gs = Math.min(Math.atan(.6 * fs / Bs), .75 * ws),
        Ys = Bs * Math.tan(Gs);
      let Xs;
      if (xs <= Gs) Xs = Bs * Math.tan(xs);
      else {
        const ss = ws - Gs,
          ds = Math.max(0, Bs * ss / (Math.cos(Gs) ** 2 * (fs - Ys)) - 1),
          rs = (xs - Gs) / ss;
        Xs = Ys + (fs - Ys) * (1 + ds) * rs / (1 + ds * rs)
      }
      return 50 + Math.sign(ss) * Xs * 50 / fs
    }
    class Vs {
      constructor(ss, ds) {
        this.map = ss, this.visited = ds, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = ds ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ss = this.map.getSnapshot().map;
        return !ss || ss.insideDungeon ? [] : ss.landmarks.filter((ss => ss.visited === this.visited)).map((ss => {
          var ds, xs;
          return {
            id: `landmark:${ss.id}`,
            position: ss.position,
            icon: null !== (ds = ss.icon) && void 0 !== ds ? ds : "unknown",
            nameKey: null !== (xs = ss.nameKey) && void 0 !== xs ? xs : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Fs {
      constructor(ss, ds, xs, fs) {
        this.map = ss, this.kind = ds, this.position = xs, this.alive = fs, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = ds, this.range = "enemy" === ds ? 48 : 64, this.limit = 12
      }
      JR(ss) {
        if ("enemy" !== this.kind || this.alive(ss.wJ)) return this.position(ss.wJ)
      }
      getPoints() {
        const ss = [];
        for (const fs of this.map.getEntities()) {
          if (fs.kind !== this.kind || "enemy" === this.kind && !this.alive(fs.compassEntityId)) continue;
          const Bs = this.position(fs.compassEntityId);
          var ds, xs;
          if (Bs) ss.push({
            id: `${this.kind}:${fs.compassEntityId}`,
            wJ: fs.compassEntityId,
            kind: this.kind,
            icon: null !== (ds = fs.icon) && void 0 !== ds ? ds : fs.npcSkin ? `npc_${fs.npcSkin}` : this.kind,
            displayName: fs.displayName,
            position: Bs,
            nameKey: null !== (xs = fs.nameKey) && void 0 !== xs ? xs : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return ss
      }
    }
    class is {
      constructor(ss) {
        this.map = ss, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const ss = this.map.getSnapshot().map;
        return !ss || ss.insideDungeon ? [] : ss.portals.map((ss => {
          var ds;
          return {
            id: "portal:" + ss.id,
            kind: "portal",
            position: ss.position,
            nameKey: null !== (ds = ss.nameKey) && void 0 !== ds ? ds : "skyblockGame:compassUnvisitedZone",
            icon: ss.visited ? "dungeons" === ss.destination ? "portal_orange" : "portal" : "unknown",
            colour: ss.colour
          }
        }))
      }
    }
    class Os {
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

    function ps(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.position;
      const Bs = fs[0] - ds[0],
        Gs = fs[2] - ds[2];
      return {
        ...ss,
        position: fs,
        offset: Ks.e.computeShortestRotation(xs, (0, Ks.Yb)([Bs, 0, Gs])),
        distance: Math.hypot(Bs, fs[1] - ds[1], Gs)
      }
    }
    let us;

    function gs(ss, ds) {
      var xs;
      return (null === (xs = us) || void 0 === xs ? void 0 : xs.locale) !== ds && (us = {
        locale: ds,
        near: new Intl.NumberFormat(ds, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(ds, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ss < 10 ? us.near : us.far).format(ss)
    }
    class es {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ss) {
        return this.providers.set(ss.id, ss), this.refreshAt = 0, () => {
          this.providers.get(ss.id) === ss && (this.providers.delete(ss.id), this.refreshAt = 0)
        }
      }
      frame(ss, ds, xs) {
        if (xs >= this.refreshAt) {
          this.refreshAt = xs + 200, this.candidates = [];
          for (const ds of this.providers.values()) {
            if (!ds.enabled) continue;
            const xs = ds.getPoints().map((ds => {
              const xs = ds.position;
              return {
                point: ds,
                distance: Math.hypot(xs[0] - ss[0], xs[1] - ss[1], xs[2] - ss[2])
              }
            })).filter((ss => ss.distance <= ds.range)).sort(((ss, ds) => ss.distance - ds.distance)).slice(0, ds.limit);
            for (const {
                point: ss
              }
              of xs) this.candidates.push({
              provider: ds,
              point: ss
            })
          }
        }
        const fs = [];
        for (const {
            point: Bs,
            provider: Gs
          }
          of this.candidates) {
          if (!Gs.enabled) continue;
          const xs = Gs.JR ? Gs.JR(Bs) : Bs.position;
          if (xs) {
            const Gs = ps(Bs, ss, ds, xs);
            Math.abs(Gs.offset) <= ws && fs.push(Gs)
          }
        }
        return fs
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Rs = xs(3875),
      Ss = xs(66);
    const bs = [{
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
      Ws = bs.length;

    function cs(ss) {
      return ss >= Ws ? 1 : ss + 1
    }
    const Hs = "skyblockQuests",
      vs = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Us = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Ts(ss) {
      let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const xs = Math.max(0, Math.floor(ss)),
        fs = Math.floor(xs % 1e3 / 100),
        Bs = Math.floor(xs / 1e3),
        Gs = Bs % 60,
        Ys = Math.floor(Bs / 60),
        Xs = Ys % 60,
        rs = Math.floor(Ys / 60),
        Es = ss => ss < 10 ? `0${ss}` : String(ss),
        qs = ds ? `.${fs}` : "";
      return rs > 0 ? `${rs}:${Es(Xs)}:${Es(Gs)}${qs}` : `${Xs}:${Es(Gs)}${qs}`
    }
    const ys = "skyblockDevQuests",
      Zs = "none",
      Cs = {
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
      As = "Compressed Messy Stone",
      zs = {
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
      as = ["Stone", "Diorite", "Andesite", "Granite"],
      ls = new Set(as),
      os = (Object.keys(zs), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const ms = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Is(ss, ds) {
      const xs = Math.floor(5 * ss / (2 * ds + 1));
      return Math.min(4, Math.max(0, xs))
    }
    var Qs = xs(776);
    var ks = xs(39345);
    var Ps = xs(3872),
      ns = xs(19),
      Ms = xs(10929);
    const ts = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      hs = 1e3;

    function Ds(ss) {
      return Math.max(0, ss)
    }

    function sj(ss) {
      return 1 + .01 * Ds(ss)
    }

    function jj(ss) {
      return 1 + .005 * Ds(ss)
    }

    function dj(ss) {
      return 1 + .005 * Ds(ss)
    }

    function xj(ss) {
      return .01 * Ds(ss)
    }

    function fj(ss) {
      return 150 / (150 + Ds(ss))
    }

    function Jj(ss) {
      return 1 + .002 * Ds(ss)
    }

    function Bj(ss) {
      return Math.round(10 * ss) / 10
    }

    function Gj(ss, ds) {
      switch (ss) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Bj(100 * (jj(ds) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Bj(100 * (sj(ds) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Bj(100 * (dj(ds) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Bj(100 * xj(ds))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Bj(100 * (1 - fj(ds)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Bj(100 * (Jj(ds) - 1))
          }
      }
    }

    function Yj(ss) {
      return "farming" === ss ? 200 : 100
    }

    function Xj(ss, ds) {
      if (!Number.isSafeInteger(ss) || ss < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const xs = Yj(ds),
        fs = ss => function(ss, ds) {
          return Yj(ss) * ds * (ds + 1) / 2
        }(ds, ss);
      let Bs = Math.min(hs, Math.floor((Math.sqrt(8 * ss / xs + 1) - 1) / 2));
      return Bs < hs && fs(Bs + 1) <= ss ? Bs++ : fs(Bs) > ss && Bs--, {
        totalXp: ss,
        level: Bs,
        xpIntoLevel: ss - fs(Bs),
        xpForNextLevel: Bs === hs ? null : xs * (Bs + 1)
      }
    }
    const rj = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function Ej(ss) {
      return rj.has(ss)
    }
    const qj = new Set(Ks.Qb);

    function Nj(ss) {
      return qj.has(ss)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const Kj = {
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
      wj = {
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
      Lj = {
        ...wj,
        ...Object.fromEntries(Object.entries(os).map((ss => {
          let [ds, xs] = ss;
          return [ds, 9 * wj[xs]]
        })))
      },
      Vj = {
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
      Fj = {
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
    const ij = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Oj = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function pj(ss) {
      return `rgb(${Oj[ss].join(", ")})`
    }

    function uj(ss, ds, xs) {
      if (!xs) return ss(ds);
      const fs = {};
      for (const [Bs, Gs] of Object.entries(xs)) fs[Bs] = "string" === typeof Gs ? Gs : ss(Gs.translationKey);
      return ss(ds, fs)
    }
    class gj {
      constructor(ss, ds) {
        this.now = ss, this.getJournal = ds, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.er = !1, this.onShown = () => {}
      }
      enqueue(ss) {
        const ds = ej(ss);
        if (ds) this.pending.push(ss);
        else {
          const ds = this.pending.findIndex(ej);
          this.pending.splice(-1 === ds ? this.pending.length : ds, 0, ss)
        }
        return (null === this.current || null !== this.followUp && !ds) && (this.advance(), !0)
      }
      setHeld(ss) {
        return this.er = ss, !ss && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      zE() {
        const ss = this.getJournal(),
          ds = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === ds ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === ds || void 0 === ds ? void 0 : ds.kind) && ss && ss.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === ds || void 0 === ds ? void 0 : ds.kind)) {
          const ss = this.findFollowUp(this.current);
          if ("step" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || ss.questId !== ds.questId || ss.step.id !== ds.step.id) return this.showFollowUp(ss, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ss, ds, xs) {
        var fs, Bs, Gs, Ys;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ss, xs);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ss);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ss, ds);
        const {
          questCompletionKind: Xs,
          questCompletionNameKey: rs
        } = this.current, Es = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, qs = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Ns = "step" === (null === (fs = this.followUp) || void 0 === fs ? void 0 : fs.kind) ? this.followUp : null, Ks = "explore" === (null === (Bs = this.followUp) || void 0 === Bs ? void 0 : Bs.kind);
        let ws;
        return ws = Ks ? ss("skyblockGame:questExploreTitle") : null !== Ns ? "quest" === Xs ? ss("skyblockGame:questNextQuestTitle", {
          quest: ss(Ns.questNameKey)
        }) : ss("skyblockGame:questNextStepTitle") : ss("started" === Xs ? "skyblockGame:questStartedTitle" : "quest" === Xs ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Xs : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: ws,
          name: Ks ? ds("skyblockGame:questExploreName") : null !== Ns ? uj(ds, Ns.step.nameKey, Ns.step.nameParams) : uj(ds, rs, Es),
          description: Ks ? ds("skyblockGame:questExploreDescription") : null === Ns ? null : uj(ds, Ns.step.descriptionKey, Ns.step.descriptionParams),
          reward: null === this.followUp && qs > 0 ? ds("skyblockGame:questCoinRewardSuffix", {
            amount: qs.toLocaleString(xs)
          }) : null,
          iconItem: null !== (Gs = null === Ns || void 0 === Ns ? void 0 : Ns.step.questIconItem) && void 0 !== Gs ? Gs : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Ns && (null === (Ys = this.getJournal()) || void 0 === Ys ? void 0 : Ys.trackedQuestId) === Ns.questId ? Ns.step.nameKey : null
        }
      }
      getSkillLevelView(ss, ds, xs) {
        let {
          skill: fs,
          beforeLevel: Bs,
          level: Gs
        } = ss;
        const Ys = Gj(fs, Bs),
          Xs = Gj(fs, Gs);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: ds(`skyblockGame:${fs}`),
          name: ds("skyblockGame:skillLevelUp", {
            to: Gs.toLocaleString(xs)
          }),
          description: Ys.percent === Xs.percent ? null : ds(`${Xs.translationKey}Change`, {
            before: Ys.percent.toLocaleString(xs),
            after: Xs.percent.toLocaleString(xs)
          }),
          reward: null,
          iconItem: ij[fs],
          accent: pj(fs),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ss, ds) {
        let {
          landmarkNameKey: xs
        } = ss;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: ds("skyblockGame:landmarkDiscovered"),
          name: ds(xs),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ss, ds, xs) {
        let {
          titleKey: fs,
          textKey: Bs,
          params: Gs = {},
          nameKeys: Ys = {},
          iconItem: Xs = null
        } = ss;
        const rs = {
          ...Gs
        };
        for (const [Es, qs] of Object.entries(Ys)) rs[Es] = ds(qs);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: ds(fs),
          name: xs(Bs, rs),
          description: null,
          reward: null,
          iconItem: Xs,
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
      showFollowUp(ss, ds) {
        null === ss || this.er ? this.advance() : (this.followUp = ss, this.token++, this.shownAt = this.now(), this.expiresAt = null !== ds && void 0 !== ds ? ds : this.shownAt + this.durationMs())
      }
      findFollowUp(ss) {
        var ds;
        const xs = this.getJournal();
        if (!xs || this.hasPendingQuestPopup() || ej(ss)) return null;
        const fs = "started" === ss.questCompletionKind ? xs.active.some((ds => ds.id === ss.questCompletionQuestId)) : "quest" === ss.questCompletionKind ? xs.completed.some((ds => ds.id === ss.questCompletionQuestId)) : [...xs.active, ...xs.completed].some((ds => ds.id === ss.questCompletionQuestId && ds.subquests.some((ds => ds.id === ss.questCompletionStepId && "completed" === ds.status))));
        if (!fs) return null;
        if ("quest" === ss.questCompletionKind && 0 === xs.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Bs = xs.active.find((ss => ss.id === xs.trackedQuestId)),
          Gs = null !== (ds = null === Bs || void 0 === Bs ? void 0 : Bs.subquests.find((ss => "ready" === ss.status))) && void 0 !== ds ? ds : null === Bs || void 0 === Bs ? void 0 : Bs.subquests.find((ss => "active" === ss.status));
        return Gs ? {
          kind: "step",
          questId: Bs.id,
          questNameKey: Bs.nameKey,
          step: Gs
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ss => !ej(ss)))
      }
      advance() {
        var ss;
        this.current = this.er ? null : null !== (ss = this.pending.shift()) && void 0 !== ss ? ss : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function ej(ss) {
      return Rj(ss.questCompletionKind)
    }

    function Rj(ss) {
      return "skillLevel" === ss || "landmark" === ss || "npcNote" === ss
    }
    var Sj = xs(41827),
      bj = xs(41832),
      Wj = xs(41793),
      cj = xs(3422);
    const Hj = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function vj(ss) {
      const ds = new cj.i(ss);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Hj.map((ss => {
          let {
            lobes: xs,
            amount: fs
          } = ss;
          return {
            lobes: xs[Math.floor(ds.next() * xs.length)],
            amount: fs[0] + ds.next() * (fs[1] - fs[0]),
            phase: 2 * ds.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Uj(ss) {
      let {
        radius: ds,
        squareness: xs,
        wobbles: fs,
        samples: Bs
      } = ss;
      const Gs = [];
      for (let Ys = 0; Ys < Bs; Ys++) {
        const ss = 2 * Math.PI * Ys / Bs,
          Xs = Math.cos(ss),
          rs = Math.sin(ss),
          Es = ds * (Math.abs(Xs) ** xs + Math.abs(rs) ** xs) ** (-1 / xs) * fs.reduce(((ds, xs) => {
            let {
              lobes: fs,
              amount: Bs,
              phase: Gs
            } = xs;
            return ds + Bs * Math.sin(fs * ss + Gs)
          }), 1);
        Gs.push(`${(50+Es*Xs).toFixed(2)} ${(50+Es*rs).toFixed(2)}`)
      }
      return `M${Gs.join("L")}Z`
    }
    var Tj = xs(4989);
    const yj = ".InGameHeaderContainer, .TopRightElementsLeft > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class Zj {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.UK = !1, this.mountCompass = ss => {
          var ds;
          if (null === (ds = this.stopLayout) || void 0 === ds || ds.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ss || this.UK) return;
          const xs = ss.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ss,
            track: xs,
            label: ss.querySelector(".SkyblockCompassLabel")
          }, xs.replaceChildren();
          for (let Bs = 0; Bs < 4; Bs++) {
            const ss = document.createElement("span");
            ss.className = "SkyblockCompassCardinal", xs.appendChild(ss), this.cardinals.push(ss)
          }
          const fs = (0, Wj.c)(yj, [ss], this.layout);
          this.stopLayout = () => {
            fs(), xs.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ss => {
          this.terrain = this.UK ? null : ss, this.render(this.frame)
        }, this.mountMinimapSearchArea = ss => {
          this.mountSearchArea("minimap", ss)
        }, this.mountMapSearchArea = ss => {
          this.mountSearchArea("map", ss)
        }, this.mountPlayer = ss => {
          this.player = this.UK ? null : ss, this.render(this.frame)
        }, this.mountWaypoint = ss => {
          var ds, xs;
          if (null === (ds = this.stopWaypoint) || void 0 === ds || ds.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ss || this.UK) return;
          const fs = ss.querySelector(".SkyblockQuestWaypointMarker");
          fs.replaceChildren((0, bj.c)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ss,
            marker: fs,
            clip: ss.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ss.querySelector(".SkyblockQuestWaypointText"),
            label: ss.querySelector(".SkyblockQuestWaypointLabel"),
            distance: ss.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ss.querySelector(".SkyblockQuestWaypointHint")
          };
          const Bs = () => {
              this.waypointMarkerSize = {
                width: fs.offsetWidth,
                height: fs.offsetHeight
              }, this.waypointInset = {
                x: fs.offsetWidth / 2 + 8,
                top: fs.offsetHeight + 8,
                bottom: 8
              }
            },
            Gs = new ResizeObserver((() => {
              Bs(), this.render(this.frame)
            }));
          Gs.observe(fs, {
            box: "border-box"
          });
          const Ys = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Ys), null === (xs = window.visualViewport) || void 0 === xs || xs.addEventListener("resize", Ys), this.stopWaypoint = () => {
            var ss;
            Gs.disconnect(), window.removeEventListener("resize", Ys), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", Ys)
          }, Ys(), Bs(), this.render(this.frame)
        }, this.mountWaypointOrigin = ss => {
          var ds;
          if (null === (ds = this.stopWaypointOrigin) || void 0 === ds || ds.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ss && !this.UK ? Number(ss.dataset.notificationToken) : null, ss && !this.UK && !(0, Tj.c)()) {
            const ds = {
              nameKey: ss.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = ds;
            const xs = () => {
                const xs = ss.getBoundingClientRect();
                ds.x = (xs.left + xs.width / 2) / window.innerWidth * 100, ds.y = (xs.top + xs.height / 2) / window.innerHeight * 100
              },
              fs = new ResizeObserver(xs);
            fs.observe(ss.parentElement), fs.observe(ss), window.addEventListener("resize", xs), this.stopWaypointOrigin = () => {
              fs.disconnect(), window.removeEventListener("resize", xs)
            }, xs()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ss = this.compass.root,
            ds = getComputedStyle(ss),
            xs = getComputedStyle(document.documentElement),
            fs = parseFloat(xs.fontSize),
            Bs = parseFloat(ds.getPropertyValue("--compass-icon-size")) * fs,
            Gs = "1" === ds.getPropertyValue("--compass-fit-top").trim(),
            Ys = Gs ? 1 : 8,
            Xs = Array.from(document.querySelectorAll(yj), (ss => {
              var ds;
              return (null !== (ds = ss.querySelector(".MiddleTextTop")) && void 0 !== ds ? ds : ss).getBoundingClientRect()
            })).filter((ss => ss.width > 0 && ss.height > 0));
          let rs = (parseFloat(xs.getPropertyValue("--notchTop")) || 0) + Ys,
            Es = "";
          if (Gs) {
            const ds = window.innerWidth / 2,
              xs = ss.getBoundingClientRect().height,
              Gs = [rs, ...Xs.map((ss => Math.max(rs, ss.bottom + Ys)))].sort(((ss, ds) => ss - ds));
            for (const ss of Gs) {
              let Gs = ds - 8;
              for (const fs of Xs) fs.bottom + Ys <= ss || fs.top >= ss + xs + Ys || (Gs = Math.min(Gs, fs.right <= ds ? ds - fs.right - 8 : fs.left - ds - 8));
              const qs = 2 * Gs - Bs;
              if (qs >= 16 * fs) {
                Es = `${qs}px`, rs = ss;
                break
              }
            }
          }
          ss.style.maxWidth !== Es && (ss.style.maxWidth = Es);
          const qs = ss.getBoundingClientRect(),
            Ns = this.compassSize.trackHalfWidth;
          if (qs.width > 0) {
            const ss = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ss.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Bs / ss.width
          }
          if (!Es)
            for (const Ks of Xs) Ks.right > qs.left - 8 && Ks.left < qs.right + 8 && (rs = Math.max(rs, Ks.bottom + Ys));
          ss.style.top = `${rs}px`, this.compassSize.trackHalfWidth !== Ns && this.render(this.frame)
        }
      }
      mountSearchArea(ss, ds) {
        this.searchAreas[ss] = this.UK ? null : ds, this.render(this.frame)
      }
      render(ss) {
        if (this.UK) return;
        if (this.frame = ss, this.compass && (Cj(this.compass.root, !ss), ss)) {
          const ds = this.compassSize.trackHalfWidth / 50;
          ss.compass.cardinals.forEach(((ss, xs) => {
            const fs = this.cardinals[xs];
            fs.textContent !== ss.name && (fs.textContent = ss.name), Cj(fs, ss.hidden), fs.style.translate = ss.left * ds + "px"
          }));
          const xs = new Set;
          ss.compass.markers.forEach(((fs, Bs) => {
            var Gs;
            xs.add(fs.id);
            let Ys = this.markers.get(fs.id);
            Ys || (Ys = document.createElement("span"), Ys.className = "SkyblockCompassMarker", this.markers.set(fs.id, Ys), this.compass.track.appendChild(Ys)), Ys.dataset.icon !== fs.icon && (Ys.dataset.icon = fs.icon, Ys.replaceChildren((0, bj.c)(fs.icon))), Ys.style.color = null !== (Gs = fs.colour) && void 0 !== Gs ? Gs : "", Ys.style.translate = fs.left * ds + "px", Ys.style.zIndex = String(ss.compass.markers.length - Bs), Ys.title !== fs.name && (Ys.title = fs.name)
          }));
          for (const [ss, fs] of this.markers) xs.has(ss) || (fs.remove(), this.markers.delete(ss));
          this.compass.label.textContent !== ss.compass.label && (this.compass.label.textContent = ss.compass.label)
        }
        this.terrain && (Cj(this.terrain, !(null !== ss && void 0 !== ss && ss.minimap)), null !== ss && void 0 !== ss && ss.minimap && (this.terrain.style.transform = ss.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ss.minimap.iconRotation)));
        const ds = null === ss || void 0 === ss ? void 0 : ss.searchArea;
        for (const xs of [this.searchAreas.minimap, this.searchAreas.map])
          if (xs && (Cj(xs, !ds), ds)) {
            if (this.searchAreaPath.seed !== ds.shapeSeed && (this.searchAreaPath = {
                seed: ds.shapeSeed,
                d: Uj(vj(ds.shapeSeed))
              }), xs.dataset.shapeSeed !== ds.shapeSeed) {
              xs.dataset.shapeSeed = ds.shapeSeed;
              for (const ss of xs.querySelectorAll("path")) ss.setAttribute("d", this.searchAreaPath.d)
            }
            xs.style.left = `${ds.left}%`, xs.style.top = `${ds.top}%`, xs.style.width = `${ds.width}%`, xs.style.height = `${ds.height}%`
          } if (this.player && (Cj(this.player, !(null !== ss && void 0 !== ss && ss.player) || ss.player.hidden), null !== ss && void 0 !== ss && ss.player && (this.player.style.left = `${ss.player.left}%`, this.player.style.top = `${ss.player.top}%`, this.player.style.setProperty("--map-player-rotation", ss.player.rotation))), this.waypoint) {
          const {
            root: ds,
            marker: xs,
            clip: fs,
            text: Bs,
            label: Gs,
            distance: Ys,
            hint: Xs
          } = this.waypoint, rs = !(null !== ss && void 0 !== ss && ss.waypoint) || null !== ss.waypoint.popupToken && ss.waypoint.popupToken !== this.waypointOriginToken;
          Cj(ds, rs);
          let Es = 1;
          const qs = this.waypointLaunch;
          if (!rs && qs && ss.waypoint.nameKey === qs.nameKey) {
            const ss = performance.now();
            qs.startedAt ??= ss, Es = Math.min(1, Math.max(0, (ss - qs.startedAt - 450) / 1e3)), xs.style.opacity = String(Math.min(1, (ss - qs.startedAt) / 150)), 1 === Es && (this.waypointLaunch = null)
          } else xs.style.opacity = "", qs && null !== qs.startedAt && (this.waypointLaunch = null);
          if (ds.classList.toggle("Launching", Es < 1), null !== ss && void 0 !== ss && ss.waypoint) {
            const ds = this.waypointInset,
              rs = "quest_talk" === ss.waypoint.markerIcon ? function(ss, ds, xs) {
                if (!ss.text || null === ss.blockHeight || 0 === ss.nearness) return ss;
                const fs = ss.blockHeight / 100 * xs.height,
                  Bs = -ss.nearness * (Aj * fs + ds.width / 2),
                  Gs = ss.nearness * (zj * fs + ds.height / 2);
                return {
                  ...ss,
                  text: {
                    x: ss.text.x + Bs / xs.width * 100,
                    y: ss.text.y + Gs / xs.height * 100
                  }
                }
              }(ss.waypoint, this.waypointMarkerSize, this.viewport) : ss.waypoint,
              Ns = (0, Sj.d)(rs, ds, this.viewport),
              Ks = Es * Es * (3 - 2 * Es),
              ws = Es < 1 ? qs.x + (Ns.x - qs.x) * Ks : Ns.x,
              Ls = Es < 1 ? qs.y + (Ns.y - qs.y) * Ks : Ns.y;
            xs.style.translate = `${ws}vw ${Ls}vh`, fs.style.clipPath = `inset(${ds.top}px ${ds.x}px ${ds.bottom}px)`, Cj(Bs, Es < 1 || !ss.waypoint.text), Bs.style.opacity = String(1 - ss.waypoint.nearness), ss.waypoint.text && (Bs.style.translate = `${ss.waypoint.text.x}vw ${ss.waypoint.text.y}vh`), Gs.textContent !== ss.waypoint.name && (Gs.textContent = ss.waypoint.name), this.markerIcon !== ss.waypoint.markerIcon && (this.markerIcon = ss.waypoint.markerIcon, xs.replaceChildren((0, bj.c)(this.markerIcon))), Ys.textContent !== ss.waypoint.distance && (Ys.textContent = ss.waypoint.distance), Cj(Xs, null === ss.waypoint.hint), null !== ss.waypoint.hint && Xs.textContent !== ss.waypoint.hint && (Xs.textContent = ss.waypoint.hint)
          }
        }
      }
      dispose() {
        var ss, ds;
        this.mountWaypointOrigin(null), this.render(null), null === (ss = this.stopLayout) || void 0 === ss || ss.call(this), this.stopLayout = null, null === (ds = this.stopWaypoint) || void 0 === ds || ds.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.UK = !0
      }
    }

    function Cj(ss, ds) {
      ss.hidden !== ds && (ss.hidden = ds)
    }
    const Aj = .55,
      zj = .6;
    var aj = xs(41816);
    const lj = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class oj {
      constructor(ss, ds, xs, fs) {
        this.map = ss, this.quests = ds, this.compass = xs, this.display = new Zj, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.UK = !1, this.snapshot = null, this.texts = new Map, this.translate = fs
      }
      setTranslator(ss, ds) {
        this.translate = ss, this.locale = ds, this.metresFormat = new Intl.NumberFormat(ds), this.texts.clear()
      }
      translateCached(ss, ds) {
        const xs = void 0 === ds ? ss : `${ss} ${ds}`;
        let fs = this.texts.get(xs);
        return void 0 === fs && (this.texts.size >= 500 && this.texts.clear(), fs = this.translate(ss, void 0 === ds ? void 0 : {
          distance: ds
        }), this.texts.set(xs, fs)), fs
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ss, ds, xs) {
        if (this.UK) return;
        if (!ss) return this.snapshot = null, void this.display.render(null);
        const fs = this.map.getSnapshot().map,
          Bs = xs.cameraHeading,
          Ys = {
            ...this.display.compassSize,
            tanHalfFovX: xs.tanHalfFovX,
            pitch: xs.cameraPitch
          },
          Xs = [];
        if (fs)
          for (const Gs of this.compass.frame(ss, Bs, ds)) {
            const ss = Ls(Gs.offset, Ys);
            null !== ss && Xs.push({
              ...Gs,
              left: ss
            })
          }
        const rs = function(ss, ds) {
            const xs = [],
              fs = ss => "quest" === ss.kind ? ss.distance - 1 : ss.distance,
              Bs = [...ss].sort(((ss, ds) => fs(ss) - fs(ds) || ss.id.localeCompare(ds.id)));
            for (const Gs of Bs) {
              let ss = !1;
              if ("quest" !== Gs.kind)
                for (const fs of xs)
                  if (Math.abs(fs.left - Gs.left) < ds) {
                    ss = !0;
                    break
                  } ss || xs.push(Gs)
            }
            return xs
          }(Xs, this.display.compassSpacing),
          Es = function(ss) {
            let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              xs = null;
            for (const fs of ss) Math.abs(fs.offset) <= ds && (!xs || fs.distance < xs.distance || fs.distance === xs.distance && Math.abs(fs.offset) < Math.abs(xs.offset)) && (xs = fs);
            return xs
          }(rs),
          qs = ss => {
            var ds;
            return null !== (ds = ss.displayName) && void 0 !== ds ? ds : this.translateCached(ss.nameKey)
          },
          Ns = {
            compass: {
              markers: rs.map((ss => ({
                id: ss.id,
                icon: ss.icon,
                colour: ss.colour,
                name: qs(ss),
                left: ss.left
              }))),
              cardinals: aj.d.map((ss => {
                let {
                  name: ds,
                  bearing: xs
                } = ss;
                const fs = Ls(Ks.e.computeShortestRotation(Bs, xs), Ys);
                return {
                  name: ds,
                  left: null !== fs && void 0 !== fs ? fs : 0,
                  hidden: null === fs
                }
              })),
              label: Es ? `${qs(Es)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",gs(Es.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== fs && void 0 !== fs && fs.background) {
          const ds = ss[0] - fs.mapOrigin[0],
            xs = ss[2] - fs.mapOrigin[2],
            {
              rotation: Ys,
              transform: Xs
            } = (0, Gs.d)(ds, xs, Bs, fs.background.bounds);
          Ns.minimap = {
            transform: Xs,
            iconRotation: -Ys + "rad"
          };
          const [rs, Es] = (0, Gs.b)(ds, xs, fs.background.bounds);
          Ns.player = {
            left: rs,
            top: Es,
            hidden: rs < 0 || Es < 0 || rs > 100 || Es > 100,
            rotation: -Ys + "rad"
          }
        }
        const {
          waypoint: ws
        } = this.quests.getSnapshot();
        if ("search" === (null === ws || void 0 === ws ? void 0 : ws.questMarkerIcon) && null !== fs && void 0 !== fs && fs.background) {
          const {
            bounds: ss
          } = fs.background, [ds, xs] = (0, Gs.b)(ws.position[0] - fs.mapOrigin[0], ws.position[2] - fs.mapOrigin[2], ss);
          Ns.searchArea = {
            left: ds,
            top: xs,
            width: 6400 / (ss.mapMaxX - ss.mapMinX),
            height: 6400 / (ss.mapMaxZ - ss.mapMinZ),
            shapeSeed: ws.nameKey
          }
        }
        const Vs = this.quests.getNotificationSnapshot(),
          Fs = "completion" === (null === Vs || void 0 === Vs ? void 0 : Vs.phase) && !Rj(Vs.kind);
        if (ws && !Fs) {
          const ds = Math.hypot(...ws.position.map(((ds, xs) => ds - ss[xs]))),
            fs = Math.round(ds),
            Bs = "talk" === ws.questMarkerIcon ? Math.min(1, Math.max(0, (10 - ds) / 5)) : 0,
            Gs = xs.projectWorldPosToViewport(ws.position),
            Ys = Gs && xs.projectWorldPosToViewport([ws.position[0], ws.position[1] - 1, ws.position[2]]);
          Ns.waypoint = {
            ...xs.projectWorldPosToScreenPos(ws.position),
            text: Gs,
            nearness: Bs * Bs * (3 - 2 * Bs),
            blockHeight: Gs && Ys ? Ys.y - Gs.y : null,
            name: this.translateCached(ws.nameKey),
            nameKey: ws.nameKey,
            markerIcon: ws.questMarkerIcon ? lj[ws.questMarkerIcon] : "quest",
            popupToken: (null === Vs || void 0 === Vs ? void 0 : Vs.waypointNameKey) === ws.nameKey ? Vs.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(fs)),
            hint: "search" === ws.questMarkerIcon && Math.hypot(ws.position[0] - ss[0], ws.position[2] - ss[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = Ns, this.display.render(Ns)
      }
      dispose() {
        this.UK = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const mj = "skyblockSkillsView";
    class Ij extends Es {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          xs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss,
          fs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => ss;
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = ds, this.translate = xs, this.locale = fs, this.itemName = Bs, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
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
      setTranslator(ss, ds, xs) {
        this.translate = ss, ds !== this.locale && (this.numberFormat = new Intl.NumberFormat(ds)), this.locale = ds, this.itemName = xs, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ss) {
        let ds = this.skillText.get(ss);
        return ds || (ds = {
          label: this.translate(`skyblockGame:${ss}`),
          description: this.translate(`skyblockGame:${ss}Description`)
        }, this.skillText.set(ss, ds)), ds
      }
      sources(ss) {
        if ("mining" === ss || "fishing" === ss) return this.buildSources(ss);
        let ds = this.sourceText.get(ss);
        return ds || (ds = this.buildSources(ss), this.sourceText.set(ss, ds)), ds
      }
      buildSources(ss) {
        const ds = this.translate;
        return "exploration" === ss ? [ds("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), ds("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ss ? [ds("skyblockGame:logSource", {
          xp: this.number(Kj["Maple Log"])
        })] : "combat" === ss ? [ds("skyblockGame:creatureKillSource"), ds("skyblockGame:noEnvironmentalXp")] : "farming" === ss ? [ds("skyblockGame:cropSource", {
          xp: this.number(Vj["Wheat|FreshlyGrown"])
        }), ds("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), ds("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ss ? Lj : Fj).map((ss => {
          let [xs, fs] = ss;
          return ds("skyblockGame:itemXpSource", {
            item: this.itemName(xs),
            xp: this.number(fs)
          })
        }))
      }
      number(ss) {
        return this.numberFormat.format(ss)
      }
      benefit(ss, ds) {
        const xs = Gj(ss, ds);
        return this.translate(xs.translationKey, {
          bonus: this.number(xs.percent)
        })
      }
      ZE(ss) {
        if (!this.UK) {
          if ("snapshot" === ss.kind) this.progress = ss.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ss.kind && this.progress) {
            const {
              award: ds
            } = ss;
            this.progress = {
              ...this.progress,
              [ds.skill]: ds.after
            };
            for (const [ss, fs] of this.pending) fs.skill === ds.skill && this.pending.delete(ss);
            const xs = ds.after.level > ds.before.level;
            this.recordGain(ds.skill, ds.amount, xs ? ++this.nextLevelUpToken : null), xs && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: ds.skill,
              beforeLevel: ds.before.level,
              level: ds.after.level
            })
          } else {
            if ("rejectBlock" === ss.kind) return void this.rejectBlock(ss.position);
            if ("open" === ss.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ss, ds, xs) {
        if (!this.progress || this.UK || xs) return;
        const fs = function(ss, ds) {
          const xs = ss.split("|")[0];
          return "Air" === ds || ds === `Barkless ${ss}` ? Object.hasOwn(Kj, xs) ? {
            skill: "foraging",
            amount: Kj[xs]
          } : "Air" !== ds ? null : Object.hasOwn(Lj, ss) ? {
            skill: "mining",
            amount: Lj[ss]
          } : Ej(ss) ? {
            skill: "farming",
            amount: 10
          } : Nj(ss) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Vj, ss) ? {
            skill: "farming",
            amount: Vj[ss]
          } : Object.hasOwn(zs, ss) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(ds, "Air");
        if (!fs) return;
        const Bs = ss.join(",");
        if (this.pending.has(Bs)) return;
        const Gs = this.predictedProgress(fs.skill).totalXp + fs.amount;
        Number.isSafeInteger(Gs) && (this.pending.set(Bs, {
          ...fs,
          expires: this.now() + 2e3
        }), this.recordGain(fs.skill, 0), this.emit())
      }
      rejectBlock(ss) {
        this.pending.delete(ss.join(",")) && this.emit()
      }
      zE() {
        if (this.UK) return;
        let ss = !1;
        for (const [ds, xs] of this.pending) xs.expires <= this.now() && (this.pending.delete(ds), ss = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ss = !0), ss && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ss, ds) {
        var xs, fs;
        let Bs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Gs = (null === (xs = this.recent) || void 0 === xs ? void 0 : xs.skill) === ss && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Ys = (null === (fs = this.recent) || void 0 === fs ? void 0 : fs.skill) === ss && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ss,
          confirmed: Gs + ds,
          expires: this.now() + 3e3,
          levelUpToken: null !== Bs && void 0 !== Bs ? Bs : Ys
        }
      }
      pendingXp(ss) {
        let ds = 0;
        for (const xs of this.pending.values()) xs.skill === ss && (ds += xs.amount);
        return ds
      }
      predictedProgress(ss) {
        const ds = this.progress[ss],
          xs = this.pendingXp(ss);
        return xs ? Xj(ds.totalXp + xs, ss) : ds
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ss, ds, xs;
        const fs = this.progress ? ts.map((ss => {
            const ds = this.predictedProgress(ss);
            return {
              ...this.text(ss),
              icon: ij[ss],
              benefit: this.benefit(ss, ds.level),
              sources: this.sources(ss),
              id: ss,
              selected: ss === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(ds.level)
              }),
              xp: null === ds.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(ds.xpIntoLevel),
                target: this.number(ds.xpForNextLevel)
              }),
              percent: null === ds.xpForNextLevel ? 100 : Math.min(100, ds.xpIntoLevel / ds.xpForNextLevel * 100)
            }
          })) : [],
          Bs = fs.find((ss => {
            var ds;
            return ss.id === (null === (ds = this.recent) || void 0 === ds ? void 0 : ds.skill)
          })),
          Gs = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: fs,
          detail: null !== (ss = fs.find((ss => ss.selected))) && void 0 !== ss ? ss : null,
          overallLevel: this.progress ? ts.reduce(((ss, ds) => ss + this.predictedProgress(ds).level), 0) : null,
          hud: Bs && Gs > 0 ? {
            skill: Bs,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Gs)
            }),
            levelUpToken: null !== (ds = null === (xs = this.recent) || void 0 === xs ? void 0 : xs.levelUpToken) && void 0 !== ds ? ds : null,
            colour: pj(Bs.id)
          } : null
        }
      }
    }
    const Qj = Math.max(1600, 600, 950) + 400,
      kj = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Pj = "skyblockQuestsView",
      nj = "skyblockQuestNotificationView";
    class Mj extends Es {
      constructor(ss, ds, xs) {
        let Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ss, Bs, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = ds, this.translate = xs, this.now = Gs, this.locale = Ys, this.publishNotification = Xs, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ss, ds;
          this.selected = null !== (ss = null === (ds = this.authoritative) || void 0 === ds ? void 0 : ds.trackedQuestId) && void 0 !== ss ? ss : null, this.show()
        }, this.select = ss => {
          this.selected = ss, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ss = this.snapshot.detail;
          !this.UK && null !== ss && void 0 !== ss && ss.canTrack && (this.trackReplyDeadline = this.now() + fs.b, this.requestTracking(ss.id), this.emit())
        }, this.viewDialogue = () => {
          const ss = this.snapshot.detail;
          var ds;
          ss && (null === (ds = this.onViewDialogue) || void 0 === ds || ds.call(this, ss.id))
        }, this.notifications = new gj(Gs, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ss, ds;
        return null !== (ss = null === (ds = this.authoritative) || void 0 === ds ? void 0 : ds.trackedQuestId) && void 0 !== ss ? ss : null
      }
      notify(ss) {
        !this.UK && this.notifications.enqueue(ss) && this.emitNotification()
      }
      setNotificationsHeld(ss) {
        (this.notifications.setHeld(ss) || ss) && this.emitNotification()
      }
      zE() {
        var ss, ds;
        if (this.UK) return;
        this.notifications.zE() && this.emitNotification();
        let xs = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, xs = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, xs = !0);
        const fs = tj(this.authoritative);
        null !== fs && void 0 !== fs && null !== (ss = fs.questClock) && void 0 !== ss && ss.running && this.clockText(fs) !== (null === (ds = this.snapshot.tracked) || void 0 === ds ? void 0 : ds.clock) && (xs = !0), xs && this.emit()
      }
      setTranslator(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ss, this.locale = ds, this.emitNotification(), this.emit()
      }
      ZE(ss) {
        if (!this.UK)
          if ("completion" === ss.kind) this.notify(ss.questCompletion);
          else if ("landmark" === ss.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ss.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ss.kind) {
          var ds, xs, fs;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ss.npcNoteTitleKey,
            textKey: ss.npcNoteTextKey,
            params: null !== (ds = ss.npcNoteParams) && void 0 !== ds ? ds : {},
            nameKeys: null !== (xs = ss.npcNoteNameKeys) && void 0 !== xs ? xs : {},
            iconItem: null !== (fs = ss.npcNoteIconItem) && void 0 !== fs ? fs : null
          })
        } else if ("open" === ss.kind) this.show();
        else if ("guidance" === ss.kind) this.waypoint = ss.waypoint, this.compassTarget = ss.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ss.kind) {
          this.authoritative = ss.snapshot, this.notifications.zE() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const ds = this.trackedStepPulse;
          this.updateTrackedStepPulse(ss.snapshot), this.emit(), this.trackedStepPulse > ds && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.UK || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ss;
        return null !== (ss = this.translateWithIcons) && void 0 !== ss ? ss : this.translate
      }
      clockText(ss) {
        const ds = ss.questClock;
        if (!ds) return null;
        const xs = ds.elapsedMs + (ds.running ? this.now() - this.receivedAt : 0);
        return void 0 === ds.countdownFromMs ? Ts(xs, !1) : Ts(1e3 * Math.ceil(Math.max(0, ds.countdownFromMs - xs) / 1e3), !1)
      }
      updateTrackedStepPulse(ss) {
        var ds, xs, fs;
        const Bs = tj(ss);
        if (!Bs) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Gs = ss => Bs.subquests.filter((ds => ss(ds.status))).map((ss => ss.id)),
          Ys = Gs((ss => "completed" === ss || "skipped" === ss)),
          Xs = Gs((ss => "locked" !== ss)),
          rs = (null === (ds = this.trackedSteps) || void 0 === ds ? void 0 : ds.questId) === Bs.id && Bs.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (rs) {
          const ss = Ys.filter((ss => !rs.finished.has(ss))),
            ds = Gs((ss => "active" === ss || "ready" === ss)).filter((ss => !rs.unlocked.has(ss)));
          ss.length > 0 && this.trackedStepPulse++, (ss.length > 0 || ds.length > 0) && (this.trackedChange = {
            finished: new Set(ss),
            unlocked: new Set(ds),
            expiresAt: this.now() + Qj
          })
        } else {
          var Es;
          this.trackedStepPulse = (null === (Es = this.trackedSteps) || void 0 === Es ? void 0 : Es.questId) === Bs.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Bs.id,
          progress: Bs.progress,
          finished: new Set([...null !== (xs = null === rs || void 0 === rs ? void 0 : rs.finished) && void 0 !== xs ? xs : [], ...Ys]),
          unlocked: new Set([...null !== (fs = null === rs || void 0 === rs ? void 0 : rs.unlocked) && void 0 !== fs ? fs : [], ...Xs])
        }
      }
      entry(ss, ds) {
        var xs, fs;
        const Bs = ss.id === (null === (xs = this.authoritative) || void 0 === xs ? void 0 : xs.trackedQuestId),
          Gs = null !== this.trackReplyDeadline,
          Ys = this.questTextTranslator(),
          Xs = ss.subquests.map((ds => {
            var xs, fs, Gs, Xs, rs, Es;
            const qs = null !== (xs = ds.handInNpcName) && void 0 !== xs ? xs : ss.giverName,
              Ns = this.translate("skyblockGame:progress", {
                current: ds.progress.toLocaleString(this.locale),
                target: ds.target.toLocaleString(this.locale)
              }),
              Ks = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: qs ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [ds.status],
              ws = "active" === ds.status || "ready" === ds.status;
            return {
              id: ds.id,
              name: uj(Ys, ds.nameKey, ds.nameParams),
              description: uj(Ys, ds.descriptionKey, ds.descriptionParams),
              progress: Ns,
              status: ds.status,
              statusLabel: Ks ? this.translate(Ks, {
                npc: qs
              }) : Ns,
              iconItem: ws && null !== (fs = ds.questIconItem) && void 0 !== fs ? fs : null,
              barPercent: "active" === ds.status && ds.showsProgressBar ? Math.min(100, 100 * ds.progress / ds.target) : null,
              justFinished: Bs && null !== (Gs = null === (Xs = this.trackedChange) || void 0 === Xs ? void 0 : Xs.finished.has(ds.id)) && void 0 !== Gs && Gs,
              justUnlocked: Bs && null !== (rs = null === (Es = this.trackedChange) || void 0 === Es ? void 0 : Es.unlocked.has(ds.id)) && void 0 !== rs && rs
            }
          }));
        return {
          id: ss.id,
          name: uj(Ys, ss.nameKey, ss.nameParams),
          description: uj(Ys, ss.descriptionKey, ss.descriptionParams),
          progress: ds ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ss.progress.toLocaleString(this.locale),
            target: ss.target.toLocaleString(this.locale)
          }),
          completed: ds,
          tracked: Bs,
          selected: ss.id === this.selected,
          canTrack: !ds && !Bs && !Gs,
          trackLabel: this.translate(Bs ? "skyblockGame:trackingQuest" : Gs ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ss.id,
          subquests: Xs,
          focusStep: null !== (fs = Xs.find((ss => null !== ss.barPercent))) && void 0 !== fs ? fs : null,
          clock: this.clockText(ss)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es;
        const qs = [...null !== (ss = null === (ds = this.authoritative) || void 0 === ds ? void 0 : ds.active) && void 0 !== ss ? ss : [], ...null !== (xs = null === (fs = this.authoritative) || void 0 === fs ? void 0 : fs.completed) && void 0 !== xs ? xs : []];
        var Ns, Ks, ws, Ls;
        qs.some((ss => ss.id === this.selected)) || (this.selected = null !== (Ns = null !== (Ks = null === (ws = this.authoritative) || void 0 === ws ? void 0 : ws.trackedQuestId) && void 0 !== Ks ? Ks : null === (Ls = qs[0]) || void 0 === Ls ? void 0 : Ls.id) && void 0 !== Ns ? Ns : null);
        const Vs = null !== (Bs = null === (Gs = this.authoritative) || void 0 === Gs ? void 0 : Gs.active.map((ss => this.entry(ss, !1)))) && void 0 !== Bs ? Bs : [];
        Vs.sort(((ss, ds) => Number(ds.tracked) - Number(ss.tracked)));
        const Fs = null !== (Ys = null === (Xs = this.authoritative) || void 0 === Xs ? void 0 : Xs.completed.map((ss => this.entry(ss, !0)))) && void 0 !== Ys ? Ys : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Vs,
          completed: Fs,
          completedExpanded: this.completedExpanded,
          detail: null !== (rs = [...Vs, ...Fs].find((ss => ss.selected))) && void 0 !== rs ? rs : null,
          tracked: null !== (Es = Vs.find((ss => ss.tracked))) && void 0 !== Es ? Es : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function tj(ss) {
      var ds;
      return null !== (ds = null === ss || void 0 === ss ? void 0 : ss.active.find((ds => ds.id === ss.trackedQuestId))) && void 0 !== ds ? ds : null
    }
    const hj = "skyblockDungeonsView";
    class Dj extends Es {
      constructor(ss, ds) {
        let xs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          fs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = ds, this.locale = xs, this.requestEnter = fs, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            ds = null === ss || void 0 === ss ? void 0 : ss.difficulties[this.pageIndex];
          void 0 !== ds && null !== ds.unlockedBoss && (this.close(), this.requestEnter(ss.id, ds.difficulty))
        }
      }
      setTranslator(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ss, this.locale = ds, this.emit()
      }
      ZE(ss) {
        var ds, xs;
        if (!this.UK) return "open" === ss.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ss.kind ? "snapshot" === ss.kind && (this.authoritative = ss.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (ds = null === (xs = this.pickerEntry()) || void 0 === xs ? void 0 : xs.difficulties.length) && void 0 !== ds ? ds : 1) - 1)), null === ss.snapshot && this.open ? this.close() : this.emit()) : this.choose(ss.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ss) {
        var ds;
        const xs = null === (ds = this.authoritative) || void 0 === ds ? void 0 : ds.dungeons.find((ds => ds.id === ss));
        void 0 !== xs ? this.open && this.pickerDungeonId === ss || (this.pickerDungeonId = ss, this.pageIndex = Math.max(0, xs.difficulties.findLastIndex((ss => null !== ss.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ss}`)
      }
      turnTo(ss) {
        var ds, xs;
        const fs = null !== (ds = null === (xs = this.pickerEntry()) || void 0 === xs ? void 0 : xs.difficulties.length) && void 0 !== ds ? ds : 0;
        ss < 0 || ss >= fs || ss === this.pageIndex || (this.pageIndex = ss, this.emit())
      }
      pickerEntry() {
        var ss, ds;
        return null !== (ss = null === (ds = this.authoritative) || void 0 === ds ? void 0 : ds.dungeons.find((ss => ss.id === this.pickerDungeonId))) && void 0 !== ss ? ss : null
      }
      difficulty(ss) {
        const ds = ss.completions > 0,
          xs = null === ss.bestMs ? null : Ts(ss.bestMs);
        return {
          difficulty: ss.difficulty,
          label: this.translate(vs[ss.difficulty]),
          colour: Us[ss.difficulty],
          beaten: ds,
          bestTime: xs,
          completions: ss.completions,
          summary: ds ? [null === xs ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: xs
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ss.completions.toLocaleString(this.locale)
          })].filter((ss => null !== ss)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ss) {
        const ds = ss.difficulties.map((ss => this.difficulty(ss))),
          xs = ds.filter((ss => ss.beaten)).length;
        return {
          id: ss.id,
          name: this.translate(ss.nameKey),
          selected: ss.id === this.selected,
          beatenSummary: `${xs} / ${ds.length}`,
          difficulties: ds
        }
      }
      picker() {
        const ss = this.pickerEntry();
        if (null === ss || 0 === ss.difficulties.length) return null;
        const ds = ss.difficulties.map(((ds, xs) => {
          var fs, Bs, Gs, Ys;
          const Xs = ds.unlockedBoss,
            rs = null === Xs ? this.lockedHint(ss, xs) : null;
          return {
            ...this.difficulty(ds),
            unlocked: null !== Xs,
            bossName: null === Xs ? null : this.translate(Xs.bossNameKey),
            bossMobType: null !== (fs = null === Xs || void 0 === Xs ? void 0 : Xs.bossMobType) && void 0 !== fs ? fs : null,
            bossMobVariation: null !== (Bs = null === Xs || void 0 === Xs ? void 0 : Xs.bossMobVariation) && void 0 !== Bs ? Bs : null,
            lockedHint: null !== (Gs = null === rs || void 0 === rs ? void 0 : rs.text) && void 0 !== Gs ? Gs : null,
            lockedHintHighlight: null !== (Ys = null === rs || void 0 === rs ? void 0 : rs.highlight) && void 0 !== Ys ? Ys : null,
            current: xs === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ss.nameKey),
          pages: ds,
          page: ds[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < ds.length - 1
        }
      }
      lockedHint(ss, ds) {
        var xs, fs, Bs;
        if (0 === ds && "number" === typeof ss.combatLevelLock) {
          const ds = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ss.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: ds,
            colour: pj("combat"),
            icon: ij.combat
          })
        }
        const Gs = null !== (xs = null === (fs = this.authoritative) || void 0 === fs ? void 0 : fs.dungeons) && void 0 !== xs ? xs : [],
          Ys = ds > 0 ? ss : null !== (Bs = Gs[Gs.indexOf(ss) - 1]) && void 0 !== Bs ? Bs : null,
          Xs = ds > 0 ? ss.difficulties[ds - 1] : null === Ys || void 0 === Ys ? void 0 : Ys.difficulties[0];
        if (null === Ys || void 0 === Xs) return null;
        const rs = this.translate(Ys.nameKey);
        if (null === Xs.unlockedBoss) return Ys === ss ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Xs.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: rs
        }, Xs.difficulty);
        const Es = this.translate(Xs.unlockedBoss.bossNameKey);
        return Ys === ss ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: Es
        }, Xs.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: Es,
            dungeon: rs
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ss, ds, xs) {
        return this.hintHighlighting(ss, ds, "difficulty", {
          name: this.translate(vs[xs]),
          colour: Us[xs],
          icon: null
        })
      }
      hintHighlighting(ss, ds, xs, fs) {
        let {
          name: Bs,
          colour: Gs,
          icon: Ys
        } = fs;
        const Xs = this.translate(ss, {
          ...ds,
          [xs]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ss, {
            ...ds,
            [xs]: Bs
          }),
          highlight: 2 === Xs.length ? {
            before: Xs[0],
            name: Bs,
            after: Xs[1],
            colour: Gs,
            icon: Ys
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ss, ds, xs;
        const fs = null !== (ss = null === (ds = this.authoritative) || void 0 === ds ? void 0 : ds.dungeons) && void 0 !== ss ? ss : [];
        var Bs, Gs;
        fs.some((ss => ss.id === this.selected)) || (this.selected = null !== (Bs = null === (Gs = fs[0]) || void 0 === Gs ? void 0 : Gs.id) && void 0 !== Bs ? Bs : null);
        const Ys = fs.map((ss => this.entry(ss)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Ys,
          detail: null !== (xs = Ys.find((ss => ss.selected))) && void 0 !== xs ? xs : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const sd = ["mining", "farming", "foraging", "fishing", "combat"],
      jd = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      dd = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function xd() {
      for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
      return ds.map(((ss, ds) => ({
        amount: ss,
        coins: jd[ds],
        xp: dd[ds]
      })))
    }
    const fd = xd(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      Jd = xd(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      Bd = xd(50, 100, 250, 500, 1e3, 2500, 5e3),
      Gd = xd(25, 50, 100, 250, 500, 1e3),
      Yd = xd(10, 25, 50, 100, 250, 500, 1e3),
      Xd = xd(1, 5, 10, 25, 50);

    function rd(ss, ds) {
      return {
        id: ss,
        category: "fishing",
        item: ds,
        drops: [ds],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Yd
      }
    }
    const Ed = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: Jd
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: Bd
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: Bd
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Gd
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Gd
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: Jd
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: fd
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: fd
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: fd
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: Bd
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: Jd
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: Jd
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: Jd
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: Bd
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: Bd
      }, rd("wheatfish", "Wheatfish"), rd("darter", "Darter"), rd("sunset_minnow", "Sunset Minnow"), rd("root_flounder", "Root Flounder"), rd("greenfin_loach", "Greenfin Loach"), rd("red_strongfish", "Red Strongfish"), rd("green_strongfish", "Green Strongfish"), rd("boomerang_fish", "Boomerang Fish"), rd("seahorse", "Seahorse"), rd("spined_stickleback", "Spined Stickleback"), rd("moon_strongfish", "Moon Strongfish"), rd("boulder_bass", "Boulder Bass"), rd("grass_snapper", "Grass Snapper"), rd("crystal_wheatfish", "Crystalized Wheatfish", Xd), rd("moonstone_pupfish", "Moonstone Pupfish", Xd), rd("reedglass_minnow", "Reedglass Minnow"), rd("mangrove_herring", "Mangrove Herring"), rd("mudline_perch", "Mudline Perch"), rd("coastal_mullet", "Coastal Mullet"), rd("reef_sardine", "Reef Sardine"), rd("root_perch", "Root Perch"), rd("driftwood_catfish", "Driftwood Catfish"), rd("aether_minnow", "Aether Minnow"), rd("needlefish", "Tri-Pointed Needlefish"), rd("threadfin_bream", "Threadfin Bream"), rd("mudbelly_tilapia", "Mudbelly Tilapia"), rd("rotslab_eel", "Rotslab Eel"), rd("polarflash_electron", "Polarflash Electron"), rd("mireback_carp", "Mireback Carp"), rd("blackwater_bream", "Blackwater Bream"), rd("stone_grouper", "Stone Grouper"), rd("shadeback_ray", "Shadeback Ray"), rd("glacial_silverfish", "Glacial Silverfish"), rd("hatchetfish", "Hatchetfish"), rd("moonlit_boomerang", "Moonlit Boomerang Fish"), rd("murkborne_ray", "Murkborne Ray"), rd("bamboo_catfish", "Bamboo Catfish"), rd("mossback_arapaima", "Mossback Arapaima"), rd("murk_stingray", "Murk Stingray"), rd("channel_sawfish", "Channel Sawfish"), rd("boned_sturgeon", "Boned Sturgeon"), rd("oarfish", "Oarfish"), rd("snakehead", "Snakehead", Xd), rd("eldertide_leviathan", "Eldertide Leviathan", Xd), rd("pithead", "Pithead"), rd("electric_eel", "Electric Eel"), rd("shadow_darter", "Shadow Darter"), rd("abyss_carp", "Abyss Carp"), rd("nomai_moray", "Nomai Moray"), rd("silver_dragonfish", "Silver Dragonfish"), rd("giant_moray", "Giant Moray"), rd("coelacanth", "Coelacanth", Xd), rd("frost_herring", "Frost Herring"), rd("permafrost_halibut", "Permafrost Halibut"), rd("glacial_lanternfish", "Glacial Lanternfish"), rd("frozen_grenadier", "Frozen Grenadier"), rd("blackfin_icefish", "Blackfin Icefish"), rd("moonfish", "Moonfish"), rd("alpha_strongfish", "Alpha Moon Strongfish"), rd("deep_lanternfish", "Deepwater Lanternfish", Xd), rd("pearlescent_moonfish", "Pearlescent Moonfish", Xd), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: Jd
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Gd
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Gd
      }],
      qd = (new Map(Ed.map((ss => [ss.id, ss]))), new Map),
      Nd = new Map;
    for (const AG of Ed) {
      for (const [ss, ds] of Object.entries(null !== (Kd = AG.blocks) && void 0 !== Kd ? Kd : {})) {
        var Kd;
        qd.set(ss, {
          collection: AG,
          amount: ds
        })
      }
      for (const ss of null !== (wd = AG.drops) && void 0 !== wd ? wd : []) {
        var wd;
        Nd.set(ss, AG)
      }
    }

    function Ld(ss, ds) {
      let xs = 0;
      for (; xs < ss.tiers.length && ds >= ss.tiers[xs].amount;) xs++;
      return xs
    }
    const Vd = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function Fd(ss) {
      return Vd[ss - 1]
    }
    const Od = "skyblockCollectionsView";
    class pd extends Es {
      constructor(ss, ds) {
        let xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          fs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => ss;
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = ds, this.locale = xs, this.itemName = fs, this.counts = null, this.category = "mining", this.selected = Ed[0].id, this.snapshot = {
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
      setTranslator(ss, ds, xs) {
        this.translate = ss, this.locale = ds, this.itemName = xs, this.emit()
      }
      ZE(ss) {
        if (!this.UK)
          if ("collOpen" !== ss.kind) {
            (ss.collFull || null === this.counts) && (this.counts = new Map);
            for (const [ds, xs] of ss.collCounts) this.counts.set(ds, xs);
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
        const ds = this.inCategory(this.category).map((ss => this.collectionView(ss))),
          xs = Ed.reduce(((ss, ds) => ss + this.tierOf(ds)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: sd.map((ss => this.categoryView(ss))),
          collections: ds,
          detail: null !== (ss = ds.find((ss => ss.selected))) && void 0 !== ss ? ss : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(xs)
          })
        }
      }
      categoryView(ss) {
        const ds = this.inCategory(ss),
          xs = ds.reduce(((ss, ds) => ss + this.tierOf(ds)), 0),
          fs = ds.reduce(((ss, ds) => ss + ds.tiers.length), 0);
        return {
          id: ss,
          label: this.translate(`skyblockGame:${ss}`),
          icon: ij[ss],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(xs),
            target: this.number(fs)
          }),
          selected: ss === this.category
        }
      }
      collectionView(ss) {
        var ds, xs;
        const fs = null !== (ds = this.counts.get(ss.id)) && void 0 !== ds ? ds : 0,
          Bs = Ld(ss, fs),
          Gs = null !== (xs = ss.tiers[Bs]) && void 0 !== xs ? xs : null,
          Ys = 0 === Bs ? 0 : ss.tiers[Bs - 1].amount;
        return {
          id: ss.id,
          name: this.itemName(ss.item),
          icon: ss.item,
          selected: ss.id === this.selected,
          locked: 0 === fs,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(fs)
          }),
          tier: 0 === Bs ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Bs),
          percent: null === Gs ? 100 : Math.min(100, (fs - Ys) / (Gs.amount - Ys) * 100),
          progress: null === Gs ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(fs),
            target: this.number(Gs.amount)
          }),
          nextReward: null === Gs ? null : this.reward(ss, Gs.coins, Gs.xp)
        }
      }
      reward(ss, ds, xs) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(ds),
          xp: this.number(xs),
          skill: this.translate(`skyblockGame:${ss.category}`)
        })
      }
      tierLabel(ss) {
        return this.translate("skyblockGame:collectionTier", {
          tier: Fd(ss)
        })
      }
      tierOf(ss) {
        var ds;
        return Ld(ss, null !== (ds = this.counts.get(ss.id)) && void 0 !== ds ? ds : 0)
      }
      inCategory(ss) {
        return Ed.filter((ds => ds.category === ss))
      }
      number(ss) {
        return ss.toLocaleString(this.locale)
      }
    }
    const ud = "skyblockPortalTransitView",
      gd = "skyblockPortalArrival";
    class ed {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.EE = ss, this.storage = ds, this.now = xs, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      ZE(ss) {
        const ds = {
          zoneNameKey: ss.transitZoneNameKey,
          variation: ss.transitZoneVariation,
          colour: ss.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(gd, ds), this.show("departure", ds.zoneNameKey, ds.colour, ss.transitDurationMs, ss.transitDurationMs + 1500, (() => {
          this.storage.removeItem(gd)
        }))
      }
      resumeArrival(ss) {
        const ds = this.storage.getItem(gd);
        this.storage.removeItem(gd), null === ds || ds.variation !== ss || this.now() - ds.departedAt > 3e4 || this.show("arrival", ds.zoneNameKey, ds.colour, 3200, 2e4)
      }
      finishArrival(ss) {
        var ds;
        "arrival" === (null === (ds = this.view) || void 0 === ds ? void 0 : ds.phase) && this.view.token === ss && (this.clearTimer(), this.view = null, this.EE(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ss, ds, xs, fs, Bs, Gs) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ss,
          zoneNameKey: ds,
          colour: xs,
          durationMs: fs
        }, this.EE(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.EE(null), null === Gs || void 0 === Gs || Gs()
        }), Bs)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const Rd = "skyblockDailyRewardView",
      Sd = "skyblockDailyRewardCoin";
    class bd {
      constructor(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          rs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.EE = ss, this.isBusy = ds, this.holdQuestPopups = xs, this.onHeldCoinsChanged = fs, this.onCoinLanded = Bs, this.onStarted = Gs, this.onFinished = Ys, this.onItemLanded = Xs, this.now = rs, this.er = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ss, ds;
        return null !== (ss = null === (ds = this.playing) || void 0 === ds ? void 0 : ds.view) && void 0 !== ss ? ss : null
      }
      getHeldCoins() {
        var ss, ds;
        let xs = 0;
        for (const fs of this.er) xs += fs.coins;
        return xs - (null !== (ss = null === (ds = this.playing) || void 0 === ds ? void 0 : ds.released) && void 0 !== ss ? ss : 0)
      }
      ZE(ss) {
        "dailyRewardClaimed" !== ss.kind ? (this.queue.push(ss), this.zE()) : this.er.push({
          coins: ss.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      zE() {
        const ss = this.now();
        if (null === this.playing) return this.releaseUnshown(ss), void this.startNext(ss);
        const ds = this.playing,
          xs = ss - ds.startedAt,
          fs = ds.view.flyingCoins,
          Bs = function(ss, ds) {
            let xs = 0;
            for (; xs < ds && cd(xs, ds) <= ss;) xs++;
            return xs
          }(xs, fs);
        if (Bs !== ds.landed) {
          for (let ss = Bs - ds.landed > 2 ? Bs - 1 : ds.landed; ss < Bs; ss++) this.onCoinLanded(ss, fs);
          ds.landed = Bs, ds.released = Math.round(ds.view.coins * Bs / fs), this.onHeldCoinsChanged()
        }
        for (; ds.itemsLanded < ds.view.items.length && 2e3 + 160 * ds.itemsLanded + 630 <= xs;) this.onItemLanded(ds.itemsLanded), ds.itemsLanded++;
        xs >= ds.view.durationMs && (this.finish(), this.startNext(ss))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.er = [], this.EE(null)
      }
      startNext(ss) {
        if (0 === this.queue.length || this.isBusy()) return;
        const ds = this.queue.shift();
        this.token++;
        const xs = {
          token: this.token,
          day: ds.dailyRewardDay,
          coins: ds.dailyRewardCoins,
          items: ds.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: ds.dailyRewardDay === Ws ? 24 : 14
        };
        this.playing = {
          view: xs,
          startedAt: ss,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.EE(xs), this.onStarted(xs)
      }
      finish() {
        this.er.shift(), this.playing = null, this.holdQuestPopups(!1), this.EE(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ss) {
        if (this.queue.length > 0 || 0 === this.er.length) return;
        const ds = this.er.length;
        this.er = this.er.filter((ds => ss - ds.receivedAt < 6e4)), this.er.length !== ds && this.onHeldCoinsChanged()
      }
    }

    function Wd(ss, ds) {
      return 450 + 715 * ss / (ds - 1)
    }

    function cd(ss, ds) {
      return Wd(ss, ds) + 650
    }
    const Hd = "skyblockMailboxView";
    class vd {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.EE = ss, this.isBusy = ds, this.onStarted = xs, this.now = fs, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ss => ss
      }
      getSnapshot() {
        var ss, ds;
        return null !== (ss = null === (ds = this.playing) || void 0 === ds ? void 0 : ds.view) && void 0 !== ss ? ss : null
      }
      setItemName(ss) {
        this.itemName = ss
      }
      ZE(ss) {
        this.waiting.push(...ss.mailLetters), this.zE()
      }
      zE() {
        const ss = this.now();
        null !== this.playing && ss - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.EE(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ss)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.EE(null)
      }
      start(ss) {
        const ds = this.waiting.slice(0, 3);
        this.token++;
        const xs = {
          token: this.token,
          letters: ds.map((ss => this.toView(ss))),
          more: this.waiting.length - ds.length,
          durationMs: 4500 + 700 * ds.length
        };
        this.waiting = [], this.playing = {
          view: xs,
          startedAt: ss
        }, this.EE(xs), this.onStarted(xs)
      }
      toView(ss) {
        return {
          coins: ss.mailCoins,
          items: ss.mailItems.map((ss => {
            var ds;
            return {
              itemName: ss.mailItemName,
              amount: ss.mailItemAmount,
              label: null !== (ds = ss.mailItemLabel) && void 0 !== ds ? ds : this.itemName(ss.mailItemName)
            }
          })),
          reasonKey: ss.mailReasonKey,
          reasonParams: ss.mailReasonParams
        }
      }
    }
    const Ud = "skyblockQuestGraphView",
      Td = "skyblockDevQuestJump";

    function yd(ss) {
      if (0 === ss.length) return "";
      const ds = [`M ${ss[0].x} ${ss[0].y}`];
      for (let fs = 1; fs < ss.length - 1; fs++) {
        const xs = ss[fs + 1];
        ds.push(`Q ${ss[fs].x} ${ss[fs].y} ${(ss[fs].x+xs.x)/2} ${(ss[fs].y+xs.y)/2}`)
      }
      const xs = ss[ss.length - 1];
      return ds.push(`L ${xs.x} ${xs.y}`), ds.join(" ")
    }

    function Zd(ss, ds) {
      return ss < ds ? `${ss}|${ds}` : `${ds}|${ss}`
    }
    class Cd extends Es {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Xs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ss, xs, fs), this.translate = ds, this.requestJump = Bs, this.requestArrive = Gs, this.storage = Ys, this.now = Xs, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      ZE(ss) {
        if (!this.UK)
          if ("graph" !== ss.kind) {
            if ("jumping" === ss.kind) {
              const ds = {
                questId: ss.graphQuestId,
                variation: ss.graphVariation,
                completes: ss.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(Td, ds)
            }
          } else {
            const ds = ++this.graphCount;
            xs.e(139).then((() => xs(8188))).then((xs => {
              let {
                default: fs
              } = xs;
              this.UK || ds !== this.graphCount || (this.layout = function(ss, ds, xs) {
                var fs, Bs;
                const Gs = new ss.graphlib.Graph;
                Gs.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Gs.setDefaultEdgeLabel((() => ({})));
                const Ys = new Set;
                for (const qs of ds) Ys.add(qs.graphQuestId), Gs.setNode(qs.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Xs = xs.filter((ss => Ys.has(ss.graphFromId) && Ys.has(ss.graphToId) && ss.graphFromId !== ss.graphToId)),
                  rs = new Map;
                for (const qs of [...Xs].sort(((ss, ds) => Number("awaits" === ss.graphEdgeKind) - Number("awaits" === ds.graphEdgeKind)))) {
                  const ss = Zd(qs.graphFromId, qs.graphToId);
                  rs.has(ss) || (rs.set(ss, qs), Gs.setEdge(qs.graphFromId, qs.graphToId))
                }
                ss.layout(Gs);
                const Es = Gs.graph();
                return {
                  width: Math.ceil(null !== (fs = Es.width) && void 0 !== fs ? fs : 0),
                  height: Math.ceil(null !== (Bs = Es.height) && void 0 !== Bs ? Bs : 0),
                  nodes: ds.map((ss => {
                    var ds, xs;
                    const fs = Gs.node(ss.graphQuestId);
                    return {
                      node: ss,
                      left: (null !== (ds = fs.x) && void 0 !== ds ? ds : 0) - 95,
                      top: (null !== (xs = fs.y) && void 0 !== xs ? xs : 0) - 26
                    }
                  })),
                  edges: Xs.map((ss => {
                    var ds;
                    const xs = rs.get(Zd(ss.graphFromId, ss.graphToId)),
                      fs = null !== (ds = Gs.edge(xs.graphFromId, xs.graphToId).points) && void 0 !== ds ? ds : [];
                    return {
                      edge: ss,
                      key: `${ss.graphFromId}|${ss.graphToId}|${ss.graphEdgeKind}`,
                      path: yd(xs.graphFromId === ss.graphFromId ? fs : [...fs].reverse())
                    }
                  })),
                  plans: new Map(ds.map((ss => [ss.graphQuestId, new Set([ss.graphQuestId, ...ss.graphPlanIds])])))
                }
              }(fs, ss.graphNodes, ss.graphEdges), this.show())
            })).catch((ss => {
              console.error("The quest graph could not be laid out", ss)
            }))
          }
      }
      resumeJump(ss) {
        const ds = this.storage.getItem(Td);
        this.storage.removeItem(Td), null === ds || ds.variation !== ss || this.now() - ds.departedAt > 6e4 || this.requestArrive(ds.questId, ds.completes)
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
        var ss, ds;
        return null !== (ss = null === this.hoveredId || null === (ds = this.layout) || void 0 === ds ? void 0 : ds.plans.get(this.hoveredId)) && void 0 !== ss ? ss : new Set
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
        const ds = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ss.width,
          height: ss.height,
          nodes: ss.nodes.map((ss => {
            let {
              node: xs,
              left: fs,
              top: Bs
            } = ss;
            return {
              id: xs.graphQuestId,
              name: this.translate(xs.graphNameKey),
              detail: null === xs.graphGiverName ? xs.graphZoneId : `${xs.graphGiverName} \xb7 ${xs.graphZoneId}`,
              state: xs.graphState,
              left: fs,
              top: Bs,
              inPlan: ds.has(xs.graphQuestId),
              hovered: xs.graphQuestId === this.hoveredId
            }
          })),
          edges: ss.edges.map((ss => {
            let {
              edge: xs,
              key: fs,
              path: Bs
            } = ss;
            return {
              key: fs,
              kind: xs.graphEdgeKind,
              path: Bs,
              inPlan: ds.has(xs.graphFromId) && ds.has(xs.graphToId)
            }
          })),
          planning: ds.size > 0
        }
      }
    }
    var Ad = xs(40215);
    const zd = 250,
      ld = 2150,
      od = -2.8,
      md = 2.2,
      Id = -27,
      Qd = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      kd = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      Pd = Math.round(50 + 1e3 * (kd.delay + kd.period / 2)),
      nd = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      Md = Array.from({
        length: 26
      }, ((ss, ds) => {
        const xs = 2.39996 * ds,
          fs = .5 + .618034 * ds % 1 * .23,
          Bs = ds % 3 !== 2;
        return {
          rune: Bs ? nd[7 * ds % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(xs)*fs).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(xs)*fs).toFixed(3)})`,
            "--spin": 40 * (ds % 5 - 2) + "deg",
            "--size": (Bs ? 1 + ds % 4 * .2 : .3 + ds % 2 * .15) + "rem",
            "--duration": `${(1.8+7*ds%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*ds%3).toFixed(2)}s`
          }
        }
      }));

    function td(ss, ds) {
      return Array.from({
        length: 30 + 3 * ss + (ds ? 10 : 0)
      }, ((ss, ds) => {
        const xs = ds < 4,
          fs = xs ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Bs = xs ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Gs = xs ? 2.2 : .6 + Math.random(),
          Ys = xs ? .3 : Math.random() < .5 ? .16 : .24,
          Xs = xs ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": fs,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Bs.toFixed(2)}rem`,
          "--length": `${Gs.toFixed(2)}rem`,
          "--width": `${Ys}rem`,
          "--duration": `${Math.round(Xs)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function hd(ss) {
      let {
        zeta: ds,
        period: xs
      } = ss;
      const fs = 2 * Math.PI / xs;
      return {
        w: fs,
        decay: ds * fs / Math.sqrt(1 - ds * ds)
      }
    }
    let Dd = !1;

    function sx() {
      if (Dd) return;
      Dd = !0;
      const ss = document.createElement("style");
      ss.textContent = function() {
        const ss = hd(Qd),
          ds = hd(kd),
          xs = ds => Math.exp(-ss.decay * ds) * Math.sin(ss.w * ds),
          fs = xs(Math.atan(ss.w / ss.decay) / ss.w),
          Bs = .25,
          Gs = 2.15,
          Ys = Math.round(215),
          Xs = [];
        for (let rs = 0; rs <= Ys; rs++) {
          const ss = rs / Ys * Gs;
          let Es = Math.sin(Math.min(ss, Bs) / Bs * Math.PI / 2) ** 2,
            qs = 0,
            Ns = 1,
            Ks = 1 - .2 * Es,
            ws = 1;
          if (ss >= Bs) {
            const Ys = ss - Bs,
              Xs = Math.max(0, Ys - .05);
            Es = Math.exp(-Xs / .05), qs = xs(Xs + Qd.lead * (1 - Math.exp(-Xs / Qd.rush))) / fs;
            const rs = Xs - kd.delay,
              Ls = rs <= 0 ? 0 : 1 - Math.exp(-ds.decay * rs) * (Math.cos(ds.w * rs) + ds.decay / ds.w * Math.sin(ds.w * rs)),
              Vs = Math.max(0, (ss - 1.77) / (Gs - 1.77));
            Ns = (1 + (kd.to - 1) * Ls) * (1 + .08 * Vs), Ks = 1.1 + 1.5 * Math.exp(-Ys / .07) + .3 * Math.exp(-(((1e3 * Ys - Pd) / 100) ** 2)) + .8 * Vs, ws = 1 - Vs ** 1.5
          }
          const Ls = .15 * Es + od * qs,
            Vs = -.1 * Es + md * qs,
            Fs = 3 * Es + Id * qs;
          Xs.push(`${(rs/Ys*100).toFixed(3)}% { opacity: ${ws.toFixed(3)}; transform: translate(${Ls.toFixed(3)}rem, ${Vs.toFixed(3)}rem) rotate(${Fs.toFixed(2)}deg) scale(${Ns.toFixed(3)}); filter: brightness(${Ks.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Xs.join(" ")} }`
      }(), document.head.append(ss)
    }
    const jx = "skyblockForgeView",
      dx = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class xx extends Es {
      constructor(ss, ds, xs, Bs, Gs) {
        super(ss, xs, Bs), this.translate = ds, this.requestForge = Gs, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ss, ds) => {
          var xs, fs;
          null !== this.forging || (null !== (xs = this.owned[(0, Ad.n)(ds, ss)]) && void 0 !== xs ? xs : 0) <= 0 || (this.selected[ss] = this.selected[ss] === ds ? null : ds, this.status = null, null === (fs = this.onPartSelected) || void 0 === fs || fs.call(this), this.emit())
        }, this.forge = ss => {
          var ds, xs;
          const Bs = this.selectedParts();
          if (null === Bs || this.awaitingReply || null !== this.forging || !this.open) return;
          const Gs = (0, Ad.l)(Bs);
          if (null === Gs || Gs.coalCost > this.coal) return;
          const Ys = this.preview(Gs),
            Xs = null !== (ds = null === (xs = this.onForgeStarted) || void 0 === xs ? void 0 : xs.call(this, Ys.tier, Ys.named, ss)) && void 0 !== ds ? ds : () => {};
          if (this.dropArrival(), ss) {
            const ss = {
              id: ++this.forgeId,
              preview: Ys,
              timers: [],
              stopSounds: Xs,
              landed: !1,
              reply: null
            };
            ss.timers.push(setTimeout((() => {
              ss.landed = !0, null !== ss.reply && (this.apply(ss.reply), ss.reply = null, this.emit())
            }), zd), setTimeout((() => {
              this.finishForge(ss)
            }), ld)), this.forging = ss
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), fs.b), this.emit(), this.requestForge(Bs)
        }, this.snapshot = this.buildSnapshot()
      }
      ZE(ss) {
        var ds;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.forgeMessageKind) return this.dropForge(), this.apply(ss), this.status = null, this.show(), void(null === (ds = this.onOpened) || void 0 === ds || ds.call(this));
        const xs = this.forging;
        if (null !== xs && null !== ss.forgeRefusalKey) this.dropForge();
        else if (null !== xs && !xs.landed) return void(xs.reply = ss);
        this.apply(ss), this.emit()
      }
      apply(ss) {
        if (this.owned = ss.forgeOwnedParts, this.coal = ss.forgeCoalOwned, this.keepSelectionOwned("open" === ss.forgeMessageKind), null !== ss.forgeForgedSwordId) {
          var ds;
          const xs = (0, Ad.l)(ss.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (ds = null === xs || void 0 === xs ? void 0 : xs.displayName) && void 0 !== ds ? ds : ""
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
        var ds;
        this.forging = null;
        const xs = this.selectedParts(),
          fs = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ss.id,
          sameSword: null !== xs && (null === (ds = (0, Ad.l)(xs)) || void 0 === ds ? void 0 : ds.displayName) === ss.preview.name,
          timer: fs
        }, this.emit()
      }
      dropForge() {
        const ss = this.forging;
        if (null !== ss) {
          this.forging = null;
          for (const ds of ss.timers) clearTimeout(ds);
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
        var ss, ds, xs;
        const fs = this.selectedParts(),
          Bs = null === fs ? null : (0, Ad.l)(fs),
          Gs = null !== (ss = null === (ds = this.forging) || void 0 === ds ? void 0 : ds.preview) && void 0 !== ss ? ss : null === Bs ? null : this.preview(Bs);
        return {
          enabled: this.received,
          open: this.open,
          slots: Ad.k.map((ss => ({
            kind: ss,
            label: this.translate(dx[ss]),
            parts: this.partsFor(ss)
          }))),
          coalOwned: this.coal,
          preview: Gs,
          unformedSword: Ad.h[null !== (xs = this.selected.Blade) && void 0 !== xs ? xs : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ss => ss > 0)),
          canForge: null !== Gs && !Gs.coalShort && !this.awaitingReply && null === this.forging,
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
        const ds = [];
        for (const fs of Ad.e) {
          var xs;
          const Bs = (0, Ad.n)(fs, ss),
            Gs = null !== (xs = this.owned[Bs]) && void 0 !== xs ? xs : 0;
          Gs > 0 && ds.push({
            material: fs,
            itemName: Bs,
            owned: Gs,
            selected: this.selected[ss] === fs,
            placeholder: !1
          })
        }
        if (0 === ds.length) {
          const xs = Ad.e[0];
          ds.push({
            material: xs,
            itemName: (0, Ad.n)(xs, ss),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return ds
      }
      stats(ss) {
        const ds = [{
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
        return ss.reachBonus > 0 && ds.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ss.reachBonus.toFixed(1)}`,
          better: !0
        }), ss.damageReduction > 0 && ds.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ss.damageReduction)}%`,
          better: !0
        }), ds
      }
      selectedParts() {
        const {
          Blade: ss,
          Guard: ds,
          Handle: xs
        } = this.selected;
        return null === ss || null === ds || null === xs ? null : {
          blade: ss,
          guard: ds,
          handle: xs
        }
      }
      keepSelectionOwned(ss) {
        for (const xs of Ad.k) {
          var ds;
          const fs = this.selected[xs];
          if (null !== fs && (null !== (ds = this.owned[(0, Ad.n)(fs, xs)]) && void 0 !== ds ? ds : 0) > 0) continue;
          if (!ss) {
            this.selected[xs] = null;
            continue
          }
          const Bs = [...Ad.e].reverse().find((ss => {
            var ds;
            return (null !== (ds = this.owned[(0, Ad.n)(ss, xs)]) && void 0 !== ds ? ds : 0) > 0
          }));
          this.selected[xs] = null !== Bs && void 0 !== Bs ? Bs : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const fx = "skyblockSmugglerView",
      Jx = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Bx extends Es {
      constructor(ss, ds, xs, Bs, Gs) {
        super(ss, xs, Bs), this.translate = ds, this.requestBuy = Gs, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ss => ss, this.onBought = null, this.buy = ss => {
          const ds = this.deals[ss];
          void 0 !== ds && !this.awaitingReply && this.open && !this.soldOut.has(ss) && this.canAfford(ds) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), fs.b), this.emit(), this.requestBuy(this.day, ss))
        }, this.snapshot = this.buildSnapshot()
      }
      ZE(ss) {
        if (this.received = !0, this.day = ss.smugglerDay, this.deals = ss.smugglerDeals, this.rivets = ss.smugglerRivetsOwned, this.crests = ss.smugglerCrestsOwned, this.soldOut = new Set(ss.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ss.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ss.smugglerBoughtSlot, null !== ss.smugglerBoughtSlot) {
          var ds, xs;
          const fs = this.deals[ss.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === fs ? "" : this.dealName(fs),
              amount: String(null !== (ds = null === fs || void 0 === fs ? void 0 : fs.smugglerDealAmount) && void 0 !== ds ? ds : 0)
            }
          }, this.boughtCount++, null === (xs = this.onBought) || void 0 === xs || xs.call(this)
        } else null !== ss.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ss.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ss, ds, xs) {
        this.translate = ss, void 0 !== xs && (this.itemName = xs), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ss) {
        if (null !== ss.smugglerDealUniqueName) return ss.smugglerDealUniqueName;
        const ds = Jx[ss.smugglerDealItem];
        return void 0 === ds ? this.itemName(ss.smugglerDealItem) : this.translate(ds)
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
          deals: this.deals.map(((ss, ds) => ({
            slot: ds,
            itemName: ss.smugglerDealItem,
            displayName: this.dealName(ss),
            enchantmentTier: ss.smugglerDealEnchantmentTier,
            amount: ss.smugglerDealAmount,
            rivets: ss.smugglerDealRivets,
            crests: ss.smugglerDealCrests,
            soldOut: this.soldOut.has(ds),
            justBought: this.boughtSlot === ds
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
    const Gx = "skyblockPassageView",
      Yx = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function Xx(ss, ds) {
      return ss(Yx[ds])
    }

    function rx(ss, ds, xs, fs) {
      const Bs = Math.ceil((xs - fs) / 864e5),
        Gs = Xx(ss, ds);
      return Bs > 1 ? ss("skyblockGame:passageNextDays", {
        phase: Gs,
        days: String(Bs)
      }) : ss("skyblockGame:passageNextSoon", {
        phase: Gs
      })
    }
    class Ex extends Es {
      constructor(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ss, xs, fs), this.translate = ds, this.now = Bs, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ss => ss, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      ZE(ss) {
        this.message = ss, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ss, ds, xs) {
        this.translate = ss, void 0 !== xs && (this.itemName = xs), this.emit()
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
          phaseName: Xx(this.translate, ss.passagePhase),
          visitors: ss.passageVisitors.map((ss => this.describe(ss))),
          resting: this.describe(ss.passageResting),
          nextPhase: ss.passageNextPhase,
          next: rx(this.translate, ss.passageNextPhase, ss.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const qx = "skyblockKeepersChairView";
    class Nx extends Es {
      constructor(ss, ds, xs, Bs, Gs) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ss, xs, Bs), this.translate = ds, this.requestAim = Gs, this.now = Ys, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ss => ss, this.aim = ss => {
          !this.awaitingReply && this.open && this.atChair && ss !== this.favoured && (null === ss || this.islands.some((ds => ds.keepersChairIslandId === ss && ds.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), fs.b), this.emit(), this.requestAim(ss))
        }, this.snapshot = this.buildSnapshot()
      }
      ZE(ss) {
        var ds, xs;
        this.received = !0;
        const fs = this.favoured,
          Bs = this.atChair;
        var Gs;
        return this.islands = ss.keepersChairIslands, this.favoured = ss.keepersChairFavoured, this.passage = null !== (ds = ss.keepersChairPassage) && void 0 !== ds ? ds : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (xs = ss.keepersChairAtChair) || void 0 === xs || xs, "place" === ss.keepersChairMessageKind ? (!Bs && this.atChair && "refused" === (null === (Gs = this.status) || void 0 === Gs ? void 0 : Gs.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ss.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ss.keepersChairRefusalKey,
          island: null
        } : this.favoured !== fs && (this.status = null === this.favoured ? {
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
      setTranslator(ss, ds, xs) {
        this.translate = ss, void 0 !== xs && (this.itemName = xs), this.emit()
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
        const ds = this.islands.find((ds => ds.keepersChairIslandId === ss));
        return void 0 === ds ? ss : this.translate(ds.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ss = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          ds = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ss => {
            const ds = ss.keepersChairFeaturedFish;
            return {
              id: ss.keepersChairIslandId,
              name: this.translate(ss.keepersChairIslandNameKey),
              relit: ss.keepersChairIslandRelit,
              featuredFish: null === ds ? null : {
                itemName: ds,
                displayName: this.itemName(ds)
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
          almanac: null === ds ? null : {
            phase: ds.keepersChairPassagePhase,
            phaseName: Xx(this.translate, ds.keepersChairPassagePhase),
            nextPhase: ds.keepersChairPassageNextPhase,
            next: rx(this.translate, ds.keepersChairPassageNextPhase, ds.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Kx = "skyblockReachLogView",
      wx = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      Lx = "Caught Fish",
      Vx = [1, 2, 4];

    function Fx(ss, ds) {
      return ss.map((ss => ({
        ...ss,
        reachLogPageFish: ss.reachLogPageFish.map((ss => ({
          ...ss,
          reachLogFishFresh: ds(ss)
        })))
      })))
    }
    class ix extends Es {
      constructor(ss, ds, xs, Bs, Gs) {
        super(ss, xs, Bs), this.translate = ds, this.requestOpen = Gs, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ss => ss, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), fs.b), this.emit(), this.requestOpen()))
        }, this.selectPage = ss => {
          this.pages.some((ds => ds.reachLogIslandId === ss)) && (this.selected = ss, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      ZE(ss) {
        if (this.received = !0, "status" === ss.reachLogMessageKind) return !0 === ss.reachLogNews && this.markNews(), this.serverFresh = ss.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const ds = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ss.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Fx(ss.reachLogPages, (ss => ss.reachLogFishFresh || this.heldFresh.has(ss.reachLogFishItem))), this.letGoShown = ss.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, ds) this.showPages();
          else {
            for (const ss of this.pages)
              for (const ds of ss.reachLogPageFish) ds.reachLogFishFresh && this.heldFresh.add(ds.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ss, ds, xs) {
        this.translate = ss, this.pageViews = null, void 0 !== xs && (this.itemName = xs), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Fx(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ss, ds, xs, fs;
        const Bs = this.pages.find((ss => ss.reachLogPageFish.some((ss => ss.reachLogFishFresh))));
        if (void 0 !== Bs) return Bs.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ss => ss.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ss = null !== (ds = null === (xs = this.pages.filter((ss => ss.reachLogIslandAwake)).at(-1)) || void 0 === xs ? void 0 : xs.reachLogIslandId) && void 0 !== ds ? ds : null === (fs = this.pages[0]) || void 0 === fs ? void 0 : fs.reachLogIslandId) && void 0 !== ss ? ss : null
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
          var ds;
          return {
            id: ss.reachLogIslandId,
            name: this.translate(ss.reachLogIslandNameKey),
            awake: ss.reachLogIslandAwake,
            gold: ss.reachLogPageGold,
            caught: ss.reachLogPageFish.filter((ss => ss.reachLogFishCaught && !ss.reachLogFishVisitor)).length,
            total: ss.reachLogPageFish.filter((ss => !ss.reachLogFishVisitor)).length,
            fish: ss.reachLogPageFish.map((ss => {
              const ds = ss.reachLogFishBestKg;
              return {
                itemName: ss.reachLogFishItem,
                name: ss.reachLogFishCaught ? this.itemName(ss.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ss.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ss.reachLogFishChance))
                }),
                best: ss.reachLogFishCaught ? null === ds ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: ds.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ss.reachLogFishMarks,
                ribbons: Vx.map((ds => 0 !== (ss.reachLogFishRibbons & ds))),
                glimmer: 0 !== (8 & ss.reachLogFishRibbons),
                halo: 0 !== (32 & ss.reachLogFishRibbons),
                fresh: ss.reachLogFishFresh,
                visitor: ss.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (ds = ss.reachLogPageReturner) && void 0 !== ds ? ds : null)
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
    const Ox = "skyblockLampLightView";
    class px {
      constructor(ss, ds, xs) {
        this.EE = ss, this.translate = ds, this.requestCommand = xs, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.UK = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ss => {
          ss ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ss => {
          this.send("buy", ss)
        }, this.socket = ss => {
          this.send("socket", null !== ss && void 0 !== ss ? ss : Zs)
        }, this.wearTint = ss => {
          this.send("tint", null !== ss && void 0 !== ss ? ss : Zs)
        }, this.setSituation = ss => {
          this.situation = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ZE(ss) {
        if (this.message = ss, null !== ss.lampLightShop && (this.shop = ss.lampLightShop), "open" === ss.lampLightKind && (this.refusalKey = null), "reply" === ss.lampLightKind) {
          var ds, xs;
          const Gs = ss.lampLightReplyTag,
            Ys = null !== Gs && Gs === (null === (ds = this.pendingOff) || void 0 === ds ? void 0 : ds.tag);
          var fs, Bs;
          if (Ys ? this.settleOff() : null !== Gs && Gs === (null === (xs = this.pending) || void 0 === xs ? void 0 : xs.tag) && this.settleReply(), this.refusalKey = ss.lampLightRefusalKey, null !== ss.lampLightBought && !Ys) this.sparkle = {
            id: ss.lampLightBought,
            count: (null !== (fs = null === (Bs = this.sparkle) || void 0 === Bs ? void 0 : Bs.count) && void 0 !== fs ? fs : 0) + 1
          }
        }
        ss.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ss.lampLightKind && (this.lastGained = ss.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ss) {
        ss !== this.atChair && (this.atChair = ss, ss && (this.refusalKey = null), this.emit())
      }
      setTranslator(ss, ds) {
        this.translate = ss, this.locale = null !== ds && void 0 !== ds ? ds : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.UK = !0
      }
      send(ss, ds) {
        var xs;
        null === this.pending && "ready" === (null === (xs = this.message) || void 0 === xs ? void 0 : xs.lampLightStatus) && this.atChair && (this.pending = this.request(ss, ds, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ss, ds, xs) {
        const Bs = ++this.lastTag,
          Gs = setTimeout((() => {
            xs(), this.emit()
          }), fs.b);
        return this.requestCommand({
          lampLightVerb: ss,
          lampLightChoice: ds,
          lampLightCommandTag: Bs
        }), {
          tag: Bs,
          timeout: Gs
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.UK || (this.snapshot = this.buildSnapshot(), this.EE(this.snapshot))
      }
      formatLight(ss) {
        return Math.floor(ss).toLocaleString(this.locale)
      }
      formatPercent(ss) {
        const ds = 100 * ss;
        return ds >= 10 ? Math.round(ds).toLocaleString(this.locale) : ds.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ss, ds) {
        if ("bite" === ss) return this.translate("skyblockGame:lampLightBite", {
          seconds: (ds.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ss) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(ds.lampLightRareChance)
        });
        if ("notice" === ss) return null === ds.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(ds.lampLightNoticeChance)
        });
        const xs = "meter" === ss ? ds.lampLightMeterCatches : ds.lampLightBloomCatches;
        return null === xs ? null : this.translate("meter" === ss ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(xs))
        })
      }
      oddsLines(ss, ds) {
        const xs = (ss, ds) => {
            var xs;
            return null !== (xs = {
              bite: ds.lampLightBiteMs,
              rare: ds.lampLightRareChance,
              meter: ds.lampLightMeterCatches,
              bloom: ds.lampLightBloomCatches,
              notice: ds.lampLightNoticeChance
            } [ss]) && void 0 !== xs ? xs : 0
          },
          fs = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Bs = [];
        for (const Gs of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Ys = this.formatOdds(Gs, ss),
            Xs = this.formatOdds(Gs, ds);
          if (null === Ys || null === Xs || "bite" !== Gs && "rare" !== Gs && Ys === Xs) continue;
          const rs = xs(Gs, ds) - xs(Gs, ss),
            Es = fs[Gs] ? rs < 0 : rs > 0;
          Bs.push({
            label: Gs,
            before: Ys,
            after: Xs,
            tone: Ys === Xs ? "same" : Es ? "better" : "worse"
          })
        }
        return Bs
      }
      charmView(ss, ds, xs) {
        const fs = ss.lampLightCharmId.charAt(0).toUpperCase() + ss.lampLightCharmId.slice(1),
          Bs = "bloom" === this.situation;
        return {
          id: ss.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${fs}`),
          effect: this.translate(`skyblockGame:lampLightCharm${fs}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ss.lampLightCharmCost)
          }),
          owned: ss.lampLightCharmOwned,
          affordable: xs >= ss.lampLightCharmCost,
          socketed: ds.lampLightSocketed === ss.lampLightCharmId,
          lines: this.oddsLines(Bs ? ds.lampLightBareBloom : ds.lampLightBareOpen, Bs ? ss.lampLightCharmBloom : ss.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ss, ds, xs, fs;
        const Bs = this.message,
          Gs = "ready" === (null === Bs || void 0 === Bs ? void 0 : Bs.lampLightStatus) ? this.shop : null,
          Ys = null !== (ss = null === Bs || void 0 === Bs ? void 0 : Bs.lampLightBalance) && void 0 !== ss ? ss : 0,
          Xs = this.atChair,
          rs = "loading" === (null === Bs || void 0 === Bs ? void 0 : Bs.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Bs || void 0 === Bs ? void 0 : Bs.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          Es = "ready" !== (null === Bs || void 0 === Bs ? void 0 : Bs.lampLightStatus) || Xs ? null !== (ds = this.refusalKey) && void 0 !== ds ? ds : rs : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Bs && "locked" !== Bs.lampLightStatus,
          status: null !== (xs = null === Bs || void 0 === Bs ? void 0 : Bs.lampLightStatus) && void 0 !== xs ? xs : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Ys)
          }),
          releasing: null !== (fs = null === Bs || void 0 === Bs ? void 0 : Bs.lampLightReleasing) && void 0 !== fs && fs,
          gained: null === Bs || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Bs || void 0 === Bs ? void 0 : Bs.lampLightStatus) && Xs && null === this.pending,
          situation: this.situation,
          shop: null === Gs ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Gs.lampLightOddsRod,
              island: this.translate(Gs.lampLightIslandNameKey)
            }),
            heldRod: null !== Gs.lampLightHeldRod,
            charms: Gs.lampLightCharms.map((ss => this.charmView(ss, Gs, Ys))),
            tints: Gs.lampLightTints.map((ss => {
              const ds = ss.lampLightTintId,
                [xs, fs, Bs] = ss.lampLightTintColour;
              return {
                id: ds,
                name: this.translate(`skyblockGame:lampLightTint${ds.charAt(0).toUpperCase()}${ds.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ss.lampLightTintCost)
                }),
                owned: ss.lampLightTintOwned,
                affordable: Ys >= ss.lampLightTintCost,
                wearing: Gs.lampLightTint === ds,
                colour: `rgb(${xs}, ${fs}, ${Bs})`
              }
            })),
            wearingIslandColours: null === Gs.lampLightTint
          },
          notice: null === Es ? null : this.translate(Es),
          sparkle: this.sparkle
        }
      }
    }
    const ux = "skyblockMagmawardView";
    class gx {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.EE = ss, this.now = ds, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = ms.map((() => 0)), this.wornAt = ms.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      ZE(ss) {
        var ds, xs;
        const fs = ms.map(((ds, xs) => !0 === ss.magmawardPiecesWorn[xs]));
        if (!fs.includes(!0)) return this.snapshot = null, void this.EE(null);
        const Bs = this.now(),
          Gs = this.snapshot;
        null === Gs && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Ys = ss.magmawardFuelCarried,
          Xs = !fs.includes(!1);
        let rs = null !== (ds = null === Gs || void 0 === Gs ? void 0 : Gs.pulse) && void 0 !== ds ? ds : null,
          Es = null !== (xs = null === Gs || void 0 === Gs ? void 0 : Gs.flare) && void 0 !== xs ? xs : null;
        ss.magmawardFuelBurned ? (rs = "burn", Es = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Bs, this.flareAt = Bs) : null !== Gs && Ys > Gs.fuel && (rs = "gain", this.pulseToken++, this.pulseAt = Bs), Xs && null !== Gs && !Gs.fullSet && (Es = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Bs, this.setLitAt = Bs);
        const qs = ms.map(((ss, ds) => (fs[ds] && null !== Gs && !Gs.pieces[ds].worn && (this.wornTokens[ds]++, this.wornAt[ds] = Bs), {
          itemName: ss,
          worn: fs[ds],
          wornToken: this.wornTokens[ds],
          justWorn: fs[ds] && this.isPlaying(this.wornAt[ds], Bs)
        })));
        this.snapshot = {
          pieces: qs,
          wornCount: fs.filter(Boolean).length,
          fullSet: Xs,
          fuel: Ys,
          fuelState: Ys <= 0 ? "empty" : Ys <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Bs) ? rs : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Bs) ? Es : null,
          flareToken: this.flareToken,
          setLit: Xs && this.isPlaying(this.setLitAt, Bs),
          setLitToken: this.setLitToken
        }, this.EE(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.EE(null)
      }
      isPlaying(ss, ds) {
        return ds - ss < 1200
      }
    }
    const ex = "skyblockGlowtideView";
    class Rx {
      constructor(ss) {
        this.EE = ss, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ss => {
          this.arrow = ss, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      ZE(ss) {
        this.bloom = ss.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.EE(null))
      }
      afterRender(ss, ds) {
        const xs = this.bloom;
        if (null === xs || null === ss) return;
        const fs = xs.glowtideBloomX - ss[0],
          Bs = xs.glowtideBloomZ - ss[2],
          Gs = Math.hypot(fs, Bs),
          Ys = this.snapshot,
          Xs = null !== Ys && void 0 !== Ys && Ys.inRange ? 1 : 0,
          rs = Gs <= 12.5 + Xs && ss[1] - xs.glowtideBloomY <= 10 + Xs;
        !rs || null !== Ys && void 0 !== Ys && Ys.inRange || this.inRangeToken++;
        const Es = {
          colour: xs.glowtideBloomColour,
          inRange: rs,
          distance: Math.round(Gs),
          inRangeToken: this.inRangeToken
        };
        (null === Ys || Es.colour !== Ys.colour || Es.inRange !== Ys.inRange || !rs && Es.distance !== Ys.distance) && (this.snapshot = Es, this.EE(Es));
        const qs = Ks.e.computeShortestRotation(ds, (0, Ks.Yb)([fs, 0, Bs]));
        null === this.arrow || Math.abs(qs - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${qs}rad)`, this.arrowTurn = qs)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.EE(null)
      }
    }
    const Sx = "skyblockGlowMeterView";
    class bx {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.EE = ss, this.now = ds, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      ZE(ss) {
        const ds = this.now(),
          {
            glowMeterFill: xs,
            glowMeterCapacity: fs
          } = ss,
          Bs = xs >= fs,
          Gs = this.snapshot;
        null !== Gs && (Bs && !Gs.full && (this.fullToken++, this.fullAt = ds), Gs.full && !Bs ? (this.burstToken++, this.burstAt = ds) : xs > Gs.fill && (this.gainToken++, this.gainAt = ds)), this.snapshot = {
          fill: xs,
          capacity: fs,
          ratio: Math.min(1, Math.max(0, xs / fs)),
          full: Bs,
          rares: ss.glowMeterRares,
          ready: Bs && this.isPlaying(this.fullAt, ds),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, ds),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, ds),
          gainToken: this.gainToken
        }, this.EE(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.EE(null)
      }
      isPlaying(ss, ds) {
        return ds - ss < 2e3
      }
    }
    const Wx = "skyblockHushWaitView";
    class cx {
      constructor(ss) {
        this.EE = ss, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      ZE(ss) {
        let {
          hushWaitMs: ds,
          hushWaitTotalMs: xs,
          hushWaitLines: fs
        } = ss;
        if (this.clearTimers(), this.token++, 0 === fs.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (ds <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: fs[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Bs = Math.max(null !== xs && void 0 !== xs ? xs : ds, ds),
          Gs = Bs - ds,
          Ys = ss => Bs * ss / fs.length,
          Xs = ss => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Bs,
              elapsedMs: Gs,
              line: fs[ss],
              lineIndex: ss
            })
          };
        let rs = 0;
        for (; rs + 1 < fs.length && Ys(rs + 1) <= Gs;) rs++;
        Xs(rs);
        for (let Es = rs + 1; Es < fs.length; Es++) this.later(Ys(Es) - Gs, (() => {
          Xs(Es)
        }));
        this.later(ds, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ss) {
        this.snapshot = ss, this.EE(ss)
      }
      later(ss, ds) {
        this.timers.push(setTimeout(ds, ss))
      }
      clearTimers() {
        for (const ss of this.timers) clearTimeout(ss);
        this.timers = []
      }
    }
    const Hx = "skyblockTideChartsView",
      vx = 36e5,
      Ux = 864e5;

    function Tx(ss, ds, xs) {
      const [fs, Bs, Gs, Ys] = ss.tideChartArea, Xs = Math.floor(ds), rs = Math.floor(xs);
      return Xs >= fs && Xs <= Gs && rs >= Bs && rs <= Ys
    }

    function yx(ss, ds, xs) {
      const [fs, Bs, Gs, Ys] = ss.tideChartWater;
      return function(ss, ds, xs, fs, Bs, Gs) {
        const Ys = 4 - Is(Math.floor(Bs) - (ss - xs), xs);
        return 5 * Is(Math.floor(Gs) - (ds - fs), fs) + Ys
      }(fs, Bs, Gs, Ys, ds, xs)
    }

    function Zx(ss, ds, xs) {
      const fs = ss.tideCharts;
      for (let Bs = 0; Bs < fs.length; Bs++)
        if (Tx(fs[Bs], ds, xs)) return fs[Bs];
      return null
    }

    function Cx(ss, ds, xs) {
      const fs = Math.max(0, ds - xs);
      return fs > Ux ? ss("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(fs / Ux))
      }) : fs > vx ? ss("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(fs / vx))
      }) : ss("skyblockGame:tideChartsTurnSoon")
    }
    class Ax extends Es {
      constructor(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ss, xs, fs), this.translate = ds, this.now = Bs, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.RN = ss => {
          this.picked = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ZE(ss) {
        const ds = this.message;
        if (null !== ds)
          for (const fs of ss.tideCharts) {
            var xs;
            const ss = ds.tideCharts.find((ss => ss.tideChartIsland === fs.tideChartIsland)),
              Bs = fs.tideChartLit & ~(null !== (xs = null === ss || void 0 === ss ? void 0 : ss.tideChartLit) && void 0 !== xs ? xs : 0);
            void 0 !== ss && 0 !== Bs && (this.pulse = {
              island: fs.tideChartIsland,
              cells: Bs,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ss, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ss, ds) {
        var xs;
        const fs = null === this.message || Number.isNaN(ss) ? null : Zx(this.message, ss, ds),
          Bs = null !== (xs = null === fs || void 0 === fs ? void 0 : fs.tideChartIsland) && void 0 !== xs ? xs : null,
          Gs = null === fs ? -1 : function(ss, ds, xs) {
            const [fs, Bs, Gs, Ys] = ss.tideChartWater;
            return function(ss, ds, xs, fs, Bs, Gs, Ys) {
              return ((Bs - ss) / (xs + Ys)) ** 2 + ((Gs - ds) / (fs + Ys)) ** 2 <= 1
            }(fs, Bs, Gs, Ys, ds, xs, 2) ? yx(ss, ds, xs) : -1
          }(fs, ss, ds);
        return (Bs !== this.hereIsland || Gs !== this.hereCell) && (this.hereIsland = Bs, this.hereCell = Gs, null !== Bs && (this.lastIsland = Bs), !0)
      }
      afterRender(ss) {
        if (null === this.message) return;
        this.lastX = null === ss ? Number.NaN : ss[0], this.lastZ = null === ss ? Number.NaN : ss[2];
        const ds = this.locate(this.lastX, this.lastZ),
          xs = this.expirePulses();
        (ds || xs || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ss = this.now();
        return !(!this.open || ss - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ss, Cx(this.translate, this.message.tideChartTurnsInMs, ss - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ss, ds) {
        const xs = null === this.message ? null : Zx(this.message, ss, ds);
        if (null === xs) return;
        const fs = yx(xs, ss, ds);
        0 === (xs.tideChartPreBlank & 1 << fs) && (this.cast = {
          island: xs.tideChartIsland,
          cell: fs,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ss = this.now();
        let ds = !1;
        return 0 !== this.pulse.cells && ss - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, ds = !0), null !== this.cast && ss - this.cast.atMs >= 1500 && (this.cast = null, ds = !0), ds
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
      findChart(ss, ds) {
        var xs;
        return null !== (xs = ss.tideCharts.find((ss => ss.tideChartIsland === ds))) && void 0 !== xs ? xs : null
      }
      describe(ss) {
        var ds, xs, fs;
        const Bs = ss.tideChartIsland,
          Gs = [];
        for (let ws = 0; ws < 25; ws++) {
          const ds = 1 << ws;
          0 !== (ss.tideChartLit & ds) ? Gs.push("lit") : 0 !== (ss.tideChartClear & ds) ? Gs.push("clear") : 0 !== (ss.tideChartPreBlank & ds) ? Gs.push("shore") : Gs.push("water")
        }
        const Ys = function(ss) {
            let ds = 0;
            for (let xs = ss >>> 0; 0 !== xs; xs &= xs - 1) ds++;
            return ds
          }(ss.tideChartLit),
          Xs = ss.tideChartInkCount,
          rs = this.translate(ss.tideChartIslandNameKey),
          Es = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Ys),
            ink: String(Xs)
          }),
          qs = null === ss.tideChartPictureNameKey ? null : this.translate(ss.tideChartPictureNameKey),
          Ns = this.hereIsland === Bs && -1 !== this.hereCell ? this.hereCell : null,
          Ks = [`${rs}: ${Es}.`];
        if (null !== qs && Ks.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: qs
          })), null !== Ns) {
          const ss = Math.floor(Ns / 5) + 1,
            ds = Ns % 5 + 1;
          Ks.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ss),
            column: String(ds)
          }))
        }
        return {
          island: Bs,
          islandName: rs,
          cells: Gs,
          hereCell: Ns,
          lit: Ys,
          ink: Xs,
          litText: Es,
          pictureName: qs,
          gridLabel: Ks.join(" "),
          pulseCells: this.pulse.island === Bs ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (ds = this.cast) || void 0 === ds ? void 0 : ds.island) === Bs ? this.cast.cell : null,
          castToken: null !== (xs = null === (fs = this.cast) || void 0 === fs ? void 0 : fs.token) && void 0 !== xs ? xs : 0
        }
      }
      buildSnapshot() {
        var ss, ds, xs;
        const fs = this.message;
        if (null === fs || 0 === fs.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Bs = this.findChart(fs, this.hereIsland),
          Gs = null !== (ss = null !== (ds = null !== (xs = this.findChart(fs, this.open ? this.picked : null)) && void 0 !== xs ? xs : Bs) && void 0 !== ds ? ds : this.findChart(fs, this.lastIsland)) && void 0 !== ss ? ss : fs.tideCharts[0],
          Ys = null === Bs ? null : this.describe(Bs);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Ys,
          card: Gs === Bs ? Ys : this.describe(Gs),
          turnsText: Cx(this.translate, fs.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(fs.tideChartBookCount)
          }),
          tabs: fs.tideCharts.map((ss => ({
            island: ss.tideChartIsland,
            name: this.translate(ss.tideChartIslandNameKey),
            selected: ss.tideChartIsland === Gs.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const zx = "skyblockRegularsView",
      ax = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      lx = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function ox(ss, ds) {
      return "given" === ss ? ds.given : "owed" === ss ? ds.owed : ds.goal
    }
    class mx extends Es {
      constructor(ss, ds, xs, fs) {
        super(ss, xs, fs), this.translate = ds, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ss => ss, this.openIsland = ss => {
          this.selected = ss, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ss => {
          this.selected = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      ZE(ss) {
        this.message = ss, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ss = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ss
      }
      setTranslator(ss, ds, xs) {
        this.translate = ss, void 0 !== xs && (this.itemName = xs), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ss, ds, xs) {
        return {
          text: this.translate(ox(ss, ds), xs),
          given: "given" === ss
        }
      }
      describeRegular(ss, ds) {
        const xs = this.translate,
          fs = null !== ss.regularKg,
          Bs = ss.regularMeetings,
          Gs = fs ? 0 === Bs ? xs("skyblockGame:regularsNotMet") : 1 === Bs ? xs("skyblockGame:regularsMeetingsOne") : xs("skyblockGame:regularsMeetings", {
            count: Bs
          }) : "";
        return {
          id: ss.regularId,
          name: xs(ss.regularNameKey),
          line: xs(ss.regularLineKey),
          itemName: ss.regularFishItem,
          fishName: this.itemName(ss.regularFishItem),
          tagged: fs,
          size: null === ss.regularKg ? xs("skyblockGame:regularsNotTagged") : xs("skyblockGame:regularsSize", {
            kg: ss.regularKg.toFixed(1)
          }),
          meetings: Gs,
          chance: xs("skyblockGame:regularsChance", {
            count: ss.regularOneInCasts
          }),
          resting: ss.regularRestingToday,
          gifts: [{
            text: xs("skyblockGame:regularsGiftFlare"),
            given: Bs >= 3
          }, this.describeGift(ss.regularTintGift, ax, {
            tint: xs(ss.regularTintNameKey)
          })],
          history: [...ss.regularHistory].reverse().map((ss => {
            const fs = ss.regularMeetingKg.toFixed(1),
              Bs = ds - ss.regularMeetingDay;
            return Bs <= 0 ? xs("skyblockGame:regularsToday", {
              kg: fs
            }) : xs("skyblockGame:regularsDaysAgo", {
              days: Bs,
              kg: fs
            })
          }))
        }
      }
      describeIsland(ss, ds) {
        return {
          id: ss.regularsIslandId,
          name: this.translate(ss.regularsIslandNameKey),
          charm: this.describeGift(ss.regularsCharmGift, lx, {
            charm: this.translate(ss.regularsCharmNameKey)
          }),
          regulars: ss.regularsList.map((ss => this.describeRegular(ss, ds)))
        }
      }
      buildSnapshot() {
        var ss, ds, xs, fs;
        const Bs = this.message;
        if (null === Bs) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Gs = Bs.regularsIslands.map((ss => this.describeIsland(ss, Bs.regularsToday))),
          Ys = null !== (ss = null !== (ds = null === (xs = Gs.find((ss => ss.id === this.selected))) || void 0 === xs ? void 0 : xs.id) && void 0 !== ds ? ds : null === (fs = Gs[0]) || void 0 === fs ? void 0 : fs.id) && void 0 !== ss ? ss : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Ys,
          islands: Gs
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Ix = "skyblockHiddenWatersView";
    class Qx {
      constructor(ss) {
        this.EE = ss, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      ZE(ss) {
        this.snapshot = function(ss) {
          const [ds, xs] = ss.hiddenWatersMapSize, fs = (ss, fs) => ({
            left: 1 - ss / ds,
            top: fs / xs
          }), Bs = new Map;
          for (const [Ys, Xs] of ss.hiddenWatersGlimpses) {
            var Gs;
            const ss = null !== (Gs = Bs.get(Ys)) && void 0 !== Gs ? Gs : [];
            ss.push(Xs), Bs.set(Ys, ss)
          }
          return {
            found: ss.hiddenWatersFound,
            total: ss.hiddenWatersTotal,
            aspect: xs / ds,
            pins: ss.hiddenWatersPins.map((ss => {
              let [ds, xs] = ss;
              return fs(ds, xs)
            })),
            islands: ss.hiddenWatersIslands.map((ss => {
              let [Bs, Gs, Ys, Xs] = ss;
              const {
                left: rs,
                top: Es
              } = fs(Ys + 1, Gs);
              return {
                left: rs,
                top: Es,
                width: (Ys + 1 - Bs) / ds,
                height: (Xs + 1 - Gs) / xs
              }
            })),
            glimpses: Bs
          }
        }(ss), this.EE(this.snapshot)
      }
    }
    const kx = "skyblockDialogueView";
    class Px extends Es {
      constructor(ss, ds, xs, fs, Bs) {
        super(ss, xs, fs), this.translate = ds, this.requestDialogue = Bs, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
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
      ZE(ss) {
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
        const ds = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...ds,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const xs = this.selection;
        if ("quest" === xs.kind) {
          const ss = this.scripts.find((ss => ss.dialogueQuestId === xs.questId));
          return {
            ...ds,
            characters: [],
            questFocus: xs.questId,
            conversations: ss ? [this.conversation(ss)] : []
          }
        }
        const fs = [];
        for (let Gs = this.scripts.length - 1; Gs >= 0; Gs--) {
          const ss = this.scripts[Gs].dialogueLines;
          for (let ds = ss.length - 1; ds >= 0; ds--) fs.includes(ss[ds].dialogueSpeakerId) || fs.push(ss[ds].dialogueSpeakerId)
        }
        const Bs = null !== xs.npcId && fs.includes(xs.npcId) ? xs.npcId : null !== (ss = fs[0]) && void 0 !== ss ? ss : null;
        return {
          ...ds,
          characters: fs.map((ss => {
            var ds, xs;
            return {
              id: ss,
              styling: null !== (ds = null === (xs = this.speakers.get(ss)) || void 0 === xs ? void 0 : xs.dialogueSpeakerStyling) && void 0 !== ds ? ds : ss,
              selected: ss === Bs
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ss => ss.dialogueLines.some((ss => ss.dialogueSpeakerId === Bs)))).map((ss => this.conversation(ss))).reverse()
        }
      }
      conversation(ss) {
        let ds = null;
        return {
          questId: ss.dialogueQuestId,
          questName: this.translate(ss.dialogueQuestNameKey),
          completed: ss.dialogueQuestCompleted,
          lines: ss.dialogueLines.map(((ss, xs) => {
            var fs;
            const Bs = ss.dialogueSpeakerId === ds || null === (fs = this.speakers.get(ss.dialogueSpeakerId)) || void 0 === fs ? void 0 : fs.dialogueSpeakerStyling;
            return ds = ss.dialogueSpeakerId, {
              key: xs,
              display: {
                line: {
                  translationKey: ss.dialogueLineKey,
                  params: this.params(ss.dialogueLineParams)
                },
                speakerName: Bs,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ss) {
        if (void 0 !== ss) return Object.fromEntries(Object.entries(ss).map((ss => {
          let [ds, xs] = ss;
          return [ds, "string" === typeof xs ? xs : this.translate(xs.translationKey)]
        })))
      }
    }
    var nx = xs(721),
      Mx = xs(1495),
      tx = xs(117);
    const hx = "skyblockAutographsView";

    function Dx(ss) {
      const ds = nx.m[ss];
      return {
        label: ds.chatTag.map((ss => ss.str)).join(""),
        icon: ds.icon,
        colour: ds.mainRGB
      }
    }
    class sf extends Es {
      constructor(ss) {
        let ds = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = ds, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      ZE(ss) {
        this.signatures = ss.autographSignatures, ss.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = ds, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ss;
        const ds = null !== (ss = this.signatures) && void 0 !== ss ? ss : [],
          xs = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          fs = [...ds].sort(((ss, ds) => Number(null !== ds.autographRank) - Number(null !== ss.autographRank) || ds.autographSignedAtMs - ss.autographSignedAtMs)).map((ss => ({
            key: `${ss.autographSignedAtMs}|${ss.autographSignerName}`,
            name: (0, Mx.c)(ss.autographSignerName, !tx.featureFlags.canSeeRealPlayerNames),
            rank: null === ss.autographRank ? null : Dx(ss.autographRank),
            signedOn: xs.format(ss.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: fs,
          total: fs.length,
          rankTotal: fs.filter((ss => null !== ss.rank)).length
        }
      }
    }
    const jf = "skyblockHudView",
      df = () => {},
      xf = {
        getItem: () => null,
        setItem: df,
        removeItem: df
      };
    class ff {
      constructor(ss) {
        let {
          translate: ds,
          translateWithIcons: xs,
          setMenuOpen: fs = df,
          dismissMenu: Bs = () => {
            fs(!1)
          },
          publishSkills: Gs = df,
          publishQuests: Ys = df,
          publishQuestNotification: Xs = df,
          publishDungeons: rs = df,
          publishCollections: Es = df,
          publishMap: qs = df,
          publishHud: Ks = df,
          publishPortalTransit: ws = df,
          publishDailyReward: Ls = df,
          publishMailbox: Vs = df,
          publishQuestGraph: Fs = df,
          publishForge: is = df,
          publishSmuggler: Os = df,
          publishKeepersChair: ps = df,
          publishReachLog: us = df,
          publishLampLight: gs = df,
          publishMagmaward: Rs = df,
          publishGlowtide: Ss = df,
          publishGlowMeter: bs = df,
          publishHushWait: Ws = df,
          publishPassage: cs = df,
          publishTideCharts: Hs = df,
          publishRegulars: vs = df,
          publishHiddenWaters: Us = df,
          publishDialogue: Ts = df,
          publishAutographs: ys = df,
          isLoadingScreenUp: Zs = () => !1,
          onDailyRewardCoinLanded: Cs = df,
          onDailyRewardStarted: As = df,
          onDailyRewardFinished: zs = df,
          onDailyRewardItemLanded: as = df,
          onMailboxStarted: ls = df,
          journeyStorage: os = xf,
          requestTracking: ms = df,
          requestTravel: Is = df,
          requestDungeonEnter: Qs = df,
          requestQuestJump: ks = df,
          requestQuestArrive: Ps = df,
          requestForge: ns = df,
          requestSmuggle: Ms = df,
          requestKeepersChairAim: ts = df,
          requestReachLogOpen: hs = df,
          requestLampLight: Ds = df,
          requestDialogue: sj = df
        } = ss;
        this.navigation = void 0, this.map = void 0, this.compass = new es, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ss => ss, this.close = () => {
          for (const ss of this.panels) ss.close()
        }, this.setMenuOpen = fs, this.publishHud = Ks, this.portalTransit = new ed(ws, os), this.magmaward = new gx(Rs), this.glowtide = new Rx(Ss), this.glowMeter = new bx(bs), this.hushWait = new cx(Ws), this.dailyReward = new bd(Ls, (() => Zs() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ss => {
          this.quests.setNotificationsHeld(ss)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Cs, As, zs, as);
        const jj = ss => {
          this.panels.some((ss => ss.isOpen())) || (ss ? Bs() : this.setMenuOpen(!1))
        };
        this.skills = new Ij(Gs, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), ds, void 0, void 0, jj), this.quests = new Mj(Ys, ms, ds, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, jj, Xs), this.dungeons = new Dj(rs, ds, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, jj, Qs), this.collections = new pd(Es, ds, (() => {
          this.beforePanelOpen(this.collections)
        }), jj), this.map = new Ns(qs, Is, ds, (() => {
          this.beforePanelOpen(this.map)
        }), jj), this.questGraph = new Cd(Fs, ds, (() => {
          this.beforePanelOpen(this.questGraph)
        }), jj, ks, Ps, os), this.forge = new xx(is, ds, (() => {
          this.beforePanelOpen(this.forge)
        }), jj, ns), this.smuggler = new Bx(Os, ds, (() => {
          this.beforePanelOpen(this.smuggler)
        }), jj, Ms), this.lampLight = new px(gs, ds, Ds), this.keepersChair = new Nx(ps, ds, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ss => {
          this.lampLight.onChairClosed(), jj(ss)
        }), ts), this.reachLog = new ix(us, ds, (() => {
          this.beforePanelOpen(this.reachLog)
        }), jj, hs), this.passage = new Ex(cs, ds, (() => {
          this.beforePanelOpen(this.passage)
        }), jj), this.tideCharts = new Ax(Hs, ds, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), jj), this.regulars = new mx(vs, ds, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ss => {
          this.regulars.takeReturnToReachLog() && !ss && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), jj(ss)
        })), this.hiddenWaters = new Qx(Us), this.dialogue = new Px(Ts, ds, (() => {
          this.beforePanelOpen(this.dialogue)
        }), jj, sj), this.autographs = new sf(ys, (() => {
          this.beforePanelOpen(this.autographs)
        }), jj), this.mailbox = new vd(Vs, (() => Zs() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), ls), this.quests.translateWithIcons = null !== xs && void 0 !== xs ? xs : null, this.skills.onLevelUp = ss => {
          this.quests.notify(ss)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new oj(this.map, this.quests, this.compass, ds)
      }
      getHudSnapshot() {
        const ss = this.hudSnapshot,
          ds = this.dailyReward.getHeldCoins();
        return null === ss || ds <= 0 || !("hudPurseCoins" in ss) ? ss : {
          ...ss,
          hudPurseCoins: Math.max(0, ss.hudPurseCoins - ds)
        }
      }
      receiveHud(ss) {
        this.hudSnapshot = ss, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ss) {
        this.setMenuOpen(!0);
        const ds = ss === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ss;
        for (const xs of this.panels) xs === ss || ds && xs === this.reachLog || xs.close();
        this.openingPanel = null
      }
      setTranslator(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ds => this.resolveItemName(ds, ss);
        this.quests.translateWithIcons = null !== xs && void 0 !== xs ? xs : null, this.navigation.setTranslator(ss, ds), this.lampLight.setTranslator(ss, ds), this.mailbox.setItemName(fs);
        for (const Bs of this.panels) Bs.setTranslator(ss, ds, fs)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ss of this.panels) ss.dispose()
      }
    }
    var Jf = xs(1311),
      Bf = xs.n(Jf),
      Gf = xs(16),
      Yf = xs(39810),
      Xf = xs(5282),
      rf = xs(2492),
      Ef = xs(2307),
      qf = xs(36730),
      Nf = xs(1418),
      Kf = xs(1765),
      wf = xs(1518);

    function Lf(ss) {
      let {
        controller: ds,
        minimap: xs,
        children: fs
      } = ss;
      const Bs = (0, Kf.f)(jf, ds.getHudSnapshot()),
        [Gs, Ys] = (0, Ss.useState)(ds.skills.getSnapshot().overallLevel);
      (0, Kf.e)(mj, (ss => {
        Ys(ss.overallLevel)
      }));
      const Xs = (0, Ss.useRef)(null);
      (0, Kf.e)(Sd, (ss => {
        ! function(ss, ds) {
          if (null === ss || "function" !== typeof ss.animate) return;
          const xs = ds ? 1.35 : 1.15;
          ss.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${xs})`
          }, {
            transform: "scale(1)"
          }], {
            duration: ds ? 320 : 160,
            easing: "ease-out"
          }), ss.classList.toggle("Receiving", !ds), ds && (ss.classList.remove("Shine"), ss.offsetWidth, ss.classList.add("Shine"))
        }(Xs.current, ss)
      }));
      const {
        t: rs
      } = (0, Nf.I)(), {
        isTouchScreen: Es
      } = (0, Gf.o)(["isTouchScreen"]), [qs, Ns] = (0, Ss.useState)(null);
      return (0, Xf.i)(qs, ".SkyblockRightHud"), null !== Bs || xs ? (0, wf.jsx)(Yf.h, {
        placement: "topRight",
        children: (0, wf.jsxs)("div", {
          className: Bf()("SkyblockRightHud", {
            TouchScreen: Es
          }),
          children: [xs, null !== Bs && (0, wf.jsxs)("div", {
            ref: Ns,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Bs ? (0, wf.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Bs.hudHelpText
            }) : (0, wf.jsxs)(wf.Fragment, {
              children: [(0, wf.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, wf.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, wf.jsx)("strong", {
                    style: {
                      color: Ks.M.cyanUiText
                    },
                    children: rs(Bs.hudZoneNameKey)
                  }), null !== Gs && (0, wf.jsx)("span", {
                    style: {
                      color: Ks.M.goldUiText
                    },
                    children: rs("skyblockGame:level", {
                      level: (0, qf.d)(Gs)
                    })
                  })]
                }), (0, wf.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Xs,
                  children: [(0, wf.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, wf.jsx)(rf.d, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, qf.d)(Bs.hudPurseCoins)]
                })]
              }), Bs.hudClockText.length > 0 && (0, wf.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, wf.jsx)(Ef.e, {
                  text: Bs.hudClockText
                })
              })]
            }), fs, "hudZoneNameKey" in Bs && (0, wf.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Vf = xs(41866);

    function Ff(ss) {
      let {
        controller: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)();
      return (0, wf.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: ds.display.mountPlayer,
        title: xs("skyblockGame:mapYouAreHere"),
        children: (0, wf.jsx)(Vf.e, {
          icon: "player"
        })
      })
    }
    const Of = xs(41869),
      pf = Object.fromEntries(Of.keys().map((ss => [ss.replace(/^\.\/(.*)\.png$/, "$1"), Of(ss)])));

    function uf(ss, ds) {
      var xs;
      return null !== (xs = pf[ss]) && void 0 !== xs ? xs : pf[ds]
    }

    function gf(ss) {
      let {
        imageKey: ds,
        fallbackImageKey: xs,
        geometryKey: fs,
        alt: Bs,
        className: Gs
      } = ss;
      const [Ys, Xs] = (0, Ss.useState)((() => function(ss, ds) {
        return [{
          id: 0,
          imageKey: ss,
          geometryKey: ds,
          phase: "shown"
        }]
      }(ds, fs))), rs = function(ss, ds, xs) {
        const fs = ss[ss.length - 1];
        if (fs.imageKey === ds && fs.geometryKey === xs) return ss;
        const Bs = {
          id: fs.id + 1,
          imageKey: ds,
          geometryKey: xs,
          phase: "entering"
        };
        return fs.geometryKey === xs ? [{
          ...fs,
          phase: "leaving"
        }, Bs] : [Bs]
      }(Ys, ds, fs);
      return rs !== Ys && Xs(rs), (0, wf.jsx)(wf.Fragment, {
        children: rs.map((ss => (0, wf.jsx)("img", {
          className: Bf()("SkyblockMapTerrainImage", Gs, {
            Entering: "entering" === ss.phase,
            Leaving: "leaving" === ss.phase
          }),
          src: uf(ss.imageKey, xs),
          alt: "leaving" === ss.phase ? "" : Bs,
          onAnimationEnd: () => {
            Xs((ds => function(ss, ds) {
              return ss.flatMap((ss => ss.id !== ds ? [ss] : "leaving" === ss.phase ? [] : [{
                ...ss,
                phase: "shown"
              }]))
            }(ds, ss.id)))
          }
        }, ss.id)))
      })
    }
    var ef = xs(5944),
      Rf = xs(1774);

    function Sf(ss) {
      if ("Tab" !== ss.key) return;
      const ds = Array.from(ss.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        xs = ds.indexOf(document.activeElement);
      var fs;
      if (ss.shiftKey && xs <= 0) ss.preventDefault(), null === (fs = ds.at(-1)) || void 0 === fs || fs.focus();
      else if (!ss.shiftKey && (-1 === xs || xs === ds.length - 1)) {
        var Bs;
        ss.preventDefault(), null === (Bs = ds[0]) || void 0 === Bs || Bs.focus()
      }
    }

    function bf() {
      const ss = (0, Ss.useRef)(null);
      return (0, Ss.useCallback)((ds => {
        var xs;
        ds ? (ss.current = document.activeElement, ds.focus()) : null === (xs = ss.current) || void 0 === xs || xs.focus()
      }), [])
    }

    function Wf(ss) {
      let {
        percent: ds,
        label: xs,
        levelUpToken: fs,
        colour: Bs
      } = ss;
      return (0, wf.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": xs,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": ds,
        "aria-valuetext": xs,
        children: [(0, wf.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${ds/100})`
          }
        }), null !== fs && void 0 !== fs && (0, wf.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Bs
          }
        }, fs)]
      })
    }

    function Hf(ss) {
      let {
        mount: ds
      } = ss;
      return (0, wf.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: ds,
        hidden: !0,
        children: (0, wf.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, wf.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, wf.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function vf(ss, ds, xs, fs) {
      (0, Ss.useLayoutEffect)((() => {
        const Bs = ss.current;
        if (!xs || null === ds || void 0 === ds || !ds.local || !Bs) return;
        const Gs = Array.from(Bs.querySelectorAll(".SkyblockMapNode")),
          Ys = [...ds.points, ...ds.portals],
          Xs = () => {
            const ss = Bs.clientWidth,
              xs = Bs.clientHeight,
              Xs = Gs.map(((Bs, Gs) => {
                const Xs = Ys[Gs];
                return {
                  id: Xs.id,
                  portal: Gs >= ds.points.length,
                  x: Xs.position[0] * ss / 100,
                  y: Xs.position[1] * xs / 100,
                  width: Bs.offsetWidth / fs,
                  height: Bs.offsetHeight / fs
                }
              })),
              rs = new Map(Ys.map(((ss, ds) => [ss.id, Gs[ds]])));
            for (const ds of function(ss, ds, xs) {
                const fs = [],
                  Bs = [...ss].sort(((ss, ds) => Number(ds.portal) - Number(ss.portal) || ss.id.localeCompare(ds.id)));
                for (const Gs of Bs) {
                  const ss = ss => Math.max(Gs.width / 2, Math.min(ds - Gs.width / 2, ss)),
                    Bs = ss => Math.max(Gs.height / 2, Math.min(xs - Gs.height / 2, ss)),
                    Ys = [ss(Gs.x)],
                    Xs = [Bs(Gs.y)];
                  for (const ds of fs) Ys.push(ss(ds.x - (ds.width + Gs.width) / 2 - 4), ss(ds.x + (ds.width + Gs.width) / 2 + 4)), Xs.push(Bs(ds.y - (ds.height + Gs.height) / 2 - 4), Bs(ds.y + (ds.height + Gs.height) / 2 + 4));
                  let rs = {
                      ...Gs,
                      x: Ys[0],
                      y: Xs[0]
                    },
                    Es = 1 / 0,
                    qs = 1 / 0;
                  for (const ds of new Set(Ys))
                    for (const ss of new Set(Xs)) {
                      let xs = 0;
                      for (const Ys of fs) xs += Math.max(0, (Gs.width + Ys.width) / 2 + 4 - Math.abs(ds - Ys.x)) * Math.max(0, (Gs.height + Ys.height) / 2 + 4 - Math.abs(ss - Ys.y));
                      const Bs = (ds - Gs.x) ** 2 + (ss - Gs.y) ** 2;
                      (xs < Es || xs === Es && Bs < qs) && (rs = {
                        ...Gs,
                        x: ds,
                        y: ss
                      }, Es = xs, qs = Bs)
                    }
                  fs.push(rs)
                }
                return fs
              }(Xs, ss, xs)) {
              const ss = rs.get(ds.id);
              ss.style.left = `${ds.x}px`, ss.style.top = `${ds.y}px`
            }
          };
        Xs();
        const rs = new ResizeObserver(Xs);
        rs.observe(Bs);
        for (const ss of Gs) rs.observe(ss);
        return () => {
          rs.disconnect()
        }
      }), [ss, ds, xs, fs])
    }
    var Uf = xs(41945),
      Tf = xs(41961);

    function yf(ss) {
      var ds, xs, fs, Bs;
      let {
        controller: Gs,
        navigation: Ys
      } = ss;
      const Xs = (0, Kf.f)(qs, Gs.getSnapshot()),
        {
          t: rs
        } = (0, Nf.I)(),
        Es = bf(),
        Ns = Xs.presentation,
        Ks = (0, Ss.useRef)(null),
        ws = (0, Ss.useRef)(null),
        Ls = Boolean(Xs.open && (null === Ns || void 0 === Ns ? void 0 : Ns.local) && Ns.background),
        Vs = (0, Uf.b)(Ks, Ls, `${Xs.open}|${Xs.tab}|${null===Ns||void 0===Ns||null===(ds=Ns.background)||void 0===ds?void 0:ds.geometryKey}`, null !== (xs = null === Ns || void 0 === Ns || null === (fs = Ns.background) || void 0 === fs ? void 0 : fs.ratio) && void 0 !== xs ? xs : 2);
      if (vf(ws, Ns, Xs.open, Vs.view.zoom), !Ns || !Xs.open) return null;
      const Fs = Ns.local ? Ns.background : null,
        is = {
          "--map-ratio": String(null !== (Bs = null === Fs || void 0 === Fs ? void 0 : Fs.ratio) && void 0 !== Bs ? Bs : 2),
          backgroundColor: null === Fs || void 0 === Fs ? void 0 : Fs.colour
        },
        Os = {
          "--map-zoom": String(Vs.view.zoom),
          transform: `translate(${100*Vs.view.x}%, ${100*Vs.view.y}%) scale(${Vs.view.zoom})`
        };
      return (0, wf.jsx)(ef.e, {
        show: Xs.open,
        close: Gs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: Es,
          onKeyDown: Sf,
          children: [(0, wf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wf.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, wf.jsx)("h2", {
                id: "skyblockMapTitle",
                children: rs("skyblockGame:map")
              }), Ns.minimap && (0, wf.jsx)("p", {
                children: Ns.minimap.caption
              })]
            }), (0, wf.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ss => (0, wf.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ss === Xs.tab ? "true" : void 0,
                className: Bf()({
                  Selected: ss === Xs.tab
                }),
                "aria-pressed": ss === Xs.tab,
                onClick: () => {
                  Gs.selectTab(ss)
                },
                children: rs("local" === ss ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ss)))
            }), (0, wf.jsx)(Rf.i, {
              padIgnore: !0,
              onClick: Gs.dismiss
            })]
          }), (0, wf.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, wf.jsxs)("div", {
              ref: Ks,
              className: Bf()("SkyblockMapCanvas", {
                Local: Ns.local,
                Overview: !Ns.local,
                Zoomed: Vs.view.zoom > 1
              }),
              style: is,
              children: [(0, wf.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Ls ? Os : void 0,
                children: (0, wf.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: ws,
                  children: [Fs && (0, wf.jsx)(gf, {
                    className: "SkyblockMapTerrain",
                    imageKey: Fs.imageKey,
                    fallbackImageKey: Fs.fallbackImageKey,
                    geometryKey: Fs.geometryKey,
                    alt: Fs.label
                  }), Ns.local && (0, wf.jsx)(Hf, {
                    mount: Ys.display.mountMapSearchArea
                  }), !Ns.local && (0, wf.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Ns.connections.map((ss => (0, wf.jsx)("line", {
                      className: Bf()({
                        Explored: ss.explored
                      }),
                      x1: ss.start[0],
                      y1: ss.start[1],
                      x2: ss.end[0],
                      y2: ss.end[1]
                    }, ss.id)))
                  }), Ns.points.map((ss => {
                    const ds = !Ns.local && ss.thumbnail ? pf[ss.thumbnail] : void 0;
                    return (0, wf.jsxs)("div", {
                      className: Bf()("SkyblockMapNode", {
                        Current: ss.current
                      }),
                      style: {
                        left: `${ss.position[0]}%`,
                        top: `${ss.position[1]}%`
                      },
                      children: [(0, wf.jsxs)(Rf.e, {
                        className: Bf()("SkyblockMapPin", {
                          Unknown: !ss.visited,
                          Current: ss.current
                        }),
                        disabled: Xs.pending,
                        onClick: () => {
                          Gs.travel(ss.travelKind, ss.travelId)
                        },
                        children: [ds && (0, wf.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: ds,
                          alt: ""
                        }), !ds && (0, wf.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, wf.jsx)(Vf.e, {
                            icon: ss.icon
                          })
                        }), (0, wf.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ss.name
                        })]
                      }), ss.current && (0, wf.jsx)("span", {
                        className: Bf()("SkyblockMapHereBadge", {
                          Above: ss.position[1] > 50
                        }),
                        children: rs("skyblockGame:mapYouAreHere")
                      })]
                    }, ss.id)
                  })), Ns.portals.map((ss => (0, wf.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ss.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ss.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, wf.jsxs)(Rf.e, {
                      className: "SkyblockMapPin",
                      disabled: Xs.pending,
                      onClick: () => {
                        Gs.travel(ss.travelKind, ss.travelId)
                      },
                      children: [(0, wf.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ss.colour
                        },
                        "aria-hidden": "true",
                        children: (0, wf.jsx)(Vf.e, {
                          icon: ss.icon
                        })
                      }), (0, wf.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ss.name
                      })]
                    })
                  }, ss.id))), Ns.local && (0, wf.jsx)(Ff, {
                    controller: Ys
                  })]
                })
              }), Ls && (0, wf.jsx)(Tf.b, {
                zoom: Vs,
                zoomInLabel: rs("skyblockGame:mapZoomIn"),
                zoomOutLabel: rs("skyblockGame:mapZoomOut")
              }), (0, wf.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Xs.feedback
              })]
            })
          }), (0, wf.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Ns.progress && (0, wf.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, wf.jsx)("span", {
                children: Ns.progress
              }), (0, wf.jsx)(Wf, {
                percent: Ns.percent,
                label: Ns.progress
              })]
            }), Ns.noLandmarks && (0, wf.jsx)("span", {
              children: rs("skyblockGame:mapNoLandmarks")
            }), Ns.canTravel && (0, wf.jsx)("span", {
              className: "SkyblockMapHint",
              children: rs("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function Zf(ss) {
      let {
        view: ds,
        controller: xs,
        navigation: fs
      } = ss;
      const {
        t: Bs
      } = (0, Nf.I)(), {
        isTouchScreen: Gs
      } = (0, Gf.o)(["isTouchScreen"]);
      return (0, wf.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Bs("skyblockGame:mapLocal"),
        children: [Gs && (0, wf.jsx)(Rf.e, {
          className: "SkyblockMinimapOpen",
          onClick: xs.showLocal,
          children: Bs("skyblockGame:map")
        }), (0, wf.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: ds.colour
          },
          children: [(0, wf.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: fs.display.mountTerrain,
            style: {
              width: ds.width,
              height: ds.height
            },
            children: [(0, wf.jsx)(gf, {
              imageKey: ds.imageKey,
              fallbackImageKey: ds.fallbackImageKey,
              geometryKey: ds.geometryKey,
              alt: ds.label
            }), (0, wf.jsx)(Hf, {
              mount: fs.display.mountMinimapSearchArea
            }), ds.markers.map((ss => (0, wf.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ss.position[0]}%`,
                top: `${ss.position[1]}%`,
                color: ss.colour
              },
              title: ss.name,
              children: (0, wf.jsx)(Vf.e, {
                icon: ss.icon
              })
            }, ss.id)))]
          }), (0, wf.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Bs("skyblockGame:mapYouAreHere"),
            children: (0, wf.jsx)(Vf.e, {
              icon: "player"
            })
          })]
        }), (0, wf.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: ds.caption
        })]
      })
    }

    function Cf(ss) {
      let {
        controller: ds
      } = ss;
      return (0, wf.jsxs)("div", {
        className: "SkyblockCompass",
        ref: ds.display.mountCompass,
        children: [(0, wf.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, wf.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, wf.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function Af(ss) {
      let {
        controller: ds,
        surface: xs
      } = ss;
      const {
        t: fs
      } = (0, Nf.I)(), Bs = (0, Kf.f)(mj, ds.getSnapshot()), Gs = bf();
      return Bs.enabled ? (0, wf.jsxs)(wf.Fragment, {
        children: ["hud" === xs && (0, wf.jsx)(Yf.h, {
          placement: "statBars",
          children: Bs.hud && (0, wf.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Bs.hud.colour
            },
            children: [(0, wf.jsx)(Wf, {
              percent: Bs.hud.skill.percent,
              label: Bs.hud.skill.xp,
              levelUpToken: Bs.hud.levelUpToken,
              colour: Bs.hud.colour
            }), (0, wf.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, wf.jsxs)("span", {
                children: [Bs.hud.skill.label, " \xb7 ", Bs.hud.skill.level]
              }), (0, wf.jsx)("span", {
                children: Bs.hud.gain
              })]
            })]
          })
        }), "hud" === xs && (0, wf.jsx)(Yf.h, {
          children: Bs.hud && (0, wf.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, wf.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, wf.jsx)("strong", {
                children: Bs.hud.skill.label
              }), (0, wf.jsx)("span", {
                children: Bs.hud.gain
              })]
            }), (0, wf.jsx)(Wf, {
              percent: Bs.hud.skill.percent,
              label: Bs.hud.skill.xp,
              levelUpToken: Bs.hud.levelUpToken,
              colour: Bs.hud.colour
            }), (0, wf.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, wf.jsx)("span", {
                children: Bs.hud.skill.level
              }), (0, wf.jsx)("span", {
                children: Bs.hud.skill.xp
              })]
            })]
          })
        }), "menu" === xs && (0, wf.jsx)(ef.e, {
          show: Bs.open,
          close: ds.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, wf.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Gs,
            onKeyDown: Sf,
            children: [(0, wf.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, wf.jsxs)("div", {
                children: [(0, wf.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: fs("skyblockGame:skills")
                }), (0, wf.jsx)("p", {
                  children: fs("skyblockGame:skillsIntro")
                })]
              }), (0, wf.jsx)(Rf.i, {
                padIgnore: !0,
                onClick: ds.dismiss
              })]
            }), (0, wf.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, wf.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Bs.skills.map((ss => (0, wf.jsxs)(Rf.e, {
                  className: Bf()("SkyblockSkillCard", {
                    Selected: ss.selected
                  }),
                  ariaPressed: ss.selected,
                  onClick: () => {
                    ds.select(ss.id)
                  },
                  children: [(0, wf.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, wf.jsx)(rf.d, {
                      itemName: ss.icon,
                      amount: 0
                    })
                  }), (0, wf.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, wf.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, wf.jsx)("strong", {
                        children: ss.label
                      }), (0, wf.jsx)("span", {
                        children: ss.level
                      })]
                    }), (0, wf.jsx)(Wf, {
                      percent: ss.percent,
                      label: `${ss.label}: ${ss.xp}`
                    }), (0, wf.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ss.xp
                    })]
                  })]
                }, ss.id)))
              }), Bs.detail && (0, wf.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, wf.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, wf.jsx)(rf.d, {
                    itemName: Bs.detail.icon,
                    amount: 0
                  })
                }), (0, wf.jsx)("h3", {
                  children: Bs.detail.label
                }), (0, wf.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Bs.detail.level
                }), (0, wf.jsx)("p", {
                  children: Bs.detail.description
                }), (0, wf.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, wf.jsx)("strong", {
                    children: fs("skyblockGame:currentBenefit")
                  }), (0, wf.jsx)("span", {
                    children: Bs.detail.benefit
                  })]
                }), (0, wf.jsx)(Wf, {
                  percent: Bs.detail.percent,
                  label: Bs.detail.xp
                }), (0, wf.jsx)("p", {
                  children: Bs.detail.xp
                }), (0, wf.jsx)("h4", {
                  children: fs("skyblockGame:earnXp")
                }), (0, wf.jsx)("ul", {
                  children: Bs.detail.sources.map((ss => (0, wf.jsx)("li", {
                    children: ss
                  }, ss)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var zf = xs(1646),
      af = xs(6648),
      lf = xs(447);

    function of(ss) {
      let {
        item: ds
      } = ss;
      return (0, wf.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, wf.jsx)(rf.d, {
          itemName: ds,
          amount: 0
        })
      })
    }

    function mf(ss) {
      let {
        name: ds,
        percent: xs,
        progress: fs
      } = ss;
      return (0, wf.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, wf.jsx)(Wf, {
          percent: xs,
          label: `${(0,lf.Kb)(ds)}: ${fs}`
        }), (0, wf.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: fs
        })]
      })
    }

    function If(ss) {
      let {
        subquests: ds,
        showDescriptions: xs = !1
      } = ss;
      return (0, wf.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: ds.map((ss => {
          const ds = xs && "completed" === ss.status,
            fs = (0, wf.jsxs)("li", {
              className: Bf()("SkyblockQuestStep", ss.status, {
                JustFinished: ss.justFinished,
                JustUnlocked: ss.justUnlocked
              }),
              tabIndex: ds ? 0 : void 0,
              children: [null !== ss.iconItem && (0, wf.jsx)(of, {
                item: ss.iconItem
              }), null === ss.iconItem && (0, wf.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ss.status ? "\u2713" : "skipped" === ss.status ? "\u2212" : "\u25cb"
              }), (0, wf.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, wf.jsx)("strong", {
                  children: (0, wf.jsx)(af.d, {
                    text: ss.name
                  })
                }), xs && !ds && (0, wf.jsx)("span", {
                  children: (0, wf.jsx)(af.d, {
                    text: ss.description
                  })
                }), null !== ss.barPercent && (0, wf.jsx)(mf, {
                  name: ss.name,
                  percent: ss.barPercent,
                  progress: ss.progress
                }), null === ss.barPercent && !ds && (0, wf.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ss.statusLabel
                })]
              })]
            }, ss.id);
          return ds ? (0, wf.jsx)(zf.e, {
            delayShow: 200,
            tooltipInner: (0, wf.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, wf.jsx)("span", {
                children: (0, wf.jsx)(af.d, {
                  text: ss.description
                })
              }), (0, wf.jsx)("strong", {
                children: ss.statusLabel
              })]
            }),
            children: fs
          }, ss.id) : fs
        }))
      })
    }

    function Qf(ss) {
      let {
        quest: ds,
        select: xs
      } = ss;
      const {
        t: fs
      } = (0, Nf.I)(), Bs = ds.focusStep;
      return (0, wf.jsxs)(Rf.e, {
        className: Bf()("SkyblockQuestCard", {
          Selected: ds.selected,
          Tracked: ds.tracked
        }),
        onClick: () => {
          xs(ds.id)
        },
        children: [(0, wf.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, wf.jsx)("strong", {
            children: (0, wf.jsx)(af.d, {
              text: ds.name
            })
          }), ds.tracked && (0, wf.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: fs("skyblockGame:currentQuest")
          })]
        }), Bs && (0, wf.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Bs.iconItem && (0, wf.jsx)(of, {
            item: Bs.iconItem
          }), (0, wf.jsx)(mf, {
            name: Bs.name,
            percent: Bs.barPercent,
            progress: Bs.progress
          })]
        }), (0, wf.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: ds.progress
        })]
      })
    }

    function kf(ss) {
      let {
        controller: ds,
        surface: xs
      } = ss;
      const fs = (0, Kf.f)(Pj, ds.getSnapshot()),
        {
          t: Bs
        } = (0, Nf.I)(),
        Gs = bf();
      return fs.enabled ? (0, wf.jsxs)(wf.Fragment, {
        children: ["hud" === xs && (0, wf.jsx)(wf.Fragment, {
          children: fs.tracked && (0, wf.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: kj,
            children: (0, wf.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [fs.trackedStepPulse > 0 && (0, wf.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, fs.trackedStepPulse), (0, wf.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Bs("skyblockGame:currentQuest")
              }), (0, wf.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, wf.jsx)("strong", {
                  children: (0, wf.jsx)(af.d, {
                    text: fs.tracked.name
                  })
                }), null !== fs.tracked.clock && (0, wf.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: fs.tracked.clock
                })]
              }), (0, wf.jsx)(If, {
                subquests: fs.tracked.subquests
              })]
            })
          })
        }), "menu" === xs && (0, wf.jsx)(ef.e, {
          show: fs.open,
          close: ds.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, wf.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Gs,
            onKeyDown: Sf,
            children: [(0, wf.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, wf.jsx)("div", {
                children: (0, wf.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Bs("skyblockGame:quests")
                })
              }), (0, wf.jsx)(Rf.i, {
                padIgnore: !0,
                onClick: ds.dismiss
              })]
            }), (0, wf.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, wf.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, wf.jsx)("h3", {
                  children: Bs("skyblockGame:current")
                }), 0 === fs.active.length && (0, wf.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Bs("skyblockGame:noActiveQuests")
                }), fs.active.map((ss => (0, wf.jsx)(Qf, {
                  quest: ss,
                  select: ds.select
                }, ss.id))), (0, wf.jsx)("h3", {
                  children: (0, wf.jsxs)("button", {
                    type: "button",
                    className: Bf()("SkyblockQuestSectionToggle", {
                      Expanded: fs.completedExpanded
                    }),
                    "aria-expanded": fs.completedExpanded,
                    onClick: ds.toggleCompleted,
                    children: [(0, wf.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Bs("skyblockGame:completed"), (0, wf.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: fs.completed.length
                    })]
                  })
                }), fs.completedExpanded && 0 === fs.completed.length && (0, wf.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Bs("skyblockGame:noCompletedQuests")
                }), fs.completedExpanded && fs.completed.map((ss => (0, wf.jsx)(Qf, {
                  quest: ss,
                  select: ds.select
                }, ss.id)))]
              }), fs.detail && (0, wf.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [fs.detail.completed && (0, wf.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Bs("skyblockGame:completedQuest")
                }), (0, wf.jsx)("h3", {
                  children: (0, wf.jsx)(af.d, {
                    text: fs.detail.name
                  })
                }), (0, wf.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, wf.jsx)(af.d, {
                    text: fs.detail.description
                  })
                }), (0, wf.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [fs.detail.progress, null !== fs.detail.clock && (0, wf.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: fs.detail.clock
                  })]
                }), (0, wf.jsx)(If, {
                  subquests: fs.detail.subquests,
                  showDescriptions: !0
                }), fs.detail.tracked && (0, wf.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: fs.detail.trackLabel
                }), !fs.detail.completed && !fs.detail.tracked && (0, wf.jsx)(Rf.l, {
                  onClick: ds.trackSelected,
                  disabled: !fs.detail.canTrack,
                  children: fs.detail.trackLabel
                }), fs.detail.canViewDialogue && (0, wf.jsx)(Rf.e, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: ds.viewDialogue,
                  children: Bs("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Pf = xs(1676),
      nf = xs(4154);

    function Mf(ss, ds, xs, fs, Bs) {
      const Gs = ss => "linear" === Bs ? ss : {
          bJ: Bs,
          point: ss
        },
        Ys = {};
      for (const [Xs, rs] of fs)
        for (const [ds, xs] of Object.entries(ss(Xs, rs, Gs))) Ys[ds] ??= {
          timeline: []
        }, Ys[ds].timeline.push(xs);
      return {
        uJ: ds,
        loop: xs,
        eJ: Ys
      }
    }
    const tf = .547,
      hf = .022,
      Df = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      sJ = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function jJ(ss, ds, xs) {
      const {
        drop: fs = 0,
        shift: Bs = 0,
        torso: Gs = 0,
        nod: Ys = 0,
        tilt: Xs = 0,
        legs: rs = [0, 0],
        arms: Es = 0,
        spread: qs = 0
      } = ds, Ns = tf * Math.cos(Gs) - hf * Math.sin(Gs), Ks = tf * Math.sin(Gs) + hf * Math.cos(Gs), ws = xs([0, -fs, Bs]);
      return {
        LowerBody: {
          timeFraction: ss,
          position: ws,
          rotation: xs([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ss,
          position: ws,
          rotation: xs([Gs, 0, Xs])
        },
        HeadMesh: {
          timeFraction: ss,
          position: xs([0, Ns - tf - fs, Ks - hf + Bs]),
          rotation: xs([Gs + Ys, 0, Xs])
        },
        LegLeftMesh: {
          timeFraction: ss,
          rotation: xs([rs[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ss,
          rotation: xs([rs[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: xs([Es, 0, qs])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: xs([Es, 0, -qs])
        }
      }
    }

    function dJ(ss, ds, xs) {
      return Mf(jJ, ss, ds, xs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function xJ(ss) {
      return "number" === typeof ss ? [ss, ss] : ss
    }

    function fJ(ss, ds, xs) {
      const {
        rise: fs = 0,
        shift: Bs = 0,
        torso: Gs = 0,
        twist: Ys = 0,
        tilt: Xs = 0,
        nod: rs = 0,
        cock: Es = 0,
        arms: qs = 0,
        spread: Ns = 0
      } = ds, [Ks, ws] = xJ(qs), [Ls, Vs] = xJ(Ns);
      return {
        TorsoNode: {
          timeFraction: ss,
          position: xs([0, fs, Bs]),
          rotation: xs([Gs, Ys, Xs])
        },
        HeadMesh: {
          timeFraction: ss,
          rotation: xs([rs, 0, Es])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: xs([Ks, 0, Ls])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: xs([ws, 0, -Vs])
        }
      }
    }
    const JJ = [1.0625, -1, 0];

    function BJ(ss) {
      return "number" === typeof ss ? [ss, ss] : ss
    }

    function GJ(ss, ds, xs) {
      const {
        drop: fs = 0,
        shift: Bs = 0,
        torso: Gs = 0,
        tilt: Ys = 0,
        nod: Xs = 0,
        cock: rs = 0,
        legs: Es = [0, 0],
        arms: qs = 0,
        spread: Ns = 0
      } = ds, [Ks, ws] = BJ(qs), [Ls, Vs] = BJ(Ns), Fs = -Gs, is = -Ys, [Os, ps, us] = function(ss, ds) {
        const [xs, fs, Bs] = [-JJ[0], JJ[1], -JJ[2]], Gs = xs * Math.cos(ds) - fs * Math.sin(ds), Ys = xs * Math.sin(ds) + fs * Math.cos(ds);
        return [Gs - xs, -(Ys * Math.cos(ss) - Bs * Math.sin(ss) - fs), Ys * Math.sin(ss) + Bs * Math.cos(ss) - Bs]
      }(Fs, is), gs = xs([0, -fs, Bs]);
      return {
        TorsoNode: {
          timeFraction: ss,
          position: xs([Os, ps - fs, us + Bs]),
          rotation: xs([Fs, 0, is])
        },
        HeadMesh: {
          timeFraction: ss,
          rotation: xs([-Xs, 0, -rs])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: xs([-Ks, 0, -Ls])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: xs([-ws, 0, Vs])
        },
        LegLeftMesh: {
          timeFraction: ss,
          position: gs,
          rotation: xs([-Es[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ss,
          position: gs,
          rotation: xs([-Es[1], 0, 0])
        }
      }
    }
    var YJ = xs(40337),
      XJ = xs(41722),
      rJ = xs(41966);

    function EJ(ss, ds, xs) {
      var fs, Bs;
      const Gs = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ss + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ss) * xs
        },
        [Ys, Xs] = null !== (fs = ss.legs) && void 0 !== fs ? fs : [0, 0],
        [rs, Es] = null !== (Bs = ds.legs) && void 0 !== Bs ? Bs : [0, 0];
      return {
        drop: Gs(ss.drop, ds.drop),
        shift: Gs(ss.shift, ds.shift),
        torso: Gs(ss.torso, ds.torso),
        nod: Gs(ss.nod, ds.nod),
        tilt: Gs(ss.tilt, ds.tilt),
        legs: [Gs(Ys, rs), Gs(Xs, Es)],
        arms: Gs(ss.arms, ds.arms),
        spread: Gs(ss.spread, ds.spread)
      }
    }
    const qJ = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      NJ = dJ(4400, !0, [
        [0, qJ],
        [.16, {
          ...qJ,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, qJ],
        [.44, {
          ...qJ,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, EJ(qJ, Df, .7)],
        [.66, EJ(qJ, Df, .78)],
        [.74, EJ(qJ, sJ, .65)],
        [.86, {
          ...qJ,
          drop: .14
        }],
        [1, qJ]
      ], "catmull-rom-spline"),
      KJ = {
        ...qJ,
        drop: .14,
        torso: .3,
        spread: .4
      },
      wJ = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      LJ = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      VJ = {
        caveGolem: NJ,
        magmaGolem: dJ(3600, !0, [
          [0, KJ],
          [.12, {
            ...KJ,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...KJ,
            tilt: -.08
          }],
          [.4, {
            ...KJ,
            tilt: .06,
            drop: .11
          }],
          [.52, EJ(KJ, Df, .9)],
          [.62, EJ(KJ, sJ, .8)],
          [.7, EJ(KJ, sJ, .45)],
          [.78, EJ(KJ, sJ, .85)],
          [.9, {
            ...KJ,
            drop: .17
          }],
          [1, KJ]
        ], "catmull-rom-spline"),
        frostWraith: function(ss, ds, xs) {
          return Mf(fJ, ss, ds, xs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, wJ],
          [.14, {
            ...wJ,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...wJ,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...wJ,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...wJ,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...wJ,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...wJ,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...wJ,
            rise: .16,
            tilt: -.04
          }],
          [1, wJ]
        ], "catmull-rom-spline"),
        tikiTerror: function(ss, ds, xs) {
          return Mf(GJ, ss, ds, xs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, LJ],
          [.16, {
            ...LJ,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, LJ],
          [.44, {
            ...LJ,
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
            ...LJ,
            drop: .1
          }],
          [1, LJ]
        ], "catmull-rom-spline")
      },
      FJ = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      iJ = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      OJ = Object.fromEntries(Object.entries(VJ).map((ss => {
        let [ds, xs] = ss;
        return [ds, (0, rJ.c)((0, YJ.e)(xs), ds)]
      })));

    function pJ(ss) {
      const ds = function(ss) {
        var ds;
        const xs = (0, XJ.c)(ss).poseRig;
        return null !== (ds = iJ[ss]) && void 0 !== ds ? ds : void 0 === xs ? null : FJ[xs]
      }(ss);
      return null === ds ? null : OJ[ds]
    }

    function uJ(ss) {
      return {
        "--difficulty-colour": ss
      }
    }
    const gJ = (0, Ss.lazy)((() => (0, nf.c)(xs.e(248).then((() => xs(56441))), (ss => ss.MobPreview))));

    function eJ(ss) {
      var ds, xs, fs;
      let {
        picker: Bs,
        controller: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Nf.I)(), Xs = bf(), {
        page: rs
      } = Bs;
      return (0, wf.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Xs,
        onKeyDown: ss => {
          "ArrowLeft" === ss.key ? (ss.preventDefault(), ss.stopPropagation(), Gs.previous()) : "ArrowRight" === ss.key ? (ss.preventDefault(), ss.stopPropagation(), Gs.next()) : Sf(ss)
        },
        style: uJ(rs.colour),
        children: [(0, wf.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, wf.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Bs.dungeonName
          }), (0, wf.jsx)(Rf.i, {
            padIgnore: !0,
            onClick: Gs.dismiss
          })]
        }), (0, wf.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, wf.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, wf.jsx)(Rf.e, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Bs.canPrevious,
              onClick: Gs.previous,
              children: (0, wf.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, wf.jsx)(Pf.e, {
                  name: "angle-up"
                })
              })
            }), (0, wf.jsxs)("div", {
              className: Bf()("SkyblockBossPickerBoss", {
                Locked: !rs.unlocked
              }),
              children: [null !== rs.bossMobType && (0, wf.jsx)(Ss.Suspense, {
                fallback: (0, wf.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, wf.jsx)(gJ, {
                  className: "SkyblockBossPickerModel",
                  mobType: rs.bossMobType,
                  variation: rs.bossMobVariation,
                  animation: null !== (ds = pJ(rs.bossMobType)) && void 0 !== ds ? ds : void 0
                })
              }), null === rs.bossMobType && (0, wf.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, wf.jsx)(Rf.e, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Bs.canNext,
              onClick: Gs.next,
              children: (0, wf.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, wf.jsx)(Pf.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, wf.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, wf.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [rs.beaten && (0, wf.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), rs.label]
            }), (0, wf.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (xs = rs.bossName) && void 0 !== xs ? xs : "???"
            }), (0, wf.jsxs)("span", {
              className: Bf()("SkyblockBossPickerRecord", {
                Locked: null !== rs.lockedHint
              }),
              children: [null !== rs.lockedHintHighlight && (0, wf.jsxs)(wf.Fragment, {
                children: [rs.lockedHintHighlight.before, (0, wf.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: uJ(rs.lockedHintHighlight.colour),
                  children: [null !== rs.lockedHintHighlight.icon && (0, wf.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, wf.jsx)(rf.d, {
                      itemName: rs.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), rs.lockedHintHighlight.name]
                }), rs.lockedHintHighlight.after]
              }), null === rs.lockedHintHighlight && (null !== (fs = rs.lockedHint) && void 0 !== fs ? fs : rs.summary)]
            })]
          }), (0, wf.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Bs.pages.map((ss => (0, wf.jsx)("span", {
              className: Bf()("SkyblockBossPickerDot", {
                Current: ss.current,
                Locked: !ss.unlocked
              }),
              style: uJ(ss.colour)
            }, ss.difficulty)))
          }), (0, wf.jsx)(Rf.q, {
            className: "SkyblockBossPickerFight",
            disabled: !rs.unlocked,
            onClick: Gs.enter,
            children: Ys("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function RJ(ss) {
      let {
        dungeon: ds,
        select: xs
      } = ss;
      return (0, wf.jsxs)(Rf.e, {
        className: Bf()("SkyblockDungeonCard", {
          Selected: ds.selected
        }),
        onClick: () => {
          xs(ds.id)
        },
        children: [(0, wf.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, wf.jsx)("strong", {
            children: ds.name
          }), (0, wf.jsx)("span", {
            children: ds.beatenSummary
          })]
        }), (0, wf.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: ds.difficulties.map((ss => (0, wf.jsxs)("span", {
            className: Bf()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ss.beaten
            }),
            style: uJ(ss.colour),
            title: ss.summary,
            children: [ss.beaten && (0, wf.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ss.label]
          }, ss.difficulty)))
        })]
      })
    }

    function SJ(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(hj, ds.getSnapshot()),
        {
          t: fs
        } = (0, Nf.I)(),
        Bs = bf();
      return xs.enabled ? (0, wf.jsxs)(ef.e, {
        show: xs.open,
        close: ds.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [xs.picker && (0, wf.jsx)(eJ, {
          picker: xs.picker,
          controller: ds
        }), !xs.picker && (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Bs,
          onKeyDown: Sf,
          children: [(0, wf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: fs("skyblockGame:dungeons")
              }), (0, wf.jsx)("p", {
                children: fs("skyblockGame:dungeonsIntro")
              })]
            }), (0, wf.jsx)(Rf.i, {
              padIgnore: !0,
              onClick: ds.dismiss
            })]
          }), (0, wf.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, wf.jsx)("div", {
              className: "SkyblockDungeonList",
              children: xs.dungeons.map((ss => (0, wf.jsx)(RJ, {
                dungeon: ss,
                select: ds.select
              }, ss.id)))
            }), xs.detail && (0, wf.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, wf.jsx)("h3", {
                children: xs.detail.name
              }), (0, wf.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: xs.detail.difficulties.map((ss => (0, wf.jsxs)("li", {
                  className: Bf()("SkyblockDungeonRecord", {
                    Beaten: ss.beaten
                  }),
                  children: [(0, wf.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: uJ(ss.colour),
                    children: [ss.beaten && (0, wf.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ss.label]
                  }), (0, wf.jsx)("span", {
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

    function bJ(ss) {
      let {
        collection: ds,
        select: xs
      } = ss;
      return (0, wf.jsxs)(Rf.e, {
        className: Bf()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: ds.selected,
          Locked: ds.locked
        }),
        ariaPressed: ds.selected,
        onClick: () => {
          xs(ds.id)
        },
        children: [(0, wf.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, wf.jsx)(rf.d, {
            itemName: ds.icon,
            amount: 0
          })
        }), (0, wf.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, wf.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, wf.jsx)("strong", {
              children: ds.name
            }), (0, wf.jsx)("span", {
              children: ds.tier
            })]
          }), (0, wf.jsx)(Wf, {
            percent: ds.percent,
            label: `${ds.name}: ${ds.progress}`
          }), (0, wf.jsx)("span", {
            className: "SkyblockSkillXp",
            children: ds.progress
          })]
        })]
      })
    }

    function WJ(ss) {
      let {
        collection: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)();
      return (0, wf.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, wf.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, wf.jsx)(rf.d, {
            itemName: ds.icon,
            amount: 0
          })
        }), (0, wf.jsx)("h3", {
          children: ds.name
        }), (0, wf.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: ds.tier
        }), (0, wf.jsx)("p", {
          children: ds.locked ? xs("skyblockGame:collectionLocked") : ds.count
        }), null !== ds.nextReward && (0, wf.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, wf.jsx)("strong", {
            children: xs("skyblockGame:collectionNextReward")
          }), (0, wf.jsx)("span", {
            children: ds.nextReward
          })]
        }), (0, wf.jsx)(Wf, {
          percent: ds.percent,
          label: ds.progress
        }), (0, wf.jsx)("p", {
          children: ds.progress
        })]
      })
    }

    function cJ(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(Od, ds.getSnapshot()),
        {
          t: fs
        } = (0, Nf.I)(),
        Bs = bf();
      return xs.enabled ? (0, wf.jsx)(ef.e, {
        show: xs.open,
        close: ds.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Bs,
          onKeyDown: Sf,
          children: [(0, wf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: fs("skyblockGame:collections")
              }), (0, wf.jsxs)("p", {
                children: [fs("skyblockGame:collectionsIntro"), " ", xs.tiersUnlocked]
              })]
            }), (0, wf.jsx)(Rf.i, {
              padIgnore: !0,
              onClick: ds.dismiss
            })]
          }), (0, wf.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: xs.categories.map((ss => (0, wf.jsxs)(Rf.e, {
              className: Bf()("SkyblockCollectionCategory", {
                Selected: ss.selected
              }),
              ariaPressed: ss.selected,
              padTabSelected: ss.selected,
              onClick: () => {
                ds.selectCategory(ss.id)
              },
              children: [(0, wf.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, wf.jsx)(rf.d, {
                  itemName: ss.icon,
                  amount: 0
                })
              }), (0, wf.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, wf.jsx)("strong", {
                  children: ss.label
                }), (0, wf.jsx)("span", {
                  children: ss.tiers
                })]
              })]
            }, ss.id)))
          }), (0, wf.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, wf.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: xs.collections.map((ss => (0, wf.jsx)(bJ, {
                collection: ss,
                select: ds.select
              }, ss.id)))
            }), xs.detail && (0, wf.jsx)(WJ, {
              collection: xs.detail
            })]
          })]
        })
      }) : null
    }
    const HJ = ["completed", "active", "available", "locked"],
      vJ = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function UJ(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(Ud, ds.getSnapshot()),
        {
          t: fs
        } = (0, Nf.I)(),
        Bs = bf();
      return xs.enabled ? (0, wf.jsx)(ef.e, {
        show: xs.open,
        close: ds.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Bs,
          onKeyDown: Sf,
          children: [(0, wf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: fs("skyblockDevQuests:title")
              }), (0, wf.jsx)("p", {
                children: fs("skyblockDevQuests:intro")
              })]
            }), (0, wf.jsx)(Rf.i, {
              onClick: ds.dismiss
            })]
          }), (0, wf.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [HJ.map((ss => (0, wf.jsx)("span", {
              className: Bf()("SkyblockQuestGraphLegendState", ss),
              children: fs(`skyblockDevQuests:state_${ss}`)
            }, ss))), vJ.map((ss => (0, wf.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, wf.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, wf.jsx)("line", {
                  className: Bf()("SkyblockQuestGraphEdge", ss),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), fs(`skyblockDevQuests:edge_${ss}`)]
            }, ss)))]
          }), (0, wf.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, wf.jsxs)("div", {
              className: Bf()("SkyblockQuestGraphCanvas", {
                Planning: xs.planning
              }),
              style: {
                width: xs.width,
                height: xs.height
              },
              children: [(0, wf.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: xs.width,
                height: xs.height,
                "aria-hidden": "true",
                children: [(0, wf.jsx)("defs", {
                  children: (0, wf.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, wf.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), xs.edges.map((ss => (0, wf.jsx)("path", {
                  className: Bf()("SkyblockQuestGraphEdge", ss.kind, {
                    InPlan: ss.inPlan
                  }),
                  d: ss.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ss.key)))]
              }), xs.nodes.map((ss => (0, wf.jsxs)("button", {
                type: "button",
                className: Bf()("SkyblockQuestGraphNode", ss.state, {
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
                  ds.hover(ss.id)
                },
                onMouseLeave: () => {
                  ds.hover(null)
                },
                onFocus: () => {
                  ds.hover(ss.id)
                },
                onBlur: () => {
                  ds.hover(null)
                },
                onClick: () => {
                  ds.jump(ss.id)
                },
                children: [(0, wf.jsx)("strong", {
                  children: ss.name
                }), (0, wf.jsx)("span", {
                  children: ss.detail
                })]
              }, ss.id)))]
            })
          })]
        })
      }) : null
    }
    const TJ = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      yJ = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${Pd}ms`,
        "--forge-duration": "2150ms"
      },
      ZJ = Array.from({
        length: 18
      }, ((ss, ds) => ({
        "--ember-left": `${(4+92*(.618034*ds%1)).toFixed(1)}%`,
        "--ember-size": 3 + ds % 3 * 2 + "px",
        "--ember-drift": 14 * (ds % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*ds%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*ds%8).toFixed(2)}s`
      })));

    function CJ(ss) {
      if (ss.style.removeProperty("--part-size"), null === ss.parentElement || "wrap" === getComputedStyle(ss.parentElement).flexWrap) return;
      const ds = [...ss.children],
        xs = getComputedStyle(ss),
        fs = parseFloat(xs.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Bs = (ss.clientHeight - parseFloat(xs.rowGap) * (ds.length - 1)) / ds.length,
        Gs = ds.map((ss => {
          const ds = getComputedStyle(ss),
            xs = ss.querySelector("h3"),
            Gs = ss.querySelector(".SkyblockForgeParts");
          if (null === xs || null === Gs) return fs;
          const Ys = Bs - parseFloat(ds.paddingTop) - parseFloat(ds.paddingBottom) - xs.offsetHeight - parseFloat(getComputedStyle(xs).marginBottom),
            Xs = parseFloat(getComputedStyle(Gs).columnGap),
            rs = Gs.children.length;
          let Es = 0;
          for (let fs = 1; fs <= rs; fs++) {
            const ss = Math.ceil(rs / fs);
            Es = Math.max(Es, Math.min((Gs.clientWidth - Xs * (fs - 1)) / fs, (Ys - Xs * (ss - 1)) / ss))
          }
          return Es
        }));
      ss.style.setProperty("--part-size", `${Math.floor(Math.max(fs,Math.min(...Gs)))}px`)
    }

    function AJ(ss) {
      var ds, xs, fs, Bs, Gs;
      let {
        controller: Ys
      } = ss;
      const Xs = (0, Kf.f)(jx, Ys.getSnapshot()),
        {
          t: rs
        } = (0, Nf.I)(),
        Es = bf(),
        qs = function() {
          const ss = (0, Ss.useRef)(null),
            ds = (0, Ss.useRef)(null);
          return (0, Ss.useLayoutEffect)((() => {
            null !== ss.current && CJ(ss.current)
          })), (0, Ss.useCallback)((xs => {
            var fs;
            null === (fs = ds.current) || void 0 === fs || fs.disconnect(), ds.current = null, ss.current = xs, null !== xs && (ds.current = new ResizeObserver((() => {
              CJ(xs)
            })), ds.current.observe(xs))
          }), [])
        }(),
        Ns = function(ss) {
          const ds = (0, Ss.useRef)(null);
          return (0, Ss.useLayoutEffect)((() => {
            const ss = ds.current;
            if (null !== ss) {
              ss.style.removeProperty("font-size");
              for (let ds = 1.7; ds > 1.1 && ss.scrollWidth > ss.clientWidth; ds -= .1) ss.style.fontSize = ds - .1 + "rem"
            }
          }), [ss]), (0, Ss.useCallback)((ss => {
            ds.current = ss
          }), [])
        }(null === (ds = Xs.preview) || void 0 === ds ? void 0 : ds.name),
        ws = (0, Ss.useRef)(null),
        Ls = (0, Ss.useRef)({}),
        Vs = Xs.forging,
        Fs = null !== (xs = null === Vs || void 0 === Vs ? void 0 : Vs.preview.tier) && void 0 !== xs ? xs : 0,
        is = null !== (fs = null === Vs || void 0 === Vs ? void 0 : Vs.preview.named) && void 0 !== fs && fs,
        Os = (0, Ss.useMemo)((() => {
          return null === Vs ? null : {
            flames: (ss = Fs, ds = is, Array.from({
              length: 26 + 6 * ss + (ds ? 20 : 0)
            }, ((ss, ds) => {
              const xs = ds < 6,
                fs = Math.random() * Math.PI * 2,
                Bs = xs ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Gs = Math.cos(fs) * Bs,
                Ys = Math.sin(fs) * Bs - 2 - 3 * Math.random(),
                Xs = Math.random(),
                [rs, Es, qs] = xs ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Xs < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Xs < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Xs < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": rs,
                "--x0": `${(.15*Gs).toFixed(2)}rem`,
                "--y0": `${(.15*Ys).toFixed(2)}rem`,
                "--x": `${Gs.toFixed(2)}rem`,
                "--y": `${Ys.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${Es.toFixed(2)}rem`,
                "--duration": `${Math.round(qs)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: td(Fs, is)
          };
          var ss, ds
        }), [null === Vs || void 0 === Vs ? void 0 : Vs.id]);
      if (!Xs.enabled) return null;
      const ps = Xs.preview,
        us = Xs.arriving,
        gs = null !== us && !us.sameSword,
        es = null !== ps && (0, wf.jsx)(rf.d, {
          itemName: ps.baseSword,
          amount: 0,
          enchantmentTier: ps.enchantmentTier
        });
      return (0, wf.jsx)(ef.e, {
        show: Xs.open,
        close: Ys.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: Es,
          onKeyDown: Sf,
          children: [(0, wf.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: ZJ.map(((ss, ds) => (0, wf.jsx)("span", {
              style: ss
            }, ds)))
          }), (0, wf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: rs("skyblockGame:forgeTitle")
              }), (0, wf.jsx)("p", {
                children: rs("skyblockGame:forgeIntro")
              })]
            }), (0, wf.jsx)(Rf.i, {
              onClick: Ys.dismiss
            })]
          }), (0, wf.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, wf.jsx)("div", {
              ref: qs,
              className: Bf()("SkyblockForgeSlots", {
                Locked: null !== Vs
              }),
              children: Xs.slots.map((ss => (0, wf.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, wf.jsx)("h3", {
                  children: ss.label
                }), (0, wf.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ss.parts.map((ds => (0, wf.jsx)("button", {
                    type: "button",
                    className: Bf()("SkyblockForgePart", {
                      Selected: ds.selected,
                      Missing: ds.placeholder
                    }),
                    disabled: ds.placeholder,
                    title: ds.placeholder ? rs("skyblockGame:forgePickParts") : ds.itemName,
                    "aria-pressed": ds.selected,
                    onClick: () => {
                      Ys.select(ss.kind, ds.material)
                    },
                    children: (0, wf.jsx)(rf.d, {
                      itemName: ds.itemName,
                      amount: ds.owned
                    })
                  }, ds.material)))
                })]
              }, ss.kind)))
            }), (0, wf.jsxs)("div", {
              className: Bf()("SkyblockForgeAnvil", {
                Named: null === ps || void 0 === ps ? void 0 : ps.named
              }),
              style: {
                "--tier": null === ps ? "transparent" : Ks.Kb[ps.enchantmentTier]
              },
              children: [(0, wf.jsxs)("div", {
                className: Bf()("SkyblockForgeAltar", {
                  Forging: null !== Vs
                }),
                style: null === Vs ? void 0 : yJ,
                children: [(0, wf.jsxs)("div", {
                  className: Bf()("SkyblockForgeMount", {
                    Arrive: null !== us
                  }),
                  children: [null === ps && (0, wf.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, wf.jsx)(rf.d, {
                      itemName: Xs.unformedSword,
                      amount: 0
                    })
                  }), null !== ps && (0, wf.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== ps && null === Vs && (0, wf.jsx)("div", {
                    ref: ws,
                    className: "SkyblockForgeFloat",
                    children: (0, wf.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: es
                    })
                  }), null !== ps && (0, wf.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: Md.map(((ss, ds) => (0, wf.jsx)("span", {
                      className: Bf()({
                        Rune: "" !== ss.rune
                      }),
                      style: ss.style,
                      children: ss.rune
                    }, ds)))
                  }), null !== Vs && null !== Os && (0, wf.jsxs)(wf.Fragment, {
                    children: [(0, wf.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, wf.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: Os.flames.map(((ss, ds) => (0, wf.jsx)("span", {
                        style: ss
                      }, ds)))
                    }), (0, wf.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Ls.current,
                      children: (0, wf.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: es
                      })
                    }), (0, wf.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, wf.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Fs >= 4 || is) && (0, wf.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, wf.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: Os.sparks.map(((ss, ds) => (0, wf.jsx)("span", {
                        style: ss
                      }, ds)))
                    }), (0, wf.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, wf.jsx)("p", {
                  className: Bf()("SkyblockForgeStatus", null === (Bs = Xs.status) || void 0 === Bs ? void 0 : Bs.tone),
                  children: null === (Gs = Xs.status) || void 0 === Gs ? void 0 : Gs.text
                })]
              }), null === ps && (0, wf.jsx)("p", {
                className: Bf()("SkyblockForgeName Waiting", {
                  ArriveText: gs
                }),
                children: rs(Xs.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== ps && (0, wf.jsx)("h3", {
                ref: Ns,
                className: Bf()("SkyblockForgeName", {
                  ArriveText: gs
                }),
                title: ps.name,
                children: ps.name
              }), (null === ps || void 0 === ps ? void 0 : ps.named) && (0, wf.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: rs("skyblockGame:forgeSecret")
              }), (0, wf.jsxs)(Rf.q, {
                className: "SkyblockForgeButton",
                disabled: !Xs.canForge,
                title: null === ps ? void 0 : rs("skyblockGame:forgeCoalOwned", {
                  owned: String(Xs.coalOwned)
                }),
                onClick: () => {
                  Ls.current = function(ss) {
                    const ds = null === ss ? "none" : getComputedStyle(ss).transform,
                      xs = new DOMMatrixReadOnly("none" === ds ? void 0 : ds);
                    return {
                      "--settle-y": `${xs.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(xs.b,xs.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(ws.current), sx(), Ys.forge(!(0, Tj.c)())
                },
                children: [rs("skyblockGame:forgeButton"), null !== ps && (0, wf.jsxs)("span", {
                  className: Bf()("SkyblockForgeCost", {
                    Short: ps.coalShort
                  }),
                  children: [(0, wf.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, wf.jsx)(rf.d, {
                      itemName: Ad.b,
                      amount: 0
                    })
                  }), ps.coalCost]
                })]
              })]
            }), (0, wf.jsxs)("div", {
              className: Bf()("SkyblockForgeDetails", {
                Named: null === ps || void 0 === ps ? void 0 : ps.named
              }),
              children: [(0, wf.jsx)("p", {
                className: Bf()("SkyblockForgeLore", {
                  ArriveText: gs
                }),
                title: null === ps || void 0 === ps ? void 0 : ps.lore,
                children: null === ps || void 0 === ps ? void 0 : ps.lore
              }), (0, wf.jsxs)("dl", {
                className: Bf()("SkyblockForgeStats", {
                  ArriveText: gs
                }),
                children: [null === ps && TJ.map((ss => (0, wf.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, wf.jsx)("dt", {
                    children: rs(ss)
                  }), (0, wf.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ss))), null === ps || void 0 === ps ? void 0 : ps.stats.map((ss => (0, wf.jsxs)("div", {
                  className: Bf()("SkyblockForgeStat", {
                    Better: ss.better
                  }),
                  children: [(0, wf.jsx)("dt", {
                    children: ss.label
                  }), (0, wf.jsx)("dd", {
                    children: ss.value
                  })]
                }, ss.label)))]
              }), (0, wf.jsx)("ul", {
                className: Bf()("SkyblockForgeEffects", {
                  ArriveText: gs
                }),
                children: null === ps || void 0 === ps ? void 0 : ps.effects.map((ss => (0, wf.jsx)("li", {
                  children: ss
                }, ss)))
              })]
            })]
          })]
        })
      })
    }
    var zJ = xs(41968);

    function aJ(ss) {
      let {
        itemName: ds,
        amount: xs,
        owned: fs
      } = ss;
      return (0, wf.jsxs)("span", {
        className: Bf()("SmugglerPackPrice", {
          Short: xs > fs
        }),
        children: [(0, wf.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, wf.jsx)(rf.d, {
            itemName: ds,
            amount: 0
          })
        }), (0, wf.jsx)("span", {
          children: (0, qf.d)(xs)
        })]
      })
    }

    function lJ(ss, ds) {
      return ds.justBought ? ss.justBought : ds.soldOut ? ss.soldOut : ss.buy
    }

    function oJ(ss) {
      let {
        keys: ds,
        deal: xs,
        pending: fs,
        boughtCount: Bs,
        onBuy: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Nf.I)(), Xs = function(ss) {
        return ss.prices.every((ss => {
          let {
            amount: ds,
            owned: xs
          } = ss;
          return ds <= xs
        }))
      }(xs);
      return (0, wf.jsxs)("div", {
        className: Bf()("SmugglerPackPocket", {
          Bought: xs.justBought,
          Unaffordable: !Xs,
          SoldOut: xs.soldOut && !xs.justBought
        }),
        children: [(0, wf.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, wf.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, wf.jsx)(rf.d, {
            itemName: xs.itemName,
            amount: 0,
            enchantmentTier: xs.enchantmentTier
          }), xs.amount > 1 && (0, wf.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Ys(ds.amount, {
              amount: xs.amount
            })
          })]
        }), (0, wf.jsx)("h3", {
          children: xs.displayName
        }), (0, wf.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, wf.jsx)("div", {
            className: "SmugglerPackPrices",
            children: xs.prices.map((ss => (0, wf.jsx)(aJ, {
              ...ss
            }, ss.itemName)))
          }), (0, wf.jsx)(Rf.e, {
            className: "SmugglerPackBuy",
            disabled: xs.soldOut || !Xs || fs,
            onClick: () => {
              Gs(xs.slot)
            },
            children: Ys(lJ(ds, xs))
          })]
        })]
      }, xs.justBought ? Bs : 0)
    }

    function mJ(ss) {
      let {
        keys: ds,
        open: xs,
        onDismiss: fs,
        wallet: Bs,
        deals: Gs,
        rotatesAtMs: Ys,
        status: Xs,
        pending: rs,
        boughtCount: Es,
        onBuy: qs,
        panelRef: Ns,
        onKeyDown: Ks
      } = ss;
      const {
        t: ws
      } = (0, Nf.I)(), Ls = (0, zJ.c)(ds, Ys, xs);
      return (0, wf.jsx)(ef.e, {
        show: xs,
        close: fs,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, wf.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Ns,
          onKeyDown: Ks,
          children: [(0, wf.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, wf.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, wf.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "smugglerPackTitle",
                children: ws(ds.title)
              }), (0, wf.jsx)("p", {
                children: ws(ds.intro)
              })]
            }), (0, wf.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, wf.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Bs.map((ss => {
                  let {
                    itemName: ds,
                    amount: xs
                  } = ss;
                  return (0, wf.jsx)(aJ, {
                    itemName: ds,
                    amount: xs,
                    owned: xs
                  }, ds)
                }))
              }), (0, wf.jsx)(Rf.i, {
                onClick: fs
              })]
            })]
          }), (0, wf.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Gs.map((ss => (0, wf.jsx)(oJ, {
              keys: ds,
              deal: ss,
              pending: rs,
              boughtCount: Es,
              onBuy: qs
            }, ss.slot)))
          }), (0, wf.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, wf.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Ls
            }), null !== Xs && (0, wf.jsx)("span", {
              className: Bf()("SmugglerPackStatus", Xs.tone),
              children: Xs.text
            })]
          })]
        })
      })
    }
    const IJ = "Doom Rivet",
      QJ = "Doom Crest",
      kJ = {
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

    function PJ(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(fx, ds.getSnapshot()),
        fs = bf();
      return xs.enabled ? (0, wf.jsx)(mJ, {
        keys: kJ,
        open: xs.open,
        onDismiss: ds.dismiss,
        wallet: [{
          itemName: IJ,
          amount: xs.rivetsOwned
        }, {
          itemName: QJ,
          amount: xs.crestsOwned
        }],
        deals: xs.deals.map((ss => ({
          ...ss,
          prices: [{
            itemName: IJ,
            amount: ss.rivets,
            owned: xs.rivetsOwned
          }, {
            itemName: QJ,
            amount: ss.crests,
            owned: xs.crestsOwned
          }].filter((ss => {
            let {
              amount: ds
            } = ss;
            return ds > 0
          }))
        }))),
        rotatesAtMs: xs.rotatesAtMs,
        status: xs.status,
        pending: xs.pending,
        boughtCount: xs.boughtCount,
        onBuy: ds.buy,
        panelRef: fs,
        onKeyDown: Sf
      }) : null
    }

    function nJ(ss) {
      let {
        phase: ds,
        className: xs
      } = ss;
      return (0, wf.jsx)("span", {
        className: Bf()("SkyblockMoon", `Moon-${ds}`, xs),
        "aria-hidden": "true"
      })
    }

    function MJ(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(Gx, ds.getSnapshot()),
        {
          t: fs
        } = (0, Nf.I)();
      return xs.enabled ? (0, wf.jsx)(Yf.h, {
        placement: "statBars",
        children: (0, wf.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: Bf()("SkyblockPassageChip", xs.open && "Open"),
          "aria-label": fs("skyblockGame:passageChipLabel", {
            phase: xs.phaseName
          }),
          title: fs("skyblockGame:passageChipLabel", {
            phase: xs.phaseName
          }),
          onMouseDown: ss => {
            ss.preventDefault()
          },
          onClick: ds.toggle,
          children: (0, wf.jsx)(nJ, {
            phase: xs.phase
          }, xs.phase)
        })
      }) : null
    }

    function tJ(ss) {
      let {
        fish: ds
      } = ss;
      return (0, wf.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, wf.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, wf.jsx)(rf.d, {
            itemName: ds.itemName,
            amount: 0
          })
        }), (0, wf.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, wf.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: ds.displayName
          }), (0, wf.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: ds.where
          })]
        })]
      })
    }

    function hJ(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(Gx, ds.getSnapshot()),
        {
          t: fs
        } = (0, Nf.I)(),
        Bs = bf();
      return xs.enabled ? (0, wf.jsx)(ef.e, {
        show: xs.open,
        close: ds.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Bs,
          onKeyDown: Sf,
          children: [(0, wf.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, wf.jsx)(nJ, {
              phase: xs.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: fs("skyblockGame:passageTitle")
              }), (0, wf.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: xs.phaseName
              })]
            }), (0, wf.jsx)(Rf.i, {
              padIgnore: !0,
              onClick: ds.dismiss
            })]
          }), (0, wf.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: fs("skyblockGame:passageIntro")
          }), (0, wf.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, wf.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, wf.jsx)("h3", {
                children: fs("skyblockGame:passageVisiting")
              }), (0, wf.jsx)("ul", {
                className: "SkyblockPassageList",
                children: xs.visitors.map((ss => (0, wf.jsx)(tJ, {
                  fish: ss
                }, ss.itemName)))
              })]
            }), (0, wf.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== xs.resting && (0, wf.jsxs)(wf.Fragment, {
                children: [(0, wf.jsx)("h3", {
                  children: fs("skyblockGame:passageResting")
                }), (0, wf.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, wf.jsx)(tJ, {
                    fish: xs.resting
                  })
                })]
              }), (0, wf.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, wf.jsx)(nJ, {
                  phase: xs.nextPhase
                }), (0, wf.jsx)("span", {
                  children: xs.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function DJ() {
      return (0, wf.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ss => (0, wf.jsx)("i", {
          style: {
            "--sparkle-index": ss
          }
        }, ss)))
      })
    }

    function sB(ss) {
      var ds;
      let {
        charm: xs,
        view: fs,
        controller: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Nf.I)(), Ys = fs.shop, Xs = (null === (ds = fs.sparkle) || void 0 === ds ? void 0 : ds.id) === xs.id;
      return (0, wf.jsxs)("li", {
        className: Bf()("SkyblockLampLightCharm", xs.owned && "Owned", xs.socketed && "Socketed"),
        children: [Xs && (0, wf.jsx)(DJ, {}, fs.sparkle.count), (0, wf.jsx)("h4", {
          children: xs.name
        }), (0, wf.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: xs.effect
        }), (0, wf.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: xs.lines.map((ss => (0, wf.jsxs)("li", {
            className: Bf()("SkyblockLampLightOddsLine", "better" === ss.tone ? "Better" : "worse" === ss.tone ? "Worse" : "Same"),
            children: [(0, wf.jsx)("span", {
              className: "Before",
              children: ss.before
            }), (0, wf.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, wf.jsx)("span", {
              className: "After",
              children: ss.after
            })]
          }, ss.label)))
        }), (0, wf.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: xs.owned ? xs.socketed ? (0, wf.jsxs)(wf.Fragment, {
            children: [(0, wf.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Gs("skyblockGame:lampLightSocketed")
            }), (0, wf.jsx)(Rf.Z, {
              disabled: !fs.canCommand,
              ariaLabel: Gs("skyblockGame:lampLightRemoveLabel", {
                charm: xs.name
              }),
              onClick: () => {
                Bs.socket(null)
              },
              children: Gs("skyblockGame:lampLightRemove")
            })]
          }) : (0, wf.jsx)(Rf.e, {
            disabled: !fs.canCommand || !Ys.heldRod,
            ariaLabel: Gs("skyblockGame:lampLightSocketLabel", {
              charm: xs.name
            }),
            onClick: () => {
              Bs.socket(xs.id)
            },
            children: Gs("skyblockGame:lampLightSocket")
          }) : (0, wf.jsx)(Rf.e, {
            disabled: !fs.canCommand || !xs.affordable,
            ariaLabel: Gs("skyblockGame:lampLightBuyLabel", {
              item: xs.name,
              cost: xs.cost
            }),
            onClick: () => {
              Bs.buy(xs.id)
            },
            children: xs.cost
          })
        })]
      })
    }

    function jB(ss) {
      var ds;
      let {
        tint: xs,
        view: fs,
        controller: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Nf.I)();
      return (0, wf.jsxs)("li", {
        className: Bf()("SkyblockLampLightTint", xs.wearing && "Wearing"),
        style: {
          "--tint-colour": xs.colour
        },
        children: [(null === (ds = fs.sparkle) || void 0 === ds ? void 0 : ds.id) === xs.id && (0, wf.jsx)(DJ, {}, fs.sparkle.count), (0, wf.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, wf.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: xs.name
        }), xs.wearing ? (0, wf.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Gs("skyblockGame:lampLightWearing")
        }) : (0, wf.jsx)(Rf.e, {
          disabled: !fs.canCommand || !xs.owned && !xs.affordable,
          ariaLabel: xs.owned ? Gs("skyblockGame:lampLightWearLabel", {
            tint: xs.name
          }) : Gs("skyblockGame:lampLightBuyLabel", {
            item: xs.name,
            cost: xs.cost
          }),
          onClick: () => {
            xs.owned ? Bs.wearTint(xs.id) : Bs.buy(xs.id)
          },
          children: xs.owned ? Gs("skyblockGame:lampLightWear") : xs.cost
        })]
      })
    }

    function dB(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(Ox, ds.getSnapshot()),
        {
          t: fs
        } = (0, Nf.I)(),
        Bs = xs.shop;
      return (0, wf.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, wf.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, wf.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: xs.balance
          }), (0, wf.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": xs.releasing,
            className: Bf()("SkyblockLampLightSwitch", xs.releasing && "On"),
            disabled: xs.releasing ? "ready" !== xs.status : !xs.canCommand,
            onClick: () => {
              ds.setRelease(!xs.releasing)
            },
            children: [(0, wf.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, wf.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), fs("skyblockGame:lampLightRelease")]
          }), (0, wf.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: fs("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== xs.notice && (0, wf.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: xs.notice
        }), null !== Bs && (0, wf.jsxs)(wf.Fragment, {
          children: [(0, wf.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, wf.jsx)("h3", {
              children: fs("skyblockGame:lampLightCharms")
            }), (0, wf.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Bs.oddsFor
            }), (0, wf.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ss => (0, wf.jsx)("button", {
                type: "button",
                "aria-pressed": xs.situation === ss,
                className: Bf()("SkyblockLampLightSituation", xs.situation === ss && "Selected"),
                onClick: () => {
                  ds.setSituation(ss)
                },
                children: fs("open" === ss ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ss)))
            })]
          }), !Bs.heldRod && (0, wf.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: fs("skyblockGame:lampLightHoldRod")
          }), (0, wf.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Bs.charms.map((ss => (0, wf.jsx)(sB, {
              charm: ss,
              view: xs,
              controller: ds
            }, ss.id)))
          }), (0, wf.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, wf.jsx)("h3", {
              children: fs("skyblockGame:lampLightTints")
            })
          }), (0, wf.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, wf.jsxs)("li", {
              className: Bf()("SkyblockLampLightTint", "Islands", Bs.wearingIslandColours && "Wearing"),
              children: [(0, wf.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, wf.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: fs("skyblockGame:lampLightIslandColours")
              }), Bs.wearingIslandColours ? (0, wf.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: fs("skyblockGame:lampLightWearing")
              }) : (0, wf.jsx)(Rf.e, {
                disabled: !xs.canCommand,
                ariaLabel: fs("skyblockGame:lampLightWearLabel", {
                  tint: fs("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  ds.wearTint(null)
                },
                children: fs("skyblockGame:lampLightWear")
              })]
            }), Bs.tints.map((ss => (0, wf.jsx)(jB, {
              tint: ss,
              view: xs,
              controller: ds
            }, ss.id)))]
          })]
        })]
      })
    }

    function xB(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(Ox, ds.getSnapshot()),
        {
          t: fs
        } = (0, Nf.I)();
      return xs.releasing ? (0, wf.jsx)(Yf.h, {
        children: (0, wf.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            ds.setRelease(!1)
          },
          children: [(0, wf.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, wf.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [fs("skyblockGame:lampLightReleasing"), " \xb7 ", xs.balance]
          }), (0, wf.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: fs("skyblockGame:lampLightKeepCatches")
          }), null !== xs.gained && (0, wf.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: xs.gained.text
          }, xs.gained.count)]
        })
      }) : null
    }

    function fB(ss) {
      let {
        island: ds,
        view: xs,
        aim: fs
      } = ss;
      const {
        t: Bs
      } = (0, Nf.I)(), Gs = ds.featuredFish;
      return (0, wf.jsxs)("li", {
        className: Bf()("SkyblockKeepersChairIsland", `Island-${ds.id}`, ds.favoured && "Aimed", !ds.relit && "Dark"),
        children: [(0, wf.jsx)("h3", {
          children: ds.name
        }), ds.relit && null !== Gs ? (0, wf.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, wf.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Bs("skyblockGame:keepersChairTideNotice")
          }), (0, wf.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, wf.jsx)(rf.d, {
              itemName: Gs.itemName,
              amount: 0
            })
          }), (0, wf.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Gs.displayName
          })]
        }) : (0, wf.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, wf.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Bs("skyblockGame:keepersChairDark")
          })
        }), ds.relit && (ds.favoured ? (0, wf.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Bs("skyblockGame:keepersChairAimed")
        }) : (0, wf.jsx)(Rf.e, {
          className: "SkyblockKeepersChairAim",
          disabled: !xs.canAim,
          ariaLabel: Bs("skyblockGame:keepersChairAimLabel", {
            island: ds.name
          }),
          onClick: () => {
            fs(ds.id)
          },
          children: Bs("skyblockGame:keepersChairAim")
        }))]
      }, ds.favoured ? xs.aimedCount : 0)
    }

    function JB(ss) {
      let {
        controller: ds,
        lampLight: xs
      } = ss;
      const fs = (0, Kf.f)(qx, ds.getSnapshot()),
        Bs = (0, Kf.f)(Ox, xs.getSnapshot()),
        [Gs, Ys] = (0, Ss.useState)("lamp"),
        {
          t: Xs
        } = (0, Nf.I)(),
        rs = bf();
      if (!fs.enabled) return null;
      const Es = "light" === Gs && Bs.enabled;
      return (0, wf.jsx)(ef.e, {
        show: fs.open,
        close: ds.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wf.jsxs)("section", {
          className: Bf()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", Es && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: rs,
          onKeyDown: Sf,
          children: [(0, wf.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Xs("skyblockGame:keepersChairTitle")
              }), (0, wf.jsx)("p", {
                children: Xs(Es ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, wf.jsx)(Rf.i, {
              padIgnore: !0,
              ariaLabel: Xs("skyblockGame:keepersChairClose"),
              onClick: ds.dismiss
            })]
          }), Bs.enabled && (0, wf.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ss => (0, wf.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ss === Es,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ss === Es ? "true" : void 0,
              className: Bf()("SkyblockKeepersChairTab", "light" === ss === Es && "Selected"),
              onClick: () => {
                Ys(ss)
              },
              children: [Xs("lamp" === ss ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ss && (0, wf.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Bs.balance
              })]
            }, ss)))
          }), Es ? (0, wf.jsx)(dB, {
            controller: xs
          }) : (0, wf.jsx)(BB, {
            view: fs,
            controller: ds
          })]
        })
      })
    }

    function BB(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, Nf.I)();
      return (0, wf.jsxs)(wf.Fragment, {
        children: [(0, wf.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: ds.islands.map((ss => (0, wf.jsx)(fB, {
            island: ss,
            view: ds,
            aim: xs.aim
          }, ss.id)))
        }), null !== ds.almanac && (0, wf.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, wf.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: fs("skyblockGame:passageTitle")
          }), (0, wf.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, wf.jsx)(nJ, {
              phase: ds.almanac.phase
            }), ds.almanac.phaseName]
          }), (0, wf.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, wf.jsx)(nJ, {
              phase: ds.almanac.nextPhase
            }), ds.almanac.next]
          })]
        }), (0, wf.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, wf.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: fs("skyblockGame:keepersChairFavour")
          }), ds.aimed && (0, wf.jsx)(Rf.Z, {
            className: "SkyblockKeepersChairRest",
            disabled: !ds.canAim,
            onClick: () => {
              xs.aim(null)
            },
            children: fs("skyblockGame:keepersChairRest")
          })]
        }), null !== ds.status && (0, wf.jsx)("p", {
          className: Bf()("SkyblockKeepersChairStatus", "refused" === ds.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: ds.status.text
        })]
      })
    }

    function GB(ss) {
      let {
        controller: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)(), fs = (0, Kf.f)(Kx, ds.getSnapshot());
      if (!fs.enabled) return null;
      const Bs = fs.freshCount > 0 ? xs("skyblockGame:reachLogOpenNews", {
        count: fs.freshCount
      }) : xs("skyblockGame:reachLogOpen");
      return (0, wf.jsx)(Yf.h, {
        placement: "statBars",
        children: (0, wf.jsxs)("button", {
          type: "button",
          className: Bf()("SkyblockReachLogButton", fs.freshCount > 0 && "HasNews", fs.pending && "Pending"),
          "aria-label": Bs,
          title: Bs,
          onClick: ds.ask,
          children: [fs.news && (0, wf.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${fs.newsToken}`), (0, wf.jsx)("span", {
            className: Bf()("SkyblockReachLogIcon", fs.news && "Jump"),
            "aria-hidden": "true",
            children: (0, wf.jsx)(rf.d, {
              itemName: Lx,
              amount: 0
            })
          }, `icon:${fs.newsToken}`), fs.freshCount > 0 && (0, wf.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: fs.freshCount
          })]
        })
      })
    }

    function YB(ss) {
      let {
        gift: ds
      } = ss;
      return (0, wf.jsx)("li", {
        className: Bf()("SkyblockRegularsGift", ds.given && "Given"),
        children: ds.text
      })
    }

    function XB(ss) {
      let {
        regular: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)();
      return (0, wf.jsxs)("li", {
        className: Bf()("SkyblockRegularsCard", ds.tagged ? "Tagged" : "Untagged", ds.resting && "Resting"),
        children: [(0, wf.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, wf.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: ds.fishName,
            children: (0, wf.jsx)(rf.d, {
              itemName: ds.itemName,
              amount: 0
            })
          }), (0, wf.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, wf.jsx)("h3", {
              children: ds.name
            }), (0, wf.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: ds.fishName
            })]
          })]
        }), (0, wf.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: ds.line
        }), (0, wf.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, wf.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: ds.size
          }), ds.tagged && (0, wf.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: ds.resting ? xs("skyblockGame:regularsResting") : ds.meetings
          })]
        }), (0, wf.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: ds.chance
        }), (0, wf.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: ds.gifts.map((ss => (0, wf.jsx)(YB, {
            gift: ss
          }, ss.text)))
        }), ds.history.length > 0 && (0, wf.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: ds.history.map(((ss, ds) => (0, wf.jsx)("li", {
            children: ss
          }, ds)))
        })]
      })
    }

    function rB(ss) {
      let {
        controller: ds,
        island: xs
      } = ss;
      const {
        t: fs
      } = (0, Nf.I)(), Bs = (0, Kf.f)(zx, ds.getSnapshot()), Gs = Bs.islands.find((ss => ss.id === xs));
      if (!Bs.enabled || void 0 === Gs) return null;
      const Ys = fs("skyblockGame:regularsOpen");
      return (0, wf.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Ys,
        title: Ys,
        onClick: () => {
          ds.openIsland(xs)
        },
        children: [(0, wf.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: fs("skyblockGame:regularsTitle")
        }), Gs.regulars.map((ss => (0, wf.jsx)("span", {
          className: Bf()("SkyblockRegularsStripIcon", ss.tagged && "Tagged"),
          title: ss.name,
          children: (0, wf.jsx)(rf.d, {
            itemName: ss.itemName,
            amount: 0
          })
        }, ss.id)))]
      })
    }

    function EB(ss) {
      var ds;
      let {
        controller: xs
      } = ss;
      const fs = (0, Kf.f)(zx, xs.getSnapshot()),
        {
          t: Bs
        } = (0, Nf.I)(),
        Gs = bf();
      if (!fs.enabled) return null;
      const Ys = null !== (ds = fs.islands.find((ss => ss.id === fs.selected))) && void 0 !== ds ? ds : null;
      return (0, wf.jsx)(ef.e, {
        show: fs.open,
        close: xs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Gs,
          onKeyDown: Sf,
          children: [(0, wf.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Bs("skyblockGame:regularsTitle")
              }), (0, wf.jsx)("p", {
                children: Bs("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, wf.jsx)(Rf.i, {
              padIgnore: !0,
              onClick: xs.dismiss
            })]
          }), (0, wf.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: fs.islands.map((ss => {
              const ds = ss.id === fs.selected;
              return (0, wf.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": ds,
                "data-pad-tab": !0,
                "data-pad-selected": ds ? "true" : void 0,
                className: Bf()("SkyblockReachLogTab", `Island-${ss.id}`, ds && "Selected", ss.charm.given && "GoldPage"),
                onClick: () => {
                  xs.selectIsland(ss.id)
                },
                children: (0, wf.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ss.name
                })
              }, ss.id)
            }))
          }), (0, wf.jsxs)("div", {
            className: Bf()("SkyblockRegularsPage", null !== Ys && `Island-${Ys.id}`),
            role: "tabpanel",
            children: [(0, wf.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Bs("skyblockGame:regularsHow")
            }), null !== Ys && (0, wf.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Ys.regulars.map((ss => (0, wf.jsx)(XB, {
                regular: ss
              }, ss.id)))
            })]
          }), null !== Ys && (0, wf.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, wf.jsx)("span", {
              className: Bf()("SkyblockRegularsCharm", Ys.charm.given && "Given"),
              children: Ys.charm.text
            })
          })]
        })
      })
    }
    const qB = [{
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
      NB = Array.from({
        length: 6
      }, ((ss, ds) => ({
        "--x": `${(88*(.618034*ds%1)).toFixed(1)}%`,
        "--y": `${(10+37*ds%70).toFixed(1)}%`,
        "--size": 7 + ds % 3 * 3 + "rem",
        "--drift-x": 3 * (ds % 3 - 1) + "rem",
        "--drift-y": 2 * (ds % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + ds % 4 * 3 + "s",
        "--delay": 2.5 * -ds + "s"
      }))),
      KB = Array.from({
        length: 14
      }, ((ss, ds) => ({
        "--left": `${(3+94*((.618034*ds+.3)%1)).toFixed(1)}%`,
        "--size": 4 + ds % 4 * 2 + "px",
        "--sway": ds % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*ds%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*ds%12).toFixed(2)}s`
      }))),
      wB = (0, Ss.memo)((function(ss) {
        let {
          island: ds
        } = ss;
        return (0, wf.jsxs)("div", {
          className: Bf()("SkyblockReachLogDepths", null !== ds && `Island-${ds}`),
          "aria-hidden": "true",
          children: [qB.map(((ss, ds) => (0, wf.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ss
          }, `shaft${ds}`))), NB.map(((ss, ds) => (0, wf.jsx)("span", {
            className: Bf()("SkyblockReachLogMote", ds % 2 === 1 && "Violet"),
            style: ss
          }, `mote${ds}`))), KB.map(((ss, ds) => (0, wf.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ss
          }, `bubble${ds}`)))]
        })
      })),
      LB = 100;

    function VB(ss) {
      let {
        view: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)();
      if (null === ds || 0 === ds.total) return null;
      const fs = LB * ds.aspect,
        Bs = xs("skyblockGame:hiddenWatersCount", {
          found: ds.found,
          total: ds.total
        });
      return (0, wf.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${xs("skyblockGame:hiddenWatersTitle")}: ${Bs}`,
        children: [(0, wf.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${fs}`,
          "aria-hidden": "true",
          children: [ds.islands.map(((ss, ds) => (0, wf.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ss.left + ss.width / 2) * LB,
            cy: (ss.top + ss.height / 2) * fs,
            rx: ss.width / 2 * LB,
            ry: ss.height / 2 * fs
          }, ds))), ds.pins.map(((ss, ds) => (0, wf.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ss.left * LB,
            cy: ss.top * fs,
            r: 13
          }, ds)))]
        }), (0, wf.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, wf.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: xs("skyblockGame:hiddenWatersTitle")
          }), (0, wf.jsx)("span", {
            className: ds.found === ds.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Bs
          })]
        })]
      })
    }

    function FB(ss) {
      let {
        view: ds,
        island: xs
      } = ss;
      const {
        t: fs
      } = (0, Nf.I)(), Bs = null === ds || void 0 === ds ? void 0 : ds.glimpses.get(xs);
      return void 0 === Bs || 0 === Bs.length ? null : (0, wf.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, wf.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: fs("skyblockGame:hiddenWatersGlimpsed")
        }), (0, wf.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Bs.map((ss => (0, wf.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, wf.jsx)(rf.d, {
              itemName: ss,
              amount: 0
            })
          }, ss)))
        })]
      })
    }
    const iB = ["Bronze", "Silver", "Gold"],
      OB = [{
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
      pB = OB.slice(0, 2);

    function uB(ss) {
      return ss ? OB : pB
    }

    function gB(ss) {
      let {
        fish: ds,
        letGoShown: xs
      } = ss;
      const {
        t: fs
      } = (0, Nf.I)();
      return (0, wf.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [iB.map(((ss, xs) => {
          const Bs = xs < ds.marks;
          return (0, wf.jsx)("span", {
            className: Bf()("SkyblockReachLogPip", ss, Bs && "Earned", Bs && ds.fresh && xs === ds.marks - 1 && "Newest"),
            title: fs(wx[xs])
          }, ss)
        })), (0, wf.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), uB(xs).map(((ss, xs) => (0, wf.jsx)("span", {
          className: Bf()("SkyblockReachLogRibbon", ss.className, !0 === ds.ribbons[xs] && "Earned"),
          title: fs(ss.titleKey)
        }, ss.className)))]
      })
    }

    function eB(ss) {
      let {
        letGoShown: ds,
        haloShown: xs
      } = ss;
      const {
        t: fs
      } = (0, Nf.I)();
      return (0, wf.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, wf.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: fs("skyblockGame:reachLogMarks"),
          children: [(0, wf.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), fs("skyblockGame:reachLogLegendMarks")]
        }), uB(ds).map((ss => (0, wf.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: fs(ss.titleKey),
          children: [(0, wf.jsx)("span", {
            className: Bf()("SkyblockReachLogRibbon", ss.className, "Earned")
          }), fs(ss.legendKey)]
        }, ss.className))), (0, wf.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: fs("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, wf.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), fs("skyblockGame:reachLogLegendGlimmer")]
        }), xs && (0, wf.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: fs("skyblockGame:reachLogHaloTitle"),
          children: [(0, wf.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), fs("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function RB(ss) {
      let {
        returner: ds
      } = ss;
      return (0, wf.jsxs)("div", {
        className: Bf()("SkyblockReachLogReturner", ds.back && "Back"),
        children: [(0, wf.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, wf.jsx)(rf.d, {
            itemName: ds.itemName,
            amount: 0
          })
        }), (0, wf.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: ds.line
        })]
      })
    }

    function SB(ss) {
      let {
        fish: ds,
        letGoShown: xs
      } = ss;
      const {
        t: fs
      } = (0, Nf.I)();
      return (0, wf.jsxs)("li", {
        className: Bf()("SkyblockReachLogCard", ds.caught ? "Caught" : "Unknown", ds.marks >= 3 && "GoldCard", ds.fresh && "Fresh", ds.visitor && "Visitor"),
        children: [ds.visitor && (0, wf.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: fs("skyblockGame:reachLogVisitor")
        }), ds.fresh && Array.from({
          length: 4
        }, ((ss, ds) => (0, wf.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, ds))), (0, wf.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [ds.halo && (0, wf.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: fs("skyblockGame:reachLogHaloTitle")
          }), (0, wf.jsx)(rf.d, {
            itemName: ds.itemName,
            amount: 0
          }), ds.glimmer && (0, wf.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: fs("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, wf.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: ds.name
        }), (0, wf.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: ds.chance
        }), (0, wf.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: ds.best
        }), (0, wf.jsx)(gB, {
          fish: ds,
          letGoShown: xs
        })]
      })
    }

    function bB(ss) {
      let {
        page: ds,
        letGoShown: xs,
        hiddenWaters: fs
      } = ss;
      const {
        t: Bs
      } = (0, Nf.I)();
      return ds.awake ? (0, wf.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: ds.fish.map((ss => (0, wf.jsx)(SB, {
          fish: ss,
          letGoShown: xs
        }, ss.itemName)))
      }) : (0, wf.jsxs)(wf.Fragment, {
        children: [(0, wf.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Bs("skyblockGame:reachLogAsleep")
        }), (0, wf.jsx)(FB, {
          view: fs,
          island: ds.id
        })]
      })
    }

    function WB(ss) {
      var ds, xs;
      let {
        controller: fs,
        regulars: Bs,
        hiddenWaters: Gs
      } = ss;
      const Ys = (0, Kf.f)(Kx, fs.getSnapshot()),
        Xs = function(ss) {
          return (0, Kf.f)(Ix, ss.getSnapshot())
        }(Gs),
        rs = (0, Kf.f)(zx, Bs.getSnapshot()),
        {
          t: Es
        } = (0, Nf.I)(),
        qs = bf();
      if (!Ys.enabled) return null;
      const Ns = null !== (ds = Ys.pages.find((ss => ss.id === Ys.selected))) && void 0 !== ds ? ds : null;
      return (0, wf.jsx)(ef.e, {
        show: Ys.open,
        close: fs.dismiss,
        togglePointerLock: !1,
        className: Bf()("SkyblockSkillsOverlay", rs.open && "SkyblockReachLogUnderLedger"),
        children: (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: qs,
          onKeyDown: Sf,
          children: [(0, wf.jsx)(wB, {
            island: null !== (xs = null === Ns || void 0 === Ns ? void 0 : Ns.id) && void 0 !== xs ? xs : null
          }), (0, wf.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: Es("skyblockGame:reachLogTitle")
              }), (0, wf.jsx)("p", {
                children: Es("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, wf.jsx)(VB, {
              view: Xs
            }), (0, wf.jsx)(Rf.i, {
              padIgnore: !0,
              onClick: fs.dismiss
            })]
          }), (0, wf.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Ys.pages.map((ss => {
              const ds = ss.id === Ys.selected,
                xs = ss.fish.some((ss => ss.fresh));
              return (0, wf.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": ds,
                "data-pad-tab": !0,
                "data-pad-selected": ds ? "true" : void 0,
                className: Bf()("SkyblockReachLogTab", `Island-${ss.id}`, ds && "Selected", !ss.awake && "Asleep", ss.gold && "GoldPage", xs && "HasNews"),
                onClick: () => {
                  fs.selectPage(ss.id)
                },
                children: [(0, wf.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ss.name
                }), ss.awake && (0, wf.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: Es("skyblockGame:reachLogCaughtCount", {
                    caught: ss.caught,
                    total: ss.total
                  })
                })]
              }, ss.id)
            }))
          }), (0, wf.jsxs)("div", {
            className: Bf()("SkyblockReachLogPage", null !== Ns && `Island-${Ns.id}`),
            role: "tabpanel",
            children: [null !== Ns && (0, wf.jsx)(bB, {
              page: Ns,
              letGoShown: Ys.letGoShown,
              hiddenWaters: Xs
            }), !0 === (null === Ns || void 0 === Ns ? void 0 : Ns.awake) && null !== Ns.returner && (0, wf.jsx)(RB, {
              returner: Ns.returner
            }), !0 === (null === Ns || void 0 === Ns ? void 0 : Ns.awake) && (0, wf.jsx)(rB, {
              controller: Bs,
              island: Ns.id
            })]
          }), (0, wf.jsx)("footer", {
            className: Bf()("SkyblockReachLogFooter", null !== Ns && `Island-${Ns.id}`, !0 === (null === Ns || void 0 === Ns ? void 0 : Ns.gold) && "GoldPage"),
            children: !0 === (null === Ns || void 0 === Ns ? void 0 : Ns.gold) ? (0, wf.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: Es("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, wf.jsxs)(wf.Fragment, {
              children: [(0, wf.jsx)(eB, {
                letGoShown: Ys.letGoShown,
                haloShown: !0 === (null === Ns || void 0 === Ns ? void 0 : Ns.fish.some((ss => ss.halo)))
              }), (0, wf.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: Es("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var cB = xs(6646);

    function HB(ss) {
      let {
        conversation: ds,
        completedLabel: xs
      } = ss;
      return (0, wf.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, wf.jsxs)("header", {
          children: [(0, wf.jsx)("h3", {
            children: ds.questName
          }), ds.completed && (0, wf.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: xs
          })]
        }), ds.lines.map((ss => (0, wf.jsx)(cB.b, {
          display: ss.display
        }, ss.key)))]
      })
    }

    function vB(ss) {
      let {
        controller: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)(), fs = (0, Kf.f)(kx, ds.getSnapshot()), Bs = bf();
      if (!fs.enabled) return null;
      const Gs = !fs.loading && 0 === fs.conversations.length;
      return (0, wf.jsx)(ef.e, {
        show: fs.open,
        close: ds.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Bs,
          onKeyDown: Sf,
          children: [(0, wf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: xs("skyblockDialogue:title")
              }), (0, wf.jsx)("p", {
                children: xs("skyblockDialogue:intro")
              })]
            }), (0, wf.jsx)(Rf.i, {
              padIgnore: !0,
              onClick: ds.dismiss
            })]
          }), (0, wf.jsxs)("div", {
            className: Bf()("SkyblockDialogueBody", {
              SingleColumn: null !== fs.questFocus || 0 === fs.characters.length
            }),
            children: [null === fs.questFocus && fs.characters.length > 0 && (0, wf.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: fs.characters.map((ss => (0, wf.jsx)(Rf.e, {
                className: Bf()("SkyblockDialogueCharacter", {
                  Selected: ss.selected
                }),
                onClick: () => {
                  ds.selectCharacter(ss.id)
                },
                children: (0, wf.jsx)(Ef.e, {
                  text: ss.styling
                })
              }, ss.id)))
            }), (0, wf.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== fs.questFocus && (0, wf.jsx)(Rf.e, {
                className: "SkyblockDialogueBack",
                onClick: ds.showCharacters,
                children: xs("skyblockDialogue:allCharacters")
              }), fs.loading && (0, wf.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: xs("skyblockDialogue:loading")
              }), Gs && (0, wf.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: xs(null === fs.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), fs.conversations.map((ss => (0, wf.jsx)(HB, {
                conversation: ss,
                completedLabel: fs.completedLabel
              }, ss.questId)))]
            })]
          })]
        })
      })
    }

    function UB(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(hx, ds.getSnapshot()),
        {
          t: fs
        } = (0, Nf.I)(),
        Bs = bf();
      return xs.enabled ? (0, wf.jsx)(ef.e, {
        show: xs.open,
        close: ds.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Bs,
          onKeyDown: Sf,
          children: [(0, wf.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: fs("skyblockGame:autographBook")
              }), (0, wf.jsx)("p", {
                children: fs("skyblockGame:autographBookIntro")
              })]
            }), (0, wf.jsx)(Rf.i, {
              padIgnore: !0,
              onClick: ds.dismiss
            })]
          }), (0, wf.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, wf.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, wf.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, wf.jsx)("strong", {
                  children: xs.total
                }), (0, wf.jsx)("span", {
                  children: fs("skyblockGame:autographTotal")
                })]
              }), (0, wf.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, wf.jsx)("strong", {
                  children: xs.rankTotal
                }), (0, wf.jsx)("span", {
                  children: fs("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === xs.entries.length ? (0, wf.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: fs("skyblockGame:autographBookEmpty")
            }) : (0, wf.jsx)("ul", {
              className: "SkyblockAutographList",
              children: xs.entries.map((ss => (0, wf.jsxs)("li", {
                className: Bf()("SkyblockAutograph", {
                  Ranked: null !== ss.rank
                }),
                style: null === ss.rank ? void 0 : {
                  color: ss.rank.colour
                },
                children: [null !== ss.rank && (0, wf.jsx)(Pf.e, {
                  className: "SkyblockAutographRankIcon",
                  name: ss.rank.icon,
                  kit: (0, Pf.h)(ss.rank.icon)
                }), (0, wf.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, wf.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ss.name
                  }), (0, wf.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ss.rank && (0, wf.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ss.rank.label
                    }), (0, wf.jsx)("span", {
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
    const TB = (0, Ss.memo)((function(ss) {
        let {
          controller: ds
        } = ss;
        return (0, wf.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: ds.display.mountWaypoint,
          children: [(0, wf.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, wf.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, wf.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, wf.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, wf.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, wf.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      yB = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function ZB(ss) {
      return "next" === ss.phase ? "\u2192" : yB[ss.kind]
    }
    const CB = (0, Ss.memo)((function(ss) {
      let {
        controller: ds,
        display: xs
      } = ss;
      const fs = (0, Kf.f)(nj, ds.getNotificationSnapshot()),
        [Bs, Gs] = (0, Ss.useState)(!1);
      return (0, Kf.e)("qteStateUpdated", (ss => {
        Gs(ss.isActive)
      })), (0, wf.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Bs ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [fs && (0, wf.jsxs)("div", {
          className: `SkyblockQuestNotification ${fs.kind} ${fs.phase}`,
          style: {
            "--quest-notification-duration": `${fs.durationMs}ms`,
            ...fs.accent && {
              "--quest-notification-accent": fs.accent
            }
          },
          children: [(0, wf.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (fs.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, wf.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: ZB(fs)
            }), fs.iconItem && (0, wf.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, wf.jsx)(rf.d, {
                itemName: fs.iconItem,
                amount: 0
              })
            })]
          }), (0, wf.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, wf.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: fs.title
            }), (0, wf.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, wf.jsx)(af.d, {
                text: fs.name
              })
            }), fs.description && (0, wf.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, wf.jsx)(af.d, {
                text: fs.description
              })
            }), fs.reward && (0, wf.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, wf.jsx)(af.d, {
                text: fs.reward
              })
            })]
          })]
        }, fs.token), (null === fs || void 0 === fs ? void 0 : fs.waypointNameKey) && (0, wf.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": fs.waypointNameKey,
          "data-notification-token": fs.token,
          ref: xs.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${fs.token}`)]
      })
    }));

    function AB(ss) {
      const ds = parseInt(ss.replace("#", ""), 16);
      return `${ds>>16&255}, ${ds>>8&255}, ${255&ds}`
    }
    const zB = (0, Ss.memo)((function(ss) {
      let {
        controller: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)(), fs = (0, Kf.f)(ud, ds.getSnapshot());
      if (!fs) return null;
      const Bs = "arrival" === fs.phase;
      return (0, wf.jsxs)("div", {
        className: Bf()("SkyblockPortalTransit", {
          Departure: !Bs,
          Arrival: Bs
        }),
        style: {
          "--portal-rgb": AB(fs.colour),
          "--portal-duration": `${fs.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, wf.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, wf.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            ds.finishArrival(fs.token)
          }
        }), (0, wf.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, wf.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Bs && (0, wf.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: xs("skyblockGame:portalTransitHeading")
          }), (0, wf.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: xs(fs.zoneNameKey)
          })]
        })]
      }, fs.token)
    }));

    function aB() {
      const ss = document.querySelector(".SkyblockHudCoins"),
        ds = null === ss || void 0 === ss ? void 0 : ss.getBoundingClientRect();
      return ds && ds.width > 0 ? {
        x: ds.left + Math.min(ds.width, 24) / 2,
        y: ds.top + ds.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function lB(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2
      }
    }

    function oB() {
      var ss;
      const ds = null === (ss = document.querySelector(".HotBar")) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
      return ds && ds.width > 0 ? lB(ds) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function mB(ss) {
      let {
        items: ds,
        origins: xs,
        target: fs
      } = ss;
      return (0, wf.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: ds.map(((ss, ds) => {
          const Bs = xs[ds];
          return (0, wf.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Bs.x}px`,
              top: `${Bs.y}px`,
              "--item-dx": fs.x - Bs.x + "px",
              "--item-dy": fs.y - Bs.y + "px",
              "--item-delay": 2e3 + 160 * ds + "ms",
              "--item-flight": "700ms"
            },
            children: (0, wf.jsx)(rf.d, {
              itemName: ss.dailyRewardItemName,
              amount: 0
            })
          }, ss.dailyRewardItemName)
        }))
      })
    }

    function IB(ss, ds) {
      const xs = -Math.PI / 2 + 1.25 * (ss / (ds - 1) * 2 - 1),
        fs = 70 + ss % 3 * 22;
      return {
        x: Math.cos(xs) * fs,
        y: Math.sin(xs) * fs * .7
      }
    }

    function QB(ss) {
      let {
        origin: ds,
        target: xs,
        count: fs
      } = ss;
      const Bs = [];
      for (let Gs = 0; Gs < fs; Gs++) {
        const ss = IB(Gs, fs);
        Bs.push((0, wf.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${ds.x}px`,
            top: `${ds.y}px`,
            "--coin-bx": `${ss.x}px`,
            "--coin-by": `${ss.y}px`,
            "--coin-dx": xs.x - ds.x + "px",
            "--coin-dy": xs.y - ds.y + "px",
            "--coin-delay": `${Wd(Gs,fs)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, wf.jsx)(rf.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Gs))
      }
      return (0, wf.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Bs
      })
    }

    function kB(ss) {
      let {
        day: ds
      } = ss;
      const xs = bs[ds - 1];
      return (0, wf.jsxs)(wf.Fragment, {
        children: [(0, wf.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, wf.jsx)(rf.d, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, qf.d)(xs.dailyRewardCoins)]
        }), xs.dailyRewardItems.map((ss => (0, wf.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, wf.jsx)(rf.d, {
            itemName: ss.dailyRewardItemName,
            amount: 0
          }), "\xd7", ss.dailyRewardItemAmount]
        }, ss.dailyRewardItemName)))]
      })
    }

    function PB(ss) {
      let {
        day: ds
      } = ss;
      const xs = cs(ds);
      return (0, wf.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: bs.map(((ss, fs) => {
          const Bs = fs + 1;
          return (0, wf.jsxs)("li", {
            className: Bf()("SkyblockDailyRewardTile", {
              Claimed: Bs < ds && Bs !== xs,
              Today: Bs === ds,
              Tomorrow: Bs === xs,
              Jackpot: Bs === Ws
            }),
            children: [(0, wf.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Bs
            }), (0, wf.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, wf.jsx)(rf.d, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, qf.d)(ss.dailyRewardCoins)]
            }), ss.dailyRewardItems.map((ss => (0, wf.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, wf.jsx)(rf.d, {
                itemName: ss.dailyRewardItemName,
                amount: 0
              }), "\xd7", ss.dailyRewardItemAmount]
            }, ss.dailyRewardItemName)))]
          }, Bs)
        }))
      })
    }

    function nB(ss) {
      let {
        view: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)(), fs = (0, Ss.useRef)(null), Bs = (0, Ss.useRef)(null), [Gs, Ys] = (0, Ss.useState)(null);
      (0, Ss.useLayoutEffect)((() => {
        var ss;
        const ds = null === (ss = fs.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
        if (ds) {
          var xs, Gs;
          const ss = Array.from(null !== (xs = null === (Gs = Bs.current) || void 0 === Gs ? void 0 : Gs.children) && void 0 !== xs ? xs : [], (ss => lB(ss.getBoundingClientRect())));
          Ys({
            origin: lB(ds),
            target: aB(),
            itemOrigins: ss,
            itemTarget: oB()
          })
        }
      }), []);
      const Xs = cs(ds.day),
        rs = function(ss, ds) {
          const [xs, fs] = (0, Ss.useState)((() => (0, Tj.c)() ? ss : 0));
          return (0, Ss.useEffect)((() => {
            if ((0, Tj.c)()) return;
            const xs = performance.now();
            let Bs = 0;
            const Gs = Ys => {
              const Xs = Math.min(Math.max((Ys - xs) / ds, 0), 1);
              fs(Math.round(ss * (1 - (1 - Xs) ** 3))), Xs < 1 && (Bs = requestAnimationFrame(Gs))
            };
            return Bs = requestAnimationFrame(Gs), () => {
              cancelAnimationFrame(Bs)
            }
          }), [ss, ds]), xs
        }(ds.coins, 450);
      return (0, wf.jsxs)("div", {
        className: Bf()("SkyblockDailyReward", {
          Jackpot: ds.day === Ws
        }),
        style: {
          "--daily-duration": `${ds.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, wf.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, wf.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, wf.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, wf.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: xs("skyblockGame:dailyRewardTitle")
            }), (0, wf.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: xs("skyblockGame:dailyRewardDay", {
                day: String(ds.day)
              })
            })]
          }), (0, wf.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: fs,
            children: [(0, wf.jsx)(rf.d, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, wf.jsxs)("span", {
              children: ["+", (0, qf.d)(rs)]
            })]
          }), ds.items.length > 0 && (0, wf.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Bs,
            children: ds.items.map((ss => (0, wf.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, wf.jsx)(rf.d, {
                itemName: ss.dailyRewardItemName,
                amount: 0
              }), "\xd7", ss.dailyRewardItemAmount]
            }, ss.dailyRewardItemName)))
          }), (0, wf.jsx)(PB, {
            day: ds.day
          }), (0, wf.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [xs("skyblockGame:dailyRewardComeBack"), (0, wf.jsx)(kB, {
              day: Xs
            })]
          })]
        }), null !== Gs && (0, wf.jsx)(QB, {
          origin: Gs.origin,
          target: Gs.target,
          count: ds.flyingCoins
        }), null !== Gs && Gs.itemOrigins.length === ds.items.length && (0, wf.jsx)(mB, {
          items: ds.items,
          origins: Gs.itemOrigins,
          target: Gs.itemTarget
        })]
      })
    }
    const MB = (0, Ss.memo)((function(ss) {
        let {
          controller: ds
        } = ss;
        const xs = (0, Kf.f)(Rd, ds.getSnapshot());
        return xs ? (0, wf.jsx)(nB, {
          view: xs
        }, xs.token) : null
      })),
      tB = "Gold Coin";

    function hB(ss) {
      return 650 + 220 * ss
    }

    function DB(ss) {
      return {
        "--letter-delay": `${hB(ss)}ms`,
        "--letter-land": `${hB(ss)+300}ms`
      }
    }

    function sG(ss) {
      let {
        letterCount: ds
      } = ss;
      return (0, wf.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, wf.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, wf.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, wf.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: ds
        }, ((ss, ds) => (0, wf.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: DB(ds),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, ds)))]
      })
    }

    function jG(ss) {
      var ds, xs, fs;
      let {
        letter: Bs,
        index: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Nf.I)(), Xs = null !== (ds = null === (xs = Bs.items[0]) || void 0 === xs ? void 0 : xs.itemName) && void 0 !== ds ? ds : tB;
      return (0, wf.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: DB(Gs),
        children: [(0, wf.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, wf.jsx)(rf.d, {
            itemName: Xs,
            amount: 0
          })
        }), (0, wf.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Ys(Bs.reasonKey, null !== (fs = Bs.reasonParams) && void 0 !== fs ? fs : void 0)
        }), (0, wf.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Bs.coins > 0 && (0, wf.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, wf.jsx)(rf.d, {
              itemName: tB,
              amount: 0
            }), "+", (0, qf.d)(Bs.coins)]
          }), Bs.items.map(((ss, ds) => (0, wf.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, wf.jsx)(rf.d, {
              itemName: ss.itemName,
              amount: 0
            }), ss.label, " \xd7", ss.amount]
          }, ds)))]
        })]
      })
    }

    function dG(ss) {
      let {
        view: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)();
      return (0, wf.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${ds.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${hB(ds.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, wf.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, wf.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, wf.jsx)(sG, {
              letterCount: ds.letters.length
            }), (0, wf.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: xs("skyblockGame:mailboxTitle")
            })]
          }), (0, wf.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: ds.letters.map(((ss, ds) => (0, wf.jsx)(jG, {
              letter: ss,
              index: ds
            }, ds)))
          }), ds.more > 0 && (0, wf.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: xs("skyblockGame:mailboxMore", {
              count: String(ds.more)
            })
          })]
        })
      })
    }
    const xG = (0, Ss.memo)((function(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(Hd, ds.getSnapshot());
      return xs ? (0, wf.jsx)(dG, {
        view: xs
      }, xs.token) : null
    }));

    function fG(ss) {
      let {
        controller: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)(), fs = (0, Kf.f)(ux, ds.getSnapshot());
      if (null === fs) return null;
      const Bs = fs.fullSet ? "empty" === fs.fuelState ? {
        text: xs("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: xs("skyblockGame:magmawardHudFullSet", {
          worn: String(fs.wornCount)
        }),
        tone: "partial"
      };
      return (0, wf.jsx)(Yf.h, {
        placement: "statBars",
        children: (0, wf.jsxs)("div", {
          className: Bf()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${fs.fuelState}`, {
            "SkyblockMagmawardHud-partial": !fs.fullSet,
            "SkyblockMagmawardHud-armed": fs.fullSet && "empty" !== fs.fuelState
          }),
          children: [null !== fs.flare && (0, wf.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${fs.flare}`
          }, `flare:${fs.flareToken}`), (0, wf.jsx)("div", {
            className: Bf()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: fs.setLit
            }),
            children: fs.pieces.map(((ss, ds) => (0, wf.jsx)("div", {
              className: Bf()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ss.worn,
                SkyblockMagmawardPieceJustWorn: ss.justWorn
              }),
              children: (0, wf.jsx)(rf.d, {
                itemName: ss.itemName,
                amount: 0
              })
            }, `${ds}:${ss.wornToken}`)))
          }, `pieces:${fs.setLitToken}`), (0, wf.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, wf.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, wf.jsxs)("div", {
              className: Bf()("SkyblockMagmawardFuelCounter", fs.pulse && `SkyblockMagmawardFuelCounter-${fs.pulse}`),
              children: [(0, wf.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, wf.jsx)(rf.d, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, wf.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: fs.fuel
              })]
            }, `counter:${fs.pulseToken}`), "burn" === fs.pulse && (0, wf.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${fs.pulseToken}`)]
          }), Bs && (0, wf.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Bs.tone} SmallTextBold`,
            children: Bs.text
          })]
        })
      })
    }

    function JG(ss) {
      let {
        controller: ds
      } = ss;
      const {
        t: xs,
        selectedLanguage: fs
      } = (0, Nf.I)(), Bs = (0, Kf.f)(ex, ds.getSnapshot());
      return null === Bs ? null : (0, wf.jsx)(Yf.h, {
        placement: "statBars",
        children: (0, wf.jsxs)("div", {
          className: Bf()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Bs.inRange
          }),
          style: {
            "--glowtide-colour": Bs.colour
          },
          "aria-label": xs("skyblockGame:glowtideChipLabel"),
          children: [(0, wf.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Bs.inRange ? (0, wf.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: xs("skyblockGame:glowtideChipInRange")
          }, `call:${Bs.inRangeToken}`) : (0, wf.jsxs)(wf.Fragment, {
            children: [(0, wf.jsx)("div", {
              ref: ds.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, wf.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: xs("skyblockGame:waypointDistance", {
                distance: gs(Bs.distance, fs.code)
              })
            })]
          })]
        })
      })
    }

    function BG(ss) {
      let {
        controller: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)(), fs = (0, Kf.f)(Sx, ds.getSnapshot());
      return null === fs ? null : (0, wf.jsx)(Yf.h, {
        placement: "statBars",
        children: (0, wf.jsxs)("div", {
          className: Bf()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: fs.full
          }),
          "aria-label": xs("skyblockGame:glowMeterLabel", {
            fill: String(fs.fill),
            capacity: String(fs.capacity)
          }),
          children: [fs.burst && (0, wf.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${fs.burstToken}`), (0, wf.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, wf.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${fs.ratio})`
              }
            }), fs.gained && (0, wf.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${fs.gainToken}`), fs.full && Array.from({
              length: 5
            }, ((ss, ds) => (0, wf.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, ds)))]
          }), fs.full && fs.rares.map((ss => (0, wf.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, wf.jsx)(rf.d, {
              itemName: ss,
              amount: 0
            })
          }, ss))), fs.ready && (0, wf.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, wf.jsx)("span", {
              children: xs("skyblockGame:glowMeterReady")
            })
          }, `ready:${fs.fullToken}`)]
        })
      })
    }

    function GG(ss) {
      let {
        controller: ds
      } = ss;
      const {
        t: xs
      } = (0, Nf.I)(), fs = (0, Kf.f)(Wx, ds.getSnapshot());
      if (null === fs) return null;
      const Bs = "waiting" === fs.phase,
        Gs = {
          animationDuration: `${fs.waitMs}ms`,
          animationDelay: -fs.elapsedMs + "ms"
        },
        Ys = Bs ? void 0 : {
          animationDuration: `${fs.waitMs}ms`
        };
      return (0, wf.jsxs)("div", {
        className: Bs ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Bs && (0, wf.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ss, ds) => (0, wf.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, ds))), (0, wf.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Gs
          }), (0, wf.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, wf.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, wf.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Gs
            })]
          }), (0, wf.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, wf.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Ys,
          children: xs(fs.line)
        }, fs.lineIndex)]
      }, fs.token)
    }

    function YG(ss) {
      let {
        chart: ds,
        showHere: xs,
        className: fs
      } = ss;
      return (0, wf.jsx)("div", {
        className: Bf()("SkyblockTideChartGrid", fs, null !== ds.pictureName && "Complete"),
        "aria-hidden": "true",
        children: ds.cells.map(((ss, fs) => {
          const Bs = 0 !== (ds.pulseCells & 1 << fs),
            Gs = ds.castCell === fs;
          return (0, wf.jsx)("span", {
            className: Bf()("SkyblockTideChartCell", `Cell-${ss}`, Bs && "Pulse", Gs && "Cast", xs && ds.hereCell === fs && "Here")
          }, `${fs}:${Bs?`p${ds.pulseToken}`:""}:${Gs?`c${ds.castToken}`:""}`)
        }))
      })
    }

    function XG(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(Hx, ds.getSnapshot()),
        {
          t: fs
        } = (0, Nf.I)(),
        Bs = xs.chip;
      if (!xs.enabled || null === Bs) return null;
      const Gs = fs("skyblockGame:tideChartsChipLabel", {
        island: Bs.islandName,
        lit: String(Bs.lit),
        ink: String(Bs.ink)
      });
      return (0, wf.jsx)(Yf.h, {
        placement: "statBars",
        children: (0, wf.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: Bf()("SkyblockTideChartsChip", xs.open && "Open", null !== Bs.pictureName && "Complete"),
          "aria-label": Gs,
          title: Gs,
          onMouseDown: ss => {
            ss.preventDefault()
          },
          onClick: ds.toggle,
          children: [(0, wf.jsx)(YG, {
            chart: Bs,
            showHere: !1,
            className: "Mini"
          }), (0, wf.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Bs.lit, "/", Bs.ink]
          })]
        })
      })
    }

    function rG(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, Kf.f)(Hx, ds.getSnapshot()),
        {
          t: fs
        } = (0, Nf.I)(),
        Bs = bf(),
        Gs = xs.card;
      return xs.enabled && null !== Gs ? (0, wf.jsx)(ef.e, {
        show: xs.open,
        close: ds.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wf.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Bs,
          onKeyDown: Sf,
          children: [(0, wf.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, wf.jsxs)("div", {
              children: [(0, wf.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: fs("skyblockGame:tideChartsTitle")
              }), (0, wf.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: fs("skyblockGame:tideChartsIntro")
              })]
            }), (0, wf.jsx)(Rf.i, {
              padIgnore: !0,
              ariaLabel: fs("skyblockGame:tideChartsClose"),
              onClick: ds.dismiss
            })]
          }), xs.tabs.length > 1 && (0, wf.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": fs("skyblockGame:tideChartsIslands"),
            children: xs.tabs.map((ss => (0, wf.jsx)("button", {
              type: "button",
              className: Bf()("SkyblockTideChartsTab", ss.selected && "Selected"),
              "aria-pressed": ss.selected,
              onClick: () => {
                ds.RN(ss.island)
              },
              children: ss.name
            }, ss.island)))
          }), (0, wf.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, wf.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Gs.gridLabel,
              children: (0, wf.jsx)(YG, {
                chart: Gs,
                showHere: !0,
                className: "Large"
              })
            }), (0, wf.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, wf.jsx)("h3", {
                children: Gs.islandName
              }), (0, wf.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Gs.litText
              }), null === Gs.pictureName ? (0, wf.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: fs("skyblockGame:tideChartsPictureHidden")
              }) : (0, wf.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: fs("skyblockGame:tideChartsPictureRevealed", {
                  picture: Gs.pictureName
                })
              }, Gs.pictureName), (0, wf.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, wf.jsxs)("li", {
                  children: [(0, wf.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), fs("skyblockGame:tideChartsLegendLit")]
                }), (0, wf.jsxs)("li", {
                  children: [(0, wf.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), fs("skyblockGame:tideChartsLegendClear")]
                }), null !== Gs.hereCell && (0, wf.jsxs)("li", {
                  children: [(0, wf.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), fs("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, wf.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, wf.jsx)("span", {
                  children: xs.turnsText
                }), (0, wf.jsx)("span", {
                  children: xs.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function EG(ss) {
      var ds;
      let {
        controller: xs
      } = ss;
      const {
        selectedLanguage: fs
      } = (0, Nf.I)(), Bs = fs.code;
      (0, Ss.useEffect)((() => {
        xs.setTranslator(((ss, ds) => (0, Nf.B)(Bs, ss, ds)), Bs, ((ss, ds) => (0, Nf.w)(Bs, ss, ds)))
      }), [xs, Bs]);
      const Gs = (0, Kf.f)(qs, xs.map.getSnapshot()),
        {
          openInGameMenuName: Ys
        } = (0, Gf.o)(["openInGameMenuName"]);
      return (0, wf.jsxs)(wf.Fragment, {
        children: [(0, wf.jsx)(CB, {
          controller: xs.quests,
          display: xs.navigation.display
        }), Gs.enabled && !Ys && (0, wf.jsx)(Cf, {
          controller: xs.navigation
        }), (0, wf.jsx)(Lf, {
          controller: xs,
          minimap: Gs.enabled && (null === (ds = Gs.presentation) || void 0 === ds ? void 0 : ds.minimap) && (0, wf.jsx)(Zf, {
            view: Gs.presentation.minimap,
            navigation: xs.navigation,
            controller: xs.map
          }),
          children: (0, wf.jsx)(kf, {
            controller: xs.quests,
            surface: "hud"
          })
        }), (0, wf.jsx)(TB, {
          controller: xs.navigation
        }), (0, wf.jsx)(zB, {
          controller: xs.portalTransit
        }), (0, wf.jsx)(MB, {
          controller: xs.dailyReward
        }), (0, wf.jsx)(xG, {
          controller: xs.mailbox
        }), (0, wf.jsx)(fG, {
          controller: xs.magmaward
        }), (0, wf.jsx)(JG, {
          controller: xs.glowtide
        }), (0, wf.jsx)(MJ, {
          controller: xs.passage
        }), (0, wf.jsx)(XG, {
          controller: xs.tideCharts
        }), (0, wf.jsx)(BG, {
          controller: xs.glowMeter
        }), (0, wf.jsx)(GB, {
          controller: xs.reachLog
        }), (0, wf.jsx)(GG, {
          controller: xs.hushWait
        }), (0, wf.jsx)(xB, {
          controller: xs.lampLight
        }), (0, wf.jsx)(Af, {
          controller: xs.skills,
          surface: "hud"
        })]
      })
    }

    function qG(ss) {
      let {
        controller: ds
      } = ss;
      return (0, wf.jsxs)(wf.Fragment, {
        children: [(0, wf.jsx)(yf, {
          controller: ds.map,
          navigation: ds.navigation
        }), (0, wf.jsx)(Af, {
          controller: ds.skills,
          surface: "menu"
        }), (0, wf.jsx)(kf, {
          controller: ds.quests,
          surface: "menu"
        }), (0, wf.jsx)(SJ, {
          controller: ds.dungeons
        }), (0, wf.jsx)(cJ, {
          controller: ds.collections
        }), (0, wf.jsx)(UJ, {
          controller: ds.questGraph
        }), (0, wf.jsx)(AJ, {
          controller: ds.forge
        }), (0, wf.jsx)(PJ, {
          controller: ds.smuggler
        }), (0, wf.jsx)(JB, {
          controller: ds.keepersChair,
          lampLight: ds.lampLight
        }), (0, wf.jsx)(WB, {
          controller: ds.reachLog,
          regulars: ds.regulars,
          hiddenWaters: ds.hiddenWaters
        }), (0, wf.jsx)(EB, {
          controller: ds.regulars
        }), (0, wf.jsx)(hJ, {
          controller: ds.passage
        }), (0, wf.jsx)(rG, {
          controller: ds.tideCharts
        }), (0, wf.jsx)(vB, {
          controller: ds.dialogue
        }), (0, wf.jsx)(UB, {
          controller: ds.autographs
        })]
      })
    }
    var NG = xs(39488);
    const KG = zd + Pd;

    function wG(ss, ds) {
      const xs = [{
        sound: "rpgKnifeSlice1",
        beat: zd,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: zd,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: zd,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: zd,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: zd,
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
        RN: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: KG + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        RN: !0,
        beat: KG + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: KG + 60,
        lead: 180,
        volume: .5 + .06 * ss,
        rate: .82 + .07 * ss
      }];
      return ss >= 4 && xs.push({
        sound: "exp_levelup",
        beat: KG + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), ds && xs.push({
        sound: "trumpetFlare",
        beat: KG + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), xs.push({
        sound: "harp_pling",
        beat: ld,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), xs
    }
    class LG {
      constructor(ss) {
        this.deps = ss, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ss, ds) {
        this.pending.delete(ss);
        const xs = this.deps.now();
        if (null === ds) {
          var fs;
          if ((null === (fs = this.localHook) || void 0 === fs ? void 0 : fs.hookId) === ss) {
            const ss = xs >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ss)
          }
          return
        }
        const Bs = xs + ds;
        this.settle(ss, Bs) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ss, {
          untilMs: xs + 1e3,
          biteAtMs: Bs
        }))
      }
      getLocalHook() {
        var ss, ds;
        return null !== (ss = null === (ds = this.localHook) || void 0 === ds ? void 0 : ds.hookId) && void 0 !== ss ? ss : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ss = this.deps.now();
        for (const [ds, {
            untilMs: xs,
            biteAtMs: fs
          }] of this.pending)(this.settle(ds, fs) || ss > xs) && this.pending.delete(ds)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ss, ds) {
        const xs = this.deps.getLineOwner(ss);
        if (null === xs) return !1;
        if (!this.deps.isLocalPlayer(xs)) return !0;
        if (this.localHook = {
            hookId: ss,
            biteAtMs: ds
          }, !this.deps.isHushWaiting()) {
          const [ds, xs] = this.deps.getHookPosition(ss);
          this.deps.onCastLanded(ds, xs)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var VG = xs(3409);
    const FG = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      iG = {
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
    class OG {
      constructor(ss) {
        this.deps = ss, this.tell = null
      }
      receiveTell(ss) {
        let {
          biteTellTier: ds
        } = ss;
        this.tell = {
          tier: ds,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ss) {
        const ds = this.tell;
        if (this.tell = null, !ss) return;
        const xs = null !== ds && this.deps.now() - ds.atMs <= 3e3 ? ds.tier : 0;
        this.deps.vibrate(FG[xs])
      }
      burstAtHook() {
        const ss = this.tell,
          ds = this.deps.getLocalHookPosition();
        null === ss || ss.burst || null === ds || (ss.burst = !0, this.deps.playParticles(function(ss, ds) {
          let [xs, fs, Bs] = ds;
          const {
            count: Gs,
            rise: Ys,
            colour: Xs
          } = iG[ss], [rs, Es, qs] = Xs;
          return {
            texture: "glint",
            pos1: [xs - .3, fs, Bs - .3],
            pos2: [xs + .3, fs + .2, Bs + .3],
            dir1: [-.6, Ys, -.6],
            dir2: [.6, 1.4 * Ys, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Gs,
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
              minColor: [rs, Es, qs, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [rs, Es, qs, 0],
              maxColor: [rs, Es, qs, 0]
            }],
            blendMode: VG.f.Add,
            hideDist: 48
          }
        }(ss.tier, ds)))
      }
    }
    var pG = xs(1477),
      uG = xs(2371),
      gG = xs(31),
      eG = xs(41977),
      RG = xs(856);
    const SG = RG.e.gV * RG.e.playerEyeToHeightRatio;
    class bG {
      constructor(ss) {
        this.host = ss, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      ZE(ss) {
        this.lava = ss, this.nextUpdateAt = 0
      }
      zE() {
        var ss;
        const ds = this.host.now();
        if (ds < this.nextUpdateAt) return;
        this.nextUpdateAt = ds + 250;
        const xs = this.host.playerPosition(),
          fs = xs && this.findNearest([xs[0], xs[1] + SG, xs[2]]);
        if (!fs || fs.distance >= 40) return void this.stop();
        const Bs = .5 * Math.min(1, (40 - fs.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Bs) : this.loop = this.host.play("lavaFlow", Bs, fs.position, 40 + SG, 9, !0), null === (ss = this.loop) || void 0 === ss || ss.setPosition(fs.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ss;
        null === (ss = this.loop) || void 0 === ss || ss.stop(), this.loop = null
      }
      findNearest(ss) {
        let ds = -1,
          xs = 1 / 0;
        for (let fs = 0; fs < this.lava.length; fs += 3) {
          const Bs = this.lava[fs] - ss[0],
            Gs = this.lava[fs + 1] - ss[1],
            Ys = this.lava[fs + 2] - ss[2],
            Xs = Bs * Bs + Gs * Gs + Ys * Ys;
          Xs < xs && (xs = Xs, ds = fs)
        }
        return ds < 0 ? null : {
          position: [this.lava[ds], this.lava[ds + 1], this.lava[ds + 2]],
          distance: Math.sqrt(xs)
        }
      }
    }
    var WG = xs(2490),
      cG = xs(41984);
    const HG = {
      "Grey Portal": "Gray"
    };
    for (const AG of Ks.ld) HG[`${AG} Portal`] = AG;
    const vG = Object.keys(HG),
      UG = Object.fromEntries(vG.map((ss => [ss, (0, Ks.ab)(Ks.M[`${(0,Ks.Re)(HG[ss])}Team`])])));
    Object.fromEntries(vG.map((ss => [ss, Ks.M[`${(0,Ks.Re)(HG[ss])}UiText`]])));
    class TG {
      constructor(ss, ds) {
        this.presentation = ss, this.portal = ds, this.unlocked = void 0
      }
      ZE(ss) {
        const ds = !1 === this.unlocked && ss;
        this.unlocked = ss, this.zE();
        const {
          min: xs,
          max: fs,
          unlockedBlock: Bs
        } = this.portal;
        if (ds && this.presentation.hasChunk(...xs)) {
          const [ss, ds, Gs] = UG[Bs];
          this.presentation.playParticles({
            pos1: [...xs],
            pos2: fs.map((ss => ss + 1)),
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
              minColor: [ss, ds, Gs, 1],
              maxColor: [Math.min(255, ss + 55), Math.min(255, ds + 55), Math.min(255, Gs + 90), 1]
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
      zE() {
        var ss;
        const ds = this.unlocked ? this.portal.unlockedBlock : null !== (ss = this.portal.lockedBlock) && void 0 !== ss ? ss : "Light Gray Portal",
          {
            min: xs,
            max: fs
          } = this.portal;
        for (let Bs = xs[0]; Bs <= fs[0]; Bs++)
          for (let ss = xs[1]; ss <= fs[1]; ss++)
            for (let Gs = xs[2]; Gs <= fs[2]; Gs++) this.presentation.hasChunk(Bs, ss, Gs) && this.presentation.kF(Bs, ss, Gs) !== ds && this.presentation.jV(Bs, ss, Gs, ds)
      }
    }
    var yG = xs(41862);
    xs(41840);
    const ZG = {
        farming_1: {
          raises: ss => "NPC" === ss.type && "chef" === ss.variation,
          rise: .4
        },
        fishing_1: {
          raises: ss => "Draugr Warper" === ss.type,
          rise: .4
        }
      },
      CG = (ss, ds, xs, fs) => {
        let {
          localPlayerId: Gs
        } = fs;
        const Ys = new ff({
          translate: (ss, ds) => (0, Nf.B)(pG.h.get().getCurrentLanguageCode(), ss, ds),
          translateWithIcons: (ss, ds) => (0, Nf.w)(pG.h.get().getCurrentLanguageCode(), ss, ds),
          setMenuOpen: ss => {
            ss ? (0, Ps.D)() : (0, Ps.p)()
          },
          dismissMenu: Ps.q,
          publishSkills: ss => {
            ns.k.EE(mj, ss, !0)
          },
          publishQuests: ss => {
            ns.k.EE(Pj, ss, !0)
          },
          publishQuestNotification: ss => {
            ns.k.EE(nj, ss, !0)
          },
          publishDungeons: ss => {
            ns.k.EE(hj, ss, !0)
          },
          publishCollections: ss => {
            ns.k.EE(Od, ss, !0)
          },
          publishMap: ss => {
            ns.k.EE(qs, ss, !0)
          },
          publishHud: ss => {
            ns.k.EE(jf, ss, !0)
          },
          publishPortalTransit: ss => {
            ns.k.EE(ud, ss, !0)
          },
          isLoadingScreenUp: () => Gf.c.get("loadingOverlayVisible"),
          publishDailyReward: ss => {
            ns.k.EE(Rd, ss, !0)
          },
          publishMailbox: ss => {
            ns.k.EE(Hd, ss, !0)
          },
          publishQuestGraph: ss => {
            ns.k.EE(Ud, ss, !0)
          },
          publishForge: ss => {
            ns.k.EE(jx, ss, !0)
          },
          publishSmuggler: ss => {
            ns.k.EE(fx, ss, !0)
          },
          publishKeepersChair: ss => {
            ns.k.EE(qx, ss, !0)
          },
          publishReachLog: ss => {
            ns.k.EE(Kx, ss, !0)
          },
          publishLampLight: ss => {
            ns.k.EE(Ox, ss, !0)
          },
          publishMagmaward: ss => {
            ns.k.EE(ux, ss, !0)
          },
          publishGlowtide: ss => {
            ns.k.EE(ex, ss, !0)
          },
          publishGlowMeter: ss => {
            ns.k.EE(Sx, ss, !0)
          },
          publishHushWait: ss => {
            ns.k.EE(Wx, ss, !0)
          },
          publishPassage: ss => {
            ns.k.EE(Gx, ss, !0)
          },
          publishTideCharts: ss => {
            ns.k.EE(Hx, ss, !0)
          },
          publishRegulars: ss => {
            ns.k.EE(zx, ss, !0)
          },
          publishHiddenWaters: ss => {
            ns.k.EE(Ix, ss, !0)
          },
          publishDialogue: ss => {
            ns.k.EE(kx, ss, !0)
          },
          publishAutographs: ss => {
            ns.k.EE(hx, ss, !0)
          },
          onDailyRewardStarted: ss => {
            Us.playSound(Gs, ss.day === Ws ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ss, ds) => {
            Us.playSound(Gs, "exp_collect", .35, 1 + .6 * ss / (ds - 1)), ns.k.EE(Sd, ss === ds - 1)
          },
          onDailyRewardItemLanded: ss => {
            Us.playSound(Gs, "pickUp", .6, 1 + .15 * ss)
          },
          onMailboxStarted: () => {
            Us.playSound(Gs, "rpgMetalClick", .6, 1), Us.playSound(Gs, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Us.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: gG.m,
          requestTracking: ss => {
            Us.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ss
            })
          },
          requestDungeonEnter: (ss, ds) => {
            Us.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ss,
              dungeonEnterDifficulty: ds
            })
          },
          requestQuestJump: ss => {
            Us.sendMessageToServer(ys, {
              devQuestsAction: "jump",
              devQuestsQuestId: ss
            })
          },
          requestQuestArrive: (ss, ds) => {
            Us.sendMessageToServer(ys, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ss,
              devQuestsCompletes: ds
            })
          },
          requestForge: ss => {
            let {
              blade: ds,
              guard: xs,
              handle: fs
            } = ss;
            Us.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: ds,
              forgeGuard: xs,
              forgeHandle: fs
            })
          },
          requestDialogue: () => {
            Us.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ss, ds) => {
            Us.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ss,
              smugglerSlot: ds
            })
          },
          requestKeepersChairAim: ss => {
            Us.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: ss
            })
          },
          requestReachLogOpen: () => {
            Us.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: ss => {
            Us.sendMessageToServer("skyblockLampLightCommand", ss)
          },
          requestTravel: ss => {
            Us.sendMessageToServer("skyblockMapTravel", ss)
          }
        });
        let Xs, rs, Es, Ns, ws, Ls, ps, us, gs, es, bs, cs, vs, Us, Ts = null;
        const Zs = ZG[null !== xs && void 0 !== xs ? xs : ""],
          as = (ss, ds) => {
            null !== Zs && void 0 !== Zs && Zs.raises(ds) && Us.setNametagOffset(ss, Zs.rise)
          },
          ms = new OG({
            getLocalHookPosition: () => {
              const ss = Is.getLocalHook();
              return null !== ss && Us.checkValid(ss) ? Us.JR(ss) : null
            },
            playParticles: ss => {
              Us.playParticleEffect(ss)
            },
            vibrate: ss => {
              Ms.f.play("fishBite", ss)
            },
            now: () => performance.now()
          }),
          Is = new LG({
            getLineOwner: ss => Us.checkValid(ss) ? Us.getLineOwner(ss) : null,
            isLocalPlayer: ss => Us.isLocalPlayer(ss),
            getHookPosition: ss => {
              const [ds, , xs] = Us.JR(ss);
              return [ds, xs]
            },
            isHushWaiting: () => {
              var ss;
              return "waiting" === (null === (ss = Ys.hushWait.getSnapshot()) || void 0 === ss ? void 0 : ss.phase)
            },
            onCastLanded: (ss, ds) => {
              Ys.tideCharts.castLanded(ss, ds)
            },
            onLocalHookSettled: () => {
              ms.onLocalHookSettled()
            },
            onLocalWaitEnded: ss => {
              ms.onLocalWaitEnded(ss)
            },
            now: () => performance.now()
          }),
          ts = new bG({
            now: () => performance.now(),
            playerPosition: () => Us.checkValid(Gs) ? Us.JR(Gs) : null,
            play: (ss, ds, xs, fs, Bs, Ys) => Us.playSound(Gs, ss, ds, 1, {
              Us: xs,
              maxHearDist: fs,
              refDistance: Bs
            }, Ys)
          }),
          hs = new Map;
        let Ds;
        return {
          onCreate: ss => {
            Us = ss, Ts = new cG.SkyblockEntityFacing(ss, Zs ? as : null), Ys.portalTransit.resumeArrival(null !== xs && void 0 !== xs ? xs : null), (null !== xs && void 0 !== xs ? xs : Bs) === Bs && (Ds = ns.k.subscribe("toggleMenu", (ss => {
              "inventory|Workbench" === ss && "cross_to_hub" === Ys.quests.getTrackedQuestId() && Us.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [fs, Bs] of Object.entries(null !== (ds = Cs[null !== xs && void 0 !== xs ? xs : ""]) && void 0 !== ds ? ds : {})) {
              var ds;
              hs.set(fs, new TG({
                hasChunk: (ds, xs, fs) => ss.isBlockInLoadedChunk(ds, xs, fs),
                kF: (ds, xs, fs) => ss.blockIdToBlockName(ss.getBlockId(ds, xs, fs)),
                jV: (ds, xs, fs, Bs) => {
                  ss.jV(ds, xs, fs, Bs)
                },
                playParticles: ds => {
                  ss.playParticleEffect(ds)
                }
              }, Bs))
            }
            vs = (0, WG.e)((ss => (0, bj.g)(ss) ? (0, bj.c)(ss) : null)), Ys.resolveItemName = (ds, xs) => {
              const fs = ss.getItemStat(Gs, ds, "displayName");
              return fs && "object" === typeof fs && "translationKey" in fs ? xs(fs.translationKey, (0, Nf.t)(fs.params, uG.e.shown)) : "string" === typeof fs ? xs(fs) : ds
            }, Ys.quests.notifications.onShown = ss => {
              "quest" === ss ? Us.playSound(Gs, "magicAccent1", 1, 1) : "skillLevel" === ss ? Us.playSound(Gs, "magicAccent1", 1, .6) : "landmark" === ss ? Us.playSound(Gs, "trumpetFlare", 1, .6) : "npcNote" === ss ? Us.playSound(Gs, "magicAccent2", .8, 1.1) : "started" === ss ? Us.playSound(Gs, (0, NG.e)("bigDrumSwish"), 1, 1) : Us.playSound(Gs, (0, NG.e)("rpgHandleSmallLeather"), 1, 1)
            }, Ys.forge.onPartSelected = () => {
              Us.playSound(Gs, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Ys.forge.onOpened = () => {
              ! function(ss) {
                ss.preloadSounds(wG(4, !0).map((ss => ss.sound)))
              }(ss)
            }, Ys.forge.onForgeStarted = (ds, xs, fs) => function(ss, ds, xs, fs, Bs) {
              const Gs = [],
                Ys = [],
                Xs = xs => {
                  const fs = ss.playSound(ds, xs.RN ? (0, NG.e)(xs.sound) : xs.sound, xs.volume, xs.rate);
                  fs && (Ys.push(fs), void 0 !== xs.cutAfter && Gs.push(setTimeout((() => {
                    fs.fade(fs.getVolume(), 0, 300)
                  }), xs.cutAfter)))
                };
              for (const rs of wG(xs, fs)) Bs ? Gs.push(setTimeout((() => {
                Xs(rs)
              }), Math.max(0, rs.beat - rs.lead / rs.rate))) : rs.beat !== zd && "magicAccent2" !== rs.sound && "trumpetFlare" !== rs.sound || Xs(rs);
              return () => {
                for (const ss of Gs) clearTimeout(ss);
                for (const ss of Ys) ss.fade(ss.getVolume(), 0, 120)
              }
            }(ss, Gs, ds, xs, fs), Ys.smuggler.onBought = () => {
              (0, eG.d)(Us, Gs)
            }, Ys.compass.register(new Vs(Ys.map, !0)), Ys.compass.register(new Vs(Ys.map, !1)), Ys.compass.register(new is(Ys.map)), Ys.compass.register(new Os((() => Ys.quests.getSnapshot().compassTarget)));
            for (const xs of ["enemy", "npc"]) Ys.compass.register(new Fs(Ys.map, xs, (ds => ss.checkValid(ds) ? ss.JR(ds) : void 0), (ds => ss.isAlive(ds))))
          },
          onAfterRender: (ss, ds) => {
            const xs = Us.checkValid(Gs) ? Us.JR(Gs) : null;
            Ys.navigation.afterRender(xs, performance.now(), ds), Ys.glowtide.afterRender(xs, ds.cameraHeading), Ys.tideCharts.afterRender(xs), Is.afterRender()
          },
          onClose: () => {
            var ss, ds, xs, fs, Bs, Gs, qs, Ks, Ls, Vs, Fs, is, Os, Rs, Ss;
            Ds && ns.k.unsubscribe(Ds), null === (ss = vs) || void 0 === ss || ss(), ts.dispose(), null === (ds = Ts) || void 0 === ds || ds.dispose(), Is.dispose(), Ys.dispose(), null === (xs = Xs) || void 0 === xs || xs(), null === (fs = rs) || void 0 === fs || fs(), null === (Bs = Es) || void 0 === Bs || Bs(), null === (Gs = Ns) || void 0 === Gs || Gs(), null === (qs = ws) || void 0 === qs || qs(), null === (Ks = ps) || void 0 === Ks || Ks(), null === (Ls = undefined) || void 0 === Ls || Ls(), null === (Vs = us) || void 0 === Vs || Vs(), null === (Fs = gs) || void 0 === Fs || Fs(), null === (is = es) || void 0 === is || is(), null === (Os = bs) || void 0 === Os || Os(), null === (Rs = undefined) || void 0 === Rs || Rs(), null === (Ss = cs) || void 0 === Ss || Ss()
          },
          onPlayerChangeBlock: (ss, ds, fs, Bs, Xs, rs) => {
            if (ss === Gs && "Air" === rs) {
              const ss = Us.getClientOption(Gs, "creative");
              Ys.skills.predictBlock([ds, fs, Bs], Xs, ss);
              const rs = function(ss, ds) {
                  if ("hub" === ds || "farming_1" === ds || "mining_1" === ds) return !ls.has(ss) || "hub" !== ds && "mining_1" !== ds ? Object.hasOwn(zs, ss) ? zs[ss] : void 0 : As
                }(Xs, xs),
                Es = ("hub" === xs || "mining_1" === xs) && (Ks.Sd.some((ss => ss === Xs)) || Object.hasOwn(os, Xs) || "mining_1" === xs && "Block of Coal" === Xs);
              ss || void 0 === rs && !Es || Us.jV(ds, fs, Bs, null !== rs && void 0 !== rs ? rs : As)
            }
          },
          onPlayerAttackEntity: (ss, ds) => {
            if (ss !== Gs || "Player" !== Us.getEntityType(ds)) return;
            const [xs, fs, Bs] = Us.JR(ds);
            Us.burstParticlePreset("critical", [xs, fs + 1, Bs], 10)
          },
          onChangeBlockFail: ss => {
            for (const {
                nJ: ds
              }
              of ss) Ys.skills.rejectBlock(ds)
          },
          onReceivedMessageFromServer: (ss, ds) => {
            if ("skyblockGatedPortal" === ss) {
              var xs;
              const [ss, fs] = ds;
              return void(null === (xs = hs.get(ss)) || void 0 === xs || xs.ZE(fs))
            }
            if ("skyblockDailyReward" === ss) return void Ys.dailyReward.ZE(ds);
            if ("skyblockMailbox" === ss) return void Ys.mailbox.ZE(ds);
            if ("skyblockPortalTransit" === ss) return void Ys.portalTransit.ZE(ds);
            if ("skyblockLava" === ss) return void ts.ZE(ds);
            if ("skyblockForge" === ss) return void Ys.forge.ZE(ds);
            if ("skyblockMagmaward" === ss) return void Ys.magmaward.ZE(ds);
            if ("skyblockGlowtide" === ss) return void Ys.glowtide.ZE(ds);
            if ("skyblockGlowMeter" === ss) return void Ys.glowMeter.ZE(ds);
            if ("skyblockHushWait" === ss) return void Ys.hushWait.ZE(ds);
            if ("skyblockPassage" === ss) {
              const ss = ds;
              return Ys.passage.ZE(ss), Ys.reachLog.receivePassagePhase(ss.passagePhase), es ??= (0, Rs.x)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Ys.passage.show
              }), void Ys.keepersChair.receivePassage({
                keepersChairPassagePhase: ss.passagePhase,
                keepersChairPassageNextPhase: ss.passageNextPhase,
                keepersChairPassageTurnsInMs: ss.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ss) {
              const ss = ds;
              return Ys.tideCharts.ZE(ss), void(ss.tideCharts.length > 0 && (bs ??= (0, Rs.x)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Ys.tideCharts.show
              })))
            }
            if (ss === Qs.z) {
              var fs;
              const {
                hookId: ss,
                waiting: xs
              } = ds;
              return void Is.hookWaiting(ss, null !== (fs = null === xs || void 0 === xs ? void 0 : xs.remainingMs) && void 0 !== fs ? fs : null)
            }
            if ("skyblockBiteTell" === ss) return void ms.receiveTell(ds);
            if ("skyblockSmuggler" === ss) return void Ys.smuggler.ZE(ds);
            if ("skyblockKeepersChair" === ss) return Ys.keepersChair.ZE(ds), void Ys.lampLight.setAtChair(Ys.keepersChair.isAtChair());
            if ("skyblockLampLight" === ss) {
              const ss = ds;
              var Bs;
              if (Ys.lampLight.ZE(ss), ss.lampLightReleasing) gs ??= (0, Rs.x)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Ys.lampLight.setRelease(!1)
                }
              });
              else null === (Bs = gs) || void 0 === Bs || Bs(), gs = void 0;
              return
            }
            if ("skyblockRegulars" === ss) return void Ys.regulars.ZE(ds);
            if ("skyblockHiddenWaters" === ss) return void Ys.hiddenWaters.ZE(ds);
            if ("skyblockReachLog" === ss) return Ys.reachLog.ZE(ds), void(us ??= (0, Rs.x)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: Lx
              },
              onClick: Ys.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ss) {
              for (const [ss, xs, fs, Bs] of ds) Us.jV(ss, xs, fs, Bs);
              return
            }
            if ("skyblockHud" === ss) Ys.receiveHud(ds);
            else if ("skyblockMap" === ss) Ys.map.ZE(ds);
            else if (ss === ks.g) Ys.skills.ZE(ds);
            else if (ss === Hs && "dialogue" === ds.kind) Ys.dialogue.ZE(ds);
            else if (ss === Hs) Ys.quests.ZE(ds);
            else if ("skyblockDungeons" === ss) Ys.dungeons.ZE(ds);
            else if ("sbCollections" === ss) Ys.collections.ZE(ds);
            else if ("skyblockQuestGraph" === ss) Ys.questGraph.ZE(ds);
            else {
              if ("skyblockAutographs" !== ss) return;
              Ys.autographs.ZE(ds)
            }
            if (!rs && Ys.map.getSnapshot().enabled) {
              const ss = (0, Rs.x)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Ys.map.show
                }),
                ds = (0, Ps.L)(Ys.map.show);
              rs = () => {
                ss(), ds()
              }
            }!Es && Ys.skills.getSnapshot().enabled && (Es = (0, Rs.x)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Ys.skills.show
            })), !ps && Ys.collections.getSnapshot().enabled && (ps = (0, Rs.x)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Ys.collections.show
            })), !Ns && Ys.quests.getSnapshot().enabled && (Ns = (0, Rs.x)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Ys.quests.show
            })), !cs && Ys.autographs.getSnapshot().enabled && (cs = (0, Rs.x)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Ys.autographs.show
            }));
            const Gs = Ys.dungeons.getSnapshot().enabled;
            var qs;
            (Es || Ns || Gs) && Ls !== Gs && (Ls = Gs, null === (qs = ws) || void 0 === qs || qs(), ws = (0, Rs.x)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: yG
              },
              disabled: !Gs,
              panel: !0,
              onClick: Ys.dungeons.show
            }));
            Xs || (Xs = (0, Ps.P)((0, Ss.createElement)(EG, {
              controller: Ys
            }), {
              content: (0, Ss.createElement)(qG, {
                controller: Ys
              }),
              onClose: Ys.close
            }))
          },
          zE: () => {
            var ss;
            for (const ds of hs.values()) ds.zE();
            ts.zE(), null === (ss = Ts) || void 0 === ss || ss.zE(), Ys.skills.zE(), Ys.quests.zE(), Ys.dailyReward.zE(), Ys.mailbox.zE(), Ys.map.zE()
          }
        }
      }
  },
  41816: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Gs,
      g: () => Bs
    });
    var fs = xs(456);
    const Bs = (0, fs.Yb)([0, 0, -1]),
      Gs = [{
        name: "S",
        bearing: (0, fs.Yb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, fs.Yb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Bs
      }, {
        name: "W",
        bearing: (0, fs.Yb)([1, 0, 0])
      }]
  },
  41809: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      d: () => Gs
    });
    var fs = xs(41816);

    function Bs(ss, ds, xs) {
      return [100 * (xs.mapMaxX - ss) / (xs.mapMaxX - xs.mapMinX), 100 * (ds - xs.mapMinZ) / (xs.mapMaxZ - xs.mapMinZ)]
    }

    function Gs(ss, ds, xs, Gs) {
      const [Ys, Xs] = Bs(ss, ds, Gs), rs = fs.g - xs;
      return {
        rotation: rs,
        transform: `rotate(${rs}rad) translate(-${Ys}%, -${Xs}%)`
      }
    }
  },
  39345: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      g: () => fs
    });
    const fs = "skyblockSkills",
      Bs = "skills_test_gym"
  },
  41871: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  41874: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  41878: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  41885: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  41889: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  41897: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  41904: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  41911: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  41915: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  41922: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  41925: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  41930: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  41932: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  41939: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);