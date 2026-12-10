export const id = 284;
export const ids = [66, 284];
export const modules = {
  42586: (ss, ws, Gs) => {
    var us = {
      "./combat_1.png": 42590,
      "./dungeon_crumbling_crypt.png": 42596,
      "./dungeon_frozen_hollow.png": 42598,
      "./dungeon_wildwood_grove.png": 42602,
      "./dungeons.png": 42604,
      "./farming_1.png": 42610,
      "./fishing_1.png": 42617,
      "./hub.png": 42623,
      "./island.png": 42631,
      "./mining_1.png": 42637,
      "./mining_1_bridge.png": 42644,
      "./mining_1_gallery.png": 42650,
      "./mining_1_hollow.png": 42657,
      "./mining_1_village.png": 42659
    };

    function ns(ss) {
      var ws = cs(ss);
      return Gs(ws)
    }

    function cs(ss) {
      if (!Gs.o(us, ss)) {
        var ws = new Error("Cannot find module '" + ss + "'");
        throw ws.code = "MODULE_NOT_FOUND", ws
      }
      return us[ss]
    }
    ns.keys = function() {
      return Object.keys(us)
    }, ns.resolve = cs, ss.exports = ns, ns.id = 42586
  },
  40311: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      f: () => cs
    });
    const us = new WeakMap;

    function ns(ss, ws) {
      return us.set(ss, ws), ss
    }

    function cs(ss) {
      var ws;
      return null !== (ws = us.get(ss)) && void 0 !== ws ? ws : null
    }
  },
  42522: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      constructor(ss, ws, Gs) {
        this.bo = ss, this.beforeOpen = ws, this.afterClose = Gs, this.open = !1, this.SP = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.SP && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.SP = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.SP || (this.snapshot = this.buildSnapshot(), this.bo(this.snapshot))
      }
    }
  },
  42695: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      SkyblockEntityFacing: () => Ks,
      needsSkyblockEntityFacing: () => Es
    });
    var us = Gs(692),
      ns = Gs(3603),
      cs = Gs(42704);

    function Es(ss, ws) {
      if (ss.metaInfo === us.d || "Iron Guardian" === ss.type || "Gold Guardian" === ss.type) return !0;
      if ("Pig" === ss.type) return "sitting" === ss.pose;
      if ("Person" !== ss.meshKind || void 0 === ss.meshOpts) return !1;
      let Gs = null === ws || void 0 === ws ? void 0 : ws.get(ss.meshOpts);
      if (void 0 === Gs) {
        var cs, Es;
        const us = (0, ns.i)(ss);
        Gs = !1, "pig_napoleon" === (null === us || void 0 === us || null === (cs = us.opts.textures) || void 0 === cs ? void 0 : cs.head) ? Gs = !0 : "npc_pig_head" === (null === us || void 0 === us || null === (Es = us.opts.textures) || void 0 === Es ? void 0 : Es.head) && (Gs = "sitting" === us.opts.pose || "sitting"), ws && (ws.size >= 256 && ws.clear(), ws.set(ss.meshOpts, Gs))
      }
      return "sitting" === Gs ? "sitting" === ss.pose : Gs
    }(0, cs.f)("skyblock", ((ss, ws) => {
      ws.setFacingTolerance(Es(ss) ? 0 : null)
    }));
    class Ks {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ss, this.alsoVisit = ws, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ss => {
          var ws;
          const Gs = this.api.getEntityInfo(ss);
          Gs && (Es(Gs, this.meshFacingCache) && (this.api.setFacingTolerance(ss, 0), this.nextFacing.add(ss)), null === (ws = this.alsoVisit) || void 0 === ws || ws.call(this, ss, Gs))
        }
      }
      vo() {
        const {
          api: ss
        } = this, ws = this.nextFacing;
        ss.forEachEntity(this.visit);
        for (const Gs of this.facing) ws.has(Gs) || ss.setFacingTolerance(Gs, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = ws
      }
      dispose() {
        for (const ss of this.facing) this.api.setFacingTolerance(ss, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  42510: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => tJ
    });
    var us = Gs(42455);
    const ns = "island";
    var cs = Gs(42514);

    function Es(ss, ws, Gs) {
      const us = "local" === ws,
        Es = ss.background,
        bs = ws => Es ? (0, cs.e)(ws[0] - ss.mapOrigin[0], ws[2] - ss.mapOrigin[2], Es.bounds) : [50, 50],
        os = (ss.insideDungeon ? [] : ss.landmarks).map((ss => {
          var ws, us;
          return {
            id: ss.id,
            name: Gs(ss.visited && ss.nameKey ? null !== (ws = ss.mapLabelKey) && void 0 !== ws ? ws : ss.nameKey : "skyblockGame:mapUnknown"),
            icon: ss.visited && null !== (us = ss.icon) && void 0 !== us ? us : "unknown",
            visited: ss.visited,
            current: !1,
            position: bs(ss.position),
            travelKind: "landmark",
            travelId: ss.id
          }
        })),
        Zs = ss.zones.map((ws => {
          var us;
          return {
            id: ws.id,
            name: Gs(ws.visited && ws.nameKey ? ws.nameKey : "skyblockGame:mapUnknown"),
            icon: ws.visited && null !== (us = ws.icon) && void 0 !== us ? us : "unknown",
            visited: ws.visited,
            current: ws.id === ss.zoneId,
            position: ws.position,
            thumbnail: ws.visited ? ws.id : void 0,
            travelKind: "zone",
            travelId: ws.id
          }
        })),
        Us = ss.insideDungeon || !Es ? [] : ss.portals.map((ss => {
          var ws;
          return {
            id: ss.id,
            name: Gs(null !== (ws = ss.nameKey) && void 0 !== ws ? ws : "skyblockGame:mapUnknown"),
            icon: ss.visited ? "dungeons" === ss.destination ? "portal_orange" : "portal" : "unknown",
            visited: ss.visited,
            current: !1,
            position: bs(ss.position),
            colour: ss.colour,
            travelKind: "zone",
            travelId: ss.destination
          }
        })),
        Ps = us ? os : Zs,
        xs = Ps.filter((ss => ss.visited)).length,
        qs = Es ? (Es.bounds.mapMaxX - Es.bounds.mapMinX) / (Es.bounds.mapMaxZ - Es.bounds.mapMinZ) : 2,
        ks = Es ? JSON.stringify([Es.bounds, ss.mapOrigin]) : "";
      return {
        local: us,
        points: Ps,
        portals: us ? Us : [],
        progress: Ps.length ? Gs("skyblockGame:mapDiscovered", {
          current: String(xs),
          total: String(Ps.length)
        }) : null,
        percent: Ps.length ? 100 * xs / Ps.length : 0,
        canTravel: [...Ps, ...us ? Us : []].some((ss => ss.visited && !ss.current)),
        noLandmarks: us && !ss.insideDungeon && 0 === os.length,
        background: Es ? {
          imageKey: Es.imageKey,
          fallbackImageKey: ss.zoneId,
          geometryKey: ks,
          label: Gs(Es.labelKey),
          colour: Es.backgroundColour,
          ratio: qs
        } : null,
        connections: Ks(ss.zones),
        minimap: Es ? {
          imageKey: Es.imageKey,
          fallbackImageKey: ss.zoneId,
          geometryKey: ks,
          label: Gs(Es.labelKey),
          colour: Es.backgroundColour,
          caption: Gs(ss.zoneId === ns ? "skyblockGame:zoneIsland" : Es.labelKey),
          width: (Es.bounds.mapMaxX - Es.bounds.mapMinX) / Es.minimapSpan * 100 + "%",
          height: (Es.bounds.mapMaxZ - Es.bounds.mapMinZ) / Es.minimapSpan * 100 + "%",
          markers: [...os, ...Us]
        } : null
      }
    }

    function Ks(ss) {
      const ws = new Set;
      return ss.flatMap((Gs => Gs.connections.flatMap((us => {
        const ns = ss.find((ss => ss.id === us)),
          cs = [Gs.id, us].sort().join("|");
        return !ns || ws.has(cs) ? [] : (ws.add(cs), [{
          id: `${Gs.id}-${us}`,
          start: Gs.position,
          end: ns.position,
          explored: Gs.visited && ns.visited
        }])
      }))))
    }
    var bs = Gs(42522);
    class os extends bs.e {}
    const Zs = "skyblockMapView";
    class Us extends os {
      constructor(ss, ws, Gs) {
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ss, ns, cs), this.requestTravel = ws, this.translate = Gs, this.now = Es, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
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
        }, this.travel = (ss, ws) => {
          if (!this.map || this.pending || this.SP) return;
          const Gs = ("zone" === ss ? this.map.zones : this.map.landmarks).find((ss => ss.id === ws));
          if (Gs) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Gs && !Gs.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Gs.visited)
              if ("zone" === ss && ws === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Gs = ++this.nextRequestId;
                this.pending = {
                  requestId: Gs,
                  expiresAt: this.now() + us.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: ss,
                  mapTravelTargetId: ws,
                  mapTravelRequestId: Gs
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
      Wo(ss) {
        var ws;
        if (!this.SP)
          if ("entities" !== ss.kind)
            if ("open" !== ss.kind) {
              var Gs, us;
              if ("snapshot" === ss.kind)(null === (Gs = ss.snapshot) || void 0 === Gs ? void 0 : Gs.zoneId) !== (null === (us = this.map) || void 0 === us ? void 0 : us.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = ss.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === ss.kind) {
                var ns;
                ss.requestId === (null === (ns = this.pending) || void 0 === ns ? void 0 : ns.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (ss.requestId === (null === (ws = this.pending) || void 0 === ws ? void 0 : ws.requestId)) {
                var cs;
                this.pending = null, this.feedbackKey = null !== (cs = ss.errorKey) && void 0 !== cs ? cs : "", null === ss.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = ss.entities
      }
      vo() {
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
          presentation: this.map ? Es(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Ps = Gs(418);
    const xs = 67.5 * Math.PI / 180;

    function qs(ss, ws) {
      const Gs = Math.abs(ss);
      if (Gs > xs || ws.trackHalfWidth <= 0) return null;
      const us = ws.trackHalfWidth,
        ns = ws.screenHalfWidth / (ws.tanHalfFovX * Math.max(.5, Math.cos(ws.pitch))),
        cs = Math.min(Math.atan(.6 * us / ns), .75 * xs),
        Es = ns * Math.tan(cs);
      let Ks;
      if (Gs <= cs) Ks = ns * Math.tan(Gs);
      else {
        const ss = xs - cs,
          ws = Math.max(0, ns * ss / (Math.cos(cs) ** 2 * (us - Es)) - 1),
          bs = (Gs - cs) / ss;
        Ks = Es + (us - Es) * (1 + ws) * bs / (1 + ws * bs)
      }
      return 50 + Math.sign(ss) * Ks * 50 / us
    }
    class ks {
      constructor(ss, ws) {
        this.map = ss, this.visited = ws, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = ws ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const ss = this.map.getSnapshot().map;
        return !ss || ss.insideDungeon ? [] : ss.landmarks.filter((ss => ss.visited === this.visited)).map((ss => {
          var ws, Gs;
          return {
            id: `landmark:${ss.id}`,
            position: ss.position,
            icon: null !== (ws = ss.icon) && void 0 !== ws ? ws : "unknown",
            nameKey: null !== (Gs = ss.nameKey) && void 0 !== Gs ? Gs : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Qs {
      constructor(ss, ws, Gs, us) {
        this.map = ss, this.kind = ws, this.position = Gs, this.alive = us, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = ws, this.range = "enemy" === ws ? 48 : 64, this.limit = 12
      }
      zC(ss) {
        if ("enemy" !== this.kind || this.alive(ss.YG)) return this.position(ss.YG)
      }
      getPoints() {
        const ss = [];
        for (const us of this.map.getEntities()) {
          if (us.kind !== this.kind || "enemy" === this.kind && !this.alive(us.compassEntityId)) continue;
          const ns = this.position(us.compassEntityId);
          var ws, Gs;
          if (ns) ss.push({
            id: `${this.kind}:${us.compassEntityId}`,
            YG: us.compassEntityId,
            kind: this.kind,
            icon: null !== (ws = us.icon) && void 0 !== ws ? ws : us.npcSkin ? `npc_${us.npcSkin}` : this.kind,
            displayName: us.displayName,
            position: ns,
            nameKey: null !== (Gs = us.nameKey) && void 0 !== Gs ? Gs : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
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
          var ws;
          return {
            id: "portal:" + ss.id,
            kind: "portal",
            position: ss.position,
            nameKey: null !== (ws = ss.nameKey) && void 0 !== ws ? ws : "skyblockGame:compassUnvisitedZone",
            icon: ss.visited ? "dungeons" === ss.destination ? "portal_orange" : "portal" : "unknown",
            colour: ss.colour
          }
        }))
      }
    }
    class ls {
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

    function Cs(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss.position;
      const ns = us[0] - ws[0],
        cs = us[2] - ws[2];
      return {
        ...ss,
        position: us,
        offset: Ps.b.computeShortestRotation(Gs, (0, Ps.Jb)([ns, 0, cs])),
        oU: Math.hypot(ns, us[1] - ws[1], cs)
      }
    }
    let ms;

    function gs(ss, ws) {
      var Gs;
      return (null === (Gs = ms) || void 0 === Gs ? void 0 : Gs.locale) !== ws && (ms = {
        locale: ws,
        near: new Intl.NumberFormat(ws, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(ws, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (ss < 10 ? ms.near : ms.far).format(ss)
    }
    class rs {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(ss) {
        return this.providers.set(ss.id, ss), this.refreshAt = 0, () => {
          this.providers.get(ss.id) === ss && (this.providers.delete(ss.id), this.refreshAt = 0)
        }
      }
      frame(ss, ws, Gs) {
        if (Gs >= this.refreshAt) {
          this.refreshAt = Gs + 200, this.candidates = [];
          for (const ws of this.providers.values()) {
            if (!ws.enabled) continue;
            const Gs = ws.getPoints().map((ws => {
              const Gs = ws.position;
              return {
                point: ws,
                oU: Math.hypot(Gs[0] - ss[0], Gs[1] - ss[1], Gs[2] - ss[2])
              }
            })).filter((ss => ss.oU <= ws.range)).sort(((ss, ws) => ss.oU - ws.oU)).slice(0, ws.limit);
            for (const {
                point: ss
              }
              of Gs) this.candidates.push({
              provider: ws,
              point: ss
            })
          }
        }
        const us = [];
        for (const {
            point: ns,
            provider: cs
          }
          of this.candidates) {
          if (!cs.enabled) continue;
          const Gs = cs.zC ? cs.zC(ns) : ns.position;
          if (Gs) {
            const cs = Cs(ns, ss, ws, Gs);
            Math.abs(cs.offset) <= xs && us.push(cs)
          }
        }
        return us
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Ds = Gs(3932),
      ys = Gs(67);
    const Fs = [{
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
      zs = Fs.length;

    function Os(ss) {
      return ss >= zs ? 1 : ss + 1
    }
    const Is = "skyblockQuests",
      es = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Bs = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function Hs(ss) {
      let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Gs = Math.max(0, Math.floor(ss)),
        us = Math.floor(Gs % 1e3 / 100),
        ns = Math.floor(Gs / 1e3),
        cs = ns % 60,
        Es = Math.floor(ns / 60),
        Ks = Es % 60,
        bs = Math.floor(Es / 60),
        os = ss => ss < 10 ? `0${ss}` : String(ss),
        Zs = ws ? `.${us}` : "";
      return bs > 0 ? `${bs}:${os(Ks)}:${os(cs)}${Zs}` : `${Ks}:${os(cs)}${Zs}`
    }
    const Ts = "skyblockDevQuests",
      hs = "none",
      Ss = {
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
      ts = "Compressed Messy Stone",
      Rs = {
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
      Ws = ["Stone", "Diorite", "Andesite", "Granite"],
      Vs = new Set(Ws),
      Ls = (Object.keys(Rs), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const ps = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function vs(ss, ws) {
      const Gs = Math.floor(5 * ss / (2 * ws + 1));
      return Math.min(4, Math.max(0, Gs))
    }
    var Ys = Gs(743);
    var as = Gs(40066);
    var fs = Gs(42526),
      Ns = Gs(3925),
      Xs = Gs(25),
      As = Gs(11432);
    const ds = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      is = 1e3;

    function sw(ss) {
      return Math.max(0, ss)
    }

    function ww(ss) {
      return 1 + .01 * sw(ss)
    }

    function Gw(ss) {
      return 1 + .005 * sw(ss)
    }

    function uw(ss) {
      return 1 + .005 * sw(ss)
    }

    function nw(ss) {
      return .01 * sw(ss)
    }

    function Ew(ss) {
      return 150 / (150 + sw(ss))
    }

    function Jw(ss) {
      return 1 + .002 * sw(ss)
    }

    function Kw(ss) {
      return Math.round(10 * ss) / 10
    }

    function jw(ss, ws) {
      switch (ss) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: Kw(100 * (Gw(ws) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: Kw(100 * (ww(ws) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: Kw(100 * (uw(ws) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: Kw(100 * nw(ws))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: Kw(100 * (1 - Ew(ws)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: Kw(100 * (Jw(ws) - 1))
          }
      }
    }

    function bw(ss) {
      return "farming" === ss ? 200 : 100
    }

    function ow(ss, ws) {
      if (!Number.isSafeInteger(ss) || ss < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Gs = bw(ws),
        us = ss => function(ss, ws) {
          return bw(ss) * ws * (ws + 1) / 2
        }(ws, ss);
      let ns = Math.min(is, Math.floor((Math.sqrt(8 * ss / Gs + 1) - 1) / 2));
      return ns < is && us(ns + 1) <= ss ? ns++ : us(ns) > ss && ns--, {
        totalXp: ss,
        level: ns,
        xpIntoLevel: ss - us(ns),
        xpForNextLevel: ns === is ? null : Gs * (ns + 1)
      }
    }
    const Zw = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function Uw(ss) {
      return Zw.has(ss)
    }
    const Pw = new Set(Ps.zb);

    function xw(ss) {
      return Pw.has(ss)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const qw = {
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
      kw = {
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
      Qw = {
        ...kw,
        ...Object.fromEntries(Object.entries(Ls).map((ss => {
          let [ws, Gs] = ss;
          return [ws, 9 * kw[Gs]]
        })))
      },
      Mw = {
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
      lw = {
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
    const Cw = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      mw = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function gw(ss) {
      return `rgb(${mw[ss].join(", ")})`
    }

    function rw(ss, ws, Gs) {
      if (!Gs) return ss(ws);
      const us = {};
      for (const [ns, cs] of Object.entries(Gs)) us[ns] = "string" === typeof cs ? cs : ss(cs.translationKey);
      return ss(ws, us)
    }
    class Dw {
      constructor(ss, ws) {
        this.now = ss, this.getJournal = ws, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(ss) {
        const ws = yw(ss);
        if (ws) this.pending.push(ss);
        else {
          const ws = this.pending.findIndex(yw);
          this.pending.splice(-1 === ws ? this.pending.length : ws, 0, ss)
        }
        return (null === this.current || null !== this.followUp && !ws) && (this.advance(), !0)
      }
      setHeld(ss) {
        return this.held = ss, !ss && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      vo() {
        const ss = this.getJournal(),
          ws = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === ws ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === ws || void 0 === ws ? void 0 : ws.kind) && ss && ss.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === ws || void 0 === ws ? void 0 : ws.kind)) {
          const ss = this.findFollowUp(this.current);
          if ("step" !== (null === ss || void 0 === ss ? void 0 : ss.kind) || ss.questId !== ws.questId || ss.step.id !== ws.step.id) return this.showFollowUp(ss, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(ss, ws, Gs) {
        var us, ns, cs, Es;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, ss, Gs);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, ss);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, ss, ws);
        const {
          questCompletionKind: Ks,
          questCompletionNameKey: bs
        } = this.current, os = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Zs = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Us = "step" === (null === (us = this.followUp) || void 0 === us ? void 0 : us.kind) ? this.followUp : null, Ps = "explore" === (null === (ns = this.followUp) || void 0 === ns ? void 0 : ns.kind);
        let xs;
        return xs = Ps ? ss("skyblockGame:questExploreTitle") : null !== Us ? "quest" === Ks ? ss("skyblockGame:questNextQuestTitle", {
          quest: ss(Us.questNameKey)
        }) : ss("skyblockGame:questNextStepTitle") : ss("started" === Ks ? "skyblockGame:questStartedTitle" : "quest" === Ks ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Ks : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: xs,
          name: Ps ? ws("skyblockGame:questExploreName") : null !== Us ? rw(ws, Us.step.nameKey, Us.step.nameParams) : rw(ws, bs, os),
          description: Ps ? ws("skyblockGame:questExploreDescription") : null === Us ? null : rw(ws, Us.step.descriptionKey, Us.step.descriptionParams),
          reward: null === this.followUp && Zs > 0 ? ws("skyblockGame:questCoinRewardSuffix", {
            amount: Zs.toLocaleString(Gs)
          }) : null,
          iconItem: null !== (cs = null === Us || void 0 === Us ? void 0 : Us.step.questIconItem) && void 0 !== cs ? cs : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Us && (null === (Es = this.getJournal()) || void 0 === Es ? void 0 : Es.trackedQuestId) === Us.questId ? Us.step.nameKey : null
        }
      }
      getSkillLevelView(ss, ws, Gs) {
        let {
          skill: us,
          beforeLevel: ns,
          level: cs
        } = ss;
        const Es = jw(us, ns),
          Ks = jw(us, cs);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: ws(`skyblockGame:${us}`),
          name: ws("skyblockGame:skillLevelUp", {
            to: cs.toLocaleString(Gs)
          }),
          description: Es.percent === Ks.percent ? null : ws(`${Ks.translationKey}Change`, {
            before: Es.percent.toLocaleString(Gs),
            after: Ks.percent.toLocaleString(Gs)
          }),
          reward: null,
          iconItem: Cw[us],
          accent: gw(us),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(ss, ws) {
        let {
          landmarkNameKey: Gs
        } = ss;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: ws("skyblockGame:landmarkDiscovered"),
          name: ws(Gs),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(ss, ws, Gs) {
        let {
          titleKey: us,
          textKey: ns,
          params: cs = {},
          nameKeys: Es = {},
          iconItem: Ks = null
        } = ss;
        const bs = {
          ...cs
        };
        for (const [os, Zs] of Object.entries(Es)) bs[os] = ws(Zs);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: ws(us),
          name: Gs(ns, bs),
          description: null,
          reward: null,
          iconItem: Ks,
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
      showFollowUp(ss, ws) {
        null === ss || this.held ? this.advance() : (this.followUp = ss, this.token++, this.shownAt = this.now(), this.expiresAt = null !== ws && void 0 !== ws ? ws : this.shownAt + this.durationMs())
      }
      findFollowUp(ss) {
        var ws;
        const Gs = this.getJournal();
        if (!Gs || this.hasPendingQuestPopup() || yw(ss)) return null;
        const us = "started" === ss.questCompletionKind ? Gs.active.some((ws => ws.id === ss.questCompletionQuestId)) : "quest" === ss.questCompletionKind ? Gs.completed.some((ws => ws.id === ss.questCompletionQuestId)) : [...Gs.active, ...Gs.completed].some((ws => ws.id === ss.questCompletionQuestId && ws.subquests.some((ws => ws.id === ss.questCompletionStepId && "completed" === ws.status))));
        if (!us) return null;
        if ("quest" === ss.questCompletionKind && 0 === Gs.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const ns = Gs.active.find((ss => ss.id === Gs.trackedQuestId)),
          cs = null !== (ws = null === ns || void 0 === ns ? void 0 : ns.subquests.find((ss => "ready" === ss.status))) && void 0 !== ws ? ws : null === ns || void 0 === ns ? void 0 : ns.subquests.find((ss => "active" === ss.status));
        return cs ? {
          kind: "step",
          questId: ns.id,
          questNameKey: ns.nameKey,
          step: cs
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((ss => !yw(ss)))
      }
      advance() {
        var ss;
        this.current = this.held ? null : null !== (ss = this.pending.shift()) && void 0 !== ss ? ss : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function yw(ss) {
      return Fw(ss.questCompletionKind)
    }

    function Fw(ss) {
      return "skillLevel" === ss || "landmark" === ss || "npcNote" === ss
    }
    var zw = Gs(42540),
      Ow = Gs(42549),
      Iw = Gs(42498),
      ew = Gs(3622);
    const Bw = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function Hw(ss) {
      const ws = new ew.d(ss);
      return {
        radius: 45,
        squareness: 3,
        wobbles: Bw.map((ss => {
          let {
            lobes: Gs,
            amount: us
          } = ss;
          return {
            lobes: Gs[Math.floor(ws.next() * Gs.length)],
            amount: us[0] + ws.next() * (us[1] - us[0]),
            phase: 2 * ws.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Tw(ss) {
      let {
        radius: ws,
        squareness: Gs,
        wobbles: us,
        samples: ns
      } = ss;
      const cs = [];
      for (let Es = 0; Es < ns; Es++) {
        const ss = 2 * Math.PI * Es / ns,
          Ks = Math.cos(ss),
          bs = Math.sin(ss),
          os = ws * (Math.abs(Ks) ** Gs + Math.abs(bs) ** Gs) ** (-1 / Gs) * us.reduce(((ws, Gs) => {
            let {
              lobes: us,
              amount: ns,
              phase: cs
            } = Gs;
            return ws + ns * Math.sin(us * ss + cs)
          }), 1);
        cs.push(`${(50+os*Ks).toFixed(2)} ${(50+os*bs).toFixed(2)}`)
      }
      return `M${cs.join("L")}Z`
    }
    var hw = Gs(4507);
    const Sw = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class tw {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.SP = !1, this.mountCompass = ss => {
          var ws;
          if (null === (ws = this.stopLayout) || void 0 === ws || ws.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !ss || this.SP) return;
          const Gs = ss.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: ss,
            track: Gs,
            label: ss.querySelector(".SkyblockCompassLabel")
          }, Gs.replaceChildren();
          for (let ns = 0; ns < 4; ns++) {
            const ss = document.createElement("span");
            ss.className = "SkyblockCompassCardinal", Gs.appendChild(ss), this.cardinals.push(ss)
          }
          const us = (0, Iw.b)(Sw, [ss], this.layout);
          this.stopLayout = () => {
            us(), Gs.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = ss => {
          this.terrain = this.SP ? null : ss, this.render(this.frame)
        }, this.mountMinimapSearchArea = ss => {
          this.mountSearchArea("minimap", ss)
        }, this.mountMapSearchArea = ss => {
          this.mountSearchArea("map", ss)
        }, this.mountPlayer = ss => {
          this.player = this.SP ? null : ss, this.render(this.frame)
        }, this.mountWaypoint = ss => {
          var ws, Gs;
          if (null === (ws = this.stopWaypoint) || void 0 === ws || ws.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !ss || this.SP) return;
          const us = ss.querySelector(".SkyblockQuestWaypointMarker");
          us.replaceChildren((0, Ow.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: ss,
            marker: us,
            clip: ss.querySelector(".SkyblockQuestWaypointTextClip"),
            text: ss.querySelector(".SkyblockQuestWaypointText"),
            label: ss.querySelector(".SkyblockQuestWaypointLabel"),
            oU: ss.querySelector(".SkyblockQuestWaypointDistance"),
            hint: ss.querySelector(".SkyblockQuestWaypointHint")
          };
          const ns = () => {
              this.waypointMarkerSize = {
                width: us.offsetWidth,
                height: us.offsetHeight
              }, this.waypointInset = {
                x: us.offsetWidth / 2 + 8,
                top: us.offsetHeight + 8,
                bottom: 8
              }
            },
            cs = new ResizeObserver((() => {
              ns(), this.render(this.frame)
            }));
          cs.observe(us, {
            box: "border-box"
          });
          const Es = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Es), null === (Gs = window.visualViewport) || void 0 === Gs || Gs.addEventListener("resize", Es), this.stopWaypoint = () => {
            var ss;
            cs.disconnect(), window.removeEventListener("resize", Es), null === (ss = window.visualViewport) || void 0 === ss || ss.removeEventListener("resize", Es)
          }, Es(), ns(), this.render(this.frame)
        }, this.mountWaypointOrigin = ss => {
          var ws;
          if (null === (ws = this.stopWaypointOrigin) || void 0 === ws || ws.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = ss && !this.SP ? Number(ss.dataset.notificationToken) : null, ss && !this.SP && !(0, hw.b)()) {
            const ws = {
              nameKey: ss.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = ws;
            const Gs = () => {
                const Gs = ss.getBoundingClientRect();
                ws.x = (Gs.left + Gs.width / 2) / window.innerWidth * 100, ws.y = (Gs.top + Gs.height / 2) / window.innerHeight * 100
              },
              us = new ResizeObserver(Gs);
            us.observe(ss.parentElement), us.observe(ss), window.addEventListener("resize", Gs), this.stopWaypointOrigin = () => {
              us.disconnect(), window.removeEventListener("resize", Gs)
            }, Gs()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const ss = this.compass.root,
            ws = getComputedStyle(ss),
            Gs = getComputedStyle(document.documentElement),
            us = parseFloat(Gs.fontSize),
            ns = parseFloat(ws.getPropertyValue("--compass-icon-size")) * us,
            cs = "1" === ws.getPropertyValue("--compass-fit-top").trim(),
            Es = cs ? 1 : 8,
            Ks = Array.from(document.querySelectorAll(Sw), (ss => {
              var ws;
              return (null !== (ws = ss.querySelector(".MiddleTextTop")) && void 0 !== ws ? ws : ss).getBoundingClientRect()
            })).filter((ss => ss.width > 0 && ss.height > 0));
          let bs = (parseFloat(Gs.getPropertyValue("--notchTop")) || 0) + Es,
            os = "";
          if (cs) {
            const ws = window.innerWidth / 2,
              Gs = ss.getBoundingClientRect().height,
              cs = [bs, ...Ks.map((ss => Math.max(bs, ss.bottom + Es)))].sort(((ss, ws) => ss - ws));
            for (const ss of cs) {
              let cs = ws - 8;
              for (const us of Ks) us.bottom + Es <= ss || us.top >= ss + Gs + Es || (cs = Math.min(cs, us.right <= ws ? ws - us.right - 8 : us.left - ws - 8));
              const Zs = 2 * cs - ns;
              if (Zs >= 16 * us) {
                os = `${Zs}px`, bs = ss;
                break
              }
            }
          }
          ss.style.maxWidth !== os && (ss.style.maxWidth = os);
          const Zs = ss.getBoundingClientRect(),
            Us = this.compassSize.trackHalfWidth;
          if (Zs.width > 0) {
            const ss = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: ss.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * ns / ss.width
          }
          if (!os)
            for (const Ps of Ks) Ps.right > Zs.left - 8 && Ps.left < Zs.right + 8 && (bs = Math.max(bs, Ps.bottom + Es));
          ss.style.top = `${bs}px`, this.compassSize.trackHalfWidth !== Us && this.render(this.frame)
        }
      }
      mountSearchArea(ss, ws) {
        this.searchAreas[ss] = this.SP ? null : ws, this.render(this.frame)
      }
      render(ss) {
        if (this.SP) return;
        if (this.frame = ss, this.compass && (Rw(this.compass.root, !ss), ss)) {
          const ws = this.compassSize.trackHalfWidth / 50;
          ss.compass.cardinals.forEach(((ss, Gs) => {
            const us = this.cardinals[Gs];
            us.textContent !== ss.name && (us.textContent = ss.name), Rw(us, ss.hidden), us.style.translate = ss.left * ws + "px"
          }));
          const Gs = new Set;
          ss.compass.markers.forEach(((us, ns) => {
            var cs;
            Gs.add(us.id);
            let Es = this.markers.get(us.id);
            Es || (Es = document.createElement("span"), Es.className = "SkyblockCompassMarker", this.markers.set(us.id, Es), this.compass.track.appendChild(Es)), Es.dataset.icon !== us.icon && (Es.dataset.icon = us.icon, Es.replaceChildren((0, Ow.e)(us.icon))), Es.style.color = null !== (cs = us.colour) && void 0 !== cs ? cs : "", Es.style.translate = us.left * ws + "px", Es.style.zIndex = String(ss.compass.markers.length - ns), Es.title !== us.name && (Es.title = us.name)
          }));
          for (const [ss, us] of this.markers) Gs.has(ss) || (us.remove(), this.markers.delete(ss));
          this.compass.label.textContent !== ss.compass.label && (this.compass.label.textContent = ss.compass.label)
        }
        this.terrain && (Rw(this.terrain, !(null !== ss && void 0 !== ss && ss.minimap)), null !== ss && void 0 !== ss && ss.minimap && (this.terrain.style.transform = ss.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", ss.minimap.iconRotation)));
        const ws = null === ss || void 0 === ss ? void 0 : ss.searchArea;
        for (const Gs of [this.searchAreas.minimap, this.searchAreas.map])
          if (Gs && (Rw(Gs, !ws), ws)) {
            if (this.searchAreaPath.seed !== ws.shapeSeed && (this.searchAreaPath = {
                seed: ws.shapeSeed,
                d: Tw(Hw(ws.shapeSeed))
              }), Gs.dataset.shapeSeed !== ws.shapeSeed) {
              Gs.dataset.shapeSeed = ws.shapeSeed;
              for (const ss of Gs.querySelectorAll("path")) ss.setAttribute("d", this.searchAreaPath.d)
            }
            Gs.style.left = `${ws.left}%`, Gs.style.top = `${ws.top}%`, Gs.style.width = `${ws.width}%`, Gs.style.height = `${ws.height}%`
          } if (this.player && (Rw(this.player, !(null !== ss && void 0 !== ss && ss.player) || ss.player.hidden), null !== ss && void 0 !== ss && ss.player && (this.player.style.left = `${ss.player.left}%`, this.player.style.top = `${ss.player.top}%`, this.player.style.setProperty("--map-player-rotation", ss.player.rotation))), this.waypoint) {
          const {
            root: ws,
            marker: Gs,
            clip: us,
            text: ns,
            label: cs,
            oU: Es,
            hint: Ks
          } = this.waypoint, bs = !(null !== ss && void 0 !== ss && ss.waypoint) || null !== ss.waypoint.popupToken && ss.waypoint.popupToken !== this.waypointOriginToken;
          Rw(ws, bs);
          let os = 1;
          const Zs = this.waypointLaunch;
          if (!bs && Zs && ss.waypoint.nameKey === Zs.nameKey) {
            const ss = performance.now();
            Zs.startedAt ??= ss, os = Math.min(1, Math.max(0, (ss - Zs.startedAt - 450) / 1e3)), Gs.style.opacity = String(Math.min(1, (ss - Zs.startedAt) / 150)), 1 === os && (this.waypointLaunch = null)
          } else Gs.style.opacity = "", Zs && null !== Zs.startedAt && (this.waypointLaunch = null);
          if (ws.classList.toggle("Launching", os < 1), null !== ss && void 0 !== ss && ss.waypoint) {
            const ws = this.waypointInset,
              bs = "quest_talk" === ss.waypoint.markerIcon ? function(ss, ws, Gs) {
                if (!ss.text || null === ss.blockHeight || 0 === ss.nearness) return ss;
                const us = ss.blockHeight / 100 * Gs.height,
                  ns = -ss.nearness * (Ww * us + ws.width / 2),
                  cs = ss.nearness * (Vw * us + ws.height / 2);
                return {
                  ...ss,
                  text: {
                    x: ss.text.x + ns / Gs.width * 100,
                    y: ss.text.y + cs / Gs.height * 100
                  }
                }
              }(ss.waypoint, this.waypointMarkerSize, this.viewport) : ss.waypoint,
              Us = (0, zw.d)(bs, ws, this.viewport),
              Ps = os * os * (3 - 2 * os),
              xs = os < 1 ? Zs.x + (Us.x - Zs.x) * Ps : Us.x,
              qs = os < 1 ? Zs.y + (Us.y - Zs.y) * Ps : Us.y;
            Gs.style.translate = `${xs}vw ${qs}vh`, us.style.clipPath = `inset(${ws.top}px ${ws.x}px ${ws.bottom}px)`, Rw(ns, os < 1 || !ss.waypoint.text), ns.style.opacity = String(1 - ss.waypoint.nearness), ss.waypoint.text && (ns.style.translate = `${ss.waypoint.text.x}vw ${ss.waypoint.text.y}vh`), cs.textContent !== ss.waypoint.name && (cs.textContent = ss.waypoint.name), this.markerIcon !== ss.waypoint.markerIcon && (this.markerIcon = ss.waypoint.markerIcon, Gs.replaceChildren((0, Ow.e)(this.markerIcon))), Es.textContent !== ss.waypoint.oU && (Es.textContent = ss.waypoint.oU), Rw(Ks, null === ss.waypoint.hint), null !== ss.waypoint.hint && Ks.textContent !== ss.waypoint.hint && (Ks.textContent = ss.waypoint.hint)
          }
        }
      }
      dispose() {
        var ss, ws;
        this.mountWaypointOrigin(null), this.render(null), null === (ss = this.stopLayout) || void 0 === ss || ss.call(this), this.stopLayout = null, null === (ws = this.stopWaypoint) || void 0 === ws || ws.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.SP = !0
      }
    }

    function Rw(ss, ws) {
      ss.hidden !== ws && (ss.hidden = ws)
    }
    const Ww = .55,
      Vw = .6;
    var Lw = Gs(42516);
    const pw = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class vw {
      constructor(ss, ws, Gs, us) {
        this.map = ss, this.quests = ws, this.compass = Gs, this.display = new tw, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.SP = !1, this.snapshot = null, this.texts = new Map, this.translate = us
      }
      setTranslator(ss, ws) {
        this.translate = ss, this.locale = ws, this.metresFormat = new Intl.NumberFormat(ws), this.texts.clear()
      }
      translateCached(ss, ws) {
        const Gs = void 0 === ws ? ss : `${ss} ${ws}`;
        let us = this.texts.get(Gs);
        return void 0 === us && (this.texts.size >= 500 && this.texts.clear(), us = this.translate(ss, void 0 === ws ? void 0 : {
          oU: ws
        }), this.texts.set(Gs, us)), us
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(ss, ws, Gs) {
        if (this.SP) return;
        if (!ss) return this.snapshot = null, void this.display.render(null);
        const us = this.map.getSnapshot().map,
          ns = Gs.cameraHeading,
          Es = {
            ...this.display.compassSize,
            tanHalfFovX: Gs.tanHalfFovX,
            pitch: Gs.cameraPitch
          },
          Ks = [];
        if (us)
          for (const cs of this.compass.frame(ss, ns, ws)) {
            const ss = qs(cs.offset, Es);
            null !== ss && Ks.push({
              ...cs,
              left: ss
            })
          }
        const bs = function(ss, ws) {
            const Gs = [],
              us = ss => "quest" === ss.kind ? ss.oU - 1 : ss.oU,
              ns = [...ss].sort(((ss, ws) => us(ss) - us(ws) || ss.id.localeCompare(ws.id)));
            for (const cs of ns) {
              let ss = !1;
              if ("quest" !== cs.kind)
                for (const us of Gs)
                  if (Math.abs(us.left - cs.left) < ws) {
                    ss = !0;
                    break
                  } ss || Gs.push(cs)
            }
            return Gs
          }(Ks, this.display.compassSpacing),
          os = function(ss) {
            let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Gs = null;
            for (const us of ss) Math.abs(us.offset) <= ws && (!Gs || us.oU < Gs.oU || us.oU === Gs.oU && Math.abs(us.offset) < Math.abs(Gs.offset)) && (Gs = us);
            return Gs
          }(bs),
          Zs = ss => {
            var ws;
            return null !== (ws = ss.displayName) && void 0 !== ws ? ws : this.translateCached(ss.nameKey)
          },
          Us = {
            compass: {
              markers: bs.map((ss => ({
                id: ss.id,
                icon: ss.icon,
                colour: ss.colour,
                name: Zs(ss),
                left: ss.left
              }))),
              cardinals: Lw.d.map((ss => {
                let {
                  name: ws,
                  bearing: Gs
                } = ss;
                const us = qs(Ps.b.computeShortestRotation(ns, Gs), Es);
                return {
                  name: ws,
                  left: null !== us && void 0 !== us ? us : 0,
                  hidden: null === us
                }
              })),
              label: os ? `${Zs(os)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",gs(os.oU,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== us && void 0 !== us && us.background) {
          const ws = ss[0] - us.mapOrigin[0],
            Gs = ss[2] - us.mapOrigin[2],
            {
              rotation: Es,
              transform: Ks
            } = (0, cs.h)(ws, Gs, ns, us.background.bounds);
          Us.minimap = {
            transform: Ks,
            iconRotation: -Es + "rad"
          };
          const [bs, os] = (0, cs.e)(ws, Gs, us.background.bounds);
          Us.player = {
            left: bs,
            top: os,
            hidden: bs < 0 || os < 0 || bs > 100 || os > 100,
            rotation: -Es + "rad"
          }
        }
        const {
          waypoint: xs
        } = this.quests.getSnapshot();
        if ("search" === (null === xs || void 0 === xs ? void 0 : xs.questMarkerIcon) && null !== us && void 0 !== us && us.background) {
          const {
            bounds: ss
          } = us.background, [ws, Gs] = (0, cs.e)(xs.position[0] - us.mapOrigin[0], xs.position[2] - us.mapOrigin[2], ss);
          Us.searchArea = {
            left: ws,
            top: Gs,
            width: 6400 / (ss.mapMaxX - ss.mapMinX),
            height: 6400 / (ss.mapMaxZ - ss.mapMinZ),
            shapeSeed: xs.nameKey
          }
        }
        const ks = this.quests.getNotificationSnapshot(),
          Qs = "completion" === (null === ks || void 0 === ks ? void 0 : ks.phase) && !Fw(ks.kind);
        if (xs && !Qs) {
          const ws = Math.hypot(...xs.position.map(((ws, Gs) => ws - ss[Gs]))),
            us = Math.round(ws),
            ns = "talk" === xs.questMarkerIcon ? Math.min(1, Math.max(0, (10 - ws) / 5)) : 0,
            cs = Gs.projectWorldPosToViewport(xs.position),
            Es = cs && Gs.projectWorldPosToViewport([xs.position[0], xs.position[1] - 1, xs.position[2]]);
          Us.waypoint = {
            ...Gs.projectWorldPosToScreenPos(xs.position),
            text: cs,
            nearness: ns * ns * (3 - 2 * ns),
            blockHeight: cs && Es ? Es.y - cs.y : null,
            name: this.translateCached(xs.nameKey),
            nameKey: xs.nameKey,
            markerIcon: xs.questMarkerIcon ? pw[xs.questMarkerIcon] : "quest",
            popupToken: (null === ks || void 0 === ks ? void 0 : ks.waypointNameKey) === xs.nameKey ? ks.token : null,
            oU: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(us)),
            hint: "search" === xs.questMarkerIcon && Math.hypot(xs.position[0] - ss[0], xs.position[2] - ss[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = Us, this.display.render(Us)
      }
      dispose() {
        this.SP = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const Yw = "skyblockSkillsView";
    class aw extends os {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ss => ss,
          us = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          ns = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => ss;
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = ws, this.translate = Gs, this.locale = us, this.itemName = ns, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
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
      setTranslator(ss, ws, Gs) {
        this.translate = ss, ws !== this.locale && (this.numberFormat = new Intl.NumberFormat(ws)), this.locale = ws, this.itemName = Gs, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(ss) {
        let ws = this.skillText.get(ss);
        return ws || (ws = {
          label: this.translate(`skyblockGame:${ss}`),
          description: this.translate(`skyblockGame:${ss}Description`)
        }, this.skillText.set(ss, ws)), ws
      }
      sources(ss) {
        if ("mining" === ss || "fishing" === ss) return this.buildSources(ss);
        let ws = this.sourceText.get(ss);
        return ws || (ws = this.buildSources(ss), this.sourceText.set(ss, ws)), ws
      }
      buildSources(ss) {
        const ws = this.translate;
        return "exploration" === ss ? [ws("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), ws("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === ss ? [ws("skyblockGame:logSource", {
          xp: this.number(qw["Maple Log"])
        })] : "combat" === ss ? [ws("skyblockGame:creatureKillSource"), ws("skyblockGame:noEnvironmentalXp")] : "farming" === ss ? [ws("skyblockGame:cropSource", {
          xp: this.number(Mw["Wheat|FreshlyGrown"])
        }), ws("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), ws("skyblockGame:noYoungCropXp")] : Object.entries("mining" === ss ? Qw : lw).map((ss => {
          let [Gs, us] = ss;
          return ws("skyblockGame:itemXpSource", {
            item: this.itemName(Gs),
            xp: this.number(us)
          })
        }))
      }
      number(ss) {
        return this.numberFormat.format(ss)
      }
      benefit(ss, ws) {
        const Gs = jw(ss, ws);
        return this.translate(Gs.translationKey, {
          bonus: this.number(Gs.percent)
        })
      }
      Wo(ss) {
        if (!this.SP) {
          if ("snapshot" === ss.kind) this.progress = ss.progress, this.pending.clear(), this.recent = null;
          else if ("award" === ss.kind && this.progress) {
            const {
              award: ws
            } = ss;
            this.progress = {
              ...this.progress,
              [ws.skill]: ws.after
            };
            for (const [ss, us] of this.pending) us.skill === ws.skill && this.pending.delete(ss);
            const Gs = ws.after.level > ws.before.level;
            this.recordGain(ws.skill, ws.amount, Gs ? ++this.nextLevelUpToken : null), Gs && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: ws.skill,
              beforeLevel: ws.before.level,
              level: ws.after.level
            })
          } else {
            if ("rejectBlock" === ss.kind) return void this.rejectBlock(ss.position);
            if ("open" === ss.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(ss, ws, Gs) {
        if (!this.progress || this.SP || Gs) return;
        const us = function(ss, ws) {
          const Gs = ss.split("|")[0];
          return "Air" === ws || ws === `Barkless ${ss}` ? Object.hasOwn(qw, Gs) ? {
            skill: "foraging",
            amount: qw[Gs]
          } : "Air" !== ws ? null : Object.hasOwn(Qw, ss) ? {
            skill: "mining",
            amount: Qw[ss]
          } : Uw(ss) ? {
            skill: "farming",
            amount: 10
          } : xw(ss) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(Mw, ss) ? {
            skill: "farming",
            amount: Mw[ss]
          } : Object.hasOwn(Rs, ss) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(ws, "Air");
        if (!us) return;
        const ns = ss.join(",");
        if (this.pending.has(ns)) return;
        const cs = this.predictedProgress(us.skill).totalXp + us.amount;
        Number.isSafeInteger(cs) && (this.pending.set(ns, {
          ...us,
          expires: this.now() + 2e3
        }), this.recordGain(us.skill, 0), this.emit())
      }
      rejectBlock(ss) {
        this.pending.delete(ss.join(",")) && this.emit()
      }
      vo() {
        if (this.SP) return;
        let ss = !1;
        for (const [ws, Gs] of this.pending) Gs.expires <= this.now() && (this.pending.delete(ws), ss = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, ss = !0), ss && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(ss, ws) {
        var Gs, us;
        let ns = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const cs = (null === (Gs = this.recent) || void 0 === Gs ? void 0 : Gs.skill) === ss && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Es = (null === (us = this.recent) || void 0 === us ? void 0 : us.skill) === ss && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: ss,
          confirmed: cs + ws,
          expires: this.now() + 3e3,
          levelUpToken: null !== ns && void 0 !== ns ? ns : Es
        }
      }
      pendingXp(ss) {
        let ws = 0;
        for (const Gs of this.pending.values()) Gs.skill === ss && (ws += Gs.amount);
        return ws
      }
      predictedProgress(ss) {
        const ws = this.progress[ss],
          Gs = this.pendingXp(ss);
        return Gs ? ow(ws.totalXp + Gs, ss) : ws
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var ss, ws, Gs;
        const us = this.progress ? ds.map((ss => {
            const ws = this.predictedProgress(ss);
            return {
              ...this.text(ss),
              icon: Cw[ss],
              benefit: this.benefit(ss, ws.level),
              sources: this.sources(ss),
              id: ss,
              selected: ss === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(ws.level)
              }),
              xp: null === ws.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(ws.xpIntoLevel),
                target: this.number(ws.xpForNextLevel)
              }),
              percent: null === ws.xpForNextLevel ? 100 : Math.min(100, ws.xpIntoLevel / ws.xpForNextLevel * 100)
            }
          })) : [],
          ns = us.find((ss => {
            var ws;
            return ss.id === (null === (ws = this.recent) || void 0 === ws ? void 0 : ws.skill)
          })),
          cs = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: us,
          detail: null !== (ss = us.find((ss => ss.selected))) && void 0 !== ss ? ss : null,
          overallLevel: this.progress ? ds.reduce(((ss, ws) => ss + this.predictedProgress(ws).level), 0) : null,
          hud: ns && cs > 0 ? {
            skill: ns,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(cs)
            }),
            levelUpToken: null !== (ws = null === (Gs = this.recent) || void 0 === Gs ? void 0 : Gs.levelUpToken) && void 0 !== ws ? ws : null,
            colour: gw(ns.id)
          } : null
        }
      }
    }
    const fw = Math.max(1600, 600, 950) + 400,
      Nw = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      Xw = "skyblockQuestsView",
      Aw = "skyblockQuestNotificationView";
    class dw extends os {
      constructor(ss, ws, Gs) {
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(ss, ns, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = ws, this.translate = Gs, this.now = cs, this.locale = Es, this.publishNotification = Ks, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var ss, ws;
          this.selected = null !== (ss = null === (ws = this.authoritative) || void 0 === ws ? void 0 : ws.trackedQuestId) && void 0 !== ss ? ss : null, this.show()
        }, this.select = ss => {
          this.selected = ss, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const ss = this.snapshot.detail;
          !this.SP && null !== ss && void 0 !== ss && ss.canTrack && (this.trackReplyDeadline = this.now() + us.b, this.requestTracking(ss.id), this.emit())
        }, this.viewDialogue = () => {
          const ss = this.snapshot.detail;
          var ws;
          ss && (null === (ws = this.onViewDialogue) || void 0 === ws || ws.call(this, ss.id))
        }, this.notifications = new Dw(cs, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var ss, ws;
        return null !== (ss = null === (ws = this.authoritative) || void 0 === ws ? void 0 : ws.trackedQuestId) && void 0 !== ss ? ss : null
      }
      notify(ss) {
        !this.SP && this.notifications.enqueue(ss) && this.emitNotification()
      }
      setNotificationsHeld(ss) {
        (this.notifications.setHeld(ss) || ss) && this.emitNotification()
      }
      vo() {
        var ss, ws;
        if (this.SP) return;
        this.notifications.vo() && this.emitNotification();
        let Gs = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Gs = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Gs = !0);
        const us = iw(this.authoritative);
        null !== us && void 0 !== us && null !== (ss = us.questClock) && void 0 !== ss && ss.running && this.clockText(us) !== (null === (ws = this.snapshot.tracked) || void 0 === ws ? void 0 : ws.clock) && (Gs = !0), Gs && this.emit()
      }
      setTranslator(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ss, this.locale = ws, this.emitNotification(), this.emit()
      }
      Wo(ss) {
        if (!this.SP)
          if ("completion" === ss.kind) this.notify(ss.questCompletion);
          else if ("landmark" === ss.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: ss.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === ss.kind) {
          var ws, Gs, us;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: ss.npcNoteTitleKey,
            textKey: ss.npcNoteTextKey,
            params: null !== (ws = ss.npcNoteParams) && void 0 !== ws ? ws : {},
            nameKeys: null !== (Gs = ss.npcNoteNameKeys) && void 0 !== Gs ? Gs : {},
            iconItem: null !== (us = ss.npcNoteIconItem) && void 0 !== us ? us : null
          })
        } else if ("open" === ss.kind) this.show();
        else if ("guidance" === ss.kind) this.waypoint = ss.waypoint, this.compassTarget = ss.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === ss.kind) {
          this.authoritative = ss.snapshot, this.notifications.vo() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const ws = this.trackedStepPulse;
          this.updateTrackedStepPulse(ss.snapshot), this.emit(), this.trackedStepPulse > ws && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.SP || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var ss;
        return null !== (ss = this.translateWithIcons) && void 0 !== ss ? ss : this.translate
      }
      clockText(ss) {
        const ws = ss.questClock;
        if (!ws) return null;
        const Gs = ws.elapsedMs + (ws.running ? this.now() - this.receivedAt : 0);
        return void 0 === ws.countdownFromMs ? Hs(Gs, !1) : Hs(1e3 * Math.ceil(Math.max(0, ws.countdownFromMs - Gs) / 1e3), !1)
      }
      updateTrackedStepPulse(ss) {
        var ws, Gs, us;
        const ns = iw(ss);
        if (!ns) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const cs = ss => ns.subquests.filter((ws => ss(ws.status))).map((ss => ss.id)),
          Es = cs((ss => "completed" === ss || "skipped" === ss)),
          Ks = cs((ss => "locked" !== ss)),
          bs = (null === (ws = this.trackedSteps) || void 0 === ws ? void 0 : ws.questId) === ns.id && ns.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (bs) {
          const ss = Es.filter((ss => !bs.finished.has(ss))),
            ws = cs((ss => "active" === ss || "ready" === ss)).filter((ss => !bs.unlocked.has(ss)));
          ss.length > 0 && this.trackedStepPulse++, (ss.length > 0 || ws.length > 0) && (this.trackedChange = {
            finished: new Set(ss),
            unlocked: new Set(ws),
            expiresAt: this.now() + fw
          })
        } else {
          var os;
          this.trackedStepPulse = (null === (os = this.trackedSteps) || void 0 === os ? void 0 : os.questId) === ns.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: ns.id,
          progress: ns.progress,
          finished: new Set([...null !== (Gs = null === bs || void 0 === bs ? void 0 : bs.finished) && void 0 !== Gs ? Gs : [], ...Es]),
          unlocked: new Set([...null !== (us = null === bs || void 0 === bs ? void 0 : bs.unlocked) && void 0 !== us ? us : [], ...Ks])
        }
      }
      entry(ss, ws) {
        var Gs, us;
        const ns = ss.id === (null === (Gs = this.authoritative) || void 0 === Gs ? void 0 : Gs.trackedQuestId),
          cs = null !== this.trackReplyDeadline,
          Es = this.questTextTranslator(),
          Ks = ss.subquests.map((ws => {
            var Gs, us, cs, Ks, bs, os;
            const Zs = null !== (Gs = ws.handInNpcName) && void 0 !== Gs ? Gs : ss.giverName,
              Us = this.translate("skyblockGame:progress", {
                current: ws.progress.toLocaleString(this.locale),
                target: ws.target.toLocaleString(this.locale)
              }),
              Ps = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Zs ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [ws.status],
              xs = "active" === ws.status || "ready" === ws.status;
            return {
              id: ws.id,
              name: rw(Es, ws.nameKey, ws.nameParams),
              description: rw(Es, ws.descriptionKey, ws.descriptionParams),
              progress: Us,
              status: ws.status,
              statusLabel: Ps ? this.translate(Ps, {
                npc: Zs
              }) : Us,
              iconItem: xs && null !== (us = ws.questIconItem) && void 0 !== us ? us : null,
              barPercent: "active" === ws.status && ws.showsProgressBar ? Math.min(100, 100 * ws.progress / ws.target) : null,
              justFinished: ns && null !== (cs = null === (Ks = this.trackedChange) || void 0 === Ks ? void 0 : Ks.finished.has(ws.id)) && void 0 !== cs && cs,
              justUnlocked: ns && null !== (bs = null === (os = this.trackedChange) || void 0 === os ? void 0 : os.unlocked.has(ws.id)) && void 0 !== bs && bs
            }
          }));
        return {
          id: ss.id,
          name: rw(Es, ss.nameKey, ss.nameParams),
          description: rw(Es, ss.descriptionKey, ss.descriptionParams),
          progress: ws ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: ss.progress.toLocaleString(this.locale),
            target: ss.target.toLocaleString(this.locale)
          }),
          completed: ws,
          tracked: ns,
          selected: ss.id === this.selected,
          canTrack: !ws && !ns && !cs,
          trackLabel: this.translate(ns ? "skyblockGame:trackingQuest" : cs ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== ss.id,
          subquests: Ks,
          focusStep: null !== (us = Ks.find((ss => null !== ss.barPercent))) && void 0 !== us ? us : null,
          clock: this.clockText(ss)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ss, ws, Gs, us, ns, cs, Es, Ks, bs, os;
        const Zs = [...null !== (ss = null === (ws = this.authoritative) || void 0 === ws ? void 0 : ws.active) && void 0 !== ss ? ss : [], ...null !== (Gs = null === (us = this.authoritative) || void 0 === us ? void 0 : us.completed) && void 0 !== Gs ? Gs : []];
        var Us, Ps, xs, qs;
        Zs.some((ss => ss.id === this.selected)) || (this.selected = null !== (Us = null !== (Ps = null === (xs = this.authoritative) || void 0 === xs ? void 0 : xs.trackedQuestId) && void 0 !== Ps ? Ps : null === (qs = Zs[0]) || void 0 === qs ? void 0 : qs.id) && void 0 !== Us ? Us : null);
        const ks = null !== (ns = null === (cs = this.authoritative) || void 0 === cs ? void 0 : cs.active.map((ss => this.entry(ss, !1)))) && void 0 !== ns ? ns : [];
        ks.sort(((ss, ws) => Number(ws.tracked) - Number(ss.tracked)));
        const Qs = null !== (Es = null === (Ks = this.authoritative) || void 0 === Ks ? void 0 : Ks.completed.map((ss => this.entry(ss, !0)))) && void 0 !== Es ? Es : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: ks,
          completed: Qs,
          completedExpanded: this.completedExpanded,
          detail: null !== (bs = [...ks, ...Qs].find((ss => ss.selected))) && void 0 !== bs ? bs : null,
          tracked: null !== (os = ks.find((ss => ss.tracked))) && void 0 !== os ? os : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function iw(ss) {
      var ws;
      return null !== (ws = null === ss || void 0 === ss ? void 0 : ss.active.find((ws => ws.id === ss.trackedQuestId))) && void 0 !== ws ? ws : null
    }
    const sG = "skyblockDungeonsView";
    class wG extends os {
      constructor(ss, ws) {
        let Gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          us = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = ws, this.locale = Gs, this.requestEnter = us, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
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
            ws = null === ss || void 0 === ss ? void 0 : ss.difficulties[this.pageIndex];
          void 0 !== ws && null !== ws.unlockedBoss && (this.close(), this.requestEnter(ss.id, ws.difficulty))
        }
      }
      setTranslator(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = ss, this.locale = ws, this.emit()
      }
      Wo(ss) {
        var ws, Gs;
        if (!this.SP) return "open" === ss.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== ss.kind ? "snapshot" === ss.kind && (this.authoritative = ss.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (ws = null === (Gs = this.pickerEntry()) || void 0 === Gs ? void 0 : Gs.difficulties.length) && void 0 !== ws ? ws : 1) - 1)), null === ss.snapshot && this.open ? this.close() : this.emit()) : this.choose(ss.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(ss) {
        var ws;
        const Gs = null === (ws = this.authoritative) || void 0 === ws ? void 0 : ws.dungeons.find((ws => ws.id === ss));
        void 0 !== Gs ? this.open && this.pickerDungeonId === ss || (this.pickerDungeonId = ss, this.pageIndex = Math.max(0, Gs.difficulties.findLastIndex((ss => null !== ss.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${ss}`)
      }
      turnTo(ss) {
        var ws, Gs;
        const us = null !== (ws = null === (Gs = this.pickerEntry()) || void 0 === Gs ? void 0 : Gs.difficulties.length) && void 0 !== ws ? ws : 0;
        ss < 0 || ss >= us || ss === this.pageIndex || (this.pageIndex = ss, this.emit())
      }
      pickerEntry() {
        var ss, ws;
        return null !== (ss = null === (ws = this.authoritative) || void 0 === ws ? void 0 : ws.dungeons.find((ss => ss.id === this.pickerDungeonId))) && void 0 !== ss ? ss : null
      }
      difficulty(ss) {
        const ws = ss.completions > 0,
          Gs = null === ss.bestMs ? null : Hs(ss.bestMs);
        return {
          difficulty: ss.difficulty,
          label: this.translate(es[ss.difficulty]),
          colour: Bs[ss.difficulty],
          beaten: ws,
          bestTime: Gs,
          completions: ss.completions,
          summary: ws ? [null === Gs ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Gs
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: ss.completions.toLocaleString(this.locale)
          })].filter((ss => null !== ss)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(ss) {
        const ws = ss.difficulties.map((ss => this.difficulty(ss))),
          Gs = ws.filter((ss => ss.beaten)).length;
        return {
          id: ss.id,
          name: this.translate(ss.nameKey),
          selected: ss.id === this.selected,
          beatenSummary: `${Gs} / ${ws.length}`,
          difficulties: ws
        }
      }
      picker() {
        const ss = this.pickerEntry();
        if (null === ss || 0 === ss.difficulties.length) return null;
        const ws = ss.difficulties.map(((ws, Gs) => {
          var us, ns, cs, Es;
          const Ks = ws.unlockedBoss,
            bs = null === Ks ? this.lockedHint(ss, Gs) : null;
          return {
            ...this.difficulty(ws),
            unlocked: null !== Ks,
            bossName: null === Ks ? null : this.translate(Ks.bossNameKey),
            bossMobType: null !== (us = null === Ks || void 0 === Ks ? void 0 : Ks.bossMobType) && void 0 !== us ? us : null,
            bossMobVariation: null !== (ns = null === Ks || void 0 === Ks ? void 0 : Ks.bossMobVariation) && void 0 !== ns ? ns : null,
            lockedHint: null !== (cs = null === bs || void 0 === bs ? void 0 : bs.text) && void 0 !== cs ? cs : null,
            lockedHintHighlight: null !== (Es = null === bs || void 0 === bs ? void 0 : bs.highlight) && void 0 !== Es ? Es : null,
            current: Gs === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(ss.nameKey),
          pages: ws,
          page: ws[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < ws.length - 1
        }
      }
      lockedHint(ss, ws) {
        var Gs, us, ns;
        if (0 === ws && "number" === typeof ss.combatLevelLock) {
          const ws = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: ss.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: ws,
            colour: gw("combat"),
            icon: Cw.combat
          })
        }
        const cs = null !== (Gs = null === (us = this.authoritative) || void 0 === us ? void 0 : us.dungeons) && void 0 !== Gs ? Gs : [],
          Es = ws > 0 ? ss : null !== (ns = cs[cs.indexOf(ss) - 1]) && void 0 !== ns ? ns : null,
          Ks = ws > 0 ? ss.difficulties[ws - 1] : null === Es || void 0 === Es ? void 0 : Es.difficulties[0];
        if (null === Es || void 0 === Ks) return null;
        const bs = this.translate(Es.nameKey);
        if (null === Ks.unlockedBoss) return Es === ss ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Ks.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: bs
        }, Ks.difficulty);
        const os = this.translate(Ks.unlockedBoss.bossNameKey);
        return Es === ss ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: os
        }, Ks.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: os,
            dungeon: bs
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(ss, ws, Gs) {
        return this.hintHighlighting(ss, ws, "difficulty", {
          name: this.translate(es[Gs]),
          colour: Bs[Gs],
          icon: null
        })
      }
      hintHighlighting(ss, ws, Gs, us) {
        let {
          name: ns,
          colour: cs,
          icon: Es
        } = us;
        const Ks = this.translate(ss, {
          ...ws,
          [Gs]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(ss, {
            ...ws,
            [Gs]: ns
          }),
          highlight: 2 === Ks.length ? {
            before: Ks[0],
            name: ns,
            after: Ks[1],
            colour: cs,
            icon: Es
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var ss, ws, Gs;
        const us = null !== (ss = null === (ws = this.authoritative) || void 0 === ws ? void 0 : ws.dungeons) && void 0 !== ss ? ss : [];
        var ns, cs;
        us.some((ss => ss.id === this.selected)) || (this.selected = null !== (ns = null === (cs = us[0]) || void 0 === cs ? void 0 : cs.id) && void 0 !== ns ? ns : null);
        const Es = us.map((ss => this.entry(ss)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Es,
          detail: null !== (Gs = Es.find((ss => ss.selected))) && void 0 !== Gs ? Gs : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const GG = ["mining", "farming", "foraging", "fishing", "combat"],
      uG = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      nG = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function cG() {
      for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
      return ws.map(((ss, ws) => ({
        amount: ss,
        coins: uG[ws],
        xp: nG[ws]
      })))
    }
    const EG = cG(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      JG = cG(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      KG = cG(50, 100, 250, 500, 1e3, 2500, 5e3),
      jG = cG(25, 50, 100, 250, 500, 1e3),
      bG = cG(10, 25, 50, 100, 250, 500, 1e3),
      oG = cG(1, 5, 10, 25, 50);

    function ZG(ss, ws) {
      return {
        id: ss,
        category: "fishing",
        item: ws,
        drops: [ws],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bG
      }
    }
    const UG = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: JG
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: KG
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: KG
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: jG
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: jG
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: JG
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: EG
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: EG
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: EG
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: KG
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: JG
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: JG
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: JG
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: KG
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: KG
      }, ZG("wheatfish", "Wheatfish"), ZG("darter", "Darter"), ZG("sunset_minnow", "Sunset Minnow"), ZG("root_flounder", "Root Flounder"), ZG("greenfin_loach", "Greenfin Loach"), ZG("red_strongfish", "Red Strongfish"), ZG("green_strongfish", "Green Strongfish"), ZG("boomerang_fish", "Boomerang Fish"), ZG("seahorse", "Seahorse"), ZG("spined_stickleback", "Spined Stickleback"), ZG("moon_strongfish", "Moon Strongfish"), ZG("boulder_bass", "Boulder Bass"), ZG("grass_snapper", "Grass Snapper"), ZG("crystal_wheatfish", "Crystalized Wheatfish", oG), ZG("moonstone_pupfish", "Moonstone Pupfish", oG), ZG("reedglass_minnow", "Reedglass Minnow"), ZG("mangrove_herring", "Mangrove Herring"), ZG("mudline_perch", "Mudline Perch"), ZG("coastal_mullet", "Coastal Mullet"), ZG("reef_sardine", "Reef Sardine"), ZG("root_perch", "Root Perch"), ZG("driftwood_catfish", "Driftwood Catfish"), ZG("aether_minnow", "Aether Minnow"), ZG("needlefish", "Tri-Pointed Needlefish"), ZG("threadfin_bream", "Threadfin Bream"), ZG("mudbelly_tilapia", "Mudbelly Tilapia"), ZG("rotslab_eel", "Rotslab Eel"), ZG("polarflash_electron", "Polarflash Electron"), ZG("mireback_carp", "Mireback Carp"), ZG("blackwater_bream", "Blackwater Bream"), ZG("stone_grouper", "Stone Grouper"), ZG("shadeback_ray", "Shadeback Ray"), ZG("glacial_silverfish", "Glacial Silverfish"), ZG("hatchetfish", "Hatchetfish"), ZG("moonlit_boomerang", "Moonlit Boomerang Fish"), ZG("murkborne_ray", "Murkborne Ray"), ZG("bamboo_catfish", "Bamboo Catfish"), ZG("mossback_arapaima", "Mossback Arapaima"), ZG("murk_stingray", "Murk Stingray"), ZG("channel_sawfish", "Channel Sawfish"), ZG("boned_sturgeon", "Boned Sturgeon"), ZG("oarfish", "Oarfish"), ZG("snakehead", "Snakehead", oG), ZG("eldertide_leviathan", "Eldertide Leviathan", oG), ZG("pithead", "Pithead"), ZG("electric_eel", "Electric Eel"), ZG("shadow_darter", "Shadow Darter"), ZG("abyss_carp", "Abyss Carp"), ZG("nomai_moray", "Nomai Moray"), ZG("silver_dragonfish", "Silver Dragonfish"), ZG("giant_moray", "Giant Moray"), ZG("coelacanth", "Coelacanth", oG), ZG("frost_herring", "Frost Herring"), ZG("permafrost_halibut", "Permafrost Halibut"), ZG("glacial_lanternfish", "Glacial Lanternfish"), ZG("frozen_grenadier", "Frozen Grenadier"), ZG("blackfin_icefish", "Blackfin Icefish"), ZG("moonfish", "Moonfish"), ZG("alpha_strongfish", "Alpha Moon Strongfish"), ZG("deep_lanternfish", "Deepwater Lanternfish", oG), ZG("pearlescent_moonfish", "Pearlescent Moonfish", oG), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: JG
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: jG
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: jG
      }],
      PG = (new Map(UG.map((ss => [ss.id, ss]))), new Map),
      xG = new Map;
    for (const RJ of UG) {
      for (const [ss, ws] of Object.entries(null !== (qG = RJ.blocks) && void 0 !== qG ? qG : {})) {
        var qG;
        PG.set(ss, {
          collection: RJ,
          amount: ws
        })
      }
      for (const ss of null !== (kG = RJ.drops) && void 0 !== kG ? kG : []) {
        var kG;
        xG.set(ss, RJ)
      }
    }

    function QG(ss, ws) {
      let Gs = 0;
      for (; Gs < ss.tiers.length && ws >= ss.tiers[Gs].amount;) Gs++;
      return Gs
    }
    const MG = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function lG(ss) {
      return MG[ss - 1]
    }
    const CG = "skyblockCollectionsView";
    class mG extends os {
      constructor(ss, ws) {
        let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          us = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ss => ss;
        super(ss, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = ws, this.locale = Gs, this.itemName = us, this.counts = null, this.category = "mining", this.selected = UG[0].id, this.snapshot = {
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
      setTranslator(ss, ws, Gs) {
        this.translate = ss, this.locale = ws, this.itemName = Gs, this.emit()
      }
      Wo(ss) {
        if (!this.SP)
          if ("collOpen" !== ss.kind) {
            (ss.collFull || null === this.counts) && (this.counts = new Map);
            for (const [ws, Gs] of ss.collCounts) this.counts.set(ws, Gs);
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
        const ws = this.inCategory(this.category).map((ss => this.collectionView(ss))),
          Gs = UG.reduce(((ss, ws) => ss + this.tierOf(ws)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: GG.map((ss => this.categoryView(ss))),
          collections: ws,
          detail: null !== (ss = ws.find((ss => ss.selected))) && void 0 !== ss ? ss : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Gs)
          })
        }
      }
      categoryView(ss) {
        const ws = this.inCategory(ss),
          Gs = ws.reduce(((ss, ws) => ss + this.tierOf(ws)), 0),
          us = ws.reduce(((ss, ws) => ss + ws.tiers.length), 0);
        return {
          id: ss,
          label: this.translate(`skyblockGame:${ss}`),
          icon: Cw[ss],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Gs),
            target: this.number(us)
          }),
          selected: ss === this.category
        }
      }
      collectionView(ss) {
        var ws, Gs;
        const us = null !== (ws = this.counts.get(ss.id)) && void 0 !== ws ? ws : 0,
          ns = QG(ss, us),
          cs = null !== (Gs = ss.tiers[ns]) && void 0 !== Gs ? Gs : null,
          Es = 0 === ns ? 0 : ss.tiers[ns - 1].amount;
        return {
          id: ss.id,
          name: this.itemName(ss.item),
          icon: ss.item,
          selected: ss.id === this.selected,
          locked: 0 === us,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(us)
          }),
          tier: 0 === ns ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(ns),
          percent: null === cs ? 100 : Math.min(100, (us - Es) / (cs.amount - Es) * 100),
          progress: null === cs ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(us),
            target: this.number(cs.amount)
          }),
          nextReward: null === cs ? null : this.reward(ss, cs.coins, cs.xp)
        }
      }
      reward(ss, ws, Gs) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(ws),
          xp: this.number(Gs),
          skill: this.translate(`skyblockGame:${ss.category}`)
        })
      }
      tierLabel(ss) {
        return this.translate("skyblockGame:collectionTier", {
          tier: lG(ss)
        })
      }
      tierOf(ss) {
        var ws;
        return QG(ss, null !== (ws = this.counts.get(ss.id)) && void 0 !== ws ? ws : 0)
      }
      inCategory(ss) {
        return UG.filter((ws => ws.category === ss))
      }
      number(ss) {
        return ss.toLocaleString(this.locale)
      }
    }
    const gG = "skyblockPortalTransitView",
      rG = "skyblockPortalArrival";
    class DG {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.bo = ss, this.storage = ws, this.now = Gs, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      Wo(ss) {
        const ws = {
          zoneNameKey: ss.transitZoneNameKey,
          variation: ss.transitZoneVariation,
          colour: ss.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(rG, ws), this.show("departure", ws.zoneNameKey, ws.colour, ss.transitDurationMs, ss.transitDurationMs + 1500, (() => {
          this.storage.removeItem(rG)
        }))
      }
      resumeArrival(ss) {
        const ws = this.storage.getItem(rG);
        this.storage.removeItem(rG), null === ws || ws.variation !== ss || this.now() - ws.departedAt > 3e4 || this.show("arrival", ws.zoneNameKey, ws.colour, 3200, 2e4)
      }
      finishArrival(ss) {
        var ws;
        "arrival" === (null === (ws = this.view) || void 0 === ws ? void 0 : ws.phase) && this.view.token === ss && (this.clearTimer(), this.view = null, this.bo(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(ss, ws, Gs, us, ns, cs) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: ss,
          zoneNameKey: ws,
          colour: Gs,
          durationMs: us
        }, this.bo(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.bo(null), null === cs || void 0 === cs || cs()
        }), ns)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const yG = "skyblockDailyRewardView",
      FG = "skyblockDailyRewardCoin";
    class zG {
      constructor(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          bs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.bo = ss, this.isBusy = ws, this.holdQuestPopups = Gs, this.onHeldCoinsChanged = us, this.onCoinLanded = ns, this.onStarted = cs, this.onFinished = Es, this.onItemLanded = Ks, this.now = bs, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var ss, ws;
        return null !== (ss = null === (ws = this.playing) || void 0 === ws ? void 0 : ws.view) && void 0 !== ss ? ss : null
      }
      getHeldCoins() {
        var ss, ws;
        let Gs = 0;
        for (const us of this.held) Gs += us.coins;
        return Gs - (null !== (ss = null === (ws = this.playing) || void 0 === ws ? void 0 : ws.released) && void 0 !== ss ? ss : 0)
      }
      Wo(ss) {
        "dailyRewardClaimed" !== ss.kind ? (this.queue.push(ss), this.vo()) : this.held.push({
          coins: ss.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      vo() {
        const ss = this.now();
        if (null === this.playing) return this.releaseUnshown(ss), void this.startNext(ss);
        const ws = this.playing,
          Gs = ss - ws.startedAt,
          us = ws.view.flyingCoins,
          ns = function(ss, ws) {
            let Gs = 0;
            for (; Gs < ws && IG(Gs, ws) <= ss;) Gs++;
            return Gs
          }(Gs, us);
        if (ns !== ws.landed) {
          for (let ss = ns - ws.landed > 2 ? ns - 1 : ws.landed; ss < ns; ss++) this.onCoinLanded(ss, us);
          ws.landed = ns, ws.released = Math.round(ws.view.coins * ns / us), this.onHeldCoinsChanged()
        }
        for (; ws.itemsLanded < ws.view.items.length && 2e3 + 160 * ws.itemsLanded + 630 <= Gs;) this.onItemLanded(ws.itemsLanded), ws.itemsLanded++;
        Gs >= ws.view.durationMs && (this.finish(), this.startNext(ss))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.bo(null)
      }
      startNext(ss) {
        if (0 === this.queue.length || this.isBusy()) return;
        const ws = this.queue.shift();
        this.token++;
        const Gs = {
          token: this.token,
          day: ws.dailyRewardDay,
          coins: ws.dailyRewardCoins,
          items: ws.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: ws.dailyRewardDay === zs ? 24 : 14
        };
        this.playing = {
          view: Gs,
          startedAt: ss,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.bo(Gs), this.onStarted(Gs)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.bo(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(ss) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const ws = this.held.length;
        this.held = this.held.filter((ws => ss - ws.receivedAt < 6e4)), this.held.length !== ws && this.onHeldCoinsChanged()
      }
    }

    function OG(ss, ws) {
      return 450 + 715 * ss / (ws - 1)
    }

    function IG(ss, ws) {
      return OG(ss, ws) + 650
    }
    const eG = "skyblockMailboxView";
    class BG {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.bo = ss, this.isBusy = ws, this.onStarted = Gs, this.now = us, this.waiting = [], this.playing = null, this.token = 0, this.itemName = ss => ss
      }
      getSnapshot() {
        var ss, ws;
        return null !== (ss = null === (ws = this.playing) || void 0 === ws ? void 0 : ws.view) && void 0 !== ss ? ss : null
      }
      setItemName(ss) {
        this.itemName = ss
      }
      Wo(ss) {
        this.waiting.push(...ss.mailLetters), this.vo()
      }
      vo() {
        const ss = this.now();
        null !== this.playing && ss - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.bo(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(ss)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.bo(null)
      }
      start(ss) {
        const ws = this.waiting.slice(0, 3);
        this.token++;
        const Gs = {
          token: this.token,
          letters: ws.map((ss => this.toView(ss))),
          more: this.waiting.length - ws.length,
          durationMs: 4500 + 700 * ws.length
        };
        this.waiting = [], this.playing = {
          view: Gs,
          startedAt: ss
        }, this.bo(Gs), this.onStarted(Gs)
      }
      toView(ss) {
        return {
          coins: ss.mailCoins,
          items: ss.mailItems.map((ss => {
            var ws;
            return {
              itemName: ss.mailItemName,
              amount: ss.mailItemAmount,
              label: null !== (ws = ss.mailItemLabel) && void 0 !== ws ? ws : this.itemName(ss.mailItemName)
            }
          })),
          reasonKey: ss.mailReasonKey,
          reasonParams: ss.mailReasonParams
        }
      }
    }
    const HG = "skyblockQuestGraphView",
      TG = "skyblockDevQuestJump";

    function hG(ss) {
      if (0 === ss.length) return "";
      const ws = [`M ${ss[0].x} ${ss[0].y}`];
      for (let us = 1; us < ss.length - 1; us++) {
        const Gs = ss[us + 1];
        ws.push(`Q ${ss[us].x} ${ss[us].y} ${(ss[us].x+Gs.x)/2} ${(ss[us].y+Gs.y)/2}`)
      }
      const Gs = ss[ss.length - 1];
      return ws.push(`L ${Gs.x} ${Gs.y}`), ws.join(" ")
    }

    function SG(ss, ws) {
      return ss < ws ? `${ss}|${ws}` : `${ws}|${ss}`
    }
    class tG extends os {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Ks = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(ss, Gs, us), this.translate = ws, this.requestJump = ns, this.requestArrive = cs, this.storage = Es, this.now = Ks, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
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
      Wo(ss) {
        if (!this.SP)
          if ("graph" !== ss.kind) {
            if ("jumping" === ss.kind) {
              const ws = {
                questId: ss.graphQuestId,
                variation: ss.graphVariation,
                completes: ss.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(TG, ws)
            }
          } else {
            const ws = ++this.graphCount;
            Gs.e(144).then((() => Gs(8669))).then((Gs => {
              let {
                default: us
              } = Gs;
              this.SP || ws !== this.graphCount || (this.layout = function(ss, ws, Gs) {
                var us, ns;
                const cs = new ss.graphlib.Graph;
                cs.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), cs.setDefaultEdgeLabel((() => ({})));
                const Es = new Set;
                for (const Zs of ws) Es.add(Zs.graphQuestId), cs.setNode(Zs.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Ks = Gs.filter((ss => Es.has(ss.graphFromId) && Es.has(ss.graphToId) && ss.graphFromId !== ss.graphToId)),
                  bs = new Map;
                for (const Zs of [...Ks].sort(((ss, ws) => Number("awaits" === ss.graphEdgeKind) - Number("awaits" === ws.graphEdgeKind)))) {
                  const ss = SG(Zs.graphFromId, Zs.graphToId);
                  bs.has(ss) || (bs.set(ss, Zs), cs.setEdge(Zs.graphFromId, Zs.graphToId))
                }
                ss.layout(cs);
                const os = cs.graph();
                return {
                  width: Math.ceil(null !== (us = os.width) && void 0 !== us ? us : 0),
                  height: Math.ceil(null !== (ns = os.height) && void 0 !== ns ? ns : 0),
                  nodes: ws.map((ss => {
                    var ws, Gs;
                    const us = cs.node(ss.graphQuestId);
                    return {
                      node: ss,
                      left: (null !== (ws = us.x) && void 0 !== ws ? ws : 0) - 95,
                      top: (null !== (Gs = us.y) && void 0 !== Gs ? Gs : 0) - 26
                    }
                  })),
                  edges: Ks.map((ss => {
                    var ws;
                    const Gs = bs.get(SG(ss.graphFromId, ss.graphToId)),
                      us = null !== (ws = cs.edge(Gs.graphFromId, Gs.graphToId).points) && void 0 !== ws ? ws : [];
                    return {
                      edge: ss,
                      key: `${ss.graphFromId}|${ss.graphToId}|${ss.graphEdgeKind}`,
                      path: hG(Gs.graphFromId === ss.graphFromId ? us : [...us].reverse())
                    }
                  })),
                  plans: new Map(ws.map((ss => [ss.graphQuestId, new Set([ss.graphQuestId, ...ss.graphPlanIds])])))
                }
              }(us, ss.graphNodes, ss.graphEdges), this.show())
            })).catch((ss => {
              console.error("The quest graph could not be laid out", ss)
            }))
          }
      }
      resumeJump(ss) {
        const ws = this.storage.getItem(TG);
        this.storage.removeItem(TG), null === ws || ws.variation !== ss || this.now() - ws.departedAt > 6e4 || this.requestArrive(ws.questId, ws.completes)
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
        var ss, ws;
        return null !== (ss = null === this.hoveredId || null === (ws = this.layout) || void 0 === ws ? void 0 : ws.plans.get(this.hoveredId)) && void 0 !== ss ? ss : new Set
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
        const ws = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: ss.width,
          height: ss.height,
          nodes: ss.nodes.map((ss => {
            let {
              node: Gs,
              left: us,
              top: ns
            } = ss;
            return {
              id: Gs.graphQuestId,
              name: this.translate(Gs.graphNameKey),
              detail: null === Gs.graphGiverName ? Gs.graphZoneId : `${Gs.graphGiverName} \xb7 ${Gs.graphZoneId}`,
              state: Gs.graphState,
              left: us,
              top: ns,
              inPlan: ws.has(Gs.graphQuestId),
              hovered: Gs.graphQuestId === this.hoveredId
            }
          })),
          edges: ss.edges.map((ss => {
            let {
              edge: Gs,
              key: us,
              path: ns
            } = ss;
            return {
              key: us,
              kind: Gs.graphEdgeKind,
              path: ns,
              inPlan: ws.has(Gs.graphFromId) && ws.has(Gs.graphToId)
            }
          })),
          planning: ws.size > 0
        }
      }
    }
    var RG = Gs(41049);
    const WG = 250,
      VG = 2150,
      LG = -2.8,
      pG = 2.2,
      vG = -27,
      YG = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      aG = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      fG = Math.round(50 + 1e3 * (aG.delay + aG.period / 2)),
      NG = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      XG = Array.from({
        length: 26
      }, ((ss, ws) => {
        const Gs = 2.39996 * ws,
          us = .5 + .618034 * ws % 1 * .23,
          ns = ws % 3 !== 2;
        return {
          rune: ns ? NG[7 * ws % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Gs)*us).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Gs)*us).toFixed(3)})`,
            "--spin": 40 * (ws % 5 - 2) + "deg",
            "--size": (ns ? 1 + ws % 4 * .2 : .3 + ws % 2 * .15) + "rem",
            "--duration": `${(1.8+7*ws%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*ws%3).toFixed(2)}s`
          }
        }
      }));

    function AG(ss, ws) {
      return Array.from({
        length: 30 + 3 * ss + (ws ? 10 : 0)
      }, ((ss, ws) => {
        const Gs = ws < 4,
          us = Gs ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          ns = Gs ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          cs = Gs ? 2.2 : .6 + Math.random(),
          Es = Gs ? .3 : Math.random() < .5 ? .16 : .24,
          Ks = Gs ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": us,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${ns.toFixed(2)}rem`,
          "--length": `${cs.toFixed(2)}rem`,
          "--width": `${Es}rem`,
          "--duration": `${Math.round(Ks)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function dG(ss) {
      let {
        zeta: ws,
        period: Gs
      } = ss;
      const us = 2 * Math.PI / Gs;
      return {
        w: us,
        decay: ws * us / Math.sqrt(1 - ws * ws)
      }
    }
    let iG = !1;

    function su() {
      if (iG) return;
      iG = !0;
      const ss = document.createElement("style");
      ss.textContent = function() {
        const ss = dG(YG),
          ws = dG(aG),
          Gs = ws => Math.exp(-ss.decay * ws) * Math.sin(ss.w * ws),
          us = Gs(Math.atan(ss.w / ss.decay) / ss.w),
          ns = .25,
          cs = 2.15,
          Es = Math.round(215),
          Ks = [];
        for (let bs = 0; bs <= Es; bs++) {
          const ss = bs / Es * cs;
          let os = Math.sin(Math.min(ss, ns) / ns * Math.PI / 2) ** 2,
            Zs = 0,
            Us = 1,
            Ps = 1 - .2 * os,
            xs = 1;
          if (ss >= ns) {
            const Es = ss - ns,
              Ks = Math.max(0, Es - .05);
            os = Math.exp(-Ks / .05), Zs = Gs(Ks + YG.lead * (1 - Math.exp(-Ks / YG.rush))) / us;
            const bs = Ks - aG.delay,
              qs = bs <= 0 ? 0 : 1 - Math.exp(-ws.decay * bs) * (Math.cos(ws.w * bs) + ws.decay / ws.w * Math.sin(ws.w * bs)),
              ks = Math.max(0, (ss - 1.77) / (cs - 1.77));
            Us = (1 + (aG.to - 1) * qs) * (1 + .08 * ks), Ps = 1.1 + 1.5 * Math.exp(-Es / .07) + .3 * Math.exp(-(((1e3 * Es - fG) / 100) ** 2)) + .8 * ks, xs = 1 - ks ** 1.5
          }
          const qs = .15 * os + LG * Zs,
            ks = -.1 * os + pG * Zs,
            Qs = 3 * os + vG * Zs;
          Ks.push(`${(bs/Es*100).toFixed(3)}% { opacity: ${xs.toFixed(3)}; transform: translate(${qs.toFixed(3)}rem, ${ks.toFixed(3)}rem) rotate(${Qs.toFixed(2)}deg) scale(${Us.toFixed(3)}); filter: brightness(${Ps.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Ks.join(" ")} }`
      }(), document.head.append(ss)
    }
    const wu = "skyblockForgeView",
      Gu = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class uu extends os {
      constructor(ss, ws, Gs, ns, cs) {
        super(ss, Gs, ns), this.translate = ws, this.requestForge = cs, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (ss, ws) => {
          var Gs, us;
          null !== this.forging || (null !== (Gs = this.owned[(0, RG.p)(ws, ss)]) && void 0 !== Gs ? Gs : 0) <= 0 || (this.selected[ss] = this.selected[ss] === ws ? null : ws, this.status = null, null === (us = this.onPartSelected) || void 0 === us || us.call(this), this.emit())
        }, this.forge = ss => {
          var ws, Gs;
          const ns = this.selectedParts();
          if (null === ns || this.awaitingReply || null !== this.forging || !this.open) return;
          const cs = (0, RG.n)(ns);
          if (null === cs || cs.coalCost > this.coal) return;
          const Es = this.preview(cs),
            Ks = null !== (ws = null === (Gs = this.onForgeStarted) || void 0 === Gs ? void 0 : Gs.call(this, Es.tier, Es.named, ss)) && void 0 !== ws ? ws : () => {};
          if (this.dropArrival(), ss) {
            const ss = {
              id: ++this.forgeId,
              preview: Es,
              timers: [],
              stopSounds: Ks,
              landed: !1,
              reply: null
            };
            ss.timers.push(setTimeout((() => {
              ss.landed = !0, null !== ss.reply && (this.apply(ss.reply), ss.reply = null, this.emit())
            }), WG), setTimeout((() => {
              this.finishForge(ss)
            }), VG)), this.forging = ss
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), us.b), this.emit(), this.requestForge(ns)
        }, this.snapshot = this.buildSnapshot()
      }
      Wo(ss) {
        var ws;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.forgeMessageKind) return this.dropForge(), this.apply(ss), this.status = null, this.show(), void(null === (ws = this.onOpened) || void 0 === ws || ws.call(this));
        const Gs = this.forging;
        if (null !== Gs && null !== ss.forgeRefusalKey) this.dropForge();
        else if (null !== Gs && !Gs.landed) return void(Gs.reply = ss);
        this.apply(ss), this.emit()
      }
      apply(ss) {
        if (this.owned = ss.forgeOwnedParts, this.coal = ss.forgeCoalOwned, this.keepSelectionOwned("open" === ss.forgeMessageKind), null !== ss.forgeForgedSwordId) {
          var ws;
          const Gs = (0, RG.n)(ss.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.displayName) && void 0 !== ws ? ws : ""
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
        var ws;
        this.forging = null;
        const Gs = this.selectedParts(),
          us = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: ss.id,
          sameSword: null !== Gs && (null === (ws = (0, RG.n)(Gs)) || void 0 === ws ? void 0 : ws.displayName) === ss.preview.name,
          timer: us
        }, this.emit()
      }
      dropForge() {
        const ss = this.forging;
        if (null !== ss) {
          this.forging = null;
          for (const ws of ss.timers) clearTimeout(ws);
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
        var ss, ws, Gs;
        const us = this.selectedParts(),
          ns = null === us ? null : (0, RG.n)(us),
          cs = null !== (ss = null === (ws = this.forging) || void 0 === ws ? void 0 : ws.preview) && void 0 !== ss ? ss : null === ns ? null : this.preview(ns);
        return {
          enabled: this.received,
          open: this.open,
          slots: RG.m.map((ss => ({
            kind: ss,
            label: this.translate(Gu[ss]),
            parts: this.partsFor(ss)
          }))),
          coalOwned: this.coal,
          preview: cs,
          unformedSword: RG.i[null !== (Gs = this.selected.Blade) && void 0 !== Gs ? Gs : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((ss => ss > 0)),
          canForge: null !== cs && !cs.coalShort && !this.awaitingReply && null === this.forging,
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
        const ws = [];
        for (const us of RG.g) {
          var Gs;
          const ns = (0, RG.p)(us, ss),
            cs = null !== (Gs = this.owned[ns]) && void 0 !== Gs ? Gs : 0;
          cs > 0 && ws.push({
            material: us,
            itemName: ns,
            owned: cs,
            selected: this.selected[ss] === us,
            placeholder: !1
          })
        }
        if (0 === ws.length) {
          const Gs = RG.g[0];
          ws.push({
            material: Gs,
            itemName: (0, RG.p)(Gs, ss),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return ws
      }
      stats(ss) {
        const ws = [{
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
        return ss.reachBonus > 0 && ws.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${ss.reachBonus.toFixed(1)}`,
          better: !0
        }), ss.damageReduction > 0 && ws.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*ss.damageReduction)}%`,
          better: !0
        }), ws
      }
      selectedParts() {
        const {
          Blade: ss,
          Guard: ws,
          Handle: Gs
        } = this.selected;
        return null === ss || null === ws || null === Gs ? null : {
          blade: ss,
          guard: ws,
          handle: Gs
        }
      }
      keepSelectionOwned(ss) {
        for (const Gs of RG.m) {
          var ws;
          const us = this.selected[Gs];
          if (null !== us && (null !== (ws = this.owned[(0, RG.p)(us, Gs)]) && void 0 !== ws ? ws : 0) > 0) continue;
          if (!ss) {
            this.selected[Gs] = null;
            continue
          }
          const ns = [...RG.g].reverse().find((ss => {
            var ws;
            return (null !== (ws = this.owned[(0, RG.p)(ss, Gs)]) && void 0 !== ws ? ws : 0) > 0
          }));
          this.selected[Gs] = null !== ns && void 0 !== ns ? ns : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const nu = "skyblockSmugglerView",
      cu = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class Eu extends os {
      constructor(ss, ws, Gs, ns, cs) {
        super(ss, Gs, ns), this.translate = ws, this.requestBuy = cs, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = ss => ss, this.onBought = null, this.buy = ss => {
          const ws = this.deals[ss];
          void 0 !== ws && !this.awaitingReply && this.open && !this.soldOut.has(ss) && this.canAfford(ws) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), us.b), this.emit(), this.requestBuy(this.day, ss))
        }, this.snapshot = this.buildSnapshot()
      }
      Wo(ss) {
        if (this.received = !0, this.day = ss.smugglerDay, this.deals = ss.smugglerDeals, this.rivets = ss.smugglerRivetsOwned, this.crests = ss.smugglerCrestsOwned, this.soldOut = new Set(ss.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + ss.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = ss.smugglerBoughtSlot, null !== ss.smugglerBoughtSlot) {
          var ws, Gs;
          const us = this.deals[ss.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === us ? "" : this.dealName(us),
              amount: String(null !== (ws = null === us || void 0 === us ? void 0 : us.smugglerDealAmount) && void 0 !== ws ? ws : 0)
            }
          }, this.boughtCount++, null === (Gs = this.onBought) || void 0 === Gs || Gs.call(this)
        } else null !== ss.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: ss.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(ss, ws, Gs) {
        this.translate = ss, void 0 !== Gs && (this.itemName = Gs), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(ss) {
        if (null !== ss.smugglerDealUniqueName) return ss.smugglerDealUniqueName;
        const ws = cu[ss.smugglerDealItem];
        return void 0 === ws ? this.itemName(ss.smugglerDealItem) : this.translate(ws)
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
          deals: this.deals.map(((ss, ws) => ({
            slot: ws,
            itemName: ss.smugglerDealItem,
            displayName: this.dealName(ss),
            enchantmentTier: ss.smugglerDealEnchantmentTier,
            amount: ss.smugglerDealAmount,
            rivets: ss.smugglerDealRivets,
            crests: ss.smugglerDealCrests,
            soldOut: this.soldOut.has(ws),
            justBought: this.boughtSlot === ws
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
    const Ju = "skyblockPassageView",
      Ku = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function ju(ss, ws) {
      return ss(Ku[ws])
    }

    function bu(ss, ws, Gs, us) {
      const ns = Math.ceil((Gs - us) / 864e5),
        cs = ju(ss, ws);
      return ns > 1 ? ss("skyblockGame:passageNextDays", {
        phase: cs,
        days: String(ns)
      }) : ss("skyblockGame:passageNextSoon", {
        phase: cs
      })
    }
    class ou extends os {
      constructor(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ss, Gs, us), this.translate = ws, this.now = ns, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = ss => ss, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      Wo(ss) {
        this.message = ss, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(ss, ws, Gs) {
        this.translate = ss, void 0 !== Gs && (this.itemName = Gs), this.emit()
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
          phaseName: ju(this.translate, ss.passagePhase),
          visitors: ss.passageVisitors.map((ss => this.describe(ss))),
          resting: this.describe(ss.passageResting),
          nextPhase: ss.passageNextPhase,
          next: bu(this.translate, ss.passageNextPhase, ss.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const Zu = "skyblockKeepersChairView";
    class Uu extends os {
      constructor(ss, ws, Gs, ns, cs) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(ss, Gs, ns), this.translate = ws, this.requestAim = cs, this.now = Es, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = ss => ss, this.aim = ss => {
          !this.awaitingReply && this.open && this.atChair && ss !== this.favoured && (null === ss || this.islands.some((ws => ws.keepersChairIslandId === ss && ws.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), us.b), this.emit(), this.requestAim(ss))
        }, this.snapshot = this.buildSnapshot()
      }
      Wo(ss) {
        var ws, Gs;
        this.received = !0;
        const us = this.favoured,
          ns = this.atChair;
        var cs;
        return this.islands = ss.keepersChairIslands, this.favoured = ss.keepersChairFavoured, this.passage = null !== (ws = ss.keepersChairPassage) && void 0 !== ws ? ws : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Gs = ss.keepersChairAtChair) || void 0 === Gs || Gs, "place" === ss.keepersChairMessageKind ? (!ns && this.atChair && "refused" === (null === (cs = this.status) || void 0 === cs ? void 0 : cs.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === ss.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== ss.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: ss.keepersChairRefusalKey,
          island: null
        } : this.favoured !== us && (this.status = null === this.favoured ? {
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
      setTranslator(ss, ws, Gs) {
        this.translate = ss, void 0 !== Gs && (this.itemName = Gs), this.emit()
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
        const ws = this.islands.find((ws => ws.keepersChairIslandId === ss));
        return void 0 === ws ? ss : this.translate(ws.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const ss = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          ws = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((ss => {
            const ws = ss.keepersChairFeaturedFish;
            return {
              id: ss.keepersChairIslandId,
              name: this.translate(ss.keepersChairIslandNameKey),
              relit: ss.keepersChairIslandRelit,
              featuredFish: null === ws ? null : {
                itemName: ws,
                displayName: this.itemName(ws)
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
          almanac: null === ws ? null : {
            phase: ws.keepersChairPassagePhase,
            phaseName: ju(this.translate, ws.keepersChairPassagePhase),
            nextPhase: ws.keepersChairPassageNextPhase,
            next: bu(this.translate, ws.keepersChairPassageNextPhase, ws.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const Pu = "skyblockReachLogView",
      xu = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      qu = "Caught Fish",
      ku = [1, 2, 4];

    function Qu(ss, ws) {
      return ss.map((ss => ({
        ...ss,
        reachLogPageFish: ss.reachLogPageFish.map((ss => ({
          ...ss,
          reachLogFishFresh: ws(ss)
        })))
      })))
    }
    class Mu extends os {
      constructor(ss, ws, Gs, ns, cs) {
        super(ss, Gs, ns), this.translate = ws, this.requestOpen = cs, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = ss => ss, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), us.b), this.emit(), this.requestOpen()))
        }, this.selectPage = ss => {
          this.pages.some((ws => ws.reachLogIslandId === ss)) && (this.selected = ss, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      Wo(ss) {
        if (this.received = !0, "status" === ss.reachLogMessageKind) return !0 === ss.reachLogNews && this.markNews(), this.serverFresh = ss.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const ws = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== ss.reachLogMessageKind)
          if (this.pageViews = null, this.pages = Qu(ss.reachLogPages, (ss => ss.reachLogFishFresh || this.heldFresh.has(ss.reachLogFishItem))), this.letGoShown = ss.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, ws) this.showPages();
          else {
            for (const ss of this.pages)
              for (const ws of ss.reachLogPageFish) ws.reachLogFishFresh && this.heldFresh.add(ws.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(ss, ws, Gs) {
        this.translate = ss, this.pageViews = null, void 0 !== Gs && (this.itemName = Gs), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = Qu(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var ss, ws, Gs, us;
        const ns = this.pages.find((ss => ss.reachLogPageFish.some((ss => ss.reachLogFishFresh))));
        if (void 0 !== ns) return ns.reachLogIslandId;
        if (null !== this.selected && this.pages.some((ss => ss.reachLogIslandId === this.selected))) return this.selected;
        return null !== (ss = null !== (ws = null === (Gs = this.pages.filter((ss => ss.reachLogIslandAwake)).at(-1)) || void 0 === Gs ? void 0 : Gs.reachLogIslandId) && void 0 !== ws ? ws : null === (us = this.pages[0]) || void 0 === us ? void 0 : us.reachLogIslandId) && void 0 !== ss ? ss : null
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
          var ws;
          return {
            id: ss.reachLogIslandId,
            name: this.translate(ss.reachLogIslandNameKey),
            awake: ss.reachLogIslandAwake,
            gold: ss.reachLogPageGold,
            caught: ss.reachLogPageFish.filter((ss => ss.reachLogFishCaught && !ss.reachLogFishVisitor)).length,
            total: ss.reachLogPageFish.filter((ss => !ss.reachLogFishVisitor)).length,
            fish: ss.reachLogPageFish.map((ss => {
              const ws = ss.reachLogFishBestKg;
              return {
                itemName: ss.reachLogFishItem,
                name: ss.reachLogFishCaught ? this.itemName(ss.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: ss.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / ss.reachLogFishChance))
                }),
                best: ss.reachLogFishCaught ? null === ws ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: ws.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: ss.reachLogFishMarks,
                ribbons: ku.map((ws => 0 !== (ss.reachLogFishRibbons & ws))),
                glimmer: 0 !== (8 & ss.reachLogFishRibbons),
                halo: 0 !== (32 & ss.reachLogFishRibbons),
                fresh: ss.reachLogFishFresh,
                visitor: ss.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (ws = ss.reachLogPageReturner) && void 0 !== ws ? ws : null)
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
    const lu = "skyblockLampLightView";
    class Cu {
      constructor(ss, ws, Gs) {
        this.bo = ss, this.translate = ws, this.requestCommand = Gs, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.SP = !1, this.getSnapshot = () => this.snapshot, this.setRelease = ss => {
          ss ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = ss => {
          this.send("buy", ss)
        }, this.socket = ss => {
          this.send("socket", null !== ss && void 0 !== ss ? ss : hs)
        }, this.wearTint = ss => {
          this.send("tint", null !== ss && void 0 !== ss ? ss : hs)
        }, this.setSituation = ss => {
          this.situation = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Wo(ss) {
        if (this.message = ss, null !== ss.lampLightShop && (this.shop = ss.lampLightShop), "open" === ss.lampLightKind && (this.refusalKey = null), "reply" === ss.lampLightKind) {
          var ws, Gs;
          const cs = ss.lampLightReplyTag,
            Es = null !== cs && cs === (null === (ws = this.pendingOff) || void 0 === ws ? void 0 : ws.tag);
          var us, ns;
          if (Es ? this.settleOff() : null !== cs && cs === (null === (Gs = this.pending) || void 0 === Gs ? void 0 : Gs.tag) && this.settleReply(), this.refusalKey = ss.lampLightRefusalKey, null !== ss.lampLightBought && !Es) this.sparkle = {
            id: ss.lampLightBought,
            count: (null !== (us = null === (ns = this.sparkle) || void 0 === ns ? void 0 : ns.count) && void 0 !== us ? us : 0) + 1
          }
        }
        ss.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === ss.lampLightKind && (this.lastGained = ss.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(ss) {
        ss !== this.atChair && (this.atChair = ss, ss && (this.refusalKey = null), this.emit())
      }
      setTranslator(ss, ws) {
        this.translate = ss, this.locale = null !== ws && void 0 !== ws ? ws : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.SP = !0
      }
      send(ss, ws) {
        var Gs;
        null === this.pending && "ready" === (null === (Gs = this.message) || void 0 === Gs ? void 0 : Gs.lampLightStatus) && this.atChair && (this.pending = this.request(ss, ws, (() => {
          this.pending = null
        })), this.emit())
      }
      request(ss, ws, Gs) {
        const ns = ++this.lastTag,
          cs = setTimeout((() => {
            Gs(), this.emit()
          }), us.b);
        return this.requestCommand({
          lampLightVerb: ss,
          lampLightChoice: ws,
          lampLightCommandTag: ns
        }), {
          tag: ns,
          timeout: cs
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.SP || (this.snapshot = this.buildSnapshot(), this.bo(this.snapshot))
      }
      formatLight(ss) {
        return Math.floor(ss).toLocaleString(this.locale)
      }
      formatPercent(ss) {
        const ws = 100 * ss;
        return ws >= 10 ? Math.round(ws).toLocaleString(this.locale) : ws.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(ss, ws) {
        if ("bite" === ss) return this.translate("skyblockGame:lampLightBite", {
          seconds: (ws.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === ss) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(ws.lampLightRareChance)
        });
        if ("notice" === ss) return null === ws.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(ws.lampLightNoticeChance)
        });
        const Gs = "meter" === ss ? ws.lampLightMeterCatches : ws.lampLightBloomCatches;
        return null === Gs ? null : this.translate("meter" === ss ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Gs))
        })
      }
      oddsLines(ss, ws) {
        const Gs = (ss, ws) => {
            var Gs;
            return null !== (Gs = {
              bite: ws.lampLightBiteMs,
              rare: ws.lampLightRareChance,
              meter: ws.lampLightMeterCatches,
              bloom: ws.lampLightBloomCatches,
              notice: ws.lampLightNoticeChance
            } [ss]) && void 0 !== Gs ? Gs : 0
          },
          us = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          ns = [];
        for (const cs of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Es = this.formatOdds(cs, ss),
            Ks = this.formatOdds(cs, ws);
          if (null === Es || null === Ks || "bite" !== cs && "rare" !== cs && Es === Ks) continue;
          const bs = Gs(cs, ws) - Gs(cs, ss),
            os = us[cs] ? bs < 0 : bs > 0;
          ns.push({
            label: cs,
            before: Es,
            after: Ks,
            tone: Es === Ks ? "same" : os ? "better" : "worse"
          })
        }
        return ns
      }
      charmView(ss, ws, Gs) {
        const us = ss.lampLightCharmId.charAt(0).toUpperCase() + ss.lampLightCharmId.slice(1),
          ns = "bloom" === this.situation;
        return {
          id: ss.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${us}`),
          effect: this.translate(`skyblockGame:lampLightCharm${us}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(ss.lampLightCharmCost)
          }),
          owned: ss.lampLightCharmOwned,
          affordable: Gs >= ss.lampLightCharmCost,
          socketed: ws.lampLightSocketed === ss.lampLightCharmId,
          lines: this.oddsLines(ns ? ws.lampLightBareBloom : ws.lampLightBareOpen, ns ? ss.lampLightCharmBloom : ss.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var ss, ws, Gs, us;
        const ns = this.message,
          cs = "ready" === (null === ns || void 0 === ns ? void 0 : ns.lampLightStatus) ? this.shop : null,
          Es = null !== (ss = null === ns || void 0 === ns ? void 0 : ns.lampLightBalance) && void 0 !== ss ? ss : 0,
          Ks = this.atChair,
          bs = "loading" === (null === ns || void 0 === ns ? void 0 : ns.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === ns || void 0 === ns ? void 0 : ns.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          os = "ready" !== (null === ns || void 0 === ns ? void 0 : ns.lampLightStatus) || Ks ? null !== (ws = this.refusalKey) && void 0 !== ws ? ws : bs : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== ns && "locked" !== ns.lampLightStatus,
          status: null !== (Gs = null === ns || void 0 === ns ? void 0 : ns.lampLightStatus) && void 0 !== Gs ? Gs : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Es)
          }),
          releasing: null !== (us = null === ns || void 0 === ns ? void 0 : ns.lampLightReleasing) && void 0 !== us && us,
          gained: null === ns || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === ns || void 0 === ns ? void 0 : ns.lampLightStatus) && Ks && null === this.pending,
          situation: this.situation,
          shop: null === cs ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: cs.lampLightOddsRod,
              island: this.translate(cs.lampLightIslandNameKey)
            }),
            heldRod: null !== cs.lampLightHeldRod,
            charms: cs.lampLightCharms.map((ss => this.charmView(ss, cs, Es))),
            tints: cs.lampLightTints.map((ss => {
              const ws = ss.lampLightTintId,
                [Gs, us, ns] = ss.lampLightTintColour;
              return {
                id: ws,
                name: this.translate(`skyblockGame:lampLightTint${ws.charAt(0).toUpperCase()}${ws.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(ss.lampLightTintCost)
                }),
                owned: ss.lampLightTintOwned,
                affordable: Es >= ss.lampLightTintCost,
                wearing: cs.lampLightTint === ws,
                colour: `rgb(${Gs}, ${us}, ${ns})`
              }
            })),
            wearingIslandColours: null === cs.lampLightTint
          },
          notice: null === os ? null : this.translate(os),
          sparkle: this.sparkle
        }
      }
    }
    const mu = "skyblockMagmawardView";
    class gu {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.bo = ss, this.now = ws, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = ps.map((() => 0)), this.wornAt = ps.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      Wo(ss) {
        var ws, Gs;
        const us = ps.map(((ws, Gs) => !0 === ss.magmawardPiecesWorn[Gs]));
        if (!us.includes(!0)) return this.snapshot = null, void this.bo(null);
        const ns = this.now(),
          cs = this.snapshot;
        null === cs && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Es = ss.magmawardFuelCarried,
          Ks = !us.includes(!1);
        let bs = null !== (ws = null === cs || void 0 === cs ? void 0 : cs.pulse) && void 0 !== ws ? ws : null,
          os = null !== (Gs = null === cs || void 0 === cs ? void 0 : cs.flare) && void 0 !== Gs ? Gs : null;
        ss.magmawardFuelBurned ? (bs = "burn", os = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = ns, this.flareAt = ns) : null !== cs && Es > cs.fuel && (bs = "gain", this.pulseToken++, this.pulseAt = ns), Ks && null !== cs && !cs.fullSet && (os = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = ns, this.setLitAt = ns);
        const Zs = ps.map(((ss, ws) => (us[ws] && null !== cs && !cs.pieces[ws].worn && (this.wornTokens[ws]++, this.wornAt[ws] = ns), {
          itemName: ss,
          worn: us[ws],
          wornToken: this.wornTokens[ws],
          justWorn: us[ws] && this.isPlaying(this.wornAt[ws], ns)
        })));
        this.snapshot = {
          pieces: Zs,
          wornCount: us.filter(Boolean).length,
          fullSet: Ks,
          fuel: Es,
          fuelState: Es <= 0 ? "empty" : Es <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, ns) ? bs : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, ns) ? os : null,
          flareToken: this.flareToken,
          setLit: Ks && this.isPlaying(this.setLitAt, ns),
          setLitToken: this.setLitToken
        }, this.bo(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.bo(null)
      }
      isPlaying(ss, ws) {
        return ws - ss < 1200
      }
    }
    const ru = "skyblockGlowtideView";
    class Du {
      constructor(ss) {
        this.bo = ss, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = ss => {
          this.arrow = ss, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      Wo(ss) {
        this.bloom = ss.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.bo(null))
      }
      afterRender(ss, ws) {
        const Gs = this.bloom;
        if (null === Gs || null === ss) return;
        const us = Gs.glowtideBloomX - ss[0],
          ns = Gs.glowtideBloomZ - ss[2],
          cs = Math.hypot(us, ns),
          Es = this.snapshot,
          Ks = null !== Es && void 0 !== Es && Es.inRange ? 1 : 0,
          bs = cs <= 12.5 + Ks && ss[1] - Gs.glowtideBloomY <= 10 + Ks;
        !bs || null !== Es && void 0 !== Es && Es.inRange || this.inRangeToken++;
        const os = {
          colour: Gs.glowtideBloomColour,
          inRange: bs,
          oU: Math.round(cs),
          inRangeToken: this.inRangeToken
        };
        (null === Es || os.colour !== Es.colour || os.inRange !== Es.inRange || !bs && os.oU !== Es.oU) && (this.snapshot = os, this.bo(os));
        const Zs = Ps.b.computeShortestRotation(ws, (0, Ps.Jb)([us, 0, ns]));
        null === this.arrow || Math.abs(Zs - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Zs}rad)`, this.arrowTurn = Zs)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.bo(null)
      }
    }
    const yu = "skyblockGlowMeterView";
    class Fu {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.bo = ss, this.now = ws, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      Wo(ss) {
        const ws = this.now(),
          {
            glowMeterFill: Gs,
            glowMeterCapacity: us
          } = ss,
          ns = Gs >= us,
          cs = this.snapshot;
        null !== cs && (ns && !cs.full && (this.fullToken++, this.fullAt = ws), cs.full && !ns ? (this.burstToken++, this.burstAt = ws) : Gs > cs.fill && (this.gainToken++, this.gainAt = ws)), this.snapshot = {
          fill: Gs,
          capacity: us,
          ratio: Math.min(1, Math.max(0, Gs / us)),
          full: ns,
          rares: ss.glowMeterRares,
          ready: ns && this.isPlaying(this.fullAt, ws),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, ws),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, ws),
          gainToken: this.gainToken
        }, this.bo(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.bo(null)
      }
      isPlaying(ss, ws) {
        return ws - ss < 2e3
      }
    }
    const zu = "skyblockHushWaitView";
    class Ou {
      constructor(ss) {
        this.bo = ss, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      Wo(ss) {
        let {
          hushWaitMs: ws,
          hushWaitTotalMs: Gs,
          hushWaitLines: us
        } = ss;
        if (this.clearTimers(), this.token++, 0 === us.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (ws <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: us[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const ns = Math.max(null !== Gs && void 0 !== Gs ? Gs : ws, ws),
          cs = ns - ws,
          Es = ss => ns * ss / us.length,
          Ks = ss => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: ns,
              elapsedMs: cs,
              line: us[ss],
              lineIndex: ss
            })
          };
        let bs = 0;
        for (; bs + 1 < us.length && Es(bs + 1) <= cs;) bs++;
        Ks(bs);
        for (let os = bs + 1; os < us.length; os++) this.later(Es(os) - cs, (() => {
          Ks(os)
        }));
        this.later(ws, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(ss) {
        this.snapshot = ss, this.bo(ss)
      }
      later(ss, ws) {
        this.timers.push(setTimeout(ws, ss))
      }
      clearTimers() {
        for (const ss of this.timers) clearTimeout(ss);
        this.timers = []
      }
    }
    const Iu = "skyblockTideChartsView",
      eu = 36e5,
      Bu = 864e5;

    function Hu(ss, ws, Gs) {
      const [us, ns, cs, Es] = ss.tideChartArea, Ks = Math.floor(ws), bs = Math.floor(Gs);
      return Ks >= us && Ks <= cs && bs >= ns && bs <= Es
    }

    function Tu(ss, ws, Gs) {
      const [us, ns, cs, Es] = ss.tideChartWater;
      return function(ss, ws, Gs, us, ns, cs) {
        const Es = 4 - vs(Math.floor(ns) - (ss - Gs), Gs);
        return 5 * vs(Math.floor(cs) - (ws - us), us) + Es
      }(us, ns, cs, Es, ws, Gs)
    }

    function hu(ss, ws, Gs) {
      const us = ss.tideCharts;
      for (let ns = 0; ns < us.length; ns++)
        if (Hu(us[ns], ws, Gs)) return us[ns];
      return null
    }

    function Su(ss, ws, Gs) {
      const us = Math.max(0, ws - Gs);
      return us > Bu ? ss("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(us / Bu))
      }) : us > eu ? ss("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(us / eu))
      }) : ss("skyblockGame:tideChartsTurnSoon")
    }
    class tu extends os {
      constructor(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(ss, Gs, us), this.translate = ws, this.now = ns, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.IU = ss => {
          this.picked = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Wo(ss) {
        const ws = this.message;
        if (null !== ws)
          for (const us of ss.tideCharts) {
            var Gs;
            const ss = ws.tideCharts.find((ss => ss.tideChartIsland === us.tideChartIsland)),
              ns = us.tideChartLit & ~(null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.tideChartLit) && void 0 !== Gs ? Gs : 0);
            void 0 !== ss && 0 !== ns && (this.pulse = {
              island: us.tideChartIsland,
              cells: ns,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = ss, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(ss, ws) {
        var Gs;
        const us = null === this.message || Number.isNaN(ss) ? null : hu(this.message, ss, ws),
          ns = null !== (Gs = null === us || void 0 === us ? void 0 : us.tideChartIsland) && void 0 !== Gs ? Gs : null,
          cs = null === us ? -1 : function(ss, ws, Gs) {
            const [us, ns, cs, Es] = ss.tideChartWater;
            return function(ss, ws, Gs, us, ns, cs, Es) {
              return ((ns - ss) / (Gs + Es)) ** 2 + ((cs - ws) / (us + Es)) ** 2 <= 1
            }(us, ns, cs, Es, ws, Gs, 2) ? Tu(ss, ws, Gs) : -1
          }(us, ss, ws);
        return (ns !== this.hereIsland || cs !== this.hereCell) && (this.hereIsland = ns, this.hereCell = cs, null !== ns && (this.lastIsland = ns), !0)
      }
      afterRender(ss) {
        if (null === this.message) return;
        this.lastX = null === ss ? Number.NaN : ss[0], this.lastZ = null === ss ? Number.NaN : ss[2];
        const ws = this.locate(this.lastX, this.lastZ),
          Gs = this.expirePulses();
        (ws || Gs || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const ss = this.now();
        return !(!this.open || ss - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = ss, Su(this.translate, this.message.tideChartTurnsInMs, ss - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(ss, ws) {
        const Gs = null === this.message ? null : hu(this.message, ss, ws);
        if (null === Gs) return;
        const us = Tu(Gs, ss, ws);
        0 === (Gs.tideChartPreBlank & 1 << us) && (this.cast = {
          island: Gs.tideChartIsland,
          cell: us,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const ss = this.now();
        let ws = !1;
        return 0 !== this.pulse.cells && ss - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, ws = !0), null !== this.cast && ss - this.cast.atMs >= 1500 && (this.cast = null, ws = !0), ws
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
      findChart(ss, ws) {
        var Gs;
        return null !== (Gs = ss.tideCharts.find((ss => ss.tideChartIsland === ws))) && void 0 !== Gs ? Gs : null
      }
      describe(ss) {
        var ws, Gs, us;
        const ns = ss.tideChartIsland,
          cs = [];
        for (let xs = 0; xs < 25; xs++) {
          const ws = 1 << xs;
          0 !== (ss.tideChartLit & ws) ? cs.push("lit") : 0 !== (ss.tideChartClear & ws) ? cs.push("clear") : 0 !== (ss.tideChartPreBlank & ws) ? cs.push("shore") : cs.push("water")
        }
        const Es = function(ss) {
            let ws = 0;
            for (let Gs = ss >>> 0; 0 !== Gs; Gs &= Gs - 1) ws++;
            return ws
          }(ss.tideChartLit),
          Ks = ss.tideChartInkCount,
          bs = this.translate(ss.tideChartIslandNameKey),
          os = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Es),
            ink: String(Ks)
          }),
          Zs = null === ss.tideChartPictureNameKey ? null : this.translate(ss.tideChartPictureNameKey),
          Us = this.hereIsland === ns && -1 !== this.hereCell ? this.hereCell : null,
          Ps = [`${bs}: ${os}.`];
        if (null !== Zs && Ps.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Zs
          })), null !== Us) {
          const ss = Math.floor(Us / 5) + 1,
            ws = Us % 5 + 1;
          Ps.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(ss),
            column: String(ws)
          }))
        }
        return {
          island: ns,
          islandName: bs,
          cells: cs,
          hereCell: Us,
          lit: Es,
          ink: Ks,
          litText: os,
          pictureName: Zs,
          gridLabel: Ps.join(" "),
          pulseCells: this.pulse.island === ns ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (ws = this.cast) || void 0 === ws ? void 0 : ws.island) === ns ? this.cast.cell : null,
          castToken: null !== (Gs = null === (us = this.cast) || void 0 === us ? void 0 : us.token) && void 0 !== Gs ? Gs : 0
        }
      }
      buildSnapshot() {
        var ss, ws, Gs;
        const us = this.message;
        if (null === us || 0 === us.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const ns = this.findChart(us, this.hereIsland),
          cs = null !== (ss = null !== (ws = null !== (Gs = this.findChart(us, this.open ? this.picked : null)) && void 0 !== Gs ? Gs : ns) && void 0 !== ws ? ws : this.findChart(us, this.lastIsland)) && void 0 !== ss ? ss : us.tideCharts[0],
          Es = null === ns ? null : this.describe(ns);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Es,
          card: cs === ns ? Es : this.describe(cs),
          turnsText: Su(this.translate, us.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(us.tideChartBookCount)
          }),
          tabs: us.tideCharts.map((ss => ({
            island: ss.tideChartIsland,
            name: this.translate(ss.tideChartIslandNameKey),
            selected: ss.tideChartIsland === cs.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const Ru = "skyblockRegularsView",
      Wu = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      Vu = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function Lu(ss, ws) {
      return "given" === ss ? ws.given : "owed" === ss ? ws.owed : ws.goal
    }
    class pu extends os {
      constructor(ss, ws, Gs, us) {
        super(ss, Gs, us), this.translate = ws, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = ss => ss, this.openIsland = ss => {
          this.selected = ss, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = ss => {
          this.selected = ss, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      Wo(ss) {
        this.message = ss, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const ss = this.openedFromReachLog;
        return this.openedFromReachLog = !1, ss
      }
      setTranslator(ss, ws, Gs) {
        this.translate = ss, void 0 !== Gs && (this.itemName = Gs), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(ss, ws, Gs) {
        return {
          text: this.translate(Lu(ss, ws), Gs),
          given: "given" === ss
        }
      }
      describeRegular(ss, ws) {
        const Gs = this.translate,
          us = null !== ss.regularKg,
          ns = ss.regularMeetings,
          cs = us ? 0 === ns ? Gs("skyblockGame:regularsNotMet") : 1 === ns ? Gs("skyblockGame:regularsMeetingsOne") : Gs("skyblockGame:regularsMeetings", {
            count: ns
          }) : "";
        return {
          id: ss.regularId,
          name: Gs(ss.regularNameKey),
          line: Gs(ss.regularLineKey),
          itemName: ss.regularFishItem,
          fishName: this.itemName(ss.regularFishItem),
          tagged: us,
          size: null === ss.regularKg ? Gs("skyblockGame:regularsNotTagged") : Gs("skyblockGame:regularsSize", {
            kg: ss.regularKg.toFixed(1)
          }),
          meetings: cs,
          chance: Gs("skyblockGame:regularsChance", {
            count: ss.regularOneInCasts
          }),
          resting: ss.regularRestingToday,
          gifts: [{
            text: Gs("skyblockGame:regularsGiftFlare"),
            given: ns >= 3
          }, this.describeGift(ss.regularTintGift, Wu, {
            tint: Gs(ss.regularTintNameKey)
          })],
          history: [...ss.regularHistory].reverse().map((ss => {
            const us = ss.regularMeetingKg.toFixed(1),
              ns = ws - ss.regularMeetingDay;
            return ns <= 0 ? Gs("skyblockGame:regularsToday", {
              kg: us
            }) : Gs("skyblockGame:regularsDaysAgo", {
              days: ns,
              kg: us
            })
          }))
        }
      }
      describeIsland(ss, ws) {
        return {
          id: ss.regularsIslandId,
          name: this.translate(ss.regularsIslandNameKey),
          charm: this.describeGift(ss.regularsCharmGift, Vu, {
            charm: this.translate(ss.regularsCharmNameKey)
          }),
          regulars: ss.regularsList.map((ss => this.describeRegular(ss, ws)))
        }
      }
      buildSnapshot() {
        var ss, ws, Gs, us;
        const ns = this.message;
        if (null === ns) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const cs = ns.regularsIslands.map((ss => this.describeIsland(ss, ns.regularsToday))),
          Es = null !== (ss = null !== (ws = null === (Gs = cs.find((ss => ss.id === this.selected))) || void 0 === Gs ? void 0 : Gs.id) && void 0 !== ws ? ws : null === (us = cs[0]) || void 0 === us ? void 0 : us.id) && void 0 !== ss ? ss : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Es,
          islands: cs
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const vu = "skyblockHiddenWatersView";
    class Yu {
      constructor(ss) {
        this.bo = ss, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      Wo(ss) {
        this.snapshot = function(ss) {
          const [ws, Gs] = ss.hiddenWatersMapSize, us = (ss, us) => ({
            left: 1 - ss / ws,
            top: us / Gs
          }), ns = new Map;
          for (const [Es, Ks] of ss.hiddenWatersGlimpses) {
            var cs;
            const ss = null !== (cs = ns.get(Es)) && void 0 !== cs ? cs : [];
            ss.push(Ks), ns.set(Es, ss)
          }
          return {
            found: ss.hiddenWatersFound,
            total: ss.hiddenWatersTotal,
            aspect: Gs / ws,
            pins: ss.hiddenWatersPins.map((ss => {
              let [ws, Gs] = ss;
              return us(ws, Gs)
            })),
            islands: ss.hiddenWatersIslands.map((ss => {
              let [ns, cs, Es, Ks] = ss;
              const {
                left: bs,
                top: os
              } = us(Es + 1, cs);
              return {
                left: bs,
                top: os,
                width: (Es + 1 - ns) / ws,
                height: (Ks + 1 - cs) / Gs
              }
            })),
            glimpses: ns
          }
        }(ss), this.bo(this.snapshot)
      }
    }
    const au = "skyblockDialogueView";
    class fu extends os {
      constructor(ss, ws, Gs, us, ns) {
        super(ss, Gs, us), this.translate = ws, this.requestDialogue = ns, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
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
      Wo(ss) {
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
        const ws = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...ws,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Gs = this.selection;
        if ("quest" === Gs.kind) {
          const ss = this.scripts.find((ss => ss.dialogueQuestId === Gs.questId));
          return {
            ...ws,
            characters: [],
            questFocus: Gs.questId,
            conversations: ss ? [this.conversation(ss)] : []
          }
        }
        const us = [];
        for (let cs = this.scripts.length - 1; cs >= 0; cs--) {
          const ss = this.scripts[cs].dialogueLines;
          for (let ws = ss.length - 1; ws >= 0; ws--) us.includes(ss[ws].dialogueSpeakerId) || us.push(ss[ws].dialogueSpeakerId)
        }
        const ns = null !== Gs.npcId && us.includes(Gs.npcId) ? Gs.npcId : null !== (ss = us[0]) && void 0 !== ss ? ss : null;
        return {
          ...ws,
          characters: us.map((ss => {
            var ws, Gs;
            return {
              id: ss,
              styling: null !== (ws = null === (Gs = this.speakers.get(ss)) || void 0 === Gs ? void 0 : Gs.dialogueSpeakerStyling) && void 0 !== ws ? ws : ss,
              selected: ss === ns
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((ss => ss.dialogueLines.some((ss => ss.dialogueSpeakerId === ns)))).map((ss => this.conversation(ss))).reverse()
        }
      }
      conversation(ss) {
        let ws = null;
        return {
          questId: ss.dialogueQuestId,
          questName: this.translate(ss.dialogueQuestNameKey),
          completed: ss.dialogueQuestCompleted,
          lines: ss.dialogueLines.map(((ss, Gs) => {
            var us;
            const ns = ss.dialogueSpeakerId === ws || null === (us = this.speakers.get(ss.dialogueSpeakerId)) || void 0 === us ? void 0 : us.dialogueSpeakerStyling;
            return ws = ss.dialogueSpeakerId, {
              key: Gs,
              display: {
                line: {
                  translationKey: ss.dialogueLineKey,
                  params: this.params(ss.dialogueLineParams)
                },
                speakerName: ns,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(ss) {
        if (void 0 !== ss) return Object.fromEntries(Object.entries(ss).map((ss => {
          let [ws, Gs] = ss;
          return [ws, "string" === typeof Gs ? Gs : this.translate(Gs.translationKey)]
        })))
      }
    }
    var Nu = Gs(674),
      Xu = Gs(1454),
      Au = Gs(100);
    const du = "skyblockAutographsView";

    function iu(ss) {
      const ws = Nu.i[ss];
      return {
        label: ws.chatTag.map((ss => ss.str)).join(""),
        icon: ws.icon,
        colour: ws.mainRGB
      }
    }
    class sn extends os {
      constructor(ss) {
        let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = ws, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      Wo(ss) {
        this.signatures = ss.autographSignatures, ss.autographOpen ? this.show() : this.emit()
      }
      setTranslator(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = ws, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var ss;
        const ws = null !== (ss = this.signatures) && void 0 !== ss ? ss : [],
          Gs = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          us = [...ws].sort(((ss, ws) => Number(null !== ws.autographRank) - Number(null !== ss.autographRank) || ws.autographSignedAtMs - ss.autographSignedAtMs)).map((ss => ({
            key: `${ss.autographSignedAtMs}|${ss.autographSignerName}`,
            name: (0, Xu.c)(ss.autographSignerName, !Au.featureFlags.canSeeRealPlayerNames),
            rank: null === ss.autographRank ? null : iu(ss.autographRank),
            signedOn: Gs.format(ss.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: us,
          total: us.length,
          rankTotal: us.filter((ss => null !== ss.rank)).length
        }
      }
    }
    const wn = "skyblockHudView",
      Gn = () => {},
      un = {
        getItem: () => null,
        setItem: Gn,
        removeItem: Gn
      };
    class nn {
      constructor(ss) {
        let {
          translate: ws,
          translateWithIcons: Gs,
          setMenuOpen: us = Gn,
          dismissMenu: ns = () => {
            us(!1)
          },
          publishSkills: cs = Gn,
          publishQuests: Es = Gn,
          publishQuestNotification: Ks = Gn,
          publishDungeons: bs = Gn,
          publishCollections: os = Gn,
          publishMap: Zs = Gn,
          publishHud: Ps = Gn,
          publishPortalTransit: xs = Gn,
          publishDailyReward: qs = Gn,
          publishMailbox: ks = Gn,
          publishQuestGraph: Qs = Gn,
          publishForge: Ms = Gn,
          publishSmuggler: ls = Gn,
          publishKeepersChair: Cs = Gn,
          publishReachLog: ms = Gn,
          publishLampLight: gs = Gn,
          publishMagmaward: Ds = Gn,
          publishGlowtide: ys = Gn,
          publishGlowMeter: Fs = Gn,
          publishHushWait: zs = Gn,
          publishPassage: Os = Gn,
          publishTideCharts: Is = Gn,
          publishRegulars: es = Gn,
          publishHiddenWaters: Bs = Gn,
          publishDialogue: Hs = Gn,
          publishAutographs: Ts = Gn,
          isLoadingScreenUp: hs = () => !1,
          onDailyRewardCoinLanded: Ss = Gn,
          onDailyRewardStarted: ts = Gn,
          onDailyRewardFinished: Rs = Gn,
          onDailyRewardItemLanded: Ws = Gn,
          onMailboxStarted: Vs = Gn,
          journeyStorage: Ls = un,
          requestTracking: ps = Gn,
          requestTravel: vs = Gn,
          requestDungeonEnter: Ys = Gn,
          requestQuestJump: as = Gn,
          requestQuestArrive: fs = Gn,
          requestForge: Ns = Gn,
          requestSmuggle: Xs = Gn,
          requestKeepersChairAim: As = Gn,
          requestReachLogOpen: ds = Gn,
          requestLampLight: is = Gn,
          requestDialogue: sw = Gn
        } = ss;
        this.navigation = void 0, this.map = void 0, this.compass = new rs, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = ss => ss, this.close = () => {
          for (const ss of this.panels) ss.close()
        }, this.setMenuOpen = us, this.publishHud = Ps, this.portalTransit = new DG(xs, Ls), this.magmaward = new gu(Ds), this.glowtide = new Du(ys), this.glowMeter = new Fu(Fs), this.hushWait = new Ou(zs), this.dailyReward = new zG(qs, (() => hs() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (ss => {
          this.quests.setNotificationsHeld(ss)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Ss, ts, Rs, Ws);
        const ww = ss => {
          this.panels.some((ss => ss.isOpen())) || (ss ? ns() : this.setMenuOpen(!1))
        };
        this.skills = new aw(cs, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), ws, void 0, void 0, ww), this.quests = new dw(Es, ps, ws, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, ww, Ks), this.dungeons = new wG(bs, ws, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, ww, Ys), this.collections = new mG(os, ws, (() => {
          this.beforePanelOpen(this.collections)
        }), ww), this.map = new Us(Zs, vs, ws, (() => {
          this.beforePanelOpen(this.map)
        }), ww), this.questGraph = new tG(Qs, ws, (() => {
          this.beforePanelOpen(this.questGraph)
        }), ww, as, fs, Ls), this.forge = new uu(Ms, ws, (() => {
          this.beforePanelOpen(this.forge)
        }), ww, Ns), this.smuggler = new Eu(ls, ws, (() => {
          this.beforePanelOpen(this.smuggler)
        }), ww, Xs), this.lampLight = new Cu(gs, ws, is), this.keepersChair = new Uu(Cs, ws, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (ss => {
          this.lampLight.onChairClosed(), ww(ss)
        }), As), this.reachLog = new Mu(ms, ws, (() => {
          this.beforePanelOpen(this.reachLog)
        }), ww, ds), this.passage = new ou(Os, ws, (() => {
          this.beforePanelOpen(this.passage)
        }), ww), this.tideCharts = new tu(Is, ws, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), ww), this.regulars = new pu(es, ws, (() => {
          this.beforePanelOpen(this.regulars)
        }), (ss => {
          this.regulars.takeReturnToReachLog() && !ss && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), ww(ss)
        })), this.hiddenWaters = new Yu(Bs), this.dialogue = new fu(Hs, ws, (() => {
          this.beforePanelOpen(this.dialogue)
        }), ww, sw), this.autographs = new sn(Ts, (() => {
          this.beforePanelOpen(this.autographs)
        }), ww), this.mailbox = new BG(ks, (() => hs() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), Vs), this.quests.translateWithIcons = null !== Gs && void 0 !== Gs ? Gs : null, this.skills.onLevelUp = ss => {
          this.quests.notify(ss)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new vw(this.map, this.quests, this.compass, ws)
      }
      getHudSnapshot() {
        const ss = this.hudSnapshot,
          ws = this.dailyReward.getHeldCoins();
        return null === ss || ws <= 0 || !("hudPurseCoins" in ss) ? ss : {
          ...ss,
          hudPurseCoins: Math.max(0, ss.hudPurseCoins - ws)
        }
      }
      receiveHud(ss) {
        this.hudSnapshot = ss, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(ss) {
        this.setMenuOpen(!0);
        const ws = ss === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = ss;
        for (const Gs of this.panels) Gs === ss || ws && Gs === this.reachLog || Gs.close();
        this.openingPanel = null
      }
      setTranslator(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ws => this.resolveItemName(ws, ss);
        this.quests.translateWithIcons = null !== Gs && void 0 !== Gs ? Gs : null, this.navigation.setTranslator(ss, ws), this.lampLight.setTranslator(ss, ws), this.mailbox.setItemName(us);
        for (const ns of this.panels) ns.setTranslator(ss, ws, us)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const ss of this.panels) ss.dispose()
      }
    }
    var cn = Gs(1294),
      En = Gs.n(cn),
      Jn = Gs(22),
      Kn = Gs(40631),
      jn = Gs(5733),
      bn = Gs(2437),
      Zn = Gs(2277),
      Un = Gs(37389),
      Pn = Gs(1389),
      xn = Gs(1730),
      qn = Gs(1481);

    function kn(ss) {
      let {
        controller: ws,
        minimap: Gs,
        children: us
      } = ss;
      const ns = (0, xn.k)(wn, ws.getHudSnapshot()),
        [cs, Es] = (0, ys.useState)(ws.skills.getSnapshot().overallLevel);
      (0, xn.i)(Yw, (ss => {
        Es(ss.overallLevel)
      }));
      const Ks = (0, ys.useRef)(null);
      (0, xn.i)(FG, (ss => {
        ! function(ss, ws) {
          if (null === ss || "function" !== typeof ss.animate) return;
          const Gs = ws ? 1.35 : 1.15;
          ss.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Gs})`
          }, {
            transform: "scale(1)"
          }], {
            duration: ws ? 320 : 160,
            easing: "ease-out"
          }), ss.classList.toggle("Receiving", !ws), ws && (ss.classList.remove("Shine"), ss.offsetWidth, ss.classList.add("Shine"))
        }(Ks.current, ss)
      }));
      const {
        t: bs
      } = (0, Pn.B)(), {
        isTouchScreen: os
      } = (0, Jn.t)(["isTouchScreen"]), [Zs, Us] = (0, ys.useState)(null);
      return (0, jn.n)(Zs, ".SkyblockRightHud"), null !== ns || Gs ? (0, qn.jsx)(Kn.h, {
        placement: "topRight",
        children: (0, qn.jsxs)("div", {
          className: En()("SkyblockRightHud", {
            TouchScreen: os
          }),
          children: [Gs, null !== ns && (0, qn.jsxs)("div", {
            ref: Us,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in ns ? (0, qn.jsx)("div", {
              className: "SkyblockHudHelp",
              children: ns.hudHelpText
            }) : (0, qn.jsxs)(qn.Fragment, {
              children: [(0, qn.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, qn.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, qn.jsx)("strong", {
                    style: {
                      color: Ps.L.cyanUiText
                    },
                    children: bs(ns.hudZoneNameKey)
                  }), null !== cs && (0, qn.jsx)("span", {
                    style: {
                      color: Ps.L.goldUiText
                    },
                    children: bs("skyblockGame:level", {
                      level: (0, Un.e)(cs)
                    })
                  })]
                }), (0, qn.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Ks,
                  children: [(0, qn.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, qn.jsx)(bn.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, Un.e)(ns.hudPurseCoins)]
                })]
              }), ns.hudClockText.length > 0 && (0, qn.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, qn.jsx)(Zn.b, {
                  text: ns.hudClockText
                })
              })]
            }), us, "hudZoneNameKey" in ns && (0, qn.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var Qn = Gs(42581);

    function Mn(ss) {
      let {
        controller: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)();
      return (0, qn.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: ws.display.mountPlayer,
        title: Gs("skyblockGame:mapYouAreHere"),
        children: (0, qn.jsx)(Qn.d, {
          icon: "player"
        })
      })
    }
    const Cn = Gs(42586),
      mn = Object.fromEntries(Cn.keys().map((ss => [ss.replace(/^\.\/(.*)\.png$/, "$1"), Cn(ss)])));

    function gn(ss, ws) {
      var Gs;
      return null !== (Gs = mn[ss]) && void 0 !== Gs ? Gs : mn[ws]
    }

    function rn(ss) {
      let {
        imageKey: ws,
        fallbackImageKey: Gs,
        geometryKey: us,
        alt: ns,
        className: cs
      } = ss;
      const [Es, Ks] = (0, ys.useState)((() => function(ss, ws) {
        return [{
          id: 0,
          imageKey: ss,
          geometryKey: ws,
          phase: "shown"
        }]
      }(ws, us))), bs = function(ss, ws, Gs) {
        const us = ss[ss.length - 1];
        if (us.imageKey === ws && us.geometryKey === Gs) return ss;
        const ns = {
          id: us.id + 1,
          imageKey: ws,
          geometryKey: Gs,
          phase: "entering"
        };
        return us.geometryKey === Gs ? [{
          ...us,
          phase: "leaving"
        }, ns] : [ns]
      }(Es, ws, us);
      return bs !== Es && Ks(bs), (0, qn.jsx)(qn.Fragment, {
        children: bs.map((ss => (0, qn.jsx)("img", {
          className: En()("SkyblockMapTerrainImage", cs, {
            Entering: "entering" === ss.phase,
            Leaving: "leaving" === ss.phase
          }),
          src: gn(ss.imageKey, Gs),
          alt: "leaving" === ss.phase ? "" : ns,
          onAnimationEnd: () => {
            Ks((ws => function(ss, ws) {
              return ss.flatMap((ss => ss.id !== ws ? [ss] : "leaving" === ss.phase ? [] : [{
                ...ss,
                phase: "shown"
              }]))
            }(ws, ss.id)))
          }
        }, ss.id)))
      })
    }
    var Dn = Gs(6336),
      yn = Gs(1733);

    function Fn(ss) {
      if ("Tab" !== ss.key) return;
      const ws = Array.from(ss.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Gs = ws.indexOf(document.activeElement);
      var us;
      if (ss.shiftKey && Gs <= 0) ss.preventDefault(), null === (us = ws.at(-1)) || void 0 === us || us.focus();
      else if (!ss.shiftKey && (-1 === Gs || Gs === ws.length - 1)) {
        var ns;
        ss.preventDefault(), null === (ns = ws[0]) || void 0 === ns || ns.focus()
      }
    }

    function zn() {
      const ss = (0, ys.useRef)(null);
      return (0, ys.useCallback)((ws => {
        var Gs;
        ws ? (ss.current = document.activeElement, ws.focus()) : null === (Gs = ss.current) || void 0 === Gs || Gs.focus()
      }), [])
    }

    function On(ss) {
      let {
        percent: ws,
        label: Gs,
        levelUpToken: us,
        colour: ns
      } = ss;
      return (0, qn.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Gs,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": ws,
        "aria-valuetext": Gs,
        children: [(0, qn.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${ws/100})`
          }
        }), null !== us && void 0 !== us && (0, qn.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": ns
          }
        }, us)]
      })
    }

    function In(ss) {
      let {
        mount: ws
      } = ss;
      return (0, qn.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: ws,
        hidden: !0,
        children: (0, qn.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, qn.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, qn.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function en(ss, ws, Gs, us) {
      (0, ys.useLayoutEffect)((() => {
        const ns = ss.current;
        if (!Gs || null === ws || void 0 === ws || !ws.local || !ns) return;
        const cs = Array.from(ns.querySelectorAll(".SkyblockMapNode")),
          Es = [...ws.points, ...ws.portals],
          Ks = () => {
            const ss = ns.clientWidth,
              Gs = ns.clientHeight,
              Ks = cs.map(((ns, cs) => {
                const Ks = Es[cs];
                return {
                  id: Ks.id,
                  portal: cs >= ws.points.length,
                  x: Ks.position[0] * ss / 100,
                  y: Ks.position[1] * Gs / 100,
                  width: ns.offsetWidth / us,
                  height: ns.offsetHeight / us
                }
              })),
              bs = new Map(Es.map(((ss, ws) => [ss.id, cs[ws]])));
            for (const ws of function(ss, ws, Gs) {
                const us = [],
                  ns = [...ss].sort(((ss, ws) => Number(ws.portal) - Number(ss.portal) || ss.id.localeCompare(ws.id)));
                for (const cs of ns) {
                  const ss = ss => Math.max(cs.width / 2, Math.min(ws - cs.width / 2, ss)),
                    ns = ss => Math.max(cs.height / 2, Math.min(Gs - cs.height / 2, ss)),
                    Es = [ss(cs.x)],
                    Ks = [ns(cs.y)];
                  for (const ws of us) Es.push(ss(ws.x - (ws.width + cs.width) / 2 - 4), ss(ws.x + (ws.width + cs.width) / 2 + 4)), Ks.push(ns(ws.y - (ws.height + cs.height) / 2 - 4), ns(ws.y + (ws.height + cs.height) / 2 + 4));
                  let bs = {
                      ...cs,
                      x: Es[0],
                      y: Ks[0]
                    },
                    os = 1 / 0,
                    Zs = 1 / 0;
                  for (const ws of new Set(Es))
                    for (const ss of new Set(Ks)) {
                      let Gs = 0;
                      for (const Es of us) Gs += Math.max(0, (cs.width + Es.width) / 2 + 4 - Math.abs(ws - Es.x)) * Math.max(0, (cs.height + Es.height) / 2 + 4 - Math.abs(ss - Es.y));
                      const ns = (ws - cs.x) ** 2 + (ss - cs.y) ** 2;
                      (Gs < os || Gs === os && ns < Zs) && (bs = {
                        ...cs,
                        x: ws,
                        y: ss
                      }, os = Gs, Zs = ns)
                    }
                  us.push(bs)
                }
                return us
              }(Ks, ss, Gs)) {
              const ss = bs.get(ws.id);
              ss.style.left = `${ws.x}px`, ss.style.top = `${ws.y}px`
            }
          };
        Ks();
        const bs = new ResizeObserver(Ks);
        bs.observe(ns);
        for (const ss of cs) bs.observe(ss);
        return () => {
          bs.disconnect()
        }
      }), [ss, ws, Gs, us])
    }
    var Bn = Gs(42664),
      Hn = Gs(42681);

    function Tn(ss) {
      var ws, Gs, us, ns;
      let {
        controller: cs,
        navigation: Es
      } = ss;
      const Ks = (0, xn.k)(Zs, cs.getSnapshot()),
        {
          t: bs
        } = (0, Pn.B)(),
        os = zn(),
        Us = Ks.presentation,
        Ps = (0, ys.useRef)(null),
        xs = (0, ys.useRef)(null),
        qs = Boolean(Ks.open && (null === Us || void 0 === Us ? void 0 : Us.local) && Us.background),
        ks = (0, Bn.e)(Ps, qs, `${Ks.open}|${Ks.tab}|${null===Us||void 0===Us||null===(ws=Us.background)||void 0===ws?void 0:ws.geometryKey}`, null !== (Gs = null === Us || void 0 === Us || null === (us = Us.background) || void 0 === us ? void 0 : us.ratio) && void 0 !== Gs ? Gs : 2);
      if (en(xs, Us, Ks.open, ks.view.zoom), !Us || !Ks.open) return null;
      const Qs = Us.local ? Us.background : null,
        Ms = {
          "--map-ratio": String(null !== (ns = null === Qs || void 0 === Qs ? void 0 : Qs.ratio) && void 0 !== ns ? ns : 2),
          backgroundColor: null === Qs || void 0 === Qs ? void 0 : Qs.colour
        },
        ls = {
          "--map-zoom": String(ks.view.zoom),
          transform: `translate(${100*ks.view.x}%, ${100*ks.view.y}%) scale(${ks.view.zoom})`
        };
      return (0, qn.jsx)(Dn.b, {
        show: Ks.open,
        close: cs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: os,
          onKeyDown: Fn,
          children: [(0, qn.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, qn.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, qn.jsx)("h2", {
                id: "skyblockMapTitle",
                children: bs("skyblockGame:map")
              }), Us.minimap && (0, qn.jsx)("p", {
                children: Us.minimap.caption
              })]
            }), (0, qn.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((ss => (0, qn.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": ss === Ks.tab ? "true" : void 0,
                className: En()({
                  Selected: ss === Ks.tab
                }),
                "aria-pressed": ss === Ks.tab,
                onClick: () => {
                  cs.selectTab(ss)
                },
                children: bs("local" === ss ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, ss)))
            }), (0, qn.jsx)(yn.n, {
              padIgnore: !0,
              onClick: cs.dismiss
            })]
          }), (0, qn.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, qn.jsxs)("div", {
              ref: Ps,
              className: En()("SkyblockMapCanvas", {
                Local: Us.local,
                Overview: !Us.local,
                Zoomed: ks.view.zoom > 1
              }),
              style: Ms,
              children: [(0, qn.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: qs ? ls : void 0,
                children: (0, qn.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: xs,
                  children: [Qs && (0, qn.jsx)(rn, {
                    className: "SkyblockMapTerrain",
                    imageKey: Qs.imageKey,
                    fallbackImageKey: Qs.fallbackImageKey,
                    geometryKey: Qs.geometryKey,
                    alt: Qs.label
                  }), Us.local && (0, qn.jsx)(In, {
                    mount: Es.display.mountMapSearchArea
                  }), !Us.local && (0, qn.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Us.connections.map((ss => (0, qn.jsx)("line", {
                      className: En()({
                        Explored: ss.explored
                      }),
                      x1: ss.start[0],
                      y1: ss.start[1],
                      x2: ss.end[0],
                      y2: ss.end[1]
                    }, ss.id)))
                  }), Us.points.map((ss => {
                    const ws = !Us.local && ss.thumbnail ? mn[ss.thumbnail] : void 0;
                    return (0, qn.jsxs)("div", {
                      className: En()("SkyblockMapNode", {
                        Current: ss.current
                      }),
                      style: {
                        left: `${ss.position[0]}%`,
                        top: `${ss.position[1]}%`
                      },
                      children: [(0, qn.jsxs)(yn.h, {
                        className: En()("SkyblockMapPin", {
                          Unknown: !ss.visited,
                          Current: ss.current
                        }),
                        disabled: Ks.pending,
                        onClick: () => {
                          cs.travel(ss.travelKind, ss.travelId)
                        },
                        children: [ws && (0, qn.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: ws,
                          alt: ""
                        }), !ws && (0, qn.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, qn.jsx)(Qn.d, {
                            icon: ss.icon
                          })
                        }), (0, qn.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: ss.name
                        })]
                      }), ss.current && (0, qn.jsx)("span", {
                        className: En()("SkyblockMapHereBadge", {
                          Above: ss.position[1] > 50
                        }),
                        children: bs("skyblockGame:mapYouAreHere")
                      })]
                    }, ss.id)
                  })), Us.portals.map((ss => (0, qn.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${ss.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${ss.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, qn.jsxs)(yn.h, {
                      className: "SkyblockMapPin",
                      disabled: Ks.pending,
                      onClick: () => {
                        cs.travel(ss.travelKind, ss.travelId)
                      },
                      children: [(0, qn.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: ss.colour
                        },
                        "aria-hidden": "true",
                        children: (0, qn.jsx)(Qn.d, {
                          icon: ss.icon
                        })
                      }), (0, qn.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: ss.name
                      })]
                    })
                  }, ss.id))), Us.local && (0, qn.jsx)(Mn, {
                    controller: Es
                  })]
                })
              }), qs && (0, qn.jsx)(Hn.b, {
                zoom: ks,
                zoomInLabel: bs("skyblockGame:mapZoomIn"),
                zoomOutLabel: bs("skyblockGame:mapZoomOut")
              }), (0, qn.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Ks.feedback
              })]
            })
          }), (0, qn.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Us.progress && (0, qn.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, qn.jsx)("span", {
                children: Us.progress
              }), (0, qn.jsx)(On, {
                percent: Us.percent,
                label: Us.progress
              })]
            }), Us.noLandmarks && (0, qn.jsx)("span", {
              children: bs("skyblockGame:mapNoLandmarks")
            }), Us.canTravel && (0, qn.jsx)("span", {
              className: "SkyblockMapHint",
              children: bs("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function hn(ss) {
      let {
        view: ws,
        controller: Gs,
        navigation: us
      } = ss;
      const {
        t: ns
      } = (0, Pn.B)(), {
        isTouchScreen: cs
      } = (0, Jn.t)(["isTouchScreen"]);
      return (0, qn.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": ns("skyblockGame:mapLocal"),
        children: [cs && (0, qn.jsx)(yn.h, {
          className: "SkyblockMinimapOpen",
          onClick: Gs.showLocal,
          children: ns("skyblockGame:map")
        }), (0, qn.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: ws.colour
          },
          children: [(0, qn.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: us.display.mountTerrain,
            style: {
              width: ws.width,
              height: ws.height
            },
            children: [(0, qn.jsx)(rn, {
              imageKey: ws.imageKey,
              fallbackImageKey: ws.fallbackImageKey,
              geometryKey: ws.geometryKey,
              alt: ws.label
            }), (0, qn.jsx)(In, {
              mount: us.display.mountMinimapSearchArea
            }), ws.markers.map((ss => (0, qn.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${ss.position[0]}%`,
                top: `${ss.position[1]}%`,
                color: ss.colour
              },
              title: ss.name,
              children: (0, qn.jsx)(Qn.d, {
                icon: ss.icon
              })
            }, ss.id)))]
          }), (0, qn.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: ns("skyblockGame:mapYouAreHere"),
            children: (0, qn.jsx)(Qn.d, {
              icon: "player"
            })
          })]
        }), (0, qn.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: ws.caption
        })]
      })
    }

    function Sn(ss) {
      let {
        controller: ws
      } = ss;
      return (0, qn.jsxs)("div", {
        className: "SkyblockCompass",
        ref: ws.display.mountCompass,
        children: [(0, qn.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, qn.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, qn.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function tn(ss) {
      let {
        controller: ws,
        surface: Gs
      } = ss;
      const {
        t: us
      } = (0, Pn.B)(), ns = (0, xn.k)(Yw, ws.getSnapshot()), cs = zn();
      return ns.enabled ? (0, qn.jsxs)(qn.Fragment, {
        children: ["hud" === Gs && (0, qn.jsx)(Kn.h, {
          placement: "statBars",
          children: ns.hud && (0, qn.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": ns.hud.colour
            },
            children: [(0, qn.jsx)(On, {
              percent: ns.hud.skill.percent,
              label: ns.hud.skill.xp,
              levelUpToken: ns.hud.levelUpToken,
              colour: ns.hud.colour
            }), (0, qn.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, qn.jsxs)("span", {
                children: [ns.hud.skill.label, " \xb7 ", ns.hud.skill.level]
              }), (0, qn.jsx)("span", {
                children: ns.hud.gain
              })]
            })]
          })
        }), "hud" === Gs && (0, qn.jsx)(Kn.h, {
          children: ns.hud && (0, qn.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, qn.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, qn.jsx)("strong", {
                children: ns.hud.skill.label
              }), (0, qn.jsx)("span", {
                children: ns.hud.gain
              })]
            }), (0, qn.jsx)(On, {
              percent: ns.hud.skill.percent,
              label: ns.hud.skill.xp,
              levelUpToken: ns.hud.levelUpToken,
              colour: ns.hud.colour
            }), (0, qn.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, qn.jsx)("span", {
                children: ns.hud.skill.level
              }), (0, qn.jsx)("span", {
                children: ns.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Gs && (0, qn.jsx)(Dn.b, {
          show: ns.open,
          close: ws.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, qn.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: cs,
            onKeyDown: Fn,
            children: [(0, qn.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, qn.jsxs)("div", {
                children: [(0, qn.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: us("skyblockGame:skills")
                }), (0, qn.jsx)("p", {
                  children: us("skyblockGame:skillsIntro")
                })]
              }), (0, qn.jsx)(yn.n, {
                padIgnore: !0,
                onClick: ws.dismiss
              })]
            }), (0, qn.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, qn.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: ns.skills.map((ss => (0, qn.jsxs)(yn.h, {
                  className: En()("SkyblockSkillCard", {
                    Selected: ss.selected
                  }),
                  ariaPressed: ss.selected,
                  onClick: () => {
                    ws.select(ss.id)
                  },
                  children: [(0, qn.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, qn.jsx)(bn.e, {
                      itemName: ss.icon,
                      amount: 0
                    })
                  }), (0, qn.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, qn.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, qn.jsx)("strong", {
                        children: ss.label
                      }), (0, qn.jsx)("span", {
                        children: ss.level
                      })]
                    }), (0, qn.jsx)(On, {
                      percent: ss.percent,
                      label: `${ss.label}: ${ss.xp}`
                    }), (0, qn.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: ss.xp
                    })]
                  })]
                }, ss.id)))
              }), ns.detail && (0, qn.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, qn.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, qn.jsx)(bn.e, {
                    itemName: ns.detail.icon,
                    amount: 0
                  })
                }), (0, qn.jsx)("h3", {
                  children: ns.detail.label
                }), (0, qn.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: ns.detail.level
                }), (0, qn.jsx)("p", {
                  children: ns.detail.description
                }), (0, qn.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, qn.jsx)("strong", {
                    children: us("skyblockGame:currentBenefit")
                  }), (0, qn.jsx)("span", {
                    children: ns.detail.benefit
                  })]
                }), (0, qn.jsx)(On, {
                  percent: ns.detail.percent,
                  label: ns.detail.xp
                }), (0, qn.jsx)("p", {
                  children: ns.detail.xp
                }), (0, qn.jsx)("h4", {
                  children: us("skyblockGame:earnXp")
                }), (0, qn.jsx)("ul", {
                  children: ns.detail.sources.map((ss => (0, qn.jsx)("li", {
                    children: ss
                  }, ss)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var Rn = Gs(1629),
      Wn = Gs(7115),
      Vn = Gs(405);

    function Ln(ss) {
      let {
        item: ws
      } = ss;
      return (0, qn.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, qn.jsx)(bn.e, {
          itemName: ws,
          amount: 0
        })
      })
    }

    function pn(ss) {
      let {
        name: ws,
        percent: Gs,
        progress: us
      } = ss;
      return (0, qn.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, qn.jsx)(On, {
          percent: Gs,
          label: `${(0,Vn.tb)(ws)}: ${us}`
        }), (0, qn.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: us
        })]
      })
    }

    function vn(ss) {
      let {
        subquests: ws,
        showDescriptions: Gs = !1
      } = ss;
      return (0, qn.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: ws.map((ss => {
          const ws = Gs && "completed" === ss.status,
            us = (0, qn.jsxs)("li", {
              className: En()("SkyblockQuestStep", ss.status, {
                JustFinished: ss.justFinished,
                JustUnlocked: ss.justUnlocked
              }),
              tabIndex: ws ? 0 : void 0,
              children: [null !== ss.iconItem && (0, qn.jsx)(Ln, {
                item: ss.iconItem
              }), null === ss.iconItem && (0, qn.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === ss.status ? "\u2713" : "skipped" === ss.status ? "\u2212" : "\u25cb"
              }), (0, qn.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, qn.jsx)("strong", {
                  children: (0, qn.jsx)(Wn.d, {
                    text: ss.name
                  })
                }), Gs && !ws && (0, qn.jsx)("span", {
                  children: (0, qn.jsx)(Wn.d, {
                    text: ss.description
                  })
                }), null !== ss.barPercent && (0, qn.jsx)(pn, {
                  name: ss.name,
                  percent: ss.barPercent,
                  progress: ss.progress
                }), null === ss.barPercent && !ws && (0, qn.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: ss.statusLabel
                })]
              })]
            }, ss.id);
          return ws ? (0, qn.jsx)(Rn.e, {
            delayShow: 200,
            tooltipInner: (0, qn.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, qn.jsx)("span", {
                children: (0, qn.jsx)(Wn.d, {
                  text: ss.description
                })
              }), (0, qn.jsx)("strong", {
                children: ss.statusLabel
              })]
            }),
            children: us
          }, ss.id) : us
        }))
      })
    }

    function Yn(ss) {
      let {
        quest: ws,
        select: Gs
      } = ss;
      const {
        t: us
      } = (0, Pn.B)(), ns = ws.focusStep;
      return (0, qn.jsxs)(yn.h, {
        className: En()("SkyblockQuestCard", {
          Selected: ws.selected,
          Tracked: ws.tracked
        }),
        onClick: () => {
          Gs(ws.id)
        },
        children: [(0, qn.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, qn.jsx)("strong", {
            children: (0, qn.jsx)(Wn.d, {
              text: ws.name
            })
          }), ws.tracked && (0, qn.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: us("skyblockGame:currentQuest")
          })]
        }), ns && (0, qn.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== ns.iconItem && (0, qn.jsx)(Ln, {
            item: ns.iconItem
          }), (0, qn.jsx)(pn, {
            name: ns.name,
            percent: ns.barPercent,
            progress: ns.progress
          })]
        }), (0, qn.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: ws.progress
        })]
      })
    }

    function an(ss) {
      let {
        controller: ws,
        surface: Gs
      } = ss;
      const us = (0, xn.k)(Xw, ws.getSnapshot()),
        {
          t: ns
        } = (0, Pn.B)(),
        cs = zn();
      return us.enabled ? (0, qn.jsxs)(qn.Fragment, {
        children: ["hud" === Gs && (0, qn.jsx)(qn.Fragment, {
          children: us.tracked && (0, qn.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: Nw,
            children: (0, qn.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [us.trackedStepPulse > 0 && (0, qn.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, us.trackedStepPulse), (0, qn.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: ns("skyblockGame:currentQuest")
              }), (0, qn.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, qn.jsx)("strong", {
                  children: (0, qn.jsx)(Wn.d, {
                    text: us.tracked.name
                  })
                }), null !== us.tracked.clock && (0, qn.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: us.tracked.clock
                })]
              }), (0, qn.jsx)(vn, {
                subquests: us.tracked.subquests
              })]
            })
          })
        }), "menu" === Gs && (0, qn.jsx)(Dn.b, {
          show: us.open,
          close: ws.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, qn.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: cs,
            onKeyDown: Fn,
            children: [(0, qn.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, qn.jsx)("div", {
                children: (0, qn.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: ns("skyblockGame:quests")
                })
              }), (0, qn.jsx)(yn.n, {
                padIgnore: !0,
                onClick: ws.dismiss
              })]
            }), (0, qn.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, qn.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, qn.jsx)("h3", {
                  children: ns("skyblockGame:current")
                }), 0 === us.active.length && (0, qn.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: ns("skyblockGame:noActiveQuests")
                }), us.active.map((ss => (0, qn.jsx)(Yn, {
                  quest: ss,
                  select: ws.select
                }, ss.id))), (0, qn.jsx)("h3", {
                  children: (0, qn.jsxs)("button", {
                    type: "button",
                    className: En()("SkyblockQuestSectionToggle", {
                      Expanded: us.completedExpanded
                    }),
                    "aria-expanded": us.completedExpanded,
                    onClick: ws.toggleCompleted,
                    children: [(0, qn.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), ns("skyblockGame:completed"), (0, qn.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: us.completed.length
                    })]
                  })
                }), us.completedExpanded && 0 === us.completed.length && (0, qn.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: ns("skyblockGame:noCompletedQuests")
                }), us.completedExpanded && us.completed.map((ss => (0, qn.jsx)(Yn, {
                  quest: ss,
                  select: ws.select
                }, ss.id)))]
              }), us.detail && (0, qn.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [us.detail.completed && (0, qn.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: ns("skyblockGame:completedQuest")
                }), (0, qn.jsx)("h3", {
                  children: (0, qn.jsx)(Wn.d, {
                    text: us.detail.name
                  })
                }), (0, qn.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, qn.jsx)(Wn.d, {
                    text: us.detail.description
                  })
                }), (0, qn.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [us.detail.progress, null !== us.detail.clock && (0, qn.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: us.detail.clock
                  })]
                }), (0, qn.jsx)(vn, {
                  subquests: us.detail.subquests,
                  showDescriptions: !0
                }), us.detail.tracked && (0, qn.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: us.detail.trackLabel
                }), !us.detail.completed && !us.detail.tracked && (0, qn.jsx)(yn.q, {
                  onClick: ws.trackSelected,
                  disabled: !us.detail.canTrack,
                  children: us.detail.trackLabel
                }), us.detail.canViewDialogue && (0, qn.jsx)(yn.h, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: ws.viewDialogue,
                  children: ns("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var fn = Gs(1656),
      Nn = Gs(4428);

    function Xn(ss, ws, Gs, us, ns) {
      const cs = ss => "linear" === ns ? ss : {
          nu: ns,
          point: ss
        },
        Es = {};
      for (const [Ks, bs] of us)
        for (const [ws, Gs] of Object.entries(ss(Ks, bs, cs))) Es[ws] ??= {
          timeline: []
        }, Es[ws].timeline.push(Gs);
      return {
        iG: ws,
        loop: Gs,
        wu: Es
      }
    }
    const An = .547,
      dn = .022,
      sc = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      wc = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function Gc(ss, ws, Gs) {
      const {
        drop: us = 0,
        shift: ns = 0,
        torso: cs = 0,
        nod: Es = 0,
        tilt: Ks = 0,
        legs: bs = [0, 0],
        arms: os = 0,
        spread: Zs = 0
      } = ws, Us = An * Math.cos(cs) - dn * Math.sin(cs), Ps = An * Math.sin(cs) + dn * Math.cos(cs), xs = Gs([0, -us, ns]);
      return {
        LowerBody: {
          timeFraction: ss,
          position: xs,
          rotation: Gs([0, 0, 0])
        },
        UpperBody: {
          timeFraction: ss,
          position: xs,
          rotation: Gs([cs, 0, Ks])
        },
        HeadMesh: {
          timeFraction: ss,
          position: Gs([0, Us - An - us, Ps - dn + ns]),
          rotation: Gs([cs + Es, 0, Ks])
        },
        LegLeftMesh: {
          timeFraction: ss,
          rotation: Gs([bs[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ss,
          rotation: Gs([bs[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: Gs([os, 0, Zs])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: Gs([os, 0, -Zs])
        }
      }
    }

    function uc(ss, ws, Gs) {
      return Xn(Gc, ss, ws, Gs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function nc(ss) {
      return "number" === typeof ss ? [ss, ss] : ss
    }

    function cc(ss, ws, Gs) {
      const {
        rise: us = 0,
        shift: ns = 0,
        torso: cs = 0,
        twist: Es = 0,
        tilt: Ks = 0,
        nod: bs = 0,
        cock: os = 0,
        arms: Zs = 0,
        spread: Us = 0
      } = ws, [Ps, xs] = nc(Zs), [qs, ks] = nc(Us);
      return {
        TorsoNode: {
          timeFraction: ss,
          position: Gs([0, us, ns]),
          rotation: Gs([cs, Es, Ks])
        },
        HeadMesh: {
          timeFraction: ss,
          rotation: Gs([bs, 0, os])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: Gs([Ps, 0, qs])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: Gs([xs, 0, -ks])
        }
      }
    }
    const Ec = [1.0625, -1, 0];

    function Jc(ss) {
      return "number" === typeof ss ? [ss, ss] : ss
    }

    function Kc(ss, ws, Gs) {
      const {
        drop: us = 0,
        shift: ns = 0,
        torso: cs = 0,
        tilt: Es = 0,
        nod: Ks = 0,
        cock: bs = 0,
        legs: os = [0, 0],
        arms: Zs = 0,
        spread: Us = 0
      } = ws, [Ps, xs] = Jc(Zs), [qs, ks] = Jc(Us), Qs = -cs, Ms = -Es, [ls, Cs, ms] = function(ss, ws) {
        const [Gs, us, ns] = [-Ec[0], Ec[1], -Ec[2]], cs = Gs * Math.cos(ws) - us * Math.sin(ws), Es = Gs * Math.sin(ws) + us * Math.cos(ws);
        return [cs - Gs, -(Es * Math.cos(ss) - ns * Math.sin(ss) - us), Es * Math.sin(ss) + ns * Math.cos(ss) - ns]
      }(Qs, Ms), gs = Gs([0, -us, ns]);
      return {
        TorsoNode: {
          timeFraction: ss,
          position: Gs([ls, Cs - us, ms + ns]),
          rotation: Gs([Qs, 0, Ms])
        },
        HeadMesh: {
          timeFraction: ss,
          rotation: Gs([-Ks, 0, -bs])
        },
        ArmLeftMesh: {
          timeFraction: ss,
          rotation: Gs([-Ps, 0, -qs])
        },
        ArmRightMesh: {
          timeFraction: ss,
          rotation: Gs([-xs, 0, ks])
        },
        LegLeftMesh: {
          timeFraction: ss,
          position: gs,
          rotation: Gs([-os[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: ss,
          position: gs,
          rotation: Gs([-os[1], 0, 0])
        }
      }
    }
    var jc = Gs(40317),
      bc = Gs(42434),
      oc = Gs(40311);

    function Zc(ss, ws, Gs) {
      var us, ns;
      const cs = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return ss + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - ss) * Gs
        },
        [Es, Ks] = null !== (us = ss.legs) && void 0 !== us ? us : [0, 0],
        [bs, os] = null !== (ns = ws.legs) && void 0 !== ns ? ns : [0, 0];
      return {
        drop: cs(ss.drop, ws.drop),
        shift: cs(ss.shift, ws.shift),
        torso: cs(ss.torso, ws.torso),
        nod: cs(ss.nod, ws.nod),
        tilt: cs(ss.tilt, ws.tilt),
        legs: [cs(Es, bs), cs(Ks, os)],
        arms: cs(ss.arms, ws.arms),
        spread: cs(ss.spread, ws.spread)
      }
    }
    const Uc = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      Pc = uc(4400, !0, [
        [0, Uc],
        [.16, {
          ...Uc,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, Uc],
        [.44, {
          ...Uc,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, Zc(Uc, sc, .7)],
        [.66, Zc(Uc, sc, .78)],
        [.74, Zc(Uc, wc, .65)],
        [.86, {
          ...Uc,
          drop: .14
        }],
        [1, Uc]
      ], "catmull-rom-spline"),
      xc = {
        ...Uc,
        drop: .14,
        torso: .3,
        spread: .4
      },
      qc = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      kc = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      Qc = {
        caveGolem: Pc,
        magmaGolem: uc(3600, !0, [
          [0, xc],
          [.12, {
            ...xc,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...xc,
            tilt: -.08
          }],
          [.4, {
            ...xc,
            tilt: .06,
            drop: .11
          }],
          [.52, Zc(xc, sc, .9)],
          [.62, Zc(xc, wc, .8)],
          [.7, Zc(xc, wc, .45)],
          [.78, Zc(xc, wc, .85)],
          [.9, {
            ...xc,
            drop: .17
          }],
          [1, xc]
        ], "catmull-rom-spline"),
        frostWraith: function(ss, ws, Gs) {
          return Xn(cc, ss, ws, Gs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, qc],
          [.14, {
            ...qc,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...qc,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...qc,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...qc,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...qc,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...qc,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...qc,
            rise: .16,
            tilt: -.04
          }],
          [1, qc]
        ], "catmull-rom-spline"),
        tikiTerror: function(ss, ws, Gs) {
          return Xn(Kc, ss, ws, Gs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, kc],
          [.16, {
            ...kc,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, kc],
          [.44, {
            ...kc,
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
            ...kc,
            drop: .1
          }],
          [1, kc]
        ], "catmull-rom-spline")
      },
      Mc = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      lc = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      Cc = Object.fromEntries(Object.entries(Qc).map((ss => {
        let [ws, Gs] = ss;
        return [ws, (0, oc.e)((0, jc.g)(Gs), ws)]
      })));

    function mc(ss) {
      const ws = function(ss) {
        var ws;
        const Gs = (0, bc.h)(ss).poseRig;
        return null !== (ws = lc[ss]) && void 0 !== ws ? ws : void 0 === Gs ? null : Mc[Gs]
      }(ss);
      return null === ws ? null : Cc[ws]
    }

    function gc(ss) {
      return {
        "--difficulty-colour": ss
      }
    }
    const rc = (0, ys.lazy)((() => (0, Nn.c)(Gs.e(256).then((() => Gs(57418))), (ss => ss.MobPreview))));

    function Dc(ss) {
      var ws, Gs, us;
      let {
        picker: ns,
        controller: cs
      } = ss;
      const {
        t: Es
      } = (0, Pn.B)(), Ks = zn(), {
        page: bs
      } = ns;
      return (0, qn.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Ks,
        onKeyDown: ss => {
          "ArrowLeft" === ss.key ? (ss.preventDefault(), ss.stopPropagation(), cs.previous()) : "ArrowRight" === ss.key ? (ss.preventDefault(), ss.stopPropagation(), cs.next()) : Fn(ss)
        },
        style: gc(bs.colour),
        children: [(0, qn.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, qn.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: ns.dungeonName
          }), (0, qn.jsx)(yn.n, {
            padIgnore: !0,
            onClick: cs.dismiss
          })]
        }), (0, qn.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, qn.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, qn.jsx)(yn.h, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !ns.canPrevious,
              onClick: cs.previous,
              children: (0, qn.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, qn.jsx)(fn.e, {
                  name: "angle-up"
                })
              })
            }), (0, qn.jsxs)("div", {
              className: En()("SkyblockBossPickerBoss", {
                Locked: !bs.unlocked
              }),
              children: [null !== bs.bossMobType && (0, qn.jsx)(ys.Suspense, {
                fallback: (0, qn.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, qn.jsx)(rc, {
                  className: "SkyblockBossPickerModel",
                  mobType: bs.bossMobType,
                  variation: bs.bossMobVariation,
                  animation: null !== (ws = mc(bs.bossMobType)) && void 0 !== ws ? ws : void 0
                })
              }), null === bs.bossMobType && (0, qn.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, qn.jsx)(yn.h, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !ns.canNext,
              onClick: cs.next,
              children: (0, qn.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, qn.jsx)(fn.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, qn.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, qn.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [bs.beaten && (0, qn.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), bs.label]
            }), (0, qn.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Gs = bs.bossName) && void 0 !== Gs ? Gs : "???"
            }), (0, qn.jsxs)("span", {
              className: En()("SkyblockBossPickerRecord", {
                Locked: null !== bs.lockedHint
              }),
              children: [null !== bs.lockedHintHighlight && (0, qn.jsxs)(qn.Fragment, {
                children: [bs.lockedHintHighlight.before, (0, qn.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: gc(bs.lockedHintHighlight.colour),
                  children: [null !== bs.lockedHintHighlight.icon && (0, qn.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, qn.jsx)(bn.e, {
                      itemName: bs.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), bs.lockedHintHighlight.name]
                }), bs.lockedHintHighlight.after]
              }), null === bs.lockedHintHighlight && (null !== (us = bs.lockedHint) && void 0 !== us ? us : bs.summary)]
            })]
          }), (0, qn.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: ns.pages.map((ss => (0, qn.jsx)("span", {
              className: En()("SkyblockBossPickerDot", {
                Current: ss.current,
                Locked: !ss.unlocked
              }),
              style: gc(ss.colour)
            }, ss.difficulty)))
          }), (0, qn.jsx)(yn.s, {
            className: "SkyblockBossPickerFight",
            disabled: !bs.unlocked,
            onClick: cs.enter,
            children: Es("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function yc(ss) {
      let {
        dungeon: ws,
        select: Gs
      } = ss;
      return (0, qn.jsxs)(yn.h, {
        className: En()("SkyblockDungeonCard", {
          Selected: ws.selected
        }),
        onClick: () => {
          Gs(ws.id)
        },
        children: [(0, qn.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, qn.jsx)("strong", {
            children: ws.name
          }), (0, qn.jsx)("span", {
            children: ws.beatenSummary
          })]
        }), (0, qn.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: ws.difficulties.map((ss => (0, qn.jsxs)("span", {
            className: En()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: ss.beaten
            }),
            style: gc(ss.colour),
            title: ss.summary,
            children: [ss.beaten && (0, qn.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), ss.label]
          }, ss.difficulty)))
        })]
      })
    }

    function Fc(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(sG, ws.getSnapshot()),
        {
          t: us
        } = (0, Pn.B)(),
        ns = zn();
      return Gs.enabled ? (0, qn.jsxs)(Dn.b, {
        show: Gs.open,
        close: ws.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Gs.picker && (0, qn.jsx)(Dc, {
          picker: Gs.picker,
          controller: ws
        }), !Gs.picker && (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: ns,
          onKeyDown: Fn,
          children: [(0, qn.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: us("skyblockGame:dungeons")
              }), (0, qn.jsx)("p", {
                children: us("skyblockGame:dungeonsIntro")
              })]
            }), (0, qn.jsx)(yn.n, {
              padIgnore: !0,
              onClick: ws.dismiss
            })]
          }), (0, qn.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, qn.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Gs.dungeons.map((ss => (0, qn.jsx)(yc, {
                dungeon: ss,
                select: ws.select
              }, ss.id)))
            }), Gs.detail && (0, qn.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, qn.jsx)("h3", {
                children: Gs.detail.name
              }), (0, qn.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Gs.detail.difficulties.map((ss => (0, qn.jsxs)("li", {
                  className: En()("SkyblockDungeonRecord", {
                    Beaten: ss.beaten
                  }),
                  children: [(0, qn.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: gc(ss.colour),
                    children: [ss.beaten && (0, qn.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), ss.label]
                  }), (0, qn.jsx)("span", {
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

    function zc(ss) {
      let {
        collection: ws,
        select: Gs
      } = ss;
      return (0, qn.jsxs)(yn.h, {
        className: En()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: ws.selected,
          Locked: ws.locked
        }),
        ariaPressed: ws.selected,
        onClick: () => {
          Gs(ws.id)
        },
        children: [(0, qn.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, qn.jsx)(bn.e, {
            itemName: ws.icon,
            amount: 0
          })
        }), (0, qn.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, qn.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, qn.jsx)("strong", {
              children: ws.name
            }), (0, qn.jsx)("span", {
              children: ws.tier
            })]
          }), (0, qn.jsx)(On, {
            percent: ws.percent,
            label: `${ws.name}: ${ws.progress}`
          }), (0, qn.jsx)("span", {
            className: "SkyblockSkillXp",
            children: ws.progress
          })]
        })]
      })
    }

    function Oc(ss) {
      let {
        collection: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)();
      return (0, qn.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, qn.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, qn.jsx)(bn.e, {
            itemName: ws.icon,
            amount: 0
          })
        }), (0, qn.jsx)("h3", {
          children: ws.name
        }), (0, qn.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: ws.tier
        }), (0, qn.jsx)("p", {
          children: ws.locked ? Gs("skyblockGame:collectionLocked") : ws.count
        }), null !== ws.nextReward && (0, qn.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, qn.jsx)("strong", {
            children: Gs("skyblockGame:collectionNextReward")
          }), (0, qn.jsx)("span", {
            children: ws.nextReward
          })]
        }), (0, qn.jsx)(On, {
          percent: ws.percent,
          label: ws.progress
        }), (0, qn.jsx)("p", {
          children: ws.progress
        })]
      })
    }

    function Ic(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(CG, ws.getSnapshot()),
        {
          t: us
        } = (0, Pn.B)(),
        ns = zn();
      return Gs.enabled ? (0, qn.jsx)(Dn.b, {
        show: Gs.open,
        close: ws.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: ns,
          onKeyDown: Fn,
          children: [(0, qn.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: us("skyblockGame:collections")
              }), (0, qn.jsxs)("p", {
                children: [us("skyblockGame:collectionsIntro"), " ", Gs.tiersUnlocked]
              })]
            }), (0, qn.jsx)(yn.n, {
              padIgnore: !0,
              onClick: ws.dismiss
            })]
          }), (0, qn.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Gs.categories.map((ss => (0, qn.jsxs)(yn.h, {
              className: En()("SkyblockCollectionCategory", {
                Selected: ss.selected
              }),
              ariaPressed: ss.selected,
              padTabSelected: ss.selected,
              onClick: () => {
                ws.selectCategory(ss.id)
              },
              children: [(0, qn.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, qn.jsx)(bn.e, {
                  itemName: ss.icon,
                  amount: 0
                })
              }), (0, qn.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, qn.jsx)("strong", {
                  children: ss.label
                }), (0, qn.jsx)("span", {
                  children: ss.tiers
                })]
              })]
            }, ss.id)))
          }), (0, qn.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, qn.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Gs.collections.map((ss => (0, qn.jsx)(zc, {
                collection: ss,
                select: ws.select
              }, ss.id)))
            }), Gs.detail && (0, qn.jsx)(Oc, {
              collection: Gs.detail
            })]
          })]
        })
      }) : null
    }
    const ec = ["completed", "active", "available", "locked"],
      Bc = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function Hc(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(HG, ws.getSnapshot()),
        {
          t: us
        } = (0, Pn.B)(),
        ns = zn();
      return Gs.enabled ? (0, qn.jsx)(Dn.b, {
        show: Gs.open,
        close: ws.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: ns,
          onKeyDown: Fn,
          children: [(0, qn.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: us("skyblockDevQuests:title")
              }), (0, qn.jsx)("p", {
                children: us("skyblockDevQuests:intro")
              })]
            }), (0, qn.jsx)(yn.n, {
              onClick: ws.dismiss
            })]
          }), (0, qn.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [ec.map((ss => (0, qn.jsx)("span", {
              className: En()("SkyblockQuestGraphLegendState", ss),
              children: us(`skyblockDevQuests:state_${ss}`)
            }, ss))), Bc.map((ss => (0, qn.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, qn.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, qn.jsx)("line", {
                  className: En()("SkyblockQuestGraphEdge", ss),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), us(`skyblockDevQuests:edge_${ss}`)]
            }, ss)))]
          }), (0, qn.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, qn.jsxs)("div", {
              className: En()("SkyblockQuestGraphCanvas", {
                Planning: Gs.planning
              }),
              style: {
                width: Gs.width,
                height: Gs.height
              },
              children: [(0, qn.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Gs.width,
                height: Gs.height,
                "aria-hidden": "true",
                children: [(0, qn.jsx)("defs", {
                  children: (0, qn.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, qn.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Gs.edges.map((ss => (0, qn.jsx)("path", {
                  className: En()("SkyblockQuestGraphEdge", ss.kind, {
                    InPlan: ss.inPlan
                  }),
                  d: ss.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, ss.key)))]
              }), Gs.nodes.map((ss => (0, qn.jsxs)("button", {
                type: "button",
                className: En()("SkyblockQuestGraphNode", ss.state, {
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
                  ws.hover(ss.id)
                },
                onMouseLeave: () => {
                  ws.hover(null)
                },
                onFocus: () => {
                  ws.hover(ss.id)
                },
                onBlur: () => {
                  ws.hover(null)
                },
                onClick: () => {
                  ws.jump(ss.id)
                },
                children: [(0, qn.jsx)("strong", {
                  children: ss.name
                }), (0, qn.jsx)("span", {
                  children: ss.detail
                })]
              }, ss.id)))]
            })
          })]
        })
      }) : null
    }
    const Tc = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      hc = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${fG}ms`,
        "--forge-duration": "2150ms"
      },
      Sc = Array.from({
        length: 18
      }, ((ss, ws) => ({
        "--ember-left": `${(4+92*(.618034*ws%1)).toFixed(1)}%`,
        "--ember-size": 3 + ws % 3 * 2 + "px",
        "--ember-drift": 14 * (ws % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*ws%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*ws%8).toFixed(2)}s`
      })));

    function tc(ss) {
      if (ss.style.removeProperty("--part-size"), null === ss.parentElement || "wrap" === getComputedStyle(ss.parentElement).flexWrap) return;
      const ws = [...ss.children],
        Gs = getComputedStyle(ss),
        us = parseFloat(Gs.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        ns = (ss.clientHeight - parseFloat(Gs.rowGap) * (ws.length - 1)) / ws.length,
        cs = ws.map((ss => {
          const ws = getComputedStyle(ss),
            Gs = ss.querySelector("h3"),
            cs = ss.querySelector(".SkyblockForgeParts");
          if (null === Gs || null === cs) return us;
          const Es = ns - parseFloat(ws.paddingTop) - parseFloat(ws.paddingBottom) - Gs.offsetHeight - parseFloat(getComputedStyle(Gs).marginBottom),
            Ks = parseFloat(getComputedStyle(cs).columnGap),
            bs = cs.children.length;
          let os = 0;
          for (let us = 1; us <= bs; us++) {
            const ss = Math.ceil(bs / us);
            os = Math.max(os, Math.min((cs.clientWidth - Ks * (us - 1)) / us, (Es - Ks * (ss - 1)) / ss))
          }
          return os
        }));
      ss.style.setProperty("--part-size", `${Math.floor(Math.max(us,Math.min(...cs)))}px`)
    }

    function Rc(ss) {
      var ws, Gs, us, ns, cs;
      let {
        controller: Es
      } = ss;
      const Ks = (0, xn.k)(wu, Es.getSnapshot()),
        {
          t: bs
        } = (0, Pn.B)(),
        os = zn(),
        Zs = function() {
          const ss = (0, ys.useRef)(null),
            ws = (0, ys.useRef)(null);
          return (0, ys.useLayoutEffect)((() => {
            null !== ss.current && tc(ss.current)
          })), (0, ys.useCallback)((Gs => {
            var us;
            null === (us = ws.current) || void 0 === us || us.disconnect(), ws.current = null, ss.current = Gs, null !== Gs && (ws.current = new ResizeObserver((() => {
              tc(Gs)
            })), ws.current.observe(Gs))
          }), [])
        }(),
        Us = function(ss) {
          const ws = (0, ys.useRef)(null);
          return (0, ys.useLayoutEffect)((() => {
            const ss = ws.current;
            if (null !== ss) {
              ss.style.removeProperty("font-size");
              for (let ws = 1.7; ws > 1.1 && ss.scrollWidth > ss.clientWidth; ws -= .1) ss.style.fontSize = ws - .1 + "rem"
            }
          }), [ss]), (0, ys.useCallback)((ss => {
            ws.current = ss
          }), [])
        }(null === (ws = Ks.preview) || void 0 === ws ? void 0 : ws.name),
        xs = (0, ys.useRef)(null),
        qs = (0, ys.useRef)({}),
        ks = Ks.forging,
        Qs = null !== (Gs = null === ks || void 0 === ks ? void 0 : ks.preview.tier) && void 0 !== Gs ? Gs : 0,
        Ms = null !== (us = null === ks || void 0 === ks ? void 0 : ks.preview.named) && void 0 !== us && us,
        ls = (0, ys.useMemo)((() => {
          return null === ks ? null : {
            flames: (ss = Qs, ws = Ms, Array.from({
              length: 26 + 6 * ss + (ws ? 20 : 0)
            }, ((ss, ws) => {
              const Gs = ws < 6,
                us = Math.random() * Math.PI * 2,
                ns = Gs ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                cs = Math.cos(us) * ns,
                Es = Math.sin(us) * ns - 2 - 3 * Math.random(),
                Ks = Math.random(),
                [bs, os, Zs] = Gs ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Ks < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Ks < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Ks < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": bs,
                "--x0": `${(.15*cs).toFixed(2)}rem`,
                "--y0": `${(.15*Es).toFixed(2)}rem`,
                "--x": `${cs.toFixed(2)}rem`,
                "--y": `${Es.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${os.toFixed(2)}rem`,
                "--duration": `${Math.round(Zs)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: AG(Qs, Ms)
          };
          var ss, ws
        }), [null === ks || void 0 === ks ? void 0 : ks.id]);
      if (!Ks.enabled) return null;
      const Cs = Ks.preview,
        ms = Ks.arriving,
        gs = null !== ms && !ms.sameSword,
        rs = null !== Cs && (0, qn.jsx)(bn.e, {
          itemName: Cs.baseSword,
          amount: 0,
          enchantmentTier: Cs.enchantmentTier
        });
      return (0, qn.jsx)(Dn.b, {
        show: Ks.open,
        close: Es.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: os,
          onKeyDown: Fn,
          children: [(0, qn.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: Sc.map(((ss, ws) => (0, qn.jsx)("span", {
              style: ss
            }, ws)))
          }), (0, qn.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: bs("skyblockGame:forgeTitle")
              }), (0, qn.jsx)("p", {
                children: bs("skyblockGame:forgeIntro")
              })]
            }), (0, qn.jsx)(yn.n, {
              onClick: Es.dismiss
            })]
          }), (0, qn.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, qn.jsx)("div", {
              ref: Zs,
              className: En()("SkyblockForgeSlots", {
                Locked: null !== ks
              }),
              children: Ks.slots.map((ss => (0, qn.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, qn.jsx)("h3", {
                  children: ss.label
                }), (0, qn.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: ss.parts.map((ws => (0, qn.jsx)("button", {
                    type: "button",
                    className: En()("SkyblockForgePart", {
                      Selected: ws.selected,
                      Missing: ws.placeholder
                    }),
                    disabled: ws.placeholder,
                    title: ws.placeholder ? bs("skyblockGame:forgePickParts") : ws.itemName,
                    "aria-pressed": ws.selected,
                    onClick: () => {
                      Es.select(ss.kind, ws.material)
                    },
                    children: (0, qn.jsx)(bn.e, {
                      itemName: ws.itemName,
                      amount: ws.owned
                    })
                  }, ws.material)))
                })]
              }, ss.kind)))
            }), (0, qn.jsxs)("div", {
              className: En()("SkyblockForgeAnvil", {
                Named: null === Cs || void 0 === Cs ? void 0 : Cs.named
              }),
              style: {
                "--tier": null === Cs ? "transparent" : Ps.wb[Cs.enchantmentTier]
              },
              children: [(0, qn.jsxs)("div", {
                className: En()("SkyblockForgeAltar", {
                  Forging: null !== ks
                }),
                style: null === ks ? void 0 : hc,
                children: [(0, qn.jsxs)("div", {
                  className: En()("SkyblockForgeMount", {
                    Arrive: null !== ms
                  }),
                  children: [null === Cs && (0, qn.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, qn.jsx)(bn.e, {
                      itemName: Ks.unformedSword,
                      amount: 0
                    })
                  }), null !== Cs && (0, qn.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== Cs && null === ks && (0, qn.jsx)("div", {
                    ref: xs,
                    className: "SkyblockForgeFloat",
                    children: (0, qn.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: rs
                    })
                  }), null !== Cs && (0, qn.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: XG.map(((ss, ws) => (0, qn.jsx)("span", {
                      className: En()({
                        Rune: "" !== ss.rune
                      }),
                      style: ss.style,
                      children: ss.rune
                    }, ws)))
                  }), null !== ks && null !== ls && (0, qn.jsxs)(qn.Fragment, {
                    children: [(0, qn.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, qn.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: ls.flames.map(((ss, ws) => (0, qn.jsx)("span", {
                        style: ss
                      }, ws)))
                    }), (0, qn.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: qs.current,
                      children: (0, qn.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: rs
                      })
                    }), (0, qn.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, qn.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Qs >= 4 || Ms) && (0, qn.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, qn.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: ls.sparks.map(((ss, ws) => (0, qn.jsx)("span", {
                        style: ss
                      }, ws)))
                    }), (0, qn.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, qn.jsx)("p", {
                  className: En()("SkyblockForgeStatus", null === (ns = Ks.status) || void 0 === ns ? void 0 : ns.tone),
                  children: null === (cs = Ks.status) || void 0 === cs ? void 0 : cs.text
                })]
              }), null === Cs && (0, qn.jsx)("p", {
                className: En()("SkyblockForgeName Waiting", {
                  ArriveText: gs
                }),
                children: bs(Ks.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== Cs && (0, qn.jsx)("h3", {
                ref: Us,
                className: En()("SkyblockForgeName", {
                  ArriveText: gs
                }),
                title: Cs.name,
                children: Cs.name
              }), (null === Cs || void 0 === Cs ? void 0 : Cs.named) && (0, qn.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: bs("skyblockGame:forgeSecret")
              }), (0, qn.jsxs)(yn.s, {
                className: "SkyblockForgeButton",
                disabled: !Ks.canForge,
                title: null === Cs ? void 0 : bs("skyblockGame:forgeCoalOwned", {
                  owned: String(Ks.coalOwned)
                }),
                onClick: () => {
                  qs.current = function(ss) {
                    const ws = null === ss ? "none" : getComputedStyle(ss).transform,
                      Gs = new DOMMatrixReadOnly("none" === ws ? void 0 : ws);
                    return {
                      "--settle-y": `${Gs.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Gs.b,Gs.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(xs.current), su(), Es.forge(!(0, hw.b)())
                },
                children: [bs("skyblockGame:forgeButton"), null !== Cs && (0, qn.jsxs)("span", {
                  className: En()("SkyblockForgeCost", {
                    Short: Cs.coalShort
                  }),
                  children: [(0, qn.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, qn.jsx)(bn.e, {
                      itemName: RG.d,
                      amount: 0
                    })
                  }), Cs.coalCost]
                })]
              })]
            }), (0, qn.jsxs)("div", {
              className: En()("SkyblockForgeDetails", {
                Named: null === Cs || void 0 === Cs ? void 0 : Cs.named
              }),
              children: [(0, qn.jsx)("p", {
                className: En()("SkyblockForgeLore", {
                  ArriveText: gs
                }),
                title: null === Cs || void 0 === Cs ? void 0 : Cs.lore,
                children: null === Cs || void 0 === Cs ? void 0 : Cs.lore
              }), (0, qn.jsxs)("dl", {
                className: En()("SkyblockForgeStats", {
                  ArriveText: gs
                }),
                children: [null === Cs && Tc.map((ss => (0, qn.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, qn.jsx)("dt", {
                    children: bs(ss)
                  }), (0, qn.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, ss))), null === Cs || void 0 === Cs ? void 0 : Cs.stats.map((ss => (0, qn.jsxs)("div", {
                  className: En()("SkyblockForgeStat", {
                    Better: ss.better
                  }),
                  children: [(0, qn.jsx)("dt", {
                    children: ss.label
                  }), (0, qn.jsx)("dd", {
                    children: ss.value
                  })]
                }, ss.label)))]
              }), (0, qn.jsx)("ul", {
                className: En()("SkyblockForgeEffects", {
                  ArriveText: gs
                }),
                children: null === Cs || void 0 === Cs ? void 0 : Cs.effects.map((ss => (0, qn.jsx)("li", {
                  children: ss
                }, ss)))
              })]
            })]
          })]
        })
      })
    }
    var Wc = Gs(42684);

    function Vc(ss) {
      let {
        itemName: ws,
        amount: Gs,
        owned: us
      } = ss;
      return (0, qn.jsxs)("span", {
        className: En()("SmugglerPackPrice", {
          Short: Gs > us
        }),
        children: [(0, qn.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, qn.jsx)(bn.e, {
            itemName: ws,
            amount: 0
          })
        }), (0, qn.jsx)("span", {
          children: (0, Un.e)(Gs)
        })]
      })
    }

    function Lc(ss, ws) {
      return ws.justBought ? ss.justBought : ws.soldOut ? ss.soldOut : ss.buy
    }

    function pc(ss) {
      let {
        keys: ws,
        deal: Gs,
        pending: us,
        boughtCount: ns,
        onBuy: cs
      } = ss;
      const {
        t: Es
      } = (0, Pn.B)(), Ks = function(ss) {
        return ss.prices.every((ss => {
          let {
            amount: ws,
            owned: Gs
          } = ss;
          return ws <= Gs
        }))
      }(Gs);
      return (0, qn.jsxs)("div", {
        className: En()("SmugglerPackPocket", {
          Bought: Gs.justBought,
          Unaffordable: !Ks,
          SoldOut: Gs.soldOut && !Gs.justBought
        }),
        children: [(0, qn.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, qn.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, qn.jsx)(bn.e, {
            itemName: Gs.itemName,
            amount: 0,
            enchantmentTier: Gs.enchantmentTier
          }), Gs.amount > 1 && (0, qn.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Es(ws.amount, {
              amount: Gs.amount
            })
          })]
        }), (0, qn.jsx)("h3", {
          children: Gs.displayName
        }), (0, qn.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, qn.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Gs.prices.map((ss => (0, qn.jsx)(Vc, {
              ...ss
            }, ss.itemName)))
          }), (0, qn.jsx)(yn.h, {
            className: "SmugglerPackBuy",
            disabled: Gs.soldOut || !Ks || us,
            onClick: () => {
              cs(Gs.slot)
            },
            children: Es(Lc(ws, Gs))
          })]
        })]
      }, Gs.justBought ? ns : 0)
    }

    function vc(ss) {
      let {
        keys: ws,
        open: Gs,
        onDismiss: us,
        wallet: ns,
        deals: cs,
        rotatesAtMs: Es,
        status: Ks,
        pending: bs,
        boughtCount: os,
        onBuy: Zs,
        panelRef: Us,
        onKeyDown: Ps
      } = ss;
      const {
        t: xs
      } = (0, Pn.B)(), qs = (0, Wc.d)(ws, Es, Gs);
      return (0, qn.jsx)(Dn.b, {
        show: Gs,
        close: us,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, qn.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Us,
          onKeyDown: Ps,
          children: [(0, qn.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, qn.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, qn.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "smugglerPackTitle",
                children: xs(ws.title)
              }), (0, qn.jsx)("p", {
                children: xs(ws.intro)
              })]
            }), (0, qn.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, qn.jsx)("div", {
                className: "SmugglerPackWallet",
                children: ns.map((ss => {
                  let {
                    itemName: ws,
                    amount: Gs
                  } = ss;
                  return (0, qn.jsx)(Vc, {
                    itemName: ws,
                    amount: Gs,
                    owned: Gs
                  }, ws)
                }))
              }), (0, qn.jsx)(yn.n, {
                onClick: us
              })]
            })]
          }), (0, qn.jsx)("div", {
            className: "SmugglerPackPockets",
            children: cs.map((ss => (0, qn.jsx)(pc, {
              keys: ws,
              deal: ss,
              pending: bs,
              boughtCount: os,
              onBuy: Zs
            }, ss.slot)))
          }), (0, qn.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, qn.jsx)("span", {
              className: "SmugglerPackRotates",
              children: qs
            }), null !== Ks && (0, qn.jsx)("span", {
              className: En()("SmugglerPackStatus", Ks.tone),
              children: Ks.text
            })]
          })]
        })
      })
    }
    const Yc = "Doom Rivet",
      ac = "Doom Crest",
      fc = {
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

    function Nc(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(nu, ws.getSnapshot()),
        us = zn();
      return Gs.enabled ? (0, qn.jsx)(vc, {
        keys: fc,
        open: Gs.open,
        onDismiss: ws.dismiss,
        wallet: [{
          itemName: Yc,
          amount: Gs.rivetsOwned
        }, {
          itemName: ac,
          amount: Gs.crestsOwned
        }],
        deals: Gs.deals.map((ss => ({
          ...ss,
          prices: [{
            itemName: Yc,
            amount: ss.rivets,
            owned: Gs.rivetsOwned
          }, {
            itemName: ac,
            amount: ss.crests,
            owned: Gs.crestsOwned
          }].filter((ss => {
            let {
              amount: ws
            } = ss;
            return ws > 0
          }))
        }))),
        rotatesAtMs: Gs.rotatesAtMs,
        status: Gs.status,
        pending: Gs.pending,
        boughtCount: Gs.boughtCount,
        onBuy: ws.buy,
        panelRef: us,
        onKeyDown: Fn
      }) : null
    }

    function Xc(ss) {
      let {
        phase: ws,
        className: Gs
      } = ss;
      return (0, qn.jsx)("span", {
        className: En()("SkyblockMoon", `Moon-${ws}`, Gs),
        "aria-hidden": "true"
      })
    }

    function Ac(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(Ju, ws.getSnapshot()),
        {
          t: us
        } = (0, Pn.B)();
      return Gs.enabled ? (0, qn.jsx)(Kn.h, {
        placement: "statBars",
        children: (0, qn.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: En()("SkyblockPassageChip", Gs.open && "Open"),
          "aria-label": us("skyblockGame:passageChipLabel", {
            phase: Gs.phaseName
          }),
          title: us("skyblockGame:passageChipLabel", {
            phase: Gs.phaseName
          }),
          onMouseDown: ss => {
            ss.preventDefault()
          },
          onClick: ws.toggle,
          children: (0, qn.jsx)(Xc, {
            phase: Gs.phase
          }, Gs.phase)
        })
      }) : null
    }

    function dc(ss) {
      let {
        fish: ws
      } = ss;
      return (0, qn.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, qn.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, qn.jsx)(bn.e, {
            itemName: ws.itemName,
            amount: 0
          })
        }), (0, qn.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, qn.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: ws.displayName
          }), (0, qn.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: ws.where
          })]
        })]
      })
    }

    function ic(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(Ju, ws.getSnapshot()),
        {
          t: us
        } = (0, Pn.B)(),
        ns = zn();
      return Gs.enabled ? (0, qn.jsx)(Dn.b, {
        show: Gs.open,
        close: ws.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: ns,
          onKeyDown: Fn,
          children: [(0, qn.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, qn.jsx)(Xc, {
              phase: Gs.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: us("skyblockGame:passageTitle")
              }), (0, qn.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Gs.phaseName
              })]
            }), (0, qn.jsx)(yn.n, {
              padIgnore: !0,
              onClick: ws.dismiss
            })]
          }), (0, qn.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: us("skyblockGame:passageIntro")
          }), (0, qn.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, qn.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, qn.jsx)("h3", {
                children: us("skyblockGame:passageVisiting")
              }), (0, qn.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Gs.visitors.map((ss => (0, qn.jsx)(dc, {
                  fish: ss
                }, ss.itemName)))
              })]
            }), (0, qn.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Gs.resting && (0, qn.jsxs)(qn.Fragment, {
                children: [(0, qn.jsx)("h3", {
                  children: us("skyblockGame:passageResting")
                }), (0, qn.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, qn.jsx)(dc, {
                    fish: Gs.resting
                  })
                })]
              }), (0, qn.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, qn.jsx)(Xc, {
                  phase: Gs.nextPhase
                }), (0, qn.jsx)("span", {
                  children: Gs.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function sE() {
      return (0, qn.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((ss => (0, qn.jsx)("i", {
          style: {
            "--sparkle-index": ss
          }
        }, ss)))
      })
    }

    function wE(ss) {
      var ws;
      let {
        charm: Gs,
        view: us,
        controller: ns
      } = ss;
      const {
        t: cs
      } = (0, Pn.B)(), Es = us.shop, Ks = (null === (ws = us.sparkle) || void 0 === ws ? void 0 : ws.id) === Gs.id;
      return (0, qn.jsxs)("li", {
        className: En()("SkyblockLampLightCharm", Gs.owned && "Owned", Gs.socketed && "Socketed"),
        children: [Ks && (0, qn.jsx)(sE, {}, us.sparkle.count), (0, qn.jsx)("h4", {
          children: Gs.name
        }), (0, qn.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Gs.effect
        }), (0, qn.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Gs.lines.map((ss => (0, qn.jsxs)("li", {
            className: En()("SkyblockLampLightOddsLine", "better" === ss.tone ? "Better" : "worse" === ss.tone ? "Worse" : "Same"),
            children: [(0, qn.jsx)("span", {
              className: "Before",
              children: ss.before
            }), (0, qn.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, qn.jsx)("span", {
              className: "After",
              children: ss.after
            })]
          }, ss.label)))
        }), (0, qn.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Gs.owned ? Gs.socketed ? (0, qn.jsxs)(qn.Fragment, {
            children: [(0, qn.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: cs("skyblockGame:lampLightSocketed")
            }), (0, qn.jsx)(yn.cb, {
              disabled: !us.canCommand,
              ariaLabel: cs("skyblockGame:lampLightRemoveLabel", {
                charm: Gs.name
              }),
              onClick: () => {
                ns.socket(null)
              },
              children: cs("skyblockGame:lampLightRemove")
            })]
          }) : (0, qn.jsx)(yn.h, {
            disabled: !us.canCommand || !Es.heldRod,
            ariaLabel: cs("skyblockGame:lampLightSocketLabel", {
              charm: Gs.name
            }),
            onClick: () => {
              ns.socket(Gs.id)
            },
            children: cs("skyblockGame:lampLightSocket")
          }) : (0, qn.jsx)(yn.h, {
            disabled: !us.canCommand || !Gs.affordable,
            ariaLabel: cs("skyblockGame:lampLightBuyLabel", {
              item: Gs.name,
              cost: Gs.cost
            }),
            onClick: () => {
              ns.buy(Gs.id)
            },
            children: Gs.cost
          })
        })]
      })
    }

    function GE(ss) {
      var ws;
      let {
        tint: Gs,
        view: us,
        controller: ns
      } = ss;
      const {
        t: cs
      } = (0, Pn.B)();
      return (0, qn.jsxs)("li", {
        className: En()("SkyblockLampLightTint", Gs.wearing && "Wearing"),
        style: {
          "--tint-colour": Gs.colour
        },
        children: [(null === (ws = us.sparkle) || void 0 === ws ? void 0 : ws.id) === Gs.id && (0, qn.jsx)(sE, {}, us.sparkle.count), (0, qn.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, qn.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Gs.name
        }), Gs.wearing ? (0, qn.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: cs("skyblockGame:lampLightWearing")
        }) : (0, qn.jsx)(yn.h, {
          disabled: !us.canCommand || !Gs.owned && !Gs.affordable,
          ariaLabel: Gs.owned ? cs("skyblockGame:lampLightWearLabel", {
            tint: Gs.name
          }) : cs("skyblockGame:lampLightBuyLabel", {
            item: Gs.name,
            cost: Gs.cost
          }),
          onClick: () => {
            Gs.owned ? ns.wearTint(Gs.id) : ns.buy(Gs.id)
          },
          children: Gs.owned ? cs("skyblockGame:lampLightWear") : Gs.cost
        })]
      })
    }

    function uE(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(lu, ws.getSnapshot()),
        {
          t: us
        } = (0, Pn.B)(),
        ns = Gs.shop;
      return (0, qn.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, qn.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, qn.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Gs.balance
          }), (0, qn.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Gs.releasing,
            className: En()("SkyblockLampLightSwitch", Gs.releasing && "On"),
            disabled: Gs.releasing ? "ready" !== Gs.status : !Gs.canCommand,
            onClick: () => {
              ws.setRelease(!Gs.releasing)
            },
            children: [(0, qn.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, qn.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), us("skyblockGame:lampLightRelease")]
          }), (0, qn.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: us("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Gs.notice && (0, qn.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Gs.notice
        }), null !== ns && (0, qn.jsxs)(qn.Fragment, {
          children: [(0, qn.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, qn.jsx)("h3", {
              children: us("skyblockGame:lampLightCharms")
            }), (0, qn.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: ns.oddsFor
            }), (0, qn.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((ss => (0, qn.jsx)("button", {
                type: "button",
                "aria-pressed": Gs.situation === ss,
                className: En()("SkyblockLampLightSituation", Gs.situation === ss && "Selected"),
                onClick: () => {
                  ws.setSituation(ss)
                },
                children: us("open" === ss ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, ss)))
            })]
          }), !ns.heldRod && (0, qn.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: us("skyblockGame:lampLightHoldRod")
          }), (0, qn.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: ns.charms.map((ss => (0, qn.jsx)(wE, {
              charm: ss,
              view: Gs,
              controller: ws
            }, ss.id)))
          }), (0, qn.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, qn.jsx)("h3", {
              children: us("skyblockGame:lampLightTints")
            })
          }), (0, qn.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, qn.jsxs)("li", {
              className: En()("SkyblockLampLightTint", "Islands", ns.wearingIslandColours && "Wearing"),
              children: [(0, qn.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, qn.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: us("skyblockGame:lampLightIslandColours")
              }), ns.wearingIslandColours ? (0, qn.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: us("skyblockGame:lampLightWearing")
              }) : (0, qn.jsx)(yn.h, {
                disabled: !Gs.canCommand,
                ariaLabel: us("skyblockGame:lampLightWearLabel", {
                  tint: us("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  ws.wearTint(null)
                },
                children: us("skyblockGame:lampLightWear")
              })]
            }), ns.tints.map((ss => (0, qn.jsx)(GE, {
              tint: ss,
              view: Gs,
              controller: ws
            }, ss.id)))]
          })]
        })]
      })
    }

    function nE(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(lu, ws.getSnapshot()),
        {
          t: us
        } = (0, Pn.B)();
      return Gs.releasing ? (0, qn.jsx)(Kn.h, {
        children: (0, qn.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            ws.setRelease(!1)
          },
          children: [(0, qn.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, qn.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [us("skyblockGame:lampLightReleasing"), " \xb7 ", Gs.balance]
          }), (0, qn.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: us("skyblockGame:lampLightKeepCatches")
          }), null !== Gs.gained && (0, qn.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Gs.gained.text
          }, Gs.gained.count)]
        })
      }) : null
    }

    function cE(ss) {
      let {
        island: ws,
        view: Gs,
        aim: us
      } = ss;
      const {
        t: ns
      } = (0, Pn.B)(), cs = ws.featuredFish;
      return (0, qn.jsxs)("li", {
        className: En()("SkyblockKeepersChairIsland", `Island-${ws.id}`, ws.favoured && "Aimed", !ws.relit && "Dark"),
        children: [(0, qn.jsx)("h3", {
          children: ws.name
        }), ws.relit && null !== cs ? (0, qn.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, qn.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: ns("skyblockGame:keepersChairTideNotice")
          }), (0, qn.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, qn.jsx)(bn.e, {
              itemName: cs.itemName,
              amount: 0
            })
          }), (0, qn.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: cs.displayName
          })]
        }) : (0, qn.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, qn.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: ns("skyblockGame:keepersChairDark")
          })
        }), ws.relit && (ws.favoured ? (0, qn.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: ns("skyblockGame:keepersChairAimed")
        }) : (0, qn.jsx)(yn.h, {
          className: "SkyblockKeepersChairAim",
          disabled: !Gs.canAim,
          ariaLabel: ns("skyblockGame:keepersChairAimLabel", {
            island: ws.name
          }),
          onClick: () => {
            us(ws.id)
          },
          children: ns("skyblockGame:keepersChairAim")
        }))]
      }, ws.favoured ? Gs.aimedCount : 0)
    }

    function EE(ss) {
      let {
        controller: ws,
        lampLight: Gs
      } = ss;
      const us = (0, xn.k)(Zu, ws.getSnapshot()),
        ns = (0, xn.k)(lu, Gs.getSnapshot()),
        [cs, Es] = (0, ys.useState)("lamp"),
        {
          t: Ks
        } = (0, Pn.B)(),
        bs = zn();
      if (!us.enabled) return null;
      const os = "light" === cs && ns.enabled;
      return (0, qn.jsx)(Dn.b, {
        show: us.open,
        close: ws.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, qn.jsxs)("section", {
          className: En()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", os && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: bs,
          onKeyDown: Fn,
          children: [(0, qn.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Ks("skyblockGame:keepersChairTitle")
              }), (0, qn.jsx)("p", {
                children: Ks(os ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, qn.jsx)(yn.n, {
              padIgnore: !0,
              ariaLabel: Ks("skyblockGame:keepersChairClose"),
              onClick: ws.dismiss
            })]
          }), ns.enabled && (0, qn.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((ss => (0, qn.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === ss === os,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === ss === os ? "true" : void 0,
              className: En()("SkyblockKeepersChairTab", "light" === ss === os && "Selected"),
              onClick: () => {
                Es(ss)
              },
              children: [Ks("lamp" === ss ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === ss && (0, qn.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: ns.balance
              })]
            }, ss)))
          }), os ? (0, qn.jsx)(uE, {
            controller: Gs
          }) : (0, qn.jsx)(JE, {
            view: us,
            controller: ws
          })]
        })
      })
    }

    function JE(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Pn.B)();
      return (0, qn.jsxs)(qn.Fragment, {
        children: [(0, qn.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: ws.islands.map((ss => (0, qn.jsx)(cE, {
            island: ss,
            view: ws,
            aim: Gs.aim
          }, ss.id)))
        }), null !== ws.almanac && (0, qn.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, qn.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: us("skyblockGame:passageTitle")
          }), (0, qn.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, qn.jsx)(Xc, {
              phase: ws.almanac.phase
            }), ws.almanac.phaseName]
          }), (0, qn.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, qn.jsx)(Xc, {
              phase: ws.almanac.nextPhase
            }), ws.almanac.next]
          })]
        }), (0, qn.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, qn.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: us("skyblockGame:keepersChairFavour")
          }), ws.aimed && (0, qn.jsx)(yn.cb, {
            className: "SkyblockKeepersChairRest",
            disabled: !ws.canAim,
            onClick: () => {
              Gs.aim(null)
            },
            children: us("skyblockGame:keepersChairRest")
          })]
        }), null !== ws.status && (0, qn.jsx)("p", {
          className: En()("SkyblockKeepersChairStatus", "refused" === ws.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: ws.status.text
        })]
      })
    }

    function KE(ss) {
      let {
        controller: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)(), us = (0, xn.k)(Pu, ws.getSnapshot());
      if (!us.enabled) return null;
      const ns = us.freshCount > 0 ? Gs("skyblockGame:reachLogOpenNews", {
        count: us.freshCount
      }) : Gs("skyblockGame:reachLogOpen");
      return (0, qn.jsx)(Kn.h, {
        placement: "statBars",
        children: (0, qn.jsxs)("button", {
          type: "button",
          className: En()("SkyblockReachLogButton", us.freshCount > 0 && "HasNews", us.pending && "Pending"),
          "aria-label": ns,
          title: ns,
          onClick: ws.ask,
          children: [us.news && (0, qn.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${us.newsToken}`), (0, qn.jsx)("span", {
            className: En()("SkyblockReachLogIcon", us.news && "Jump"),
            "aria-hidden": "true",
            children: (0, qn.jsx)(bn.e, {
              itemName: qu,
              amount: 0
            })
          }, `icon:${us.newsToken}`), us.freshCount > 0 && (0, qn.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: us.freshCount
          })]
        })
      })
    }

    function jE(ss) {
      let {
        gift: ws
      } = ss;
      return (0, qn.jsx)("li", {
        className: En()("SkyblockRegularsGift", ws.given && "Given"),
        children: ws.text
      })
    }

    function bE(ss) {
      let {
        regular: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)();
      return (0, qn.jsxs)("li", {
        className: En()("SkyblockRegularsCard", ws.tagged ? "Tagged" : "Untagged", ws.resting && "Resting"),
        children: [(0, qn.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, qn.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: ws.fishName,
            children: (0, qn.jsx)(bn.e, {
              itemName: ws.itemName,
              amount: 0
            })
          }), (0, qn.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, qn.jsx)("h3", {
              children: ws.name
            }), (0, qn.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: ws.fishName
            })]
          })]
        }), (0, qn.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: ws.line
        }), (0, qn.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, qn.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: ws.size
          }), ws.tagged && (0, qn.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: ws.resting ? Gs("skyblockGame:regularsResting") : ws.meetings
          })]
        }), (0, qn.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: ws.chance
        }), (0, qn.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: ws.gifts.map((ss => (0, qn.jsx)(jE, {
            gift: ss
          }, ss.text)))
        }), ws.history.length > 0 && (0, qn.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: ws.history.map(((ss, ws) => (0, qn.jsx)("li", {
            children: ss
          }, ws)))
        })]
      })
    }

    function oE(ss) {
      let {
        controller: ws,
        island: Gs
      } = ss;
      const {
        t: us
      } = (0, Pn.B)(), ns = (0, xn.k)(Ru, ws.getSnapshot()), cs = ns.islands.find((ss => ss.id === Gs));
      if (!ns.enabled || void 0 === cs) return null;
      const Es = us("skyblockGame:regularsOpen");
      return (0, qn.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Es,
        title: Es,
        onClick: () => {
          ws.openIsland(Gs)
        },
        children: [(0, qn.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: us("skyblockGame:regularsTitle")
        }), cs.regulars.map((ss => (0, qn.jsx)("span", {
          className: En()("SkyblockRegularsStripIcon", ss.tagged && "Tagged"),
          title: ss.name,
          children: (0, qn.jsx)(bn.e, {
            itemName: ss.itemName,
            amount: 0
          })
        }, ss.id)))]
      })
    }

    function ZE(ss) {
      var ws;
      let {
        controller: Gs
      } = ss;
      const us = (0, xn.k)(Ru, Gs.getSnapshot()),
        {
          t: ns
        } = (0, Pn.B)(),
        cs = zn();
      if (!us.enabled) return null;
      const Es = null !== (ws = us.islands.find((ss => ss.id === us.selected))) && void 0 !== ws ? ws : null;
      return (0, qn.jsx)(Dn.b, {
        show: us.open,
        close: Gs.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: cs,
          onKeyDown: Fn,
          children: [(0, qn.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: ns("skyblockGame:regularsTitle")
              }), (0, qn.jsx)("p", {
                children: ns("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, qn.jsx)(yn.n, {
              padIgnore: !0,
              onClick: Gs.dismiss
            })]
          }), (0, qn.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: us.islands.map((ss => {
              const ws = ss.id === us.selected;
              return (0, qn.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": ws,
                "data-pad-tab": !0,
                "data-pad-selected": ws ? "true" : void 0,
                className: En()("SkyblockReachLogTab", `Island-${ss.id}`, ws && "Selected", ss.charm.given && "GoldPage"),
                onClick: () => {
                  Gs.selectIsland(ss.id)
                },
                children: (0, qn.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ss.name
                })
              }, ss.id)
            }))
          }), (0, qn.jsxs)("div", {
            className: En()("SkyblockRegularsPage", null !== Es && `Island-${Es.id}`),
            role: "tabpanel",
            children: [(0, qn.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: ns("skyblockGame:regularsHow")
            }), null !== Es && (0, qn.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Es.regulars.map((ss => (0, qn.jsx)(bE, {
                regular: ss
              }, ss.id)))
            })]
          }), null !== Es && (0, qn.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, qn.jsx)("span", {
              className: En()("SkyblockRegularsCharm", Es.charm.given && "Given"),
              children: Es.charm.text
            })
          })]
        })
      })
    }
    const UE = [{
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
      PE = Array.from({
        length: 6
      }, ((ss, ws) => ({
        "--x": `${(88*(.618034*ws%1)).toFixed(1)}%`,
        "--y": `${(10+37*ws%70).toFixed(1)}%`,
        "--size": 7 + ws % 3 * 3 + "rem",
        "--drift-x": 3 * (ws % 3 - 1) + "rem",
        "--drift-y": 2 * (ws % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + ws % 4 * 3 + "s",
        "--delay": 2.5 * -ws + "s"
      }))),
      xE = Array.from({
        length: 14
      }, ((ss, ws) => ({
        "--left": `${(3+94*((.618034*ws+.3)%1)).toFixed(1)}%`,
        "--size": 4 + ws % 4 * 2 + "px",
        "--sway": ws % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*ws%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*ws%12).toFixed(2)}s`
      }))),
      qE = (0, ys.memo)((function(ss) {
        let {
          island: ws
        } = ss;
        return (0, qn.jsxs)("div", {
          className: En()("SkyblockReachLogDepths", null !== ws && `Island-${ws}`),
          "aria-hidden": "true",
          children: [UE.map(((ss, ws) => (0, qn.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: ss
          }, `shaft${ws}`))), PE.map(((ss, ws) => (0, qn.jsx)("span", {
            className: En()("SkyblockReachLogMote", ws % 2 === 1 && "Violet"),
            style: ss
          }, `mote${ws}`))), xE.map(((ss, ws) => (0, qn.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: ss
          }, `bubble${ws}`)))]
        })
      })),
      kE = 100;

    function QE(ss) {
      let {
        view: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)();
      if (null === ws || 0 === ws.total) return null;
      const us = kE * ws.aspect,
        ns = Gs("skyblockGame:hiddenWatersCount", {
          found: ws.found,
          total: ws.total
        });
      return (0, qn.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Gs("skyblockGame:hiddenWatersTitle")}: ${ns}`,
        children: [(0, qn.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${us}`,
          "aria-hidden": "true",
          children: [ws.islands.map(((ss, ws) => (0, qn.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (ss.left + ss.width / 2) * kE,
            cy: (ss.top + ss.height / 2) * us,
            rx: ss.width / 2 * kE,
            ry: ss.height / 2 * us
          }, ws))), ws.pins.map(((ss, ws) => (0, qn.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: ss.left * kE,
            cy: ss.top * us,
            r: 13
          }, ws)))]
        }), (0, qn.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, qn.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Gs("skyblockGame:hiddenWatersTitle")
          }), (0, qn.jsx)("span", {
            className: ws.found === ws.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: ns
          })]
        })]
      })
    }

    function ME(ss) {
      let {
        view: ws,
        island: Gs
      } = ss;
      const {
        t: us
      } = (0, Pn.B)(), ns = null === ws || void 0 === ws ? void 0 : ws.glimpses.get(Gs);
      return void 0 === ns || 0 === ns.length ? null : (0, qn.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, qn.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: us("skyblockGame:hiddenWatersGlimpsed")
        }), (0, qn.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: ns.map((ss => (0, qn.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, qn.jsx)(bn.e, {
              itemName: ss,
              amount: 0
            })
          }, ss)))
        })]
      })
    }
    const lE = ["Bronze", "Silver", "Gold"],
      CE = [{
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
      mE = CE.slice(0, 2);

    function gE(ss) {
      return ss ? CE : mE
    }

    function rE(ss) {
      let {
        fish: ws,
        letGoShown: Gs
      } = ss;
      const {
        t: us
      } = (0, Pn.B)();
      return (0, qn.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [lE.map(((ss, Gs) => {
          const ns = Gs < ws.marks;
          return (0, qn.jsx)("span", {
            className: En()("SkyblockReachLogPip", ss, ns && "Earned", ns && ws.fresh && Gs === ws.marks - 1 && "Newest"),
            title: us(xu[Gs])
          }, ss)
        })), (0, qn.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), gE(Gs).map(((ss, Gs) => (0, qn.jsx)("span", {
          className: En()("SkyblockReachLogRibbon", ss.className, !0 === ws.ribbons[Gs] && "Earned"),
          title: us(ss.titleKey)
        }, ss.className)))]
      })
    }

    function DE(ss) {
      let {
        letGoShown: ws,
        haloShown: Gs
      } = ss;
      const {
        t: us
      } = (0, Pn.B)();
      return (0, qn.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, qn.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: us("skyblockGame:reachLogMarks"),
          children: [(0, qn.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), us("skyblockGame:reachLogLegendMarks")]
        }), gE(ws).map((ss => (0, qn.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: us(ss.titleKey),
          children: [(0, qn.jsx)("span", {
            className: En()("SkyblockReachLogRibbon", ss.className, "Earned")
          }), us(ss.legendKey)]
        }, ss.className))), (0, qn.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: us("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, qn.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), us("skyblockGame:reachLogLegendGlimmer")]
        }), Gs && (0, qn.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: us("skyblockGame:reachLogHaloTitle"),
          children: [(0, qn.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), us("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function yE(ss) {
      let {
        returner: ws
      } = ss;
      return (0, qn.jsxs)("div", {
        className: En()("SkyblockReachLogReturner", ws.back && "Back"),
        children: [(0, qn.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, qn.jsx)(bn.e, {
            itemName: ws.itemName,
            amount: 0
          })
        }), (0, qn.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: ws.line
        })]
      })
    }

    function FE(ss) {
      let {
        fish: ws,
        letGoShown: Gs
      } = ss;
      const {
        t: us
      } = (0, Pn.B)();
      return (0, qn.jsxs)("li", {
        className: En()("SkyblockReachLogCard", ws.caught ? "Caught" : "Unknown", ws.marks >= 3 && "GoldCard", ws.fresh && "Fresh", ws.visitor && "Visitor"),
        children: [ws.visitor && (0, qn.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: us("skyblockGame:reachLogVisitor")
        }), ws.fresh && Array.from({
          length: 4
        }, ((ss, ws) => (0, qn.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, ws))), (0, qn.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [ws.halo && (0, qn.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: us("skyblockGame:reachLogHaloTitle")
          }), (0, qn.jsx)(bn.e, {
            itemName: ws.itemName,
            amount: 0
          }), ws.glimmer && (0, qn.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: us("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, qn.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: ws.name
        }), (0, qn.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: ws.chance
        }), (0, qn.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: ws.best
        }), (0, qn.jsx)(rE, {
          fish: ws,
          letGoShown: Gs
        })]
      })
    }

    function zE(ss) {
      let {
        page: ws,
        letGoShown: Gs,
        hiddenWaters: us
      } = ss;
      const {
        t: ns
      } = (0, Pn.B)();
      return ws.awake ? (0, qn.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: ws.fish.map((ss => (0, qn.jsx)(FE, {
          fish: ss,
          letGoShown: Gs
        }, ss.itemName)))
      }) : (0, qn.jsxs)(qn.Fragment, {
        children: [(0, qn.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: ns("skyblockGame:reachLogAsleep")
        }), (0, qn.jsx)(ME, {
          view: us,
          island: ws.id
        })]
      })
    }

    function OE(ss) {
      var ws, Gs;
      let {
        controller: us,
        regulars: ns,
        hiddenWaters: cs
      } = ss;
      const Es = (0, xn.k)(Pu, us.getSnapshot()),
        Ks = function(ss) {
          return (0, xn.k)(vu, ss.getSnapshot())
        }(cs),
        bs = (0, xn.k)(Ru, ns.getSnapshot()),
        {
          t: os
        } = (0, Pn.B)(),
        Zs = zn();
      if (!Es.enabled) return null;
      const Us = null !== (ws = Es.pages.find((ss => ss.id === Es.selected))) && void 0 !== ws ? ws : null;
      return (0, qn.jsx)(Dn.b, {
        show: Es.open,
        close: us.dismiss,
        togglePointerLock: !1,
        className: En()("SkyblockSkillsOverlay", bs.open && "SkyblockReachLogUnderLedger"),
        children: (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Zs,
          onKeyDown: Fn,
          children: [(0, qn.jsx)(qE, {
            island: null !== (Gs = null === Us || void 0 === Us ? void 0 : Us.id) && void 0 !== Gs ? Gs : null
          }), (0, qn.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: os("skyblockGame:reachLogTitle")
              }), (0, qn.jsx)("p", {
                children: os("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, qn.jsx)(QE, {
              view: Ks
            }), (0, qn.jsx)(yn.n, {
              padIgnore: !0,
              onClick: us.dismiss
            })]
          }), (0, qn.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Es.pages.map((ss => {
              const ws = ss.id === Es.selected,
                Gs = ss.fish.some((ss => ss.fresh));
              return (0, qn.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": ws,
                "data-pad-tab": !0,
                "data-pad-selected": ws ? "true" : void 0,
                className: En()("SkyblockReachLogTab", `Island-${ss.id}`, ws && "Selected", !ss.awake && "Asleep", ss.gold && "GoldPage", Gs && "HasNews"),
                onClick: () => {
                  us.selectPage(ss.id)
                },
                children: [(0, qn.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: ss.name
                }), ss.awake && (0, qn.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: os("skyblockGame:reachLogCaughtCount", {
                    caught: ss.caught,
                    total: ss.total
                  })
                })]
              }, ss.id)
            }))
          }), (0, qn.jsxs)("div", {
            className: En()("SkyblockReachLogPage", null !== Us && `Island-${Us.id}`),
            role: "tabpanel",
            children: [null !== Us && (0, qn.jsx)(zE, {
              page: Us,
              letGoShown: Es.letGoShown,
              hiddenWaters: Ks
            }), !0 === (null === Us || void 0 === Us ? void 0 : Us.awake) && null !== Us.returner && (0, qn.jsx)(yE, {
              returner: Us.returner
            }), !0 === (null === Us || void 0 === Us ? void 0 : Us.awake) && (0, qn.jsx)(oE, {
              controller: ns,
              island: Us.id
            })]
          }), (0, qn.jsx)("footer", {
            className: En()("SkyblockReachLogFooter", null !== Us && `Island-${Us.id}`, !0 === (null === Us || void 0 === Us ? void 0 : Us.gold) && "GoldPage"),
            children: !0 === (null === Us || void 0 === Us ? void 0 : Us.gold) ? (0, qn.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: os("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, qn.jsxs)(qn.Fragment, {
              children: [(0, qn.jsx)(DE, {
                letGoShown: Es.letGoShown,
                haloShown: !0 === (null === Us || void 0 === Us ? void 0 : Us.fish.some((ss => ss.halo)))
              }), (0, qn.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: os("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var IE = Gs(7107);

    function eE(ss) {
      let {
        conversation: ws,
        completedLabel: Gs
      } = ss;
      return (0, qn.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, qn.jsxs)("header", {
          children: [(0, qn.jsx)("h3", {
            children: ws.questName
          }), ws.completed && (0, qn.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Gs
          })]
        }), ws.lines.map((ss => (0, qn.jsx)(IE.d, {
          display: ss.display
        }, ss.key)))]
      })
    }

    function BE(ss) {
      let {
        controller: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)(), us = (0, xn.k)(au, ws.getSnapshot()), ns = zn();
      if (!us.enabled) return null;
      const cs = !us.loading && 0 === us.conversations.length;
      return (0, qn.jsx)(Dn.b, {
        show: us.open,
        close: ws.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: ns,
          onKeyDown: Fn,
          children: [(0, qn.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Gs("skyblockDialogue:title")
              }), (0, qn.jsx)("p", {
                children: Gs("skyblockDialogue:intro")
              })]
            }), (0, qn.jsx)(yn.n, {
              padIgnore: !0,
              onClick: ws.dismiss
            })]
          }), (0, qn.jsxs)("div", {
            className: En()("SkyblockDialogueBody", {
              SingleColumn: null !== us.questFocus || 0 === us.characters.length
            }),
            children: [null === us.questFocus && us.characters.length > 0 && (0, qn.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: us.characters.map((ss => (0, qn.jsx)(yn.h, {
                className: En()("SkyblockDialogueCharacter", {
                  Selected: ss.selected
                }),
                onClick: () => {
                  ws.selectCharacter(ss.id)
                },
                children: (0, qn.jsx)(Zn.b, {
                  text: ss.styling
                })
              }, ss.id)))
            }), (0, qn.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== us.questFocus && (0, qn.jsx)(yn.h, {
                className: "SkyblockDialogueBack",
                onClick: ws.showCharacters,
                children: Gs("skyblockDialogue:allCharacters")
              }), us.loading && (0, qn.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Gs("skyblockDialogue:loading")
              }), cs && (0, qn.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Gs(null === us.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), us.conversations.map((ss => (0, qn.jsx)(eE, {
                conversation: ss,
                completedLabel: us.completedLabel
              }, ss.questId)))]
            })]
          })]
        })
      })
    }

    function HE(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(du, ws.getSnapshot()),
        {
          t: us
        } = (0, Pn.B)(),
        ns = zn();
      return Gs.enabled ? (0, qn.jsx)(Dn.b, {
        show: Gs.open,
        close: ws.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: ns,
          onKeyDown: Fn,
          children: [(0, qn.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: us("skyblockGame:autographBook")
              }), (0, qn.jsx)("p", {
                children: us("skyblockGame:autographBookIntro")
              })]
            }), (0, qn.jsx)(yn.n, {
              padIgnore: !0,
              onClick: ws.dismiss
            })]
          }), (0, qn.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, qn.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, qn.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, qn.jsx)("strong", {
                  children: Gs.total
                }), (0, qn.jsx)("span", {
                  children: us("skyblockGame:autographTotal")
                })]
              }), (0, qn.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, qn.jsx)("strong", {
                  children: Gs.rankTotal
                }), (0, qn.jsx)("span", {
                  children: us("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Gs.entries.length ? (0, qn.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: us("skyblockGame:autographBookEmpty")
            }) : (0, qn.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Gs.entries.map((ss => (0, qn.jsxs)("li", {
                className: En()("SkyblockAutograph", {
                  Ranked: null !== ss.rank
                }),
                style: null === ss.rank ? void 0 : {
                  color: ss.rank.colour
                },
                children: [null !== ss.rank && (0, qn.jsx)(fn.e, {
                  className: "SkyblockAutographRankIcon",
                  name: ss.rank.icon,
                  kit: (0, fn.g)(ss.rank.icon)
                }), (0, qn.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, qn.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: ss.name
                  }), (0, qn.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== ss.rank && (0, qn.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: ss.rank.label
                    }), (0, qn.jsx)("span", {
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
    const TE = (0, ys.memo)((function(ss) {
        let {
          controller: ws
        } = ss;
        return (0, qn.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: ws.display.mountWaypoint,
          children: [(0, qn.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, qn.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, qn.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, qn.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, qn.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, qn.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      hE = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function SE(ss) {
      return "next" === ss.phase ? "\u2192" : hE[ss.kind]
    }
    const tE = (0, ys.memo)((function(ss) {
      let {
        controller: ws,
        display: Gs
      } = ss;
      const us = (0, xn.k)(Aw, ws.getNotificationSnapshot()),
        [ns, cs] = (0, ys.useState)(!1);
      return (0, xn.i)("qteStateUpdated", (ss => {
        cs(ss.isActive)
      })), (0, qn.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (ns ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [us && (0, qn.jsxs)("div", {
          className: `SkyblockQuestNotification ${us.kind} ${us.phase}`,
          style: {
            "--quest-notification-duration": `${us.durationMs}ms`,
            ...us.accent && {
              "--quest-notification-accent": us.accent
            }
          },
          children: [(0, qn.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (us.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, qn.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: SE(us)
            }), us.iconItem && (0, qn.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, qn.jsx)(bn.e, {
                itemName: us.iconItem,
                amount: 0
              })
            })]
          }), (0, qn.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, qn.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: us.title
            }), (0, qn.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, qn.jsx)(Wn.d, {
                text: us.name
              })
            }), us.description && (0, qn.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, qn.jsx)(Wn.d, {
                text: us.description
              })
            }), us.reward && (0, qn.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, qn.jsx)(Wn.d, {
                text: us.reward
              })
            })]
          })]
        }, us.token), (null === us || void 0 === us ? void 0 : us.waypointNameKey) && (0, qn.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": us.waypointNameKey,
          "data-notification-token": us.token,
          ref: Gs.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${us.token}`)]
      })
    }));

    function RE(ss) {
      const ws = parseInt(ss.replace("#", ""), 16);
      return `${ws>>16&255}, ${ws>>8&255}, ${255&ws}`
    }
    const WE = (0, ys.memo)((function(ss) {
      let {
        controller: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)(), us = (0, xn.k)(gG, ws.getSnapshot());
      if (!us) return null;
      const ns = "arrival" === us.phase;
      return (0, qn.jsxs)("div", {
        className: En()("SkyblockPortalTransit", {
          Departure: !ns,
          Arrival: ns
        }),
        style: {
          "--portal-rgb": RE(us.colour),
          "--portal-duration": `${us.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, qn.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, qn.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            ws.finishArrival(us.token)
          }
        }), (0, qn.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, qn.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !ns && (0, qn.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Gs("skyblockGame:portalTransitHeading")
          }), (0, qn.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Gs(us.zoneNameKey)
          })]
        })]
      }, us.token)
    }));

    function VE() {
      const ss = document.querySelector(".SkyblockHudCoins"),
        ws = null === ss || void 0 === ss ? void 0 : ss.getBoundingClientRect();
      return ws && ws.width > 0 ? {
        x: ws.left + Math.min(ws.width, 24) / 2,
        y: ws.top + ws.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function LE(ss) {
      return {
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2
      }
    }

    function pE() {
      var ss;
      const ws = null === (ss = document.querySelector(".HotBar")) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
      return ws && ws.width > 0 ? LE(ws) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function vE(ss) {
      let {
        items: ws,
        origins: Gs,
        target: us
      } = ss;
      return (0, qn.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: ws.map(((ss, ws) => {
          const ns = Gs[ws];
          return (0, qn.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${ns.x}px`,
              top: `${ns.y}px`,
              "--item-dx": us.x - ns.x + "px",
              "--item-dy": us.y - ns.y + "px",
              "--item-delay": 2e3 + 160 * ws + "ms",
              "--item-flight": "700ms"
            },
            children: (0, qn.jsx)(bn.e, {
              itemName: ss.dailyRewardItemName,
              amount: 0
            })
          }, ss.dailyRewardItemName)
        }))
      })
    }

    function YE(ss, ws) {
      const Gs = -Math.PI / 2 + 1.25 * (ss / (ws - 1) * 2 - 1),
        us = 70 + ss % 3 * 22;
      return {
        x: Math.cos(Gs) * us,
        y: Math.sin(Gs) * us * .7
      }
    }

    function aE(ss) {
      let {
        origin: ws,
        target: Gs,
        count: us
      } = ss;
      const ns = [];
      for (let cs = 0; cs < us; cs++) {
        const ss = YE(cs, us);
        ns.push((0, qn.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${ws.x}px`,
            top: `${ws.y}px`,
            "--coin-bx": `${ss.x}px`,
            "--coin-by": `${ss.y}px`,
            "--coin-dx": Gs.x - ws.x + "px",
            "--coin-dy": Gs.y - ws.y + "px",
            "--coin-delay": `${OG(cs,us)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, qn.jsx)(bn.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, cs))
      }
      return (0, qn.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: ns
      })
    }

    function fE(ss) {
      let {
        day: ws
      } = ss;
      const Gs = Fs[ws - 1];
      return (0, qn.jsxs)(qn.Fragment, {
        children: [(0, qn.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, qn.jsx)(bn.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, Un.e)(Gs.dailyRewardCoins)]
        }), Gs.dailyRewardItems.map((ss => (0, qn.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, qn.jsx)(bn.e, {
            itemName: ss.dailyRewardItemName,
            amount: 0
          }), "\xd7", ss.dailyRewardItemAmount]
        }, ss.dailyRewardItemName)))]
      })
    }

    function NE(ss) {
      let {
        day: ws
      } = ss;
      const Gs = Os(ws);
      return (0, qn.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Fs.map(((ss, us) => {
          const ns = us + 1;
          return (0, qn.jsxs)("li", {
            className: En()("SkyblockDailyRewardTile", {
              Claimed: ns < ws && ns !== Gs,
              Today: ns === ws,
              Tomorrow: ns === Gs,
              Jackpot: ns === zs
            }),
            children: [(0, qn.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: ns
            }), (0, qn.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, qn.jsx)(bn.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, Un.e)(ss.dailyRewardCoins)]
            }), ss.dailyRewardItems.map((ss => (0, qn.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, qn.jsx)(bn.e, {
                itemName: ss.dailyRewardItemName,
                amount: 0
              }), "\xd7", ss.dailyRewardItemAmount]
            }, ss.dailyRewardItemName)))]
          }, ns)
        }))
      })
    }

    function XE(ss) {
      let {
        view: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)(), us = (0, ys.useRef)(null), ns = (0, ys.useRef)(null), [cs, Es] = (0, ys.useState)(null);
      (0, ys.useLayoutEffect)((() => {
        var ss;
        const ws = null === (ss = us.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
        if (ws) {
          var Gs, cs;
          const ss = Array.from(null !== (Gs = null === (cs = ns.current) || void 0 === cs ? void 0 : cs.children) && void 0 !== Gs ? Gs : [], (ss => LE(ss.getBoundingClientRect())));
          Es({
            origin: LE(ws),
            target: VE(),
            itemOrigins: ss,
            itemTarget: pE()
          })
        }
      }), []);
      const Ks = Os(ws.day),
        bs = function(ss, ws) {
          const [Gs, us] = (0, ys.useState)((() => (0, hw.b)() ? ss : 0));
          return (0, ys.useEffect)((() => {
            if ((0, hw.b)()) return;
            const Gs = performance.now();
            let ns = 0;
            const cs = Es => {
              const Ks = Math.min(Math.max((Es - Gs) / ws, 0), 1);
              us(Math.round(ss * (1 - (1 - Ks) ** 3))), Ks < 1 && (ns = requestAnimationFrame(cs))
            };
            return ns = requestAnimationFrame(cs), () => {
              cancelAnimationFrame(ns)
            }
          }), [ss, ws]), Gs
        }(ws.coins, 450);
      return (0, qn.jsxs)("div", {
        className: En()("SkyblockDailyReward", {
          Jackpot: ws.day === zs
        }),
        style: {
          "--daily-duration": `${ws.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, qn.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, qn.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, qn.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, qn.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Gs("skyblockGame:dailyRewardTitle")
            }), (0, qn.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Gs("skyblockGame:dailyRewardDay", {
                day: String(ws.day)
              })
            })]
          }), (0, qn.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: us,
            children: [(0, qn.jsx)(bn.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, qn.jsxs)("span", {
              children: ["+", (0, Un.e)(bs)]
            })]
          }), ws.items.length > 0 && (0, qn.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: ns,
            children: ws.items.map((ss => (0, qn.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, qn.jsx)(bn.e, {
                itemName: ss.dailyRewardItemName,
                amount: 0
              }), "\xd7", ss.dailyRewardItemAmount]
            }, ss.dailyRewardItemName)))
          }), (0, qn.jsx)(NE, {
            day: ws.day
          }), (0, qn.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Gs("skyblockGame:dailyRewardComeBack"), (0, qn.jsx)(fE, {
              day: Ks
            })]
          })]
        }), null !== cs && (0, qn.jsx)(aE, {
          origin: cs.origin,
          target: cs.target,
          count: ws.flyingCoins
        }), null !== cs && cs.itemOrigins.length === ws.items.length && (0, qn.jsx)(vE, {
          items: ws.items,
          origins: cs.itemOrigins,
          target: cs.itemTarget
        })]
      })
    }
    const AE = (0, ys.memo)((function(ss) {
        let {
          controller: ws
        } = ss;
        const Gs = (0, xn.k)(yG, ws.getSnapshot());
        return Gs ? (0, qn.jsx)(XE, {
          view: Gs
        }, Gs.token) : null
      })),
      dE = "Gold Coin";

    function iE(ss) {
      return 650 + 220 * ss
    }

    function sJ(ss) {
      return {
        "--letter-delay": `${iE(ss)}ms`,
        "--letter-land": `${iE(ss)+300}ms`
      }
    }

    function wJ(ss) {
      let {
        letterCount: ws
      } = ss;
      return (0, qn.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, qn.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, qn.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, qn.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: ws
        }, ((ss, ws) => (0, qn.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: sJ(ws),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, ws)))]
      })
    }

    function GJ(ss) {
      var ws, Gs, us;
      let {
        letter: ns,
        index: cs
      } = ss;
      const {
        t: Es
      } = (0, Pn.B)(), Ks = null !== (ws = null === (Gs = ns.items[0]) || void 0 === Gs ? void 0 : Gs.itemName) && void 0 !== ws ? ws : dE;
      return (0, qn.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: sJ(cs),
        children: [(0, qn.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, qn.jsx)(bn.e, {
            itemName: Ks,
            amount: 0
          })
        }), (0, qn.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Es(ns.reasonKey, null !== (us = ns.reasonParams) && void 0 !== us ? us : void 0)
        }), (0, qn.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [ns.coins > 0 && (0, qn.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, qn.jsx)(bn.e, {
              itemName: dE,
              amount: 0
            }), "+", (0, Un.e)(ns.coins)]
          }), ns.items.map(((ss, ws) => (0, qn.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, qn.jsx)(bn.e, {
              itemName: ss.itemName,
              amount: 0
            }), ss.label, " \xd7", ss.amount]
          }, ws)))]
        })]
      })
    }

    function uJ(ss) {
      let {
        view: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)();
      return (0, qn.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${ws.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${iE(ws.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, qn.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, qn.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, qn.jsx)(wJ, {
              letterCount: ws.letters.length
            }), (0, qn.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Gs("skyblockGame:mailboxTitle")
            })]
          }), (0, qn.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: ws.letters.map(((ss, ws) => (0, qn.jsx)(GJ, {
              letter: ss,
              index: ws
            }, ws)))
          }), ws.more > 0 && (0, qn.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Gs("skyblockGame:mailboxMore", {
              count: String(ws.more)
            })
          })]
        })
      })
    }
    const nJ = (0, ys.memo)((function(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(eG, ws.getSnapshot());
      return Gs ? (0, qn.jsx)(uJ, {
        view: Gs
      }, Gs.token) : null
    }));

    function cJ(ss) {
      let {
        controller: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)(), us = (0, xn.k)(mu, ws.getSnapshot());
      if (null === us) return null;
      const ns = us.fullSet ? "empty" === us.fuelState ? {
        text: Gs("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Gs("skyblockGame:magmawardHudFullSet", {
          worn: String(us.wornCount)
        }),
        tone: "partial"
      };
      return (0, qn.jsx)(Kn.h, {
        placement: "statBars",
        children: (0, qn.jsxs)("div", {
          className: En()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${us.fuelState}`, {
            "SkyblockMagmawardHud-partial": !us.fullSet,
            "SkyblockMagmawardHud-armed": us.fullSet && "empty" !== us.fuelState
          }),
          children: [null !== us.flare && (0, qn.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${us.flare}`
          }, `flare:${us.flareToken}`), (0, qn.jsx)("div", {
            className: En()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: us.setLit
            }),
            children: us.pieces.map(((ss, ws) => (0, qn.jsx)("div", {
              className: En()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: ss.worn,
                SkyblockMagmawardPieceJustWorn: ss.justWorn
              }),
              children: (0, qn.jsx)(bn.e, {
                itemName: ss.itemName,
                amount: 0
              })
            }, `${ws}:${ss.wornToken}`)))
          }, `pieces:${us.setLitToken}`), (0, qn.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, qn.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, qn.jsxs)("div", {
              className: En()("SkyblockMagmawardFuelCounter", us.pulse && `SkyblockMagmawardFuelCounter-${us.pulse}`),
              children: [(0, qn.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, qn.jsx)(bn.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, qn.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: us.fuel
              })]
            }, `counter:${us.pulseToken}`), "burn" === us.pulse && (0, qn.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${us.pulseToken}`)]
          }), ns && (0, qn.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${ns.tone} SmallTextBold`,
            children: ns.text
          })]
        })
      })
    }

    function EJ(ss) {
      let {
        controller: ws
      } = ss;
      const {
        t: Gs,
        selectedLanguage: us
      } = (0, Pn.B)(), ns = (0, xn.k)(ru, ws.getSnapshot());
      return null === ns ? null : (0, qn.jsx)(Kn.h, {
        placement: "statBars",
        children: (0, qn.jsxs)("div", {
          className: En()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: ns.inRange
          }),
          style: {
            "--glowtide-colour": ns.colour
          },
          "aria-label": Gs("skyblockGame:glowtideChipLabel"),
          children: [(0, qn.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), ns.inRange ? (0, qn.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Gs("skyblockGame:glowtideChipInRange")
          }, `call:${ns.inRangeToken}`) : (0, qn.jsxs)(qn.Fragment, {
            children: [(0, qn.jsx)("div", {
              ref: ws.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, qn.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Gs("skyblockGame:waypointDistance", {
                oU: gs(ns.oU, us.code)
              })
            })]
          })]
        })
      })
    }

    function JJ(ss) {
      let {
        controller: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)(), us = (0, xn.k)(yu, ws.getSnapshot());
      return null === us ? null : (0, qn.jsx)(Kn.h, {
        placement: "statBars",
        children: (0, qn.jsxs)("div", {
          className: En()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: us.full
          }),
          "aria-label": Gs("skyblockGame:glowMeterLabel", {
            fill: String(us.fill),
            capacity: String(us.capacity)
          }),
          children: [us.burst && (0, qn.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${us.burstToken}`), (0, qn.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, qn.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${us.ratio})`
              }
            }), us.gained && (0, qn.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${us.gainToken}`), us.full && Array.from({
              length: 5
            }, ((ss, ws) => (0, qn.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, ws)))]
          }), us.full && us.rares.map((ss => (0, qn.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, qn.jsx)(bn.e, {
              itemName: ss,
              amount: 0
            })
          }, ss))), us.ready && (0, qn.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, qn.jsx)("span", {
              children: Gs("skyblockGame:glowMeterReady")
            })
          }, `ready:${us.fullToken}`)]
        })
      })
    }

    function KJ(ss) {
      let {
        controller: ws
      } = ss;
      const {
        t: Gs
      } = (0, Pn.B)(), us = (0, xn.k)(zu, ws.getSnapshot());
      if (null === us) return null;
      const ns = "waiting" === us.phase,
        cs = {
          animationDuration: `${us.waitMs}ms`,
          animationDelay: -us.elapsedMs + "ms"
        },
        Es = ns ? void 0 : {
          animationDuration: `${us.waitMs}ms`
        };
      return (0, qn.jsxs)("div", {
        className: ns ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [ns && (0, qn.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((ss, ws) => (0, qn.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, ws))), (0, qn.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: cs
          }), (0, qn.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, qn.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, qn.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: cs
            })]
          }), (0, qn.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, qn.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Es,
          children: Gs(us.line)
        }, us.lineIndex)]
      }, us.token)
    }

    function jJ(ss) {
      let {
        chart: ws,
        showHere: Gs,
        className: us
      } = ss;
      return (0, qn.jsx)("div", {
        className: En()("SkyblockTideChartGrid", us, null !== ws.pictureName && "Complete"),
        "aria-hidden": "true",
        children: ws.cells.map(((ss, us) => {
          const ns = 0 !== (ws.pulseCells & 1 << us),
            cs = ws.castCell === us;
          return (0, qn.jsx)("span", {
            className: En()("SkyblockTideChartCell", `Cell-${ss}`, ns && "Pulse", cs && "Cast", Gs && ws.hereCell === us && "Here")
          }, `${us}:${ns?`p${ws.pulseToken}`:""}:${cs?`c${ws.castToken}`:""}`)
        }))
      })
    }

    function bJ(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(Iu, ws.getSnapshot()),
        {
          t: us
        } = (0, Pn.B)(),
        ns = Gs.chip;
      if (!Gs.enabled || null === ns) return null;
      const cs = us("skyblockGame:tideChartsChipLabel", {
        island: ns.islandName,
        lit: String(ns.lit),
        ink: String(ns.ink)
      });
      return (0, qn.jsx)(Kn.h, {
        placement: "statBars",
        children: (0, qn.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: En()("SkyblockTideChartsChip", Gs.open && "Open", null !== ns.pictureName && "Complete"),
          "aria-label": cs,
          title: cs,
          onMouseDown: ss => {
            ss.preventDefault()
          },
          onClick: ws.toggle,
          children: [(0, qn.jsx)(jJ, {
            chart: ns,
            showHere: !1,
            className: "Mini"
          }), (0, qn.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [ns.lit, "/", ns.ink]
          })]
        })
      })
    }

    function oJ(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, xn.k)(Iu, ws.getSnapshot()),
        {
          t: us
        } = (0, Pn.B)(),
        ns = zn(),
        cs = Gs.card;
      return Gs.enabled && null !== cs ? (0, qn.jsx)(Dn.b, {
        show: Gs.open,
        close: ws.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, qn.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: ns,
          onKeyDown: Fn,
          children: [(0, qn.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, qn.jsxs)("div", {
              children: [(0, qn.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: us("skyblockGame:tideChartsTitle")
              }), (0, qn.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: us("skyblockGame:tideChartsIntro")
              })]
            }), (0, qn.jsx)(yn.n, {
              padIgnore: !0,
              ariaLabel: us("skyblockGame:tideChartsClose"),
              onClick: ws.dismiss
            })]
          }), Gs.tabs.length > 1 && (0, qn.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": us("skyblockGame:tideChartsIslands"),
            children: Gs.tabs.map((ss => (0, qn.jsx)("button", {
              type: "button",
              className: En()("SkyblockTideChartsTab", ss.selected && "Selected"),
              "aria-pressed": ss.selected,
              onClick: () => {
                ws.IU(ss.island)
              },
              children: ss.name
            }, ss.island)))
          }), (0, qn.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, qn.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": cs.gridLabel,
              children: (0, qn.jsx)(jJ, {
                chart: cs,
                showHere: !0,
                className: "Large"
              })
            }), (0, qn.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, qn.jsx)("h3", {
                children: cs.islandName
              }), (0, qn.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: cs.litText
              }), null === cs.pictureName ? (0, qn.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: us("skyblockGame:tideChartsPictureHidden")
              }) : (0, qn.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: us("skyblockGame:tideChartsPictureRevealed", {
                  picture: cs.pictureName
                })
              }, cs.pictureName), (0, qn.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, qn.jsxs)("li", {
                  children: [(0, qn.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), us("skyblockGame:tideChartsLegendLit")]
                }), (0, qn.jsxs)("li", {
                  children: [(0, qn.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), us("skyblockGame:tideChartsLegendClear")]
                }), null !== cs.hereCell && (0, qn.jsxs)("li", {
                  children: [(0, qn.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), us("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, qn.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, qn.jsx)("span", {
                  children: Gs.turnsText
                }), (0, qn.jsx)("span", {
                  children: Gs.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function ZJ(ss) {
      var ws;
      let {
        controller: Gs
      } = ss;
      const {
        selectedLanguage: us
      } = (0, Pn.B)(), ns = us.code;
      (0, ys.useEffect)((() => {
        Gs.setTranslator(((ss, ws) => (0, Pn.z)(ns, ss, ws)), ns, ((ss, ws) => (0, Pn.w)(ns, ss, ws)))
      }), [Gs, ns]);
      const cs = (0, xn.k)(Zs, Gs.map.getSnapshot()),
        {
          openInGameMenuName: Es
        } = (0, Jn.t)(["openInGameMenuName"]);
      return (0, qn.jsxs)(qn.Fragment, {
        children: [(0, qn.jsx)(tE, {
          controller: Gs.quests,
          display: Gs.navigation.display
        }), cs.enabled && !Es && (0, qn.jsx)(Sn, {
          controller: Gs.navigation
        }), (0, qn.jsx)(kn, {
          controller: Gs,
          minimap: cs.enabled && (null === (ws = cs.presentation) || void 0 === ws ? void 0 : ws.minimap) && (0, qn.jsx)(hn, {
            view: cs.presentation.minimap,
            navigation: Gs.navigation,
            controller: Gs.map
          }),
          children: (0, qn.jsx)(an, {
            controller: Gs.quests,
            surface: "hud"
          })
        }), (0, qn.jsx)(TE, {
          controller: Gs.navigation
        }), (0, qn.jsx)(WE, {
          controller: Gs.portalTransit
        }), (0, qn.jsx)(AE, {
          controller: Gs.dailyReward
        }), (0, qn.jsx)(nJ, {
          controller: Gs.mailbox
        }), (0, qn.jsx)(cJ, {
          controller: Gs.magmaward
        }), (0, qn.jsx)(EJ, {
          controller: Gs.glowtide
        }), (0, qn.jsx)(Ac, {
          controller: Gs.passage
        }), (0, qn.jsx)(bJ, {
          controller: Gs.tideCharts
        }), (0, qn.jsx)(JJ, {
          controller: Gs.glowMeter
        }), (0, qn.jsx)(KE, {
          controller: Gs.reachLog
        }), (0, qn.jsx)(KJ, {
          controller: Gs.hushWait
        }), (0, qn.jsx)(nE, {
          controller: Gs.lampLight
        }), (0, qn.jsx)(tn, {
          controller: Gs.skills,
          surface: "hud"
        })]
      })
    }

    function UJ(ss) {
      let {
        controller: ws
      } = ss;
      return (0, qn.jsxs)(qn.Fragment, {
        children: [(0, qn.jsx)(Tn, {
          controller: ws.map,
          navigation: ws.navigation
        }), (0, qn.jsx)(tn, {
          controller: ws.skills,
          surface: "menu"
        }), (0, qn.jsx)(an, {
          controller: ws.quests,
          surface: "menu"
        }), (0, qn.jsx)(Fc, {
          controller: ws.dungeons
        }), (0, qn.jsx)(Ic, {
          controller: ws.collections
        }), (0, qn.jsx)(Hc, {
          controller: ws.questGraph
        }), (0, qn.jsx)(Rc, {
          controller: ws.forge
        }), (0, qn.jsx)(Nc, {
          controller: ws.smuggler
        }), (0, qn.jsx)(EE, {
          controller: ws.keepersChair,
          lampLight: ws.lampLight
        }), (0, qn.jsx)(OE, {
          controller: ws.reachLog,
          regulars: ws.regulars,
          hiddenWaters: ws.hiddenWaters
        }), (0, qn.jsx)(ZE, {
          controller: ws.regulars
        }), (0, qn.jsx)(ic, {
          controller: ws.passage
        }), (0, qn.jsx)(oJ, {
          controller: ws.tideCharts
        }), (0, qn.jsx)(BE, {
          controller: ws.dialogue
        }), (0, qn.jsx)(HE, {
          controller: ws.autographs
        })]
      })
    }
    var PJ = Gs(40179);
    const xJ = WG + fG;

    function qJ(ss, ws) {
      const Gs = [{
        sound: "rpgKnifeSlice1",
        beat: WG,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: WG,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: WG,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: WG,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: WG,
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
        IU: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: xJ + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        IU: !0,
        beat: xJ + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: xJ + 60,
        lead: 180,
        volume: .5 + .06 * ss,
        rate: .82 + .07 * ss
      }];
      return ss >= 4 && Gs.push({
        sound: "exp_levelup",
        beat: xJ + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), ws && Gs.push({
        sound: "trumpetFlare",
        beat: xJ + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Gs.push({
        sound: "harp_pling",
        beat: VG,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Gs
    }
    class kJ {
      constructor(ss) {
        this.deps = ss, this.pending = new Map, this.localHook = null
      }
      hookWaiting(ss, ws) {
        this.pending.delete(ss);
        const Gs = this.deps.now();
        if (null === ws) {
          var us;
          if ((null === (us = this.localHook) || void 0 === us ? void 0 : us.hookId) === ss) {
            const ss = Gs >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(ss)
          }
          return
        }
        const ns = Gs + ws;
        this.settle(ss, ns) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(ss, {
          untilMs: Gs + 1e3,
          biteAtMs: ns
        }))
      }
      getLocalHook() {
        var ss, ws;
        return null !== (ss = null === (ws = this.localHook) || void 0 === ws ? void 0 : ws.hookId) && void 0 !== ss ? ss : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const ss = this.deps.now();
        for (const [ws, {
            untilMs: Gs,
            biteAtMs: us
          }] of this.pending)(this.settle(ws, us) || ss > Gs) && this.pending.delete(ws)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(ss, ws) {
        const Gs = this.deps.getLineOwner(ss);
        if (null === Gs) return !1;
        if (!this.deps.isLocalPlayer(Gs)) return !0;
        if (this.localHook = {
            hookId: ss,
            biteAtMs: ws
          }, !this.deps.isHushWaiting()) {
          const [ws, Gs] = this.deps.getHookPosition(ss);
          this.deps.onCastLanded(ws, Gs)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var QJ = Gs(3603);
    const MJ = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      lJ = {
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
    class CJ {
      constructor(ss) {
        this.deps = ss, this.tell = null
      }
      receiveTell(ss) {
        let {
          biteTellTier: ws
        } = ss;
        this.tell = {
          tier: ws,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(ss) {
        const ws = this.tell;
        if (this.tell = null, !ss) return;
        const Gs = null !== ws && this.deps.now() - ws.atMs <= 3e3 ? ws.tier : 0;
        this.deps.vibrate(MJ[Gs])
      }
      burstAtHook() {
        const ss = this.tell,
          ws = this.deps.getLocalHookPosition();
        null === ss || ss.burst || null === ws || (ss.burst = !0, this.deps.playParticles(function(ss, ws) {
          let [Gs, us, ns] = ws;
          const {
            count: cs,
            rise: Es,
            colour: Ks
          } = lJ[ss], [bs, os, Zs] = Ks;
          return {
            texture: "glint",
            pos1: [Gs - .3, us, ns - .3],
            pos2: [Gs + .3, us + .2, ns + .3],
            dir1: [-.6, Es, -.6],
            dir2: [.6, 1.4 * Es, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: cs,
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
              minColor: [bs, os, Zs, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [bs, os, Zs, 0],
              maxColor: [bs, os, Zs, 0]
            }],
            blendMode: QJ.e.Add,
            hideDist: 48
          }
        }(ss.tier, ws)))
      }
    }
    var mJ = Gs(1436),
      gJ = Gs(2314),
      rJ = Gs(41),
      DJ = Gs(42690),
      yJ = Gs(838);
    const FJ = yJ.i.ek * yJ.i.playerEyeToHeightRatio;
    class zJ {
      constructor(ss) {
        this.host = ss, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      Wo(ss) {
        this.lava = ss, this.nextUpdateAt = 0
      }
      vo() {
        var ss;
        const ws = this.host.now();
        if (ws < this.nextUpdateAt) return;
        this.nextUpdateAt = ws + 250;
        const Gs = this.host.playerPosition(),
          us = Gs && this.findNearest([Gs[0], Gs[1] + FJ, Gs[2]]);
        if (!us || us.oU >= 40) return void this.stop();
        const ns = .5 * Math.min(1, (40 - us.oU) / 8);
        this.loop ? this.loop.setRelativeVolume(ns) : this.loop = this.host.play("lavaFlow", ns, us.position, 40 + FJ, 9, !0), null === (ss = this.loop) || void 0 === ss || ss.setPosition(us.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var ss;
        null === (ss = this.loop) || void 0 === ss || ss.stop(), this.loop = null
      }
      findNearest(ss) {
        let ws = -1,
          Gs = 1 / 0;
        for (let us = 0; us < this.lava.length; us += 3) {
          const ns = this.lava[us] - ss[0],
            cs = this.lava[us + 1] - ss[1],
            Es = this.lava[us + 2] - ss[2],
            Ks = ns * ns + cs * cs + Es * Es;
          Ks < Gs && (Gs = Ks, ws = us)
        }
        return ws < 0 ? null : {
          position: [this.lava[ws], this.lava[ws + 1], this.lava[ws + 2]],
          oU: Math.sqrt(Gs)
        }
      }
    }
    var OJ = Gs(2431),
      IJ = Gs(42695);
    const eJ = {
      "Grey Portal": "Gray"
    };
    for (const RJ of Ps.Yc) eJ[`${RJ} Portal`] = RJ;
    const BJ = Object.keys(eJ),
      HJ = Object.fromEntries(BJ.map((ss => [ss, (0, Ps.U)(Ps.L[`${(0,Ps.Oe)(eJ[ss])}Team`])])));
    Object.fromEntries(BJ.map((ss => [ss, Ps.L[`${(0,Ps.Oe)(eJ[ss])}UiText`]])));
    class TJ {
      constructor(ss, ws) {
        this.presentation = ss, this.portal = ws, this.unlocked = void 0
      }
      Wo(ss) {
        const ws = !1 === this.unlocked && ss;
        this.unlocked = ss, this.vo();
        const {
          min: Gs,
          max: us,
          unlockedBlock: ns
        } = this.portal;
        if (ws && this.presentation.hasChunk(...Gs)) {
          const [ss, ws, cs] = HJ[ns];
          this.presentation.playParticles({
            pos1: [...Gs],
            pos2: us.map((ss => ss + 1)),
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
              minColor: [ss, ws, cs, 1],
              maxColor: [Math.min(255, ss + 55), Math.min(255, ws + 55), Math.min(255, cs + 90), 1]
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
      vo() {
        var ss;
        const ws = this.unlocked ? this.portal.unlockedBlock : null !== (ss = this.portal.lockedBlock) && void 0 !== ss ? ss : "Light Gray Portal",
          {
            min: Gs,
            max: us
          } = this.portal;
        for (let ns = Gs[0]; ns <= us[0]; ns++)
          for (let ss = Gs[1]; ss <= us[1]; ss++)
            for (let cs = Gs[2]; cs <= us[2]; cs++) this.presentation.hasChunk(ns, ss, cs) && this.presentation.uC(ns, ss, cs) !== ws && this.presentation.jk(ns, ss, cs, ws)
      }
    }
    var hJ = Gs(42573);
    Gs(42554);
    const SJ = {
        farming_1: {
          raises: ss => "NPC" === ss.type && "chef" === ss.variation,
          rise: .4
        },
        fishing_1: {
          raises: ss => "Draugr Warper" === ss.type,
          rise: .4
        }
      },
      tJ = (ss, ws, Gs, us) => {
        let {
          localPlayerId: cs
        } = us;
        const Es = new nn({
          translate: (ss, ws) => (0, Pn.z)(mJ.f.get().getCurrentLanguageCode(), ss, ws),
          translateWithIcons: (ss, ws) => (0, Pn.w)(mJ.f.get().getCurrentLanguageCode(), ss, ws),
          setMenuOpen: ss => {
            ss ? (0, Ns.I)() : (0, Ns.p)()
          },
          dismissMenu: Ns.s,
          publishSkills: ss => {
            Xs.j.bo(Yw, ss, !0)
          },
          publishQuests: ss => {
            Xs.j.bo(Xw, ss, !0)
          },
          publishQuestNotification: ss => {
            Xs.j.bo(Aw, ss, !0)
          },
          publishDungeons: ss => {
            Xs.j.bo(sG, ss, !0)
          },
          publishCollections: ss => {
            Xs.j.bo(CG, ss, !0)
          },
          publishMap: ss => {
            Xs.j.bo(Zs, ss, !0)
          },
          publishHud: ss => {
            Xs.j.bo(wn, ss, !0)
          },
          publishPortalTransit: ss => {
            Xs.j.bo(gG, ss, !0)
          },
          isLoadingScreenUp: () => Jn.e.get("loadingOverlayVisible"),
          publishDailyReward: ss => {
            Xs.j.bo(yG, ss, !0)
          },
          publishMailbox: ss => {
            Xs.j.bo(eG, ss, !0)
          },
          publishQuestGraph: ss => {
            Xs.j.bo(HG, ss, !0)
          },
          publishForge: ss => {
            Xs.j.bo(wu, ss, !0)
          },
          publishSmuggler: ss => {
            Xs.j.bo(nu, ss, !0)
          },
          publishKeepersChair: ss => {
            Xs.j.bo(Zu, ss, !0)
          },
          publishReachLog: ss => {
            Xs.j.bo(Pu, ss, !0)
          },
          publishLampLight: ss => {
            Xs.j.bo(lu, ss, !0)
          },
          publishMagmaward: ss => {
            Xs.j.bo(mu, ss, !0)
          },
          publishGlowtide: ss => {
            Xs.j.bo(ru, ss, !0)
          },
          publishGlowMeter: ss => {
            Xs.j.bo(yu, ss, !0)
          },
          publishHushWait: ss => {
            Xs.j.bo(zu, ss, !0)
          },
          publishPassage: ss => {
            Xs.j.bo(Ju, ss, !0)
          },
          publishTideCharts: ss => {
            Xs.j.bo(Iu, ss, !0)
          },
          publishRegulars: ss => {
            Xs.j.bo(Ru, ss, !0)
          },
          publishHiddenWaters: ss => {
            Xs.j.bo(vu, ss, !0)
          },
          publishDialogue: ss => {
            Xs.j.bo(au, ss, !0)
          },
          publishAutographs: ss => {
            Xs.j.bo(du, ss, !0)
          },
          onDailyRewardStarted: ss => {
            Bs.playSound(cs, ss.day === zs ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (ss, ws) => {
            Bs.playSound(cs, "exp_collect", .35, 1 + .6 * ss / (ws - 1)), Xs.j.bo(FG, ss === ws - 1)
          },
          onDailyRewardItemLanded: ss => {
            Bs.playSound(cs, "pickUp", .6, 1 + .15 * ss)
          },
          onMailboxStarted: () => {
            Bs.playSound(cs, "rpgMetalClick", .6, 1), Bs.playSound(cs, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Bs.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: rJ.h,
          requestTracking: ss => {
            Bs.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: ss
            })
          },
          requestDungeonEnter: (ss, ws) => {
            Bs.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: ss,
              dungeonEnterDifficulty: ws
            })
          },
          requestQuestJump: ss => {
            Bs.sendMessageToServer(Ts, {
              devQuestsAction: "jump",
              devQuestsQuestId: ss
            })
          },
          requestQuestArrive: (ss, ws) => {
            Bs.sendMessageToServer(Ts, {
              devQuestsAction: "arrive",
              devQuestsQuestId: ss,
              devQuestsCompletes: ws
            })
          },
          requestForge: ss => {
            let {
              blade: ws,
              guard: Gs,
              handle: us
            } = ss;
            Bs.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: ws,
              forgeGuard: Gs,
              forgeHandle: us
            })
          },
          requestDialogue: () => {
            Bs.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (ss, ws) => {
            Bs.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: ss,
              smugglerSlot: ws
            })
          },
          requestKeepersChairAim: ss => {
            Bs.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: ss
            })
          },
          requestReachLogOpen: () => {
            Bs.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: ss => {
            Bs.sendMessageToServer("skyblockLampLightCommand", ss)
          },
          requestTravel: ss => {
            Bs.sendMessageToServer("skyblockMapTravel", ss)
          }
        });
        let Ks, bs, os, Us, xs, qs, Cs, ms, gs, rs, Fs, Os, es, Bs, Hs = null;
        const hs = SJ[null !== Gs && void 0 !== Gs ? Gs : ""],
          Ws = (ss, ws) => {
            null !== hs && void 0 !== hs && hs.raises(ws) && Bs.setNametagOffset(ss, hs.rise)
          },
          ps = new CJ({
            getLocalHookPosition: () => {
              const ss = vs.getLocalHook();
              return null !== ss && Bs.checkValid(ss) ? Bs.zC(ss) : null
            },
            playParticles: ss => {
              Bs.playParticleEffect(ss)
            },
            vibrate: ss => {
              As.e.play("fishBite", ss)
            },
            now: () => performance.now()
          }),
          vs = new kJ({
            getLineOwner: ss => Bs.checkValid(ss) ? Bs.getLineOwner(ss) : null,
            isLocalPlayer: ss => Bs.isLocalPlayer(ss),
            getHookPosition: ss => {
              const [ws, , Gs] = Bs.zC(ss);
              return [ws, Gs]
            },
            isHushWaiting: () => {
              var ss;
              return "waiting" === (null === (ss = Es.hushWait.getSnapshot()) || void 0 === ss ? void 0 : ss.phase)
            },
            onCastLanded: (ss, ws) => {
              Es.tideCharts.castLanded(ss, ws)
            },
            onLocalHookSettled: () => {
              ps.onLocalHookSettled()
            },
            onLocalWaitEnded: ss => {
              ps.onLocalWaitEnded(ss)
            },
            now: () => performance.now()
          }),
          ds = new zJ({
            now: () => performance.now(),
            playerPosition: () => Bs.checkValid(cs) ? Bs.zC(cs) : null,
            play: (ss, ws, Gs, us, ns, Es) => Bs.playSound(cs, ss, ws, 1, {
              vc: Gs,
              maxHearDist: us,
              refDistance: ns
            }, Es)
          }),
          is = new Map;
        let sw;
        return {
          plugins: {
            lavaParticles: (0, fs.d)(cs, (() => !ds.listsLava))
          },
          onCreate: ss => {
            Bs = ss, Hs = new IJ.SkyblockEntityFacing(ss, hs ? Ws : null), Es.portalTransit.resumeArrival(null !== Gs && void 0 !== Gs ? Gs : null), (null !== Gs && void 0 !== Gs ? Gs : ns) === ns && (sw = Xs.j.subscribe("toggleMenu", (ss => {
              "inventory|Workbench" === ss && "cross_to_hub" === Es.quests.getTrackedQuestId() && Bs.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [us, ns] of Object.entries(null !== (ws = Ss[null !== Gs && void 0 !== Gs ? Gs : ""]) && void 0 !== ws ? ws : {})) {
              var ws;
              is.set(us, new TJ({
                hasChunk: (ws, Gs, us) => ss.isBlockInLoadedChunk(ws, Gs, us),
                uC: (ws, Gs, us) => ss.blockIdToBlockName(ss.getBlockId(ws, Gs, us)),
                jk: (ws, Gs, us, ns) => {
                  ss.jk(ws, Gs, us, ns)
                },
                playParticles: ws => {
                  ss.playParticleEffect(ws)
                }
              }, ns))
            }
            es = (0, OJ.d)((ss => (0, Ow.f)(ss) ? (0, Ow.e)(ss) : null)), Es.resolveItemName = (ws, Gs) => {
              const us = ss.getItemStat(cs, ws, "displayName");
              return us && "object" === typeof us && "translationKey" in us ? Gs(us.translationKey, (0, Pn.u)(us.params, gJ.b.shown)) : "string" === typeof us ? Gs(us) : ws
            }, Es.quests.notifications.onShown = ss => {
              "quest" === ss ? Bs.playSound(cs, "magicAccent1", 1, 1) : "skillLevel" === ss ? Bs.playSound(cs, "magicAccent1", 1, .6) : "landmark" === ss ? Bs.playSound(cs, "trumpetFlare", 1, .6) : "npcNote" === ss ? Bs.playSound(cs, "magicAccent2", .8, 1.1) : "started" === ss ? Bs.playSound(cs, (0, PJ.f)("bigDrumSwish"), 1, 1) : Bs.playSound(cs, (0, PJ.f)("rpgHandleSmallLeather"), 1, 1)
            }, Es.forge.onPartSelected = () => {
              Bs.playSound(cs, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Es.forge.onOpened = () => {
              ! function(ss) {
                ss.preloadSounds(qJ(4, !0).map((ss => ss.sound)))
              }(ss)
            }, Es.forge.onForgeStarted = (ws, Gs, us) => function(ss, ws, Gs, us, ns) {
              const cs = [],
                Es = [],
                Ks = Gs => {
                  const us = ss.playSound(ws, Gs.IU ? (0, PJ.f)(Gs.sound) : Gs.sound, Gs.volume, Gs.rate);
                  us && (Es.push(us), void 0 !== Gs.cutAfter && cs.push(setTimeout((() => {
                    us.fade(us.getVolume(), 0, 300)
                  }), Gs.cutAfter)))
                };
              for (const bs of qJ(Gs, us)) ns ? cs.push(setTimeout((() => {
                Ks(bs)
              }), Math.max(0, bs.beat - bs.lead / bs.rate))) : bs.beat !== WG && "magicAccent2" !== bs.sound && "trumpetFlare" !== bs.sound || Ks(bs);
              return () => {
                for (const ss of cs) clearTimeout(ss);
                for (const ss of Es) ss.fade(ss.getVolume(), 0, 120)
              }
            }(ss, cs, ws, Gs, us), Es.smuggler.onBought = () => {
              (0, DJ.d)(Bs, cs)
            }, Es.compass.register(new ks(Es.map, !0)), Es.compass.register(new ks(Es.map, !1)), Es.compass.register(new Ms(Es.map)), Es.compass.register(new ls((() => Es.quests.getSnapshot().compassTarget)));
            for (const Gs of ["enemy", "npc"]) Es.compass.register(new Qs(Es.map, Gs, (ws => ss.checkValid(ws) ? ss.zC(ws) : void 0), (ws => ss.isAlive(ws))))
          },
          onAfterRender: (ss, ws) => {
            const Gs = Bs.checkValid(cs) ? Bs.zC(cs) : null;
            Es.navigation.afterRender(Gs, performance.now(), ws), Es.glowtide.afterRender(Gs, ws.cameraHeading), Es.tideCharts.afterRender(Gs), vs.afterRender()
          },
          onClose: () => {
            var ss, ws, Gs, us, ns, cs, Zs, Ps, qs, ks, Qs, Ms, ls, Ds, ys;
            sw && Xs.j.unsubscribe(sw), null === (ss = es) || void 0 === ss || ss(), ds.dispose(), null === (ws = Hs) || void 0 === ws || ws.dispose(), vs.dispose(), Es.dispose(), null === (Gs = Ks) || void 0 === Gs || Gs(), null === (us = bs) || void 0 === us || us(), null === (ns = os) || void 0 === ns || ns(), null === (cs = Us) || void 0 === cs || cs(), null === (Zs = xs) || void 0 === Zs || Zs(), null === (Ps = Cs) || void 0 === Ps || Ps(), null === (qs = undefined) || void 0 === qs || qs(), null === (ks = ms) || void 0 === ks || ks(), null === (Qs = gs) || void 0 === Qs || Qs(), null === (Ms = rs) || void 0 === Ms || Ms(), null === (ls = Fs) || void 0 === ls || ls(), null === (Ds = undefined) || void 0 === Ds || Ds(), null === (ys = Os) || void 0 === ys || ys()
          },
          onPlayerChangeBlock: (ss, ws, us, ns, Ks, bs) => {
            if (ss === cs && "Air" === bs) {
              const ss = Bs.getClientOption(cs, "creative");
              Es.skills.predictBlock([ws, us, ns], Ks, ss);
              const bs = function(ss, ws) {
                  if ("hub" === ws || "farming_1" === ws || "mining_1" === ws) return !Vs.has(ss) || "hub" !== ws && "mining_1" !== ws ? Object.hasOwn(Rs, ss) ? Rs[ss] : void 0 : ts
                }(Ks, Gs),
                os = ("hub" === Gs || "mining_1" === Gs) && (Ps.Fd.some((ss => ss === Ks)) || Object.hasOwn(Ls, Ks) || "mining_1" === Gs && "Block of Coal" === Ks);
              ss || void 0 === bs && !os || Bs.jk(ws, us, ns, null !== bs && void 0 !== bs ? bs : ts)
            }
          },
          onPlayerAttackEntity: (ss, ws) => {
            if (ss !== cs || "Player" !== Bs.getEntityType(ws)) return;
            const [Gs, us, ns] = Bs.zC(ws);
            Bs.burstParticlePreset("critical", [Gs, us + 1, ns], 10)
          },
          onChangeBlockFail: ss => {
            for (const {
                Zc: ws
              }
              of ss) Es.skills.rejectBlock(ws)
          },
          onReceivedMessageFromServer: (ss, ws) => {
            if ("skyblockGatedPortal" === ss) {
              var Gs;
              const [ss, us] = ws;
              return void(null === (Gs = is.get(ss)) || void 0 === Gs || Gs.Wo(us))
            }
            if ("skyblockDailyReward" === ss) return void Es.dailyReward.Wo(ws);
            if ("skyblockMailbox" === ss) return void Es.mailbox.Wo(ws);
            if ("skyblockPortalTransit" === ss) return void Es.portalTransit.Wo(ws);
            if ("skyblockLava" === ss) return void ds.Wo(ws);
            if ("skyblockForge" === ss) return void Es.forge.Wo(ws);
            if ("skyblockMagmaward" === ss) return void Es.magmaward.Wo(ws);
            if ("skyblockGlowtide" === ss) return void Es.glowtide.Wo(ws);
            if ("skyblockGlowMeter" === ss) return void Es.glowMeter.Wo(ws);
            if ("skyblockHushWait" === ss) return void Es.hushWait.Wo(ws);
            if ("skyblockPassage" === ss) {
              const ss = ws;
              return Es.passage.Wo(ss), Es.reachLog.receivePassagePhase(ss.passagePhase), rs ??= (0, Ds.t)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Es.passage.show
              }), void Es.keepersChair.receivePassage({
                keepersChairPassagePhase: ss.passagePhase,
                keepersChairPassageNextPhase: ss.passageNextPhase,
                keepersChairPassageTurnsInMs: ss.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === ss) {
              const ss = ws;
              return Es.tideCharts.Wo(ss), void(ss.tideCharts.length > 0 && (Fs ??= (0, Ds.t)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Es.tideCharts.show
              })))
            }
            if (ss === Ys.w) {
              var us;
              const {
                hookId: ss,
                waiting: Gs
              } = ws;
              return void vs.hookWaiting(ss, null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs.remainingMs) && void 0 !== us ? us : null)
            }
            if ("skyblockBiteTell" === ss) return void ps.receiveTell(ws);
            if ("skyblockSmuggler" === ss) return void Es.smuggler.Wo(ws);
            if ("skyblockKeepersChair" === ss) return Es.keepersChair.Wo(ws), void Es.lampLight.setAtChair(Es.keepersChair.isAtChair());
            if ("skyblockLampLight" === ss) {
              const ss = ws;
              var ns;
              if (Es.lampLight.Wo(ss), ss.lampLightReleasing) gs ??= (0, Ds.t)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Es.lampLight.setRelease(!1)
                }
              });
              else null === (ns = gs) || void 0 === ns || ns(), gs = void 0;
              return
            }
            if ("skyblockRegulars" === ss) return void Es.regulars.Wo(ws);
            if ("skyblockHiddenWaters" === ss) return void Es.hiddenWaters.Wo(ws);
            if ("skyblockReachLog" === ss) return Es.reachLog.Wo(ws), void(ms ??= (0, Ds.t)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: qu
              },
              onClick: Es.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === ss) {
              for (const [ss, Gs, us, ns] of ws) Bs.jk(ss, Gs, us, ns);
              return
            }
            if ("skyblockHud" === ss) Es.receiveHud(ws);
            else if ("skyblockMap" === ss) Es.map.Wo(ws);
            else if (ss === as.f) Es.skills.Wo(ws);
            else if (ss === Is && "dialogue" === ws.kind) Es.dialogue.Wo(ws);
            else if (ss === Is) Es.quests.Wo(ws);
            else if ("skyblockDungeons" === ss) Es.dungeons.Wo(ws);
            else if ("sbCollections" === ss) Es.collections.Wo(ws);
            else if ("skyblockQuestGraph" === ss) Es.questGraph.Wo(ws);
            else {
              if ("skyblockAutographs" !== ss) return;
              Es.autographs.Wo(ws)
            }
            if (!bs && Es.map.getSnapshot().enabled) {
              const ss = (0, Ds.t)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Es.map.show
                }),
                ws = (0, Ns.R)(Es.map.show);
              bs = () => {
                ss(), ws()
              }
            }!os && Es.skills.getSnapshot().enabled && (os = (0, Ds.t)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Es.skills.show
            })), !Cs && Es.collections.getSnapshot().enabled && (Cs = (0, Ds.t)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Es.collections.show
            })), !Us && Es.quests.getSnapshot().enabled && (Us = (0, Ds.t)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Es.quests.show
            })), !Os && Es.autographs.getSnapshot().enabled && (Os = (0, Ds.t)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Es.autographs.show
            }));
            const cs = Es.dungeons.getSnapshot().enabled;
            var Zs;
            (os || Us || cs) && qs !== cs && (qs = cs, null === (Zs = xs) || void 0 === Zs || Zs(), xs = (0, Ds.t)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: hJ
              },
              disabled: !cs,
              panel: !0,
              onClick: Es.dungeons.show
            }));
            Ks || (Ks = (0, Ns.Z)((0, ys.createElement)(ZJ, {
              controller: Es
            }), {
              content: (0, ys.createElement)(UJ, {
                controller: Es
              }),
              onClose: Es.close
            }))
          },
          vo: () => {
            var ss;
            for (const ws of is.values()) ws.vo();
            ds.vo(), null === (ss = Hs) || void 0 === ss || ss.vo(), Es.skills.vo(), Es.quests.vo(), Es.dailyReward.vo(), Es.mailbox.vo(), Es.map.vo()
          }
        }
      }
  },
  42516: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      h: () => ns
    });
    var us = Gs(418);
    const ns = (0, us.Jb)([0, 0, -1]),
      cs = [{
        name: "S",
        bearing: (0, us.Jb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, us.Jb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: ns
      }, {
        name: "W",
        bearing: (0, us.Jb)([1, 0, 0])
      }]
  },
  42514: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      h: () => cs
    });
    var us = Gs(42516);

    function ns(ss, ws, Gs) {
      return [100 * (Gs.mapMaxX - ss) / (Gs.mapMaxX - Gs.mapMinX), 100 * (ws - Gs.mapMinZ) / (Gs.mapMaxZ - Gs.mapMinZ)]
    }

    function cs(ss, ws, Gs, cs) {
      const [Es, Ks] = ns(ss, ws, cs), bs = us.h - Gs;
      return {
        rotation: bs,
        transform: `rotate(${bs}rad) translate(-${Es}%, -${Ks}%)`
      }
    }
  },
  42526: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ys
    });
    var us = Gs(884),
      ns = Gs(100),
      cs = Gs(3603),
      Es = Gs(41768),
      Ks = Gs(42532),
      bs = Gs(838),
      os = Gs(40179),
      Zs = Gs(25);
    const Us = [.5, .75],
      Ps = [.9, 1.1],
      xs = bs.i.ek * bs.i.playerEyeToHeightRatio;
    class qs {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qs;
        this.localPlayerId = ss, this.ambientLoops = ws, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          vc: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var ss, ws;
          null === (ss = this.loops[0]) || void 0 === ss || ss.setRelativeVolume(this.levels[0]), null === (ws = this.loops[1]) || void 0 === ws || ws.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(ss, ws, Gs) {
        Cs(this.ear, ss[0], ss[1] + xs, ss[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - ws, .001)), this.upStretch = Math.max(1, 9 / Math.max(Gs + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(ss, ws, Gs, us) {
        if (!this.loopsOn) return;
        const ns = this.earSq(ss + .5, ws + 1, Gs + .5);
        ns < this.nearestSq && (this.nearestSq = ns, Cs(this.nearest, ss + .5, ws + 1, Gs + .5), Cs(this.nearestCell, ss, ws, Gs), this.nearestId = us)
      }
      endSweep(ss, ws, Gs) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && Ms(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Ms(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), ls(this.secondCell, this.firstCell), this.secondId = this.firstId, ls(this.second, this.placed[1])), this.place(ss, 0, this.nearest), ls(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(ss, ws, Gs) ? this.place(ss, 1, this.second) : this.stopLoop(1))
      }
      pop(ss, ws) {
        var Gs;
        if (Ms(ws[0], ws[1], ws[2], this.ear) > 36) return;
        const us = (0, os.f)("lavaPop");
        us && (ls(this.popAt, ws), null === (Gs = ss.playSound(this.localPlayerId, us, ms(Us), ms(Ps), this.popSettings)) || void 0 === Gs || Gs.setPannerAttr(ks))
      }
      loopAt(ss) {
        return this.loops[ss] ? this.placed[ss] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (Zs.j.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (Zs.j.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(ss, ws, Gs) {
        let {
          xs: us,
          ys: ns,
          zs: cs,
          blockIds: Es
        } = ws, Ks = -1, bs = 81;
        for (let ks = 0; ks < Gs; ks++) {
          const ss = us[ks] + .5,
            ws = ns[ks] + 1,
            Gs = cs[ks] + .5;
          if (Ms(ss, ws, Gs, this.nearest) < 25) continue;
          const Es = this.earSq(ss, ws, Gs);
          Es < bs && (bs = Es, Ks = ks)
        }
        const [os, Zs, Us] = this.secondCell, [Ps, xs, qs] = this.second;
        return !!(this.loops[1] && ss.getBlockId(os, Zs, Us) === this.secondId && 0 === ss.getBlockId(os, Zs + 1, Us) && Ms(Ps, xs, qs, this.nearest) >= 25 && Math.sqrt(this.earSq(Ps, xs, qs)) < Math.min(9, Math.sqrt(bs) + 2)) || !(Ks < 0) && (Cs(this.secondCell, us[Ks], ns[Ks], cs[Ks]), this.secondId = Es[Ks], Cs(this.second, us[Ks] + .5, ns[Ks] + 1, cs[Ks] + .5), !0)
      }
      place(ss, ws, Gs) {
        const us = Math.sqrt(this.earSq(Gs[0], Gs[1], Gs[2])),
          ns = Math.max(0, Math.min(1, (9 - us) / 5)),
          cs = Math.sqrt(Ms(Gs[0], Gs[1] + xs, Gs[2], this.ear)),
          Es = .6 * ns * Math.min(1, 4 / cs);
        ls(this.placed[ws], Gs);
        const Ks = this.loops[ws];
        Ks ? Math.abs(Es - this.levels[ws]) > .002 && (this.levels[ws] = Es, Ks.setRelativeVolume(Es)) : (this.levels[ws] = Es, this.loops[ws] = ss.playSound(this.localPlayerId, "lavaNear", Es, 1, void 0, !0), this.volumeWatch ??= Zs.j.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= Zs.j.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(ss, ws, Gs) {
        const us = ws - this.ear[1];
        return (ss - this.ear[0]) ** 2 + (us * (us > 0 ? this.upStretch : this.downStretch)) ** 2 + (Gs - this.ear[2]) ** 2
      }
      stopLoop(ss) {
        var ws;
        null === (ws = this.loops[ss]) || void 0 === ws || ws.stop(), this.loops[ss] = null
      }
    }
    const ks = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Qs() {
      return !0
    }

    function Ms(ss, ws, Gs, us) {
      return (ss - us[0]) ** 2 + (ws - us[1]) ** 2 + (Gs - us[2]) ** 2
    }

    function ls(ss, ws) {
      ss[0] = ws[0], ss[1] = ws[1], ss[2] = ws[2]
    }

    function Cs(ss, ws, Gs, us) {
      ss[0] = ws, ss[1] = Gs, ss[2] = us
    }

    function ms(ss) {
      let [ws, Gs] = ss;
      return ws + Math.random() * (Gs - ws)
    }
    const gs = 17,
      rs = Math.ceil(4.25),
      Ds = 64,
      ys = 6 - .3 * Math.SQRT2,
      Fs = {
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
        blendMode: cs.e.Add,
        soft: !1
      },
      zs = {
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
        blendMode: cs.e.Add,
        soft: !1
      },
      Os = {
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
        blendMode: cs.e.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Is = {
        ...Os,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      es = [.45, 0, .45],
      Bs = [.04, 0, .04],
      Hs = [.08, 0, .08],
      Ts = [.35, 0, .35];

    function hs(ss, ws) {
      return Math.ceil((ws * ss.life[1] + 1) * ss.count)
    }
    const Ss = hs(Fs, 4),
      ts = hs(zs, .5),
      Rs = hs(Os, .5),
      Ws = hs(Is, .6);

    function Vs(ss, ws, Gs, us, ns, cs, Es) {
      ss.xs[ws] = Gs, ss.ys[ws] = us, ss.zs[ws] = ns, ss.blockIds[ws] = cs, ss.surfaceYs[ws] = Es
    }

    function Ls() {
      return {
        xs: new Int32Array(Ds),
        ys: new Int32Array(Ds),
        zs: new Int32Array(Ds),
        blockIds: new Uint16Array(Ds),
        surfaceYs: new Float32Array(Ds)
      }
    }
    class ps {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = ss, this.sounds = ws, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Es.w)(), this.embers = new Ks.i(Fs, Ss, es), this.pops = new Ks.i(zs, ts, Bs), this.popSmoke = new Ks.i(Os, Rs, Hs), this.smoke = new Ks.i(Is, Ws, Ts), this.live = Ls(), this.count = 0, this.next = Ls(), this.seen = 0, this.nearLive = Ls(), this.nearCount = 0, this.nearNext = Ls(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(rs * gs), this.heights = new Int32Array(rs * gs), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const Gs of (0, Es.m)("lava")) this.lava[Gs] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(ss, ws) {
        this.frame++;
        const Gs = ss.particlesEnabled();
        if (Gs || this.sounds) {
          if (this.band < 4) this.sweepBand(ss);
          else {
            const ws = performance.now();
            if (ws - this.lastSweepMs >= 500) {
              const Gs = ss.getPositionView(this.localPlayerId);
              if (!Gs) return void this.reset();
              this.lastSweepMs = ws, this.startSweep(Gs), this.sweepBand(ss)
            }
          }
          this.emit(ss, Math.min(ws, 250) / 1e3, Gs)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var ss;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (ss = this.sounds) || void 0 === ss || ss.stop()
      }
      startSweep(ss) {
        var ws;
        this.x0 = Math.floor(ss[0]) - 8, this.y0 = Math.floor(ss[1]) - 5, this.z0 = Math.floor(ss[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = ss[0], this.ear[1] = ss[1] + xs, this.ear[2] = ss[2], this.feetY = ss[1], this.band = 0, null === (ws = this.sounds) || void 0 === ws || ws.beginSweep(ss, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(ss) {
        const {
          ids: ws,
          heights: Gs,
          next: us,
          nearNext: ns,
          ear: cs,
          x0: Ks,
          y0: bs
        } = this, os = this.z0 + this.band * rs, Zs = Math.min(os + rs, this.z0 + gs), Us = (Zs - os) * gs;
        ss.readColumnTops(Ks, os, Ks + gs, Zs, bs, bs + 5 + 3 + 1, this.lava, ws, Gs);
        const Ps = ss.drawsLoweredFluidTops();
        for (let ks = 0; ks < Us; ks++) {
          var xs;
          const bs = ws[ks];
          if (0 === bs) continue;
          const Zs = Ks + ks % gs,
            Us = Gs[ks],
            qs = os + Math.floor(ks / gs);
          if (!ss.isBlockInLoadedChunk(Zs, Us + 1, qs) || 0 !== ss.getBlockId(Zs, Us + 1, qs)) continue;
          null === (xs = this.sounds) || void 0 === xs || xs.offer(Zs, Us, qs, bs), this.seen++;
          const Qs = this.seen <= Ds ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Ms = Us + 1 - (Ps ? (this.fluidColumn[bs] & Es.d) / 16 : 0);
          Qs < Ds && Vs(us, Qs, Zs, Us, qs, bs, Ms);
          const ls = Zs + .5 - cs[0],
            Cs = qs + .5 - cs[2],
            ms = Math.max(Math.abs(Ms - cs[1]), Math.abs(Ms - this.feetY));
          if (ls * ls + ms * ms + Cs * Cs <= ys * ys) {
            this.nearSeen++;
            const ss = this.nearSeen <= Ds ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            ss < Ds && Vs(ns, ss, Zs, Us, qs, bs, Ms)
          }
        }
        var qs;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, Ds), this.next = this.live, this.live = us, this.nearCount = Math.min(this.nearSeen, Ds), this.nearNext = this.nearLive, this.nearLive = ns, null === (qs = this.sounds) || void 0 === qs || qs.endSweep(ss, us, this.count))
      }
      emit(ss, ws, Gs) {
        const us = this.count;
        if (0 === us) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var ns;
        (this.emberBudget = vs(this.emberBudget, us, 3, 4, ws), this.popBudget = vs(this.popBudget, this.nearCount, 14, .5, ws), this.smokeBudget = vs(this.smokeBudget, us, 6, .6, ws), Gs && this.emberBudget >= 1 && this.pickCell(ss, this.live, us, 0) && this.embers.emit(ss, this.centre, this.frame) && this.emberBudget--, Gs && this.smokeBudget >= 1 && this.pickCell(ss, this.live, us, 0) && this.smoke.emit(ss, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(ss, this.nearLive, this.nearCount, .3) && (!Gs || this.pops.emit(ss, this.centre, this.frame))) && (Gs && this.popSmoke.emit(ss, this.centre, this.frame), null === (ns = this.sounds) || void 0 === ns || ns.pop(ss, this.centre), this.popBudget--)
      }
      pickCell(ss, ws, Gs, us) {
        const ns = Math.floor(Math.random() * Gs),
          cs = ws.xs[ns],
          Es = ws.ys[ns],
          Ks = ws.zs[ns];
        if (ss.getBlockId(cs, Es, Ks) !== ws.blockIds[ns] || 0 !== ss.getBlockId(cs, Es + 1, Ks)) return !1;
        const bs = this.centre;
        return bs[0] = cs + .5 + us * (2 * Math.random() - 1), bs[1] = ws.surfaceYs[ns], bs[2] = Ks + .5 + us * (2 * Math.random() - 1), !0
      }
    }

    function vs(ss, ws, Gs, us, ns) {
      return Math.min(ss + Math.min(ws / Gs, us) * ns, 2)
    }

    function Ys(ss, ws) {
      let Gs;
      const cs = new ps(ss, new qs(ss, ws));
      return {
        onCreate(ss) {
          Gs = ss,
            function() {
              return "undefined" !== typeof window && (ss = (0, ns.isMobile)(), ws = (0, us.e)(), ss && null !== ws && as.has(ws));
              var ss, ws
            }() && cs.drawNoParticles()
        },
        onAfterRender(ss) {
          cs.onAfterRender(Gs, ss)
        },
        onClose() {
          cs.dispose()
        }
      }
    }
    const as = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  40066: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns,
      f: () => us
    });
    const us = "skyblockSkills",
      ns = "skills_test_gym"
  },
  42590: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  42596: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  42598: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  42602: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  42604: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  42610: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  42617: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  42623: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  42631: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  42637: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  42644: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  42650: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  42657: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  42659: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);