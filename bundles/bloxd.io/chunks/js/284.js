export const id = 284;
export const ids = [66, 284];
export const modules = {
  42823: (tt, pt, ht) => {
    var Lt = {
      "./combat_1.png": 42826,
      "./dungeon_crumbling_crypt.png": 42835,
      "./dungeon_frozen_hollow.png": 42843,
      "./dungeon_wildwood_grove.png": 42852,
      "./dungeons.png": 42859,
      "./farming_1.png": 42863,
      "./fishing_1.png": 42872,
      "./hub.png": 42877,
      "./island.png": 42882,
      "./mining_1.png": 42884,
      "./mining_1_bridge.png": 42891,
      "./mining_1_gallery.png": 42893,
      "./mining_1_hollow.png": 42899,
      "./mining_1_village.png": 42901
    };

    function Rt(tt) {
      var pt = At(tt);
      return ht(pt)
    }

    function At(tt) {
      if (!ht.o(Lt, tt)) {
        var pt = new Error("Cannot find module '" + tt + "'");
        throw pt.code = "MODULE_NOT_FOUND", pt
      }
      return Lt[tt]
    }
    Rt.keys = function() {
      return Object.keys(Lt)
    }, Rt.resolve = At, tt.exports = Rt, Rt.id = 42823
  },
  40437: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      d: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt, pt) {
      return Lt.set(tt, pt), tt
    }

    function At(tt) {
      var pt;
      return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
    }
  },
  42763: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      constructor(tt, pt, ht) {
        this.bm = tt, this.beforeOpen = pt, this.afterClose = ht, this.open = !1, this.Wr = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Wr && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(tt) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(tt)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Wr = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Wr || (this.snapshot = this.buildSnapshot(), this.bm(this.snapshot))
      }
    }
  },
  42935: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      SkyblockEntityFacing: () => Ut,
      needsSkyblockEntityFacing: () => bt
    });
    var Lt = ht(716),
      Rt = ht(3658),
      At = ht(42943);

    function bt(tt, pt) {
      if (tt.metaInfo === Lt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
      if ("Pig" === tt.type) return "sitting" === tt.pose;
      if ("Person" !== tt.meshKind || void 0 === tt.meshOpts) return !1;
      let ht = null === pt || void 0 === pt ? void 0 : pt.get(tt.meshOpts);
      if (void 0 === ht) {
        var At, bt;
        const Lt = (0, Rt.l)(tt);
        ht = !1, "pig_napoleon" === (null === Lt || void 0 === Lt || null === (At = Lt.opts.textures) || void 0 === At ? void 0 : At.head) ? ht = !0 : "npc_pig_head" === (null === Lt || void 0 === Lt || null === (bt = Lt.opts.textures) || void 0 === bt ? void 0 : bt.head) && (ht = "sitting" === Lt.opts.pose || "sitting"), pt && (pt.size >= 256 && pt.clear(), pt.set(tt.meshOpts, ht))
      }
      return "sitting" === ht ? "sitting" === tt.pose : ht
    }(0, At.e)("skyblock", ((tt, pt) => {
      pt.setFacingTolerance(bt(tt) ? 0 : null)
    }));
    class Ut {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = tt, this.alsoVisit = pt, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = tt => {
          var pt;
          const ht = this.api.getEntityInfo(tt);
          ht && (bt(ht, this.meshFacingCache) && (this.api.setFacingTolerance(tt, 0), this.nextFacing.add(tt)), null === (pt = this.alsoVisit) || void 0 === pt || pt.call(this, tt, ht))
        }
      }
      Pm() {
        const {
          api: tt
        } = this, pt = this.nextFacing;
        tt.forEachEntity(this.visit);
        for (const ht of this.facing) pt.has(ht) || tt.setFacingTolerance(ht, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = pt
      }
      dispose() {
        for (const tt of this.facing) this.api.setFacingTolerance(tt, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  42739: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => uU
    });
    var Lt = ht(42693);
    const Rt = "island";
    var At = ht(42748);

    function bt(tt, pt, ht) {
      const Lt = "local" === pt,
        bt = tt.background,
        Gt = pt => bt ? (0, At.b)(pt[0] - tt.mapOrigin[0], pt[2] - tt.mapOrigin[2], bt.bounds) : [50, 50],
        et = (tt.insideDungeon ? [] : tt.landmarks).map((tt => {
          var pt, Lt;
          return {
            id: tt.id,
            name: ht(tt.visited && tt.nameKey ? null !== (pt = tt.mapLabelKey) && void 0 !== pt ? pt : tt.nameKey : "skyblockGame:mapUnknown"),
            icon: tt.visited && null !== (Lt = tt.icon) && void 0 !== Lt ? Lt : "unknown",
            visited: tt.visited,
            current: !1,
            position: Gt(tt.position),
            travelKind: "landmark",
            travelId: tt.id
          }
        })),
        kt = tt.zones.map((pt => {
          var Lt;
          return {
            id: pt.id,
            name: ht(pt.visited && pt.nameKey ? pt.nameKey : "skyblockGame:mapUnknown"),
            icon: pt.visited && null !== (Lt = pt.icon) && void 0 !== Lt ? Lt : "unknown",
            visited: pt.visited,
            current: pt.id === tt.zoneId,
            position: pt.position,
            thumbnail: pt.visited ? pt.id : void 0,
            travelKind: "zone",
            travelId: pt.id
          }
        })),
        mt = tt.insideDungeon || !bt ? [] : tt.portals.map((tt => {
          var pt;
          return {
            id: tt.id,
            name: ht(null !== (pt = tt.nameKey) && void 0 !== pt ? pt : "skyblockGame:mapUnknown"),
            icon: tt.visited ? "dungeons" === tt.destination ? "portal_orange" : "portal" : "unknown",
            visited: tt.visited,
            current: !1,
            position: Gt(tt.position),
            colour: tt.colour,
            travelKind: "zone",
            travelId: tt.destination
          }
        })),
        Tt = Lt ? et : kt,
        Ot = Tt.filter((tt => tt.visited)).length,
        rt = bt ? (bt.bounds.mapMaxX - bt.bounds.mapMinX) / (bt.bounds.mapMaxZ - bt.bounds.mapMinZ) : 2,
        ft = bt ? JSON.stringify([bt.bounds, tt.mapOrigin]) : "";
      return {
        local: Lt,
        points: Tt,
        portals: Lt ? mt : [],
        progress: Tt.length ? ht("skyblockGame:mapDiscovered", {
          current: String(Ot),
          total: String(Tt.length)
        }) : null,
        percent: Tt.length ? 100 * Ot / Tt.length : 0,
        canTravel: [...Tt, ...Lt ? mt : []].some((tt => tt.visited && !tt.current)),
        noLandmarks: Lt && !tt.insideDungeon && 0 === et.length,
        background: bt ? {
          imageKey: bt.imageKey,
          fallbackImageKey: tt.zoneId,
          geometryKey: ft,
          label: ht(bt.labelKey),
          colour: bt.backgroundColour,
          ratio: rt
        } : null,
        connections: Ut(tt.zones),
        minimap: bt ? {
          imageKey: bt.imageKey,
          fallbackImageKey: tt.zoneId,
          geometryKey: ft,
          label: ht(bt.labelKey),
          colour: bt.backgroundColour,
          caption: ht(tt.zoneId === Rt ? "skyblockGame:zoneIsland" : bt.labelKey),
          width: (bt.bounds.mapMaxX - bt.bounds.mapMinX) / bt.minimapSpan * 100 + "%",
          height: (bt.bounds.mapMaxZ - bt.bounds.mapMinZ) / bt.minimapSpan * 100 + "%",
          markers: [...et, ...mt]
        } : null
      }
    }

    function Ut(tt) {
      const pt = new Set;
      return tt.flatMap((ht => ht.connections.flatMap((Lt => {
        const Rt = tt.find((tt => tt.id === Lt)),
          At = [ht.id, Lt].sort().join("|");
        return !Rt || pt.has(At) ? [] : (pt.add(At), [{
          id: `${ht.id}-${Lt}`,
          start: ht.position,
          end: Rt.position,
          explored: ht.visited && Rt.visited
        }])
      }))))
    }
    var Gt = ht(42763);
    class et extends Gt.d {}
    const kt = "skyblockMapView";
    class mt extends et {
      constructor(tt, pt, ht) {
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(tt, Rt, At), this.requestTravel = pt, this.translate = ht, this.now = bt, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = tt => {
          this.tab = tt, this.feedbackKey = "", this.emit()
        }, this.travel = (tt, pt) => {
          if (!this.map || this.pending || this.Wr) return;
          const ht = ("zone" === tt ? this.map.zones : this.map.landmarks).find((tt => tt.id === pt));
          if (ht) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in ht && !ht.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (ht.visited)
              if ("zone" === tt && pt === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const ht = ++this.nextRequestId;
                this.pending = {
                  requestId: ht,
                  expiresAt: this.now() + Lt.b
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: tt,
                  mapTravelTargetId: pt,
                  mapTravelRequestId: ht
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
      setTranslator(tt) {
        this.translate = tt, this.emit()
      }
      dm(tt) {
        var pt;
        if (!this.Wr)
          if ("entities" !== tt.kind)
            if ("open" !== tt.kind) {
              var ht, Lt;
              if ("snapshot" === tt.kind)(null === (ht = tt.snapshot) || void 0 === ht ? void 0 : ht.zoneId) !== (null === (Lt = this.map) || void 0 === Lt ? void 0 : Lt.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = tt.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === tt.kind) {
                var Rt;
                tt.requestId === (null === (Rt = this.pending) || void 0 === Rt ? void 0 : Rt.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (tt.requestId === (null === (pt = this.pending) || void 0 === pt ? void 0 : pt.requestId)) {
                var At;
                this.pending = null, this.feedbackKey = null !== (At = tt.errorKey) && void 0 !== At ? At : "", null === tt.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = tt.entities
      }
      Pm() {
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
          presentation: this.map ? bt(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var Tt = ht(432);
    const Ot = 67.5 * Math.PI / 180;

    function rt(tt, pt) {
      const ht = Math.abs(tt);
      if (ht > Ot || pt.trackHalfWidth <= 0) return null;
      const Lt = pt.trackHalfWidth,
        Rt = pt.screenHalfWidth / (pt.tanHalfFovX * Math.max(.5, Math.cos(pt.pitch))),
        At = Math.min(Math.atan(.6 * Lt / Rt), .75 * Ot),
        bt = Rt * Math.tan(At);
      let Ut;
      if (ht <= At) Ut = Rt * Math.tan(ht);
      else {
        const tt = Ot - At,
          pt = Math.max(0, Rt * tt / (Math.cos(At) ** 2 * (Lt - bt)) - 1),
          Gt = (ht - At) / tt;
        Ut = bt + (Lt - bt) * (1 + pt) * Gt / (1 + pt * Gt)
      }
      return 50 + Math.sign(tt) * Ut * 50 / Lt
    }
    class ft {
      constructor(tt, pt) {
        this.map = tt, this.visited = pt, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = pt ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const tt = this.map.getSnapshot().map;
        return !tt || tt.insideDungeon ? [] : tt.landmarks.filter((tt => tt.visited === this.visited)).map((tt => {
          var pt, ht;
          return {
            id: `landmark:${tt.id}`,
            position: tt.position,
            icon: null !== (pt = tt.icon) && void 0 !== pt ? pt : "unknown",
            nameKey: null !== (ht = tt.nameKey) && void 0 !== ht ? ht : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class Kt {
      constructor(tt, pt, ht, Lt) {
        this.map = tt, this.kind = pt, this.position = ht, this.alive = Lt, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = pt, this.range = "enemy" === pt ? 48 : 64, this.limit = 12
      }
      EY(tt) {
        if ("enemy" !== this.kind || this.alive(tt.wh)) return this.position(tt.wh)
      }
      getPoints() {
        const tt = [];
        for (const Lt of this.map.getEntities()) {
          if (Lt.kind !== this.kind || "enemy" === this.kind && !this.alive(Lt.compassEntityId)) continue;
          const Rt = this.position(Lt.compassEntityId);
          var pt, ht;
          if (Rt) tt.push({
            id: `${this.kind}:${Lt.compassEntityId}`,
            wh: Lt.compassEntityId,
            kind: this.kind,
            icon: null !== (pt = Lt.icon) && void 0 !== pt ? pt : Lt.npcSkin ? `npc_${Lt.npcSkin}` : this.kind,
            displayName: Lt.displayName,
            position: Rt,
            nameKey: null !== (ht = Lt.nameKey) && void 0 !== ht ? ht : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return tt
      }
    }
    class it {
      constructor(tt) {
        this.map = tt, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const tt = this.map.getSnapshot().map;
        return !tt || tt.insideDungeon ? [] : tt.portals.map((tt => {
          var pt;
          return {
            id: "portal:" + tt.id,
            kind: "portal",
            position: tt.position,
            nameKey: null !== (pt = tt.nameKey) && void 0 !== pt ? pt : "skyblockGame:compassUnvisitedZone",
            icon: tt.visited ? "dungeons" === tt.destination ? "portal_orange" : "portal" : "unknown",
            colour: tt.colour
          }
        }))
      }
    }
    class qt {
      constructor(tt) {
        this.target = tt, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const tt = this.target();
        return tt ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: tt.position,
          nameKey: tt.nameKey
        }] : []
      }
    }

    function ot(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt.position;
      const Rt = Lt[0] - pt[0],
        At = Lt[2] - pt[2];
      return {
        ...tt,
        position: Lt,
        offset: Tt.d.computeShortestRotation(ht, (0, Tt.Mb)([Rt, 0, At])),
        LO: Math.hypot(Rt, Lt[1] - pt[1], At)
      }
    }
    let It;

    function Qt(tt, pt) {
      var ht;
      return (null === (ht = It) || void 0 === ht ? void 0 : ht.locale) !== pt && (It = {
        locale: pt,
        near: new Intl.NumberFormat(pt, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(pt, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (tt < 10 ? It.near : It.far).format(tt)
    }
    class Yt {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(tt) {
        return this.providers.set(tt.id, tt), this.refreshAt = 0, () => {
          this.providers.get(tt.id) === tt && (this.providers.delete(tt.id), this.refreshAt = 0)
        }
      }
      frame(tt, pt, ht) {
        if (ht >= this.refreshAt) {
          this.refreshAt = ht + 200, this.candidates = [];
          for (const pt of this.providers.values()) {
            if (!pt.enabled) continue;
            const ht = pt.getPoints().map((pt => {
              const ht = pt.position;
              return {
                point: pt,
                LO: Math.hypot(ht[0] - tt[0], ht[1] - tt[1], ht[2] - tt[2])
              }
            })).filter((tt => tt.LO <= pt.range)).sort(((tt, pt) => tt.LO - pt.LO)).slice(0, pt.limit);
            for (const {
                point: tt
              }
              of ht) this.candidates.push({
              provider: pt,
              point: tt
            })
          }
        }
        const Lt = [];
        for (const {
            point: Rt,
            provider: At
          }
          of this.candidates) {
          if (!At.enabled) continue;
          const ht = At.EY ? At.EY(Rt) : Rt.position;
          if (ht) {
            const At = ot(Rt, tt, pt, ht);
            Math.abs(At.offset) <= Ot && Lt.push(At)
          }
        }
        return Lt
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var Bt = ht(3986),
      Dt = ht(64);
    const Mt = [{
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
      Ct = Mt.length;

    function jt(tt) {
      return tt >= Ct ? 1 : tt + 1
    }
    const lt = "skyblockQuests",
      Xt = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      st = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function dt(tt) {
      let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const ht = Math.max(0, Math.floor(tt)),
        Lt = Math.floor(ht % 1e3 / 100),
        Rt = Math.floor(ht / 1e3),
        At = Rt % 60,
        bt = Math.floor(Rt / 60),
        Ut = bt % 60,
        Gt = Math.floor(bt / 60),
        et = tt => tt < 10 ? `0${tt}` : String(tt),
        kt = pt ? `.${Lt}` : "";
      return Gt > 0 ? `${Gt}:${et(Ut)}:${et(At)}${kt}` : `${Ut}:${et(At)}${kt}`
    }
    const Wt = "skyblockDevQuests",
      ut = "none",
      Pt = {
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
      gt = "Compressed Messy Stone",
      Ft = {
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
      nt = ["Stone", "Diorite", "Andesite", "Granite"],
      vt = new Set(nt),
      Zt = (Object.keys(Ft), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const yt = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function Nt(tt, pt) {
      const ht = Math.floor(5 * tt / (2 * pt + 1));
      return Math.min(4, Math.max(0, ht))
    }
    var wt = ht(752);
    var xt = ht(40199);
    var Ht = ht(42771),
      Vt = ht(3981),
      ct = ht(26),
      zt = ht(11528);
    const Et = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      St = 1e3;

    function Jt(tt) {
      return Math.max(0, tt)
    }

    function tp(tt) {
      return 1 + .01 * Jt(tt)
    }

    function pp(tt) {
      return 1 + .005 * Jt(tt)
    }

    function hp(tt) {
      return 1 + .005 * Jt(tt)
    }

    function Lp(tt) {
      return .01 * Jt(tt)
    }

    function Rp(tt) {
      return 150 / (150 + Jt(tt))
    }

    function Ap(tt) {
      return 1 + .002 * Jt(tt)
    }

    function bp(tt) {
      return Math.round(10 * tt) / 10
    }

    function Up(tt, pt) {
      switch (tt) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: bp(100 * (pp(pt) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: bp(100 * (tp(pt) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: bp(100 * (hp(pt) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: bp(100 * Lp(pt))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: bp(100 * (1 - Rp(pt)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: bp(100 * (Ap(pt) - 1))
          }
      }
    }

    function Gp(tt) {
      return "farming" === tt ? 200 : 100
    }

    function ep(tt, pt) {
      if (!Number.isSafeInteger(tt) || tt < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const ht = Gp(pt),
        Lt = tt => function(tt, pt) {
          return Gp(tt) * pt * (pt + 1) / 2
        }(pt, tt);
      let Rt = Math.min(St, Math.floor((Math.sqrt(8 * tt / ht + 1) - 1) / 2));
      return Rt < St && Lt(Rt + 1) <= tt ? Rt++ : Lt(Rt) > tt && Rt--, {
        totalXp: tt,
        level: Rt,
        xpIntoLevel: tt - Lt(Rt),
        xpForNextLevel: Rt === St ? null : ht * (Rt + 1)
      }
    }
    const kp = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function mp(tt) {
      return kp.has(tt)
    }
    const Tp = new Set(Tt.zb);

    function Op(tt) {
      return Tp.has(tt)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const rp = {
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
      fp = {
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
      Kp = {
        ...fp,
        ...Object.fromEntries(Object.entries(Zt).map((tt => {
          let [pt, ht] = tt;
          return [pt, 9 * fp[ht]]
        })))
      },
      ip = {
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
      qp = {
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
    const op = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      Ip = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function Qp(tt) {
      return `rgb(${Ip[tt].join(", ")})`
    }

    function Yp(tt, pt, ht) {
      if (!ht) return tt(pt);
      const Lt = {};
      for (const [Rt, At] of Object.entries(ht)) Lt[Rt] = "string" === typeof At ? At : tt(At.translationKey);
      return tt(pt, Lt)
    }
    class Bp {
      constructor(tt, pt) {
        this.now = tt, this.getJournal = pt, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.held = !1, this.onShown = () => {}
      }
      enqueue(tt) {
        const pt = Dp(tt);
        if (pt) this.pending.push(tt);
        else {
          const pt = this.pending.findIndex(Dp);
          this.pending.splice(-1 === pt ? this.pending.length : pt, 0, tt)
        }
        return (null === this.current || null !== this.followUp && !pt) && (this.advance(), !0)
      }
      setHeld(tt) {
        return this.held = tt, !tt && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      Pm() {
        const tt = this.getJournal(),
          pt = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === pt ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === pt || void 0 === pt ? void 0 : pt.kind) && tt && tt.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === pt || void 0 === pt ? void 0 : pt.kind)) {
          const tt = this.findFollowUp(this.current);
          if ("step" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || tt.questId !== pt.questId || tt.step.id !== pt.step.id) return this.showFollowUp(tt, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(tt, pt, ht) {
        var Lt, Rt, At, bt;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, tt, ht);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, tt);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, tt, pt);
        const {
          questCompletionKind: Ut,
          questCompletionNameKey: Gt
        } = this.current, et = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, kt = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, mt = "step" === (null === (Lt = this.followUp) || void 0 === Lt ? void 0 : Lt.kind) ? this.followUp : null, Tt = "explore" === (null === (Rt = this.followUp) || void 0 === Rt ? void 0 : Rt.kind);
        let Ot;
        return Ot = Tt ? tt("skyblockGame:questExploreTitle") : null !== mt ? "quest" === Ut ? tt("skyblockGame:questNextQuestTitle", {
          quest: tt(mt.questNameKey)
        }) : tt("skyblockGame:questNextStepTitle") : tt("started" === Ut ? "skyblockGame:questStartedTitle" : "quest" === Ut ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? Ut : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Ot,
          name: Tt ? pt("skyblockGame:questExploreName") : null !== mt ? Yp(pt, mt.step.nameKey, mt.step.nameParams) : Yp(pt, Gt, et),
          description: Tt ? pt("skyblockGame:questExploreDescription") : null === mt ? null : Yp(pt, mt.step.descriptionKey, mt.step.descriptionParams),
          reward: null === this.followUp && kt > 0 ? pt("skyblockGame:questCoinRewardSuffix", {
            amount: kt.toLocaleString(ht)
          }) : null,
          iconItem: null !== (At = null === mt || void 0 === mt ? void 0 : mt.step.questIconItem) && void 0 !== At ? At : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== mt && (null === (bt = this.getJournal()) || void 0 === bt ? void 0 : bt.trackedQuestId) === mt.questId ? mt.step.nameKey : null
        }
      }
      getSkillLevelView(tt, pt, ht) {
        let {
          skill: Lt,
          beforeLevel: Rt,
          level: At
        } = tt;
        const bt = Up(Lt, Rt),
          Ut = Up(Lt, At);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: pt(`skyblockGame:${Lt}`),
          name: pt("skyblockGame:skillLevelUp", {
            to: At.toLocaleString(ht)
          }),
          description: bt.percent === Ut.percent ? null : pt(`${Ut.translationKey}Change`, {
            before: bt.percent.toLocaleString(ht),
            after: Ut.percent.toLocaleString(ht)
          }),
          reward: null,
          iconItem: op[Lt],
          accent: Qp(Lt),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(tt, pt) {
        let {
          landmarkNameKey: ht
        } = tt;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: pt("skyblockGame:landmarkDiscovered"),
          name: pt(ht),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(tt, pt, ht) {
        let {
          titleKey: Lt,
          textKey: Rt,
          params: At = {},
          nameKeys: bt = {},
          iconItem: Ut = null
        } = tt;
        const Gt = {
          ...At
        };
        for (const [et, kt] of Object.entries(bt)) Gt[et] = pt(kt);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: pt(Lt),
          name: ht(Rt, Gt),
          description: null,
          reward: null,
          iconItem: Ut,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var tt;
        if (null !== this.followUp) return 5600;
        switch (null === (tt = this.current) || void 0 === tt ? void 0 : tt.questCompletionKind) {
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
      showFollowUp(tt, pt) {
        null === tt || this.held ? this.advance() : (this.followUp = tt, this.token++, this.shownAt = this.now(), this.expiresAt = null !== pt && void 0 !== pt ? pt : this.shownAt + this.durationMs())
      }
      findFollowUp(tt) {
        var pt;
        const ht = this.getJournal();
        if (!ht || this.hasPendingQuestPopup() || Dp(tt)) return null;
        const Lt = "started" === tt.questCompletionKind ? ht.active.some((pt => pt.id === tt.questCompletionQuestId)) : "quest" === tt.questCompletionKind ? ht.completed.some((pt => pt.id === tt.questCompletionQuestId)) : [...ht.active, ...ht.completed].some((pt => pt.id === tt.questCompletionQuestId && pt.subquests.some((pt => pt.id === tt.questCompletionStepId && "completed" === pt.status))));
        if (!Lt) return null;
        if ("quest" === tt.questCompletionKind && 0 === ht.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Rt = ht.active.find((tt => tt.id === ht.trackedQuestId)),
          At = null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.subquests.find((tt => "ready" === tt.status))) && void 0 !== pt ? pt : null === Rt || void 0 === Rt ? void 0 : Rt.subquests.find((tt => "active" === tt.status));
        return At ? {
          kind: "step",
          questId: Rt.id,
          questNameKey: Rt.nameKey,
          step: At
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((tt => !Dp(tt)))
      }
      advance() {
        var tt;
        this.current = this.held ? null : null !== (tt = this.pending.shift()) && void 0 !== tt ? tt : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function Dp(tt) {
      return Mp(tt.questCompletionKind)
    }

    function Mp(tt) {
      return "skillLevel" === tt || "landmark" === tt || "npcNote" === tt
    }
    var Cp = ht(42778),
      jp = ht(42787),
      lp = ht(42734),
      Xp = ht(3681);
    const sp = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function dp(tt) {
      const pt = new Xp.i(tt);
      return {
        radius: 45,
        squareness: 3,
        wobbles: sp.map((tt => {
          let {
            lobes: ht,
            amount: Lt
          } = tt;
          return {
            lobes: ht[Math.floor(pt.next() * ht.length)],
            amount: Lt[0] + pt.next() * (Lt[1] - Lt[0]),
            phase: 2 * pt.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function Wp(tt) {
      let {
        radius: pt,
        squareness: ht,
        wobbles: Lt,
        samples: Rt
      } = tt;
      const At = [];
      for (let bt = 0; bt < Rt; bt++) {
        const tt = 2 * Math.PI * bt / Rt,
          Ut = Math.cos(tt),
          Gt = Math.sin(tt),
          et = pt * (Math.abs(Ut) ** ht + Math.abs(Gt) ** ht) ** (-1 / ht) * Lt.reduce(((pt, ht) => {
            let {
              lobes: Lt,
              amount: Rt,
              phase: At
            } = ht;
            return pt + Rt * Math.sin(Lt * tt + At)
          }), 1);
        At.push(`${(50+et*Ut).toFixed(2)} ${(50+et*Gt).toFixed(2)}`)
      }
      return `M${At.join("L")}Z`
    }
    var Pp = ht(4554);
    const gp = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class Fp {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.Wr = !1, this.mountCompass = tt => {
          var pt;
          if (null === (pt = this.stopLayout) || void 0 === pt || pt.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !tt || this.Wr) return;
          const ht = tt.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: tt,
            track: ht,
            label: tt.querySelector(".SkyblockCompassLabel")
          }, ht.replaceChildren();
          for (let Rt = 0; Rt < 4; Rt++) {
            const tt = document.createElement("span");
            tt.className = "SkyblockCompassCardinal", ht.appendChild(tt), this.cardinals.push(tt)
          }
          const Lt = (0, lp.e)(gp, [tt], this.layout);
          this.stopLayout = () => {
            Lt(), ht.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = tt => {
          this.terrain = this.Wr ? null : tt, this.render(this.frame)
        }, this.mountMinimapSearchArea = tt => {
          this.mountSearchArea("minimap", tt)
        }, this.mountMapSearchArea = tt => {
          this.mountSearchArea("map", tt)
        }, this.mountPlayer = tt => {
          this.player = this.Wr ? null : tt, this.render(this.frame)
        }, this.mountWaypoint = tt => {
          var pt, ht;
          if (null === (pt = this.stopWaypoint) || void 0 === pt || pt.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !tt || this.Wr) return;
          const Lt = tt.querySelector(".SkyblockQuestWaypointMarker");
          Lt.replaceChildren((0, jp.d)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: tt,
            marker: Lt,
            clip: tt.querySelector(".SkyblockQuestWaypointTextClip"),
            text: tt.querySelector(".SkyblockQuestWaypointText"),
            label: tt.querySelector(".SkyblockQuestWaypointLabel"),
            LO: tt.querySelector(".SkyblockQuestWaypointDistance"),
            hint: tt.querySelector(".SkyblockQuestWaypointHint")
          };
          const Rt = () => {
              this.waypointMarkerSize = {
                width: Lt.offsetWidth,
                height: Lt.offsetHeight
              }, this.waypointInset = {
                x: Lt.offsetWidth / 2 + 8,
                top: Lt.offsetHeight + 8,
                bottom: 8
              }
            },
            At = new ResizeObserver((() => {
              Rt(), this.render(this.frame)
            }));
          At.observe(Lt, {
            box: "border-box"
          });
          const bt = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", bt), null === (ht = window.visualViewport) || void 0 === ht || ht.addEventListener("resize", bt), this.stopWaypoint = () => {
            var tt;
            At.disconnect(), window.removeEventListener("resize", bt), null === (tt = window.visualViewport) || void 0 === tt || tt.removeEventListener("resize", bt)
          }, bt(), Rt(), this.render(this.frame)
        }, this.mountWaypointOrigin = tt => {
          var pt;
          if (null === (pt = this.stopWaypointOrigin) || void 0 === pt || pt.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = tt && !this.Wr ? Number(tt.dataset.notificationToken) : null, tt && !this.Wr && !(0, Pp.c)()) {
            const pt = {
              nameKey: tt.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = pt;
            const ht = () => {
                const ht = tt.getBoundingClientRect();
                pt.x = (ht.left + ht.width / 2) / window.innerWidth * 100, pt.y = (ht.top + ht.height / 2) / window.innerHeight * 100
              },
              Lt = new ResizeObserver(ht);
            Lt.observe(tt.parentElement), Lt.observe(tt), window.addEventListener("resize", ht), this.stopWaypointOrigin = () => {
              Lt.disconnect(), window.removeEventListener("resize", ht)
            }, ht()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const tt = this.compass.root,
            pt = getComputedStyle(tt),
            ht = getComputedStyle(document.documentElement),
            Lt = parseFloat(ht.fontSize),
            Rt = parseFloat(pt.getPropertyValue("--compass-icon-size")) * Lt,
            At = "1" === pt.getPropertyValue("--compass-fit-top").trim(),
            bt = At ? 1 : 8,
            Ut = Array.from(document.querySelectorAll(gp), (tt => {
              var pt;
              return (null !== (pt = tt.querySelector(".MiddleTextTop")) && void 0 !== pt ? pt : tt).getBoundingClientRect()
            })).filter((tt => tt.width > 0 && tt.height > 0));
          let Gt = (parseFloat(ht.getPropertyValue("--notchTop")) || 0) + bt,
            et = "";
          if (At) {
            const pt = window.innerWidth / 2,
              ht = tt.getBoundingClientRect().height,
              At = [Gt, ...Ut.map((tt => Math.max(Gt, tt.bottom + bt)))].sort(((tt, pt) => tt - pt));
            for (const tt of At) {
              let At = pt - 8;
              for (const Lt of Ut) Lt.bottom + bt <= tt || Lt.top >= tt + ht + bt || (At = Math.min(At, Lt.right <= pt ? pt - Lt.right - 8 : Lt.left - pt - 8));
              const kt = 2 * At - Rt;
              if (kt >= 16 * Lt) {
                et = `${kt}px`, Gt = tt;
                break
              }
            }
          }
          tt.style.maxWidth !== et && (tt.style.maxWidth = et);
          const kt = tt.getBoundingClientRect(),
            mt = this.compassSize.trackHalfWidth;
          if (kt.width > 0) {
            const tt = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: tt.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Rt / tt.width
          }
          if (!et)
            for (const Tt of Ut) Tt.right > kt.left - 8 && Tt.left < kt.right + 8 && (Gt = Math.max(Gt, Tt.bottom + bt));
          tt.style.top = `${Gt}px`, this.compassSize.trackHalfWidth !== mt && this.render(this.frame)
        }
      }
      mountSearchArea(tt, pt) {
        this.searchAreas[tt] = this.Wr ? null : pt, this.render(this.frame)
      }
      render(tt) {
        if (this.Wr) return;
        if (this.frame = tt, this.compass && (np(this.compass.root, !tt), tt)) {
          const pt = this.compassSize.trackHalfWidth / 50;
          tt.compass.cardinals.forEach(((tt, ht) => {
            const Lt = this.cardinals[ht];
            Lt.textContent !== tt.name && (Lt.textContent = tt.name), np(Lt, tt.hidden), Lt.style.translate = tt.left * pt + "px"
          }));
          const ht = new Set;
          tt.compass.markers.forEach(((Lt, Rt) => {
            var At;
            ht.add(Lt.id);
            let bt = this.markers.get(Lt.id);
            bt || (bt = document.createElement("span"), bt.className = "SkyblockCompassMarker", this.markers.set(Lt.id, bt), this.compass.track.appendChild(bt)), bt.dataset.icon !== Lt.icon && (bt.dataset.icon = Lt.icon, bt.replaceChildren((0, jp.d)(Lt.icon))), bt.style.color = null !== (At = Lt.colour) && void 0 !== At ? At : "", bt.style.translate = Lt.left * pt + "px", bt.style.zIndex = String(tt.compass.markers.length - Rt), bt.title !== Lt.name && (bt.title = Lt.name)
          }));
          for (const [tt, Lt] of this.markers) ht.has(tt) || (Lt.remove(), this.markers.delete(tt));
          this.compass.label.textContent !== tt.compass.label && (this.compass.label.textContent = tt.compass.label)
        }
        this.terrain && (np(this.terrain, !(null !== tt && void 0 !== tt && tt.minimap)), null !== tt && void 0 !== tt && tt.minimap && (this.terrain.style.transform = tt.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", tt.minimap.iconRotation)));
        const pt = null === tt || void 0 === tt ? void 0 : tt.searchArea;
        for (const ht of [this.searchAreas.minimap, this.searchAreas.map])
          if (ht && (np(ht, !pt), pt)) {
            if (this.searchAreaPath.seed !== pt.shapeSeed && (this.searchAreaPath = {
                seed: pt.shapeSeed,
                d: Wp(dp(pt.shapeSeed))
              }), ht.dataset.shapeSeed !== pt.shapeSeed) {
              ht.dataset.shapeSeed = pt.shapeSeed;
              for (const tt of ht.querySelectorAll("path")) tt.setAttribute("d", this.searchAreaPath.d)
            }
            ht.style.left = `${pt.left}%`, ht.style.top = `${pt.top}%`, ht.style.width = `${pt.width}%`, ht.style.height = `${pt.height}%`
          } if (this.player && (np(this.player, !(null !== tt && void 0 !== tt && tt.player) || tt.player.hidden), null !== tt && void 0 !== tt && tt.player && (this.player.style.left = `${tt.player.left}%`, this.player.style.top = `${tt.player.top}%`, this.player.style.setProperty("--map-player-rotation", tt.player.rotation))), this.waypoint) {
          const {
            root: pt,
            marker: ht,
            clip: Lt,
            text: Rt,
            label: At,
            LO: bt,
            hint: Ut
          } = this.waypoint, Gt = !(null !== tt && void 0 !== tt && tt.waypoint) || null !== tt.waypoint.popupToken && tt.waypoint.popupToken !== this.waypointOriginToken;
          np(pt, Gt);
          let et = 1;
          const kt = this.waypointLaunch;
          if (!Gt && kt && tt.waypoint.nameKey === kt.nameKey) {
            const tt = performance.now();
            kt.startedAt ??= tt, et = Math.min(1, Math.max(0, (tt - kt.startedAt - 450) / 1e3)), ht.style.opacity = String(Math.min(1, (tt - kt.startedAt) / 150)), 1 === et && (this.waypointLaunch = null)
          } else ht.style.opacity = "", kt && null !== kt.startedAt && (this.waypointLaunch = null);
          if (pt.classList.toggle("Launching", et < 1), null !== tt && void 0 !== tt && tt.waypoint) {
            const pt = this.waypointInset,
              Gt = "quest_talk" === tt.waypoint.markerIcon ? function(tt, pt, ht) {
                if (!tt.text || null === tt.blockHeight || 0 === tt.nearness) return tt;
                const Lt = tt.blockHeight / 100 * ht.height,
                  Rt = -tt.nearness * (vp * Lt + pt.width / 2),
                  At = tt.nearness * (Zp * Lt + pt.height / 2);
                return {
                  ...tt,
                  text: {
                    x: tt.text.x + Rt / ht.width * 100,
                    y: tt.text.y + At / ht.height * 100
                  }
                }
              }(tt.waypoint, this.waypointMarkerSize, this.viewport) : tt.waypoint,
              mt = (0, Cp.c)(Gt, pt, this.viewport),
              Tt = et * et * (3 - 2 * et),
              Ot = et < 1 ? kt.x + (mt.x - kt.x) * Tt : mt.x,
              rt = et < 1 ? kt.y + (mt.y - kt.y) * Tt : mt.y;
            ht.style.translate = `${Ot}vw ${rt}vh`, Lt.style.clipPath = `inset(${pt.top}px ${pt.x}px ${pt.bottom}px)`, np(Rt, et < 1 || !tt.waypoint.text), Rt.style.opacity = String(1 - tt.waypoint.nearness), tt.waypoint.text && (Rt.style.translate = `${tt.waypoint.text.x}vw ${tt.waypoint.text.y}vh`), At.textContent !== tt.waypoint.name && (At.textContent = tt.waypoint.name), this.markerIcon !== tt.waypoint.markerIcon && (this.markerIcon = tt.waypoint.markerIcon, ht.replaceChildren((0, jp.d)(this.markerIcon))), bt.textContent !== tt.waypoint.LO && (bt.textContent = tt.waypoint.LO), np(Ut, null === tt.waypoint.hint), null !== tt.waypoint.hint && Ut.textContent !== tt.waypoint.hint && (Ut.textContent = tt.waypoint.hint)
          }
        }
      }
      dispose() {
        var tt, pt;
        this.mountWaypointOrigin(null), this.render(null), null === (tt = this.stopLayout) || void 0 === tt || tt.call(this), this.stopLayout = null, null === (pt = this.stopWaypoint) || void 0 === pt || pt.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Wr = !0
      }
    }

    function np(tt, pt) {
      tt.hidden !== pt && (tt.hidden = pt)
    }
    const vp = .55,
      Zp = .6;
    var yp = ht(42756);
    const Np = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class wp {
      constructor(tt, pt, ht, Lt) {
        this.map = tt, this.quests = pt, this.compass = ht, this.display = new Fp, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Wr = !1, this.snapshot = null, this.texts = new Map, this.translate = Lt
      }
      setTranslator(tt, pt) {
        this.translate = tt, this.locale = pt, this.metresFormat = new Intl.NumberFormat(pt), this.texts.clear()
      }
      translateCached(tt, pt) {
        const ht = void 0 === pt ? tt : `${tt} ${pt}`;
        let Lt = this.texts.get(ht);
        return void 0 === Lt && (this.texts.size >= 500 && this.texts.clear(), Lt = this.translate(tt, void 0 === pt ? void 0 : {
          LO: pt
        }), this.texts.set(ht, Lt)), Lt
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(tt, pt, ht) {
        if (this.Wr) return;
        if (!tt) return this.snapshot = null, void this.display.render(null);
        const Lt = this.map.getSnapshot().map,
          Rt = ht.cameraHeading,
          bt = {
            ...this.display.compassSize,
            tanHalfFovX: ht.tanHalfFovX,
            pitch: ht.cameraPitch
          },
          Ut = [];
        if (Lt)
          for (const At of this.compass.frame(tt, Rt, pt)) {
            const tt = rt(At.offset, bt);
            null !== tt && Ut.push({
              ...At,
              left: tt
            })
          }
        const Gt = function(tt, pt) {
            const ht = [],
              Lt = tt => "quest" === tt.kind ? tt.LO - 1 : tt.LO,
              Rt = [...tt].sort(((tt, pt) => Lt(tt) - Lt(pt) || tt.id.localeCompare(pt.id)));
            for (const At of Rt) {
              let tt = !1;
              if ("quest" !== At.kind)
                for (const Lt of ht)
                  if (Math.abs(Lt.left - At.left) < pt) {
                    tt = !0;
                    break
                  } tt || ht.push(At)
            }
            return ht
          }(Ut, this.display.compassSpacing),
          et = function(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              ht = null;
            for (const Lt of tt) Math.abs(Lt.offset) <= pt && (!ht || Lt.LO < ht.LO || Lt.LO === ht.LO && Math.abs(Lt.offset) < Math.abs(ht.offset)) && (ht = Lt);
            return ht
          }(Gt),
          kt = tt => {
            var pt;
            return null !== (pt = tt.displayName) && void 0 !== pt ? pt : this.translateCached(tt.nameKey)
          },
          mt = {
            compass: {
              markers: Gt.map((tt => ({
                id: tt.id,
                icon: tt.icon,
                colour: tt.colour,
                name: kt(tt),
                left: tt.left
              }))),
              cardinals: yp.c.map((tt => {
                let {
                  name: pt,
                  bearing: ht
                } = tt;
                const Lt = rt(Tt.d.computeShortestRotation(Rt, ht), bt);
                return {
                  name: pt,
                  left: null !== Lt && void 0 !== Lt ? Lt : 0,
                  hidden: null === Lt
                }
              })),
              label: et ? `${kt(et)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",Qt(et.LO,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Lt && void 0 !== Lt && Lt.background) {
          const pt = tt[0] - Lt.mapOrigin[0],
            ht = tt[2] - Lt.mapOrigin[2],
            {
              rotation: bt,
              transform: Ut
            } = (0, At.d)(pt, ht, Rt, Lt.background.bounds);
          mt.minimap = {
            transform: Ut,
            iconRotation: -bt + "rad"
          };
          const [Gt, et] = (0, At.b)(pt, ht, Lt.background.bounds);
          mt.player = {
            left: Gt,
            top: et,
            hidden: Gt < 0 || et < 0 || Gt > 100 || et > 100,
            rotation: -bt + "rad"
          }
        }
        const {
          waypoint: Ot
        } = this.quests.getSnapshot();
        if ("search" === (null === Ot || void 0 === Ot ? void 0 : Ot.questMarkerIcon) && null !== Lt && void 0 !== Lt && Lt.background) {
          const {
            bounds: tt
          } = Lt.background, [pt, ht] = (0, At.b)(Ot.position[0] - Lt.mapOrigin[0], Ot.position[2] - Lt.mapOrigin[2], tt);
          mt.searchArea = {
            left: pt,
            top: ht,
            width: 6400 / (tt.mapMaxX - tt.mapMinX),
            height: 6400 / (tt.mapMaxZ - tt.mapMinZ),
            shapeSeed: Ot.nameKey
          }
        }
        const ft = this.quests.getNotificationSnapshot(),
          Kt = "completion" === (null === ft || void 0 === ft ? void 0 : ft.phase) && !Mp(ft.kind);
        if (Ot && !Kt) {
          const pt = Math.hypot(...Ot.position.map(((pt, ht) => pt - tt[ht]))),
            Lt = Math.round(pt),
            Rt = "talk" === Ot.questMarkerIcon ? Math.min(1, Math.max(0, (10 - pt) / 5)) : 0,
            At = ht.projectWorldPosToViewport(Ot.position),
            bt = At && ht.projectWorldPosToViewport([Ot.position[0], Ot.position[1] - 1, Ot.position[2]]);
          mt.waypoint = {
            ...ht.projectWorldPosToScreenPos(Ot.position),
            text: At,
            nearness: Rt * Rt * (3 - 2 * Rt),
            blockHeight: At && bt ? bt.y - At.y : null,
            name: this.translateCached(Ot.nameKey),
            nameKey: Ot.nameKey,
            markerIcon: Ot.questMarkerIcon ? Np[Ot.questMarkerIcon] : "quest",
            popupToken: (null === ft || void 0 === ft ? void 0 : ft.waypointNameKey) === Ot.nameKey ? ft.token : null,
            LO: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Lt)),
            hint: "search" === Ot.questMarkerIcon && Math.hypot(Ot.position[0] - tt[0], Ot.position[2] - tt[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = mt, this.display.render(mt)
      }
      dispose() {
        this.Wr = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const xp = "skyblockSkillsView";
    class Hp extends et {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          ht = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt => tt,
          Lt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Rt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt => tt;
        super(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = pt, this.translate = ht, this.locale = Lt, this.itemName = Rt, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = tt => {
          this.selected = tt, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(tt, pt, ht) {
        this.translate = tt, pt !== this.locale && (this.numberFormat = new Intl.NumberFormat(pt)), this.locale = pt, this.itemName = ht, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(tt) {
        let pt = this.skillText.get(tt);
        return pt || (pt = {
          label: this.translate(`skyblockGame:${tt}`),
          description: this.translate(`skyblockGame:${tt}Description`)
        }, this.skillText.set(tt, pt)), pt
      }
      sources(tt) {
        if ("mining" === tt || "fishing" === tt) return this.buildSources(tt);
        let pt = this.sourceText.get(tt);
        return pt || (pt = this.buildSources(tt), this.sourceText.set(tt, pt)), pt
      }
      buildSources(tt) {
        const pt = this.translate;
        return "exploration" === tt ? [pt("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), pt("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === tt ? [pt("skyblockGame:logSource", {
          xp: this.number(rp["Maple Log"])
        })] : "combat" === tt ? [pt("skyblockGame:creatureKillSource"), pt("skyblockGame:noEnvironmentalXp")] : "farming" === tt ? [pt("skyblockGame:cropSource", {
          xp: this.number(ip["Wheat|FreshlyGrown"])
        }), pt("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), pt("skyblockGame:noYoungCropXp")] : Object.entries("mining" === tt ? Kp : qp).map((tt => {
          let [ht, Lt] = tt;
          return pt("skyblockGame:itemXpSource", {
            item: this.itemName(ht),
            xp: this.number(Lt)
          })
        }))
      }
      number(tt) {
        return this.numberFormat.format(tt)
      }
      benefit(tt, pt) {
        const ht = Up(tt, pt);
        return this.translate(ht.translationKey, {
          bonus: this.number(ht.percent)
        })
      }
      dm(tt) {
        if (!this.Wr) {
          if ("snapshot" === tt.kind) this.progress = tt.progress, this.pending.clear(), this.recent = null;
          else if ("award" === tt.kind && this.progress) {
            const {
              award: pt
            } = tt;
            this.progress = {
              ...this.progress,
              [pt.skill]: pt.after
            };
            for (const [tt, Lt] of this.pending) Lt.skill === pt.skill && this.pending.delete(tt);
            const ht = pt.after.level > pt.before.level;
            this.recordGain(pt.skill, pt.amount, ht ? ++this.nextLevelUpToken : null), ht && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: pt.skill,
              beforeLevel: pt.before.level,
              level: pt.after.level
            })
          } else {
            if ("rejectBlock" === tt.kind) return void this.rejectBlock(tt.position);
            if ("open" === tt.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(tt, pt, ht) {
        if (!this.progress || this.Wr || ht) return;
        const Lt = function(tt, pt) {
          const ht = tt.split("|")[0];
          return "Air" === pt || pt === `Barkless ${tt}` ? Object.hasOwn(rp, ht) ? {
            skill: "foraging",
            amount: rp[ht]
          } : "Air" !== pt ? null : Object.hasOwn(Kp, tt) ? {
            skill: "mining",
            amount: Kp[tt]
          } : mp(tt) ? {
            skill: "farming",
            amount: 10
          } : Op(tt) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(ip, tt) ? {
            skill: "farming",
            amount: ip[tt]
          } : Object.hasOwn(Ft, tt) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(pt, "Air");
        if (!Lt) return;
        const Rt = tt.join(",");
        if (this.pending.has(Rt)) return;
        const At = this.predictedProgress(Lt.skill).totalXp + Lt.amount;
        Number.isSafeInteger(At) && (this.pending.set(Rt, {
          ...Lt,
          expires: this.now() + 2e3
        }), this.recordGain(Lt.skill, 0), this.emit())
      }
      rejectBlock(tt) {
        this.pending.delete(tt.join(",")) && this.emit()
      }
      Pm() {
        if (this.Wr) return;
        let tt = !1;
        for (const [pt, ht] of this.pending) ht.expires <= this.now() && (this.pending.delete(pt), tt = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, tt = !0), tt && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(tt, pt) {
        var ht, Lt;
        let Rt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const At = (null === (ht = this.recent) || void 0 === ht ? void 0 : ht.skill) === tt && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          bt = (null === (Lt = this.recent) || void 0 === Lt ? void 0 : Lt.skill) === tt && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: tt,
          confirmed: At + pt,
          expires: this.now() + 3e3,
          levelUpToken: null !== Rt && void 0 !== Rt ? Rt : bt
        }
      }
      pendingXp(tt) {
        let pt = 0;
        for (const ht of this.pending.values()) ht.skill === tt && (pt += ht.amount);
        return pt
      }
      predictedProgress(tt) {
        const pt = this.progress[tt],
          ht = this.pendingXp(tt);
        return ht ? ep(pt.totalXp + ht, tt) : pt
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var tt, pt, ht;
        const Lt = this.progress ? Et.map((tt => {
            const pt = this.predictedProgress(tt);
            return {
              ...this.text(tt),
              icon: op[tt],
              benefit: this.benefit(tt, pt.level),
              sources: this.sources(tt),
              id: tt,
              selected: tt === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(pt.level)
              }),
              xp: null === pt.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(pt.xpIntoLevel),
                target: this.number(pt.xpForNextLevel)
              }),
              percent: null === pt.xpForNextLevel ? 100 : Math.min(100, pt.xpIntoLevel / pt.xpForNextLevel * 100)
            }
          })) : [],
          Rt = Lt.find((tt => {
            var pt;
            return tt.id === (null === (pt = this.recent) || void 0 === pt ? void 0 : pt.skill)
          })),
          At = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Lt,
          detail: null !== (tt = Lt.find((tt => tt.selected))) && void 0 !== tt ? tt : null,
          overallLevel: this.progress ? Et.reduce(((tt, pt) => tt + this.predictedProgress(pt).level), 0) : null,
          hud: Rt && At > 0 ? {
            skill: Rt,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(At)
            }),
            levelUpToken: null !== (pt = null === (ht = this.recent) || void 0 === ht ? void 0 : ht.levelUpToken) && void 0 !== pt ? pt : null,
            colour: Qp(Rt.id)
          } : null
        }
      }
    }
    const Vp = Math.max(1600, 600, 950) + 400,
      cp = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      zp = "skyblockQuestsView",
      ap = "skyblockQuestNotificationView";
    class Ep extends et {
      constructor(tt, pt, ht) {
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(tt, Rt, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = pt, this.translate = ht, this.now = At, this.locale = bt, this.publishNotification = Ut, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var tt, pt;
          this.selected = null !== (tt = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.trackedQuestId) && void 0 !== tt ? tt : null, this.show()
        }, this.select = tt => {
          this.selected = tt, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const tt = this.snapshot.detail;
          !this.Wr && null !== tt && void 0 !== tt && tt.canTrack && (this.trackReplyDeadline = this.now() + Lt.b, this.requestTracking(tt.id), this.emit())
        }, this.viewDialogue = () => {
          const tt = this.snapshot.detail;
          var pt;
          tt && (null === (pt = this.onViewDialogue) || void 0 === pt || pt.call(this, tt.id))
        }, this.notifications = new Bp(At, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var tt, pt;
        return null !== (tt = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.trackedQuestId) && void 0 !== tt ? tt : null
      }
      notify(tt) {
        !this.Wr && this.notifications.enqueue(tt) && this.emitNotification()
      }
      setNotificationsHeld(tt) {
        (this.notifications.setHeld(tt) || tt) && this.emitNotification()
      }
      Pm() {
        var tt, pt;
        if (this.Wr) return;
        this.notifications.Pm() && this.emitNotification();
        let ht = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, ht = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, ht = !0);
        const Lt = Sp(this.authoritative);
        null !== Lt && void 0 !== Lt && null !== (tt = Lt.questClock) && void 0 !== tt && tt.running && this.clockText(Lt) !== (null === (pt = this.snapshot.tracked) || void 0 === pt ? void 0 : pt.clock) && (ht = !0), ht && this.emit()
      }
      setTranslator(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = tt, this.locale = pt, this.emitNotification(), this.emit()
      }
      dm(tt) {
        if (!this.Wr)
          if ("completion" === tt.kind) this.notify(tt.questCompletion);
          else if ("landmark" === tt.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: tt.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === tt.kind) {
          var pt, ht, Lt;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: tt.npcNoteTitleKey,
            textKey: tt.npcNoteTextKey,
            params: null !== (pt = tt.npcNoteParams) && void 0 !== pt ? pt : {},
            nameKeys: null !== (ht = tt.npcNoteNameKeys) && void 0 !== ht ? ht : {},
            iconItem: null !== (Lt = tt.npcNoteIconItem) && void 0 !== Lt ? Lt : null
          })
        } else if ("open" === tt.kind) this.show();
        else if ("guidance" === tt.kind) this.waypoint = tt.waypoint, this.compassTarget = tt.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === tt.kind) {
          this.authoritative = tt.snapshot, this.notifications.Pm() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const pt = this.trackedStepPulse;
          this.updateTrackedStepPulse(tt.snapshot), this.emit(), this.trackedStepPulse > pt && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.Wr || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var tt;
        return null !== (tt = this.translateWithIcons) && void 0 !== tt ? tt : this.translate
      }
      clockText(tt) {
        const pt = tt.questClock;
        if (!pt) return null;
        const ht = pt.elapsedMs + (pt.running ? this.now() - this.receivedAt : 0);
        return void 0 === pt.countdownFromMs ? dt(ht, !1) : dt(1e3 * Math.ceil(Math.max(0, pt.countdownFromMs - ht) / 1e3), !1)
      }
      updateTrackedStepPulse(tt) {
        var pt, ht, Lt;
        const Rt = Sp(tt);
        if (!Rt) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const At = tt => Rt.subquests.filter((pt => tt(pt.status))).map((tt => tt.id)),
          bt = At((tt => "completed" === tt || "skipped" === tt)),
          Ut = At((tt => "locked" !== tt)),
          Gt = (null === (pt = this.trackedSteps) || void 0 === pt ? void 0 : pt.questId) === Rt.id && Rt.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (Gt) {
          const tt = bt.filter((tt => !Gt.finished.has(tt))),
            pt = At((tt => "active" === tt || "ready" === tt)).filter((tt => !Gt.unlocked.has(tt)));
          tt.length > 0 && this.trackedStepPulse++, (tt.length > 0 || pt.length > 0) && (this.trackedChange = {
            finished: new Set(tt),
            unlocked: new Set(pt),
            expiresAt: this.now() + Vp
          })
        } else {
          var et;
          this.trackedStepPulse = (null === (et = this.trackedSteps) || void 0 === et ? void 0 : et.questId) === Rt.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Rt.id,
          progress: Rt.progress,
          finished: new Set([...null !== (ht = null === Gt || void 0 === Gt ? void 0 : Gt.finished) && void 0 !== ht ? ht : [], ...bt]),
          unlocked: new Set([...null !== (Lt = null === Gt || void 0 === Gt ? void 0 : Gt.unlocked) && void 0 !== Lt ? Lt : [], ...Ut])
        }
      }
      entry(tt, pt) {
        var ht, Lt;
        const Rt = tt.id === (null === (ht = this.authoritative) || void 0 === ht ? void 0 : ht.trackedQuestId),
          At = null !== this.trackReplyDeadline,
          bt = this.questTextTranslator(),
          Ut = tt.subquests.map((pt => {
            var ht, Lt, At, Ut, Gt, et;
            const kt = null !== (ht = pt.handInNpcName) && void 0 !== ht ? ht : tt.giverName,
              mt = this.translate("skyblockGame:progress", {
                current: pt.progress.toLocaleString(this.locale),
                target: pt.target.toLocaleString(this.locale)
              }),
              Tt = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: kt ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [pt.status],
              Ot = "active" === pt.status || "ready" === pt.status;
            return {
              id: pt.id,
              name: Yp(bt, pt.nameKey, pt.nameParams),
              description: Yp(bt, pt.descriptionKey, pt.descriptionParams),
              progress: mt,
              status: pt.status,
              statusLabel: Tt ? this.translate(Tt, {
                npc: kt
              }) : mt,
              iconItem: Ot && null !== (Lt = pt.questIconItem) && void 0 !== Lt ? Lt : null,
              barPercent: "active" === pt.status && pt.showsProgressBar ? Math.min(100, 100 * pt.progress / pt.target) : null,
              justFinished: Rt && null !== (At = null === (Ut = this.trackedChange) || void 0 === Ut ? void 0 : Ut.finished.has(pt.id)) && void 0 !== At && At,
              justUnlocked: Rt && null !== (Gt = null === (et = this.trackedChange) || void 0 === et ? void 0 : et.unlocked.has(pt.id)) && void 0 !== Gt && Gt
            }
          }));
        return {
          id: tt.id,
          name: Yp(bt, tt.nameKey, tt.nameParams),
          description: Yp(bt, tt.descriptionKey, tt.descriptionParams),
          progress: pt ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: tt.progress.toLocaleString(this.locale),
            target: tt.target.toLocaleString(this.locale)
          }),
          completed: pt,
          tracked: Rt,
          selected: tt.id === this.selected,
          canTrack: !pt && !Rt && !At,
          trackLabel: this.translate(Rt ? "skyblockGame:trackingQuest" : At ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== tt.id,
          subquests: Ut,
          focusStep: null !== (Lt = Ut.find((tt => null !== tt.barPercent))) && void 0 !== Lt ? Lt : null,
          clock: this.clockText(tt)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et;
        const kt = [...null !== (tt = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.active) && void 0 !== tt ? tt : [], ...null !== (ht = null === (Lt = this.authoritative) || void 0 === Lt ? void 0 : Lt.completed) && void 0 !== ht ? ht : []];
        var mt, Tt, Ot, rt;
        kt.some((tt => tt.id === this.selected)) || (this.selected = null !== (mt = null !== (Tt = null === (Ot = this.authoritative) || void 0 === Ot ? void 0 : Ot.trackedQuestId) && void 0 !== Tt ? Tt : null === (rt = kt[0]) || void 0 === rt ? void 0 : rt.id) && void 0 !== mt ? mt : null);
        const ft = null !== (Rt = null === (At = this.authoritative) || void 0 === At ? void 0 : At.active.map((tt => this.entry(tt, !1)))) && void 0 !== Rt ? Rt : [];
        ft.sort(((tt, pt) => Number(pt.tracked) - Number(tt.tracked)));
        const Kt = null !== (bt = null === (Ut = this.authoritative) || void 0 === Ut ? void 0 : Ut.completed.map((tt => this.entry(tt, !0)))) && void 0 !== bt ? bt : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: ft,
          completed: Kt,
          completedExpanded: this.completedExpanded,
          detail: null !== (Gt = [...ft, ...Kt].find((tt => tt.selected))) && void 0 !== Gt ? Gt : null,
          tracked: null !== (et = ft.find((tt => tt.tracked))) && void 0 !== et ? et : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function Sp(tt) {
      var pt;
      return null !== (pt = null === tt || void 0 === tt ? void 0 : tt.active.find((pt => pt.id === tt.trackedQuestId))) && void 0 !== pt ? pt : null
    }
    const Jp = "skyblockDungeonsView";
    class th extends et {
      constructor(tt, pt) {
        let ht = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Lt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = pt, this.locale = ht, this.requestEnter = Lt, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = tt => {
          this.selected = tt, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const tt = this.pickerEntry(),
            pt = null === tt || void 0 === tt ? void 0 : tt.difficulties[this.pageIndex];
          void 0 !== pt && null !== pt.unlockedBoss && (this.close(), this.requestEnter(tt.id, pt.difficulty))
        }
      }
      setTranslator(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = tt, this.locale = pt, this.emit()
      }
      dm(tt) {
        var pt, ht;
        if (!this.Wr) return "open" === tt.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== tt.kind ? "snapshot" === tt.kind && (this.authoritative = tt.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (pt = null === (ht = this.pickerEntry()) || void 0 === ht ? void 0 : ht.difficulties.length) && void 0 !== pt ? pt : 1) - 1)), null === tt.snapshot && this.open ? this.close() : this.emit()) : this.choose(tt.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(tt) {
        var pt;
        const ht = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.dungeons.find((pt => pt.id === tt));
        void 0 !== ht ? this.open && this.pickerDungeonId === tt || (this.pickerDungeonId = tt, this.pageIndex = Math.max(0, ht.difficulties.findLastIndex((tt => null !== tt.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${tt}`)
      }
      turnTo(tt) {
        var pt, ht;
        const Lt = null !== (pt = null === (ht = this.pickerEntry()) || void 0 === ht ? void 0 : ht.difficulties.length) && void 0 !== pt ? pt : 0;
        tt < 0 || tt >= Lt || tt === this.pageIndex || (this.pageIndex = tt, this.emit())
      }
      pickerEntry() {
        var tt, pt;
        return null !== (tt = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.dungeons.find((tt => tt.id === this.pickerDungeonId))) && void 0 !== tt ? tt : null
      }
      difficulty(tt) {
        const pt = tt.completions > 0,
          ht = null === tt.bestMs ? null : dt(tt.bestMs);
        return {
          difficulty: tt.difficulty,
          label: this.translate(Xt[tt.difficulty]),
          colour: st[tt.difficulty],
          beaten: pt,
          bestTime: ht,
          completions: tt.completions,
          summary: pt ? [null === ht ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: ht
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: tt.completions.toLocaleString(this.locale)
          })].filter((tt => null !== tt)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(tt) {
        const pt = tt.difficulties.map((tt => this.difficulty(tt))),
          ht = pt.filter((tt => tt.beaten)).length;
        return {
          id: tt.id,
          name: this.translate(tt.nameKey),
          selected: tt.id === this.selected,
          beatenSummary: `${ht} / ${pt.length}`,
          difficulties: pt
        }
      }
      picker() {
        const tt = this.pickerEntry();
        if (null === tt || 0 === tt.difficulties.length) return null;
        const pt = tt.difficulties.map(((pt, ht) => {
          var Lt, Rt, At, bt;
          const Ut = pt.unlockedBoss,
            Gt = null === Ut ? this.lockedHint(tt, ht) : null;
          return {
            ...this.difficulty(pt),
            unlocked: null !== Ut,
            bossName: null === Ut ? null : this.translate(Ut.bossNameKey),
            bossMobType: null !== (Lt = null === Ut || void 0 === Ut ? void 0 : Ut.bossMobType) && void 0 !== Lt ? Lt : null,
            bossMobVariation: null !== (Rt = null === Ut || void 0 === Ut ? void 0 : Ut.bossMobVariation) && void 0 !== Rt ? Rt : null,
            lockedHint: null !== (At = null === Gt || void 0 === Gt ? void 0 : Gt.text) && void 0 !== At ? At : null,
            lockedHintHighlight: null !== (bt = null === Gt || void 0 === Gt ? void 0 : Gt.highlight) && void 0 !== bt ? bt : null,
            current: ht === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(tt.nameKey),
          pages: pt,
          page: pt[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < pt.length - 1
        }
      }
      lockedHint(tt, pt) {
        var ht, Lt, Rt;
        if (0 === pt && "number" === typeof tt.combatLevelLock) {
          const pt = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: tt.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: pt,
            colour: Qp("combat"),
            icon: op.combat
          })
        }
        const At = null !== (ht = null === (Lt = this.authoritative) || void 0 === Lt ? void 0 : Lt.dungeons) && void 0 !== ht ? ht : [],
          bt = pt > 0 ? tt : null !== (Rt = At[At.indexOf(tt) - 1]) && void 0 !== Rt ? Rt : null,
          Ut = pt > 0 ? tt.difficulties[pt - 1] : null === bt || void 0 === bt ? void 0 : bt.difficulties[0];
        if (null === bt || void 0 === Ut) return null;
        const Gt = this.translate(bt.nameKey);
        if (null === Ut.unlockedBoss) return bt === tt ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, Ut.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: Gt
        }, Ut.difficulty);
        const et = this.translate(Ut.unlockedBoss.bossNameKey);
        return bt === tt ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: et
        }, Ut.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: et,
            dungeon: Gt
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(tt, pt, ht) {
        return this.hintHighlighting(tt, pt, "difficulty", {
          name: this.translate(Xt[ht]),
          colour: st[ht],
          icon: null
        })
      }
      hintHighlighting(tt, pt, ht, Lt) {
        let {
          name: Rt,
          colour: At,
          icon: bt
        } = Lt;
        const Ut = this.translate(tt, {
          ...pt,
          [ht]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(tt, {
            ...pt,
            [ht]: Rt
          }),
          highlight: 2 === Ut.length ? {
            before: Ut[0],
            name: Rt,
            after: Ut[1],
            colour: At,
            icon: bt
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var tt, pt, ht;
        const Lt = null !== (tt = null === (pt = this.authoritative) || void 0 === pt ? void 0 : pt.dungeons) && void 0 !== tt ? tt : [];
        var Rt, At;
        Lt.some((tt => tt.id === this.selected)) || (this.selected = null !== (Rt = null === (At = Lt[0]) || void 0 === At ? void 0 : At.id) && void 0 !== Rt ? Rt : null);
        const bt = Lt.map((tt => this.entry(tt)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: bt,
          detail: null !== (ht = bt.find((tt => tt.selected))) && void 0 !== ht ? ht : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const ph = ["mining", "farming", "foraging", "fishing", "combat"],
      hh = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      Lh = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function Rh() {
      for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
      return pt.map(((tt, pt) => ({
        amount: tt,
        coins: hh[pt],
        xp: Lh[pt]
      })))
    }
    const Ah = Rh(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      bh = Rh(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      Uh = Rh(50, 100, 250, 500, 1e3, 2500, 5e3),
      Gh = Rh(25, 50, 100, 250, 500, 1e3),
      eh = Rh(10, 25, 50, 100, 250, 500, 1e3),
      kh = Rh(1, 5, 10, 25, 50);

    function mh(tt, pt) {
      return {
        id: tt,
        category: "fishing",
        item: pt,
        drops: [pt],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eh
      }
    }
    const Th = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: bh
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: Uh
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: Uh
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: Gh
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: Gh
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: bh
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: Ah
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: Ah
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: Ah
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: Uh
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: bh
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: bh
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: bh
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: Uh
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: Uh
      }, mh("wheatfish", "Wheatfish"), mh("darter", "Darter"), mh("sunset_minnow", "Sunset Minnow"), mh("root_flounder", "Root Flounder"), mh("greenfin_loach", "Greenfin Loach"), mh("red_strongfish", "Red Strongfish"), mh("green_strongfish", "Green Strongfish"), mh("boomerang_fish", "Boomerang Fish"), mh("seahorse", "Seahorse"), mh("spined_stickleback", "Spined Stickleback"), mh("moon_strongfish", "Moon Strongfish"), mh("boulder_bass", "Boulder Bass"), mh("grass_snapper", "Grass Snapper"), mh("crystal_wheatfish", "Crystalized Wheatfish", kh), mh("moonstone_pupfish", "Moonstone Pupfish", kh), mh("reedglass_minnow", "Reedglass Minnow"), mh("mangrove_herring", "Mangrove Herring"), mh("mudline_perch", "Mudline Perch"), mh("coastal_mullet", "Coastal Mullet"), mh("reef_sardine", "Reef Sardine"), mh("root_perch", "Root Perch"), mh("driftwood_catfish", "Driftwood Catfish"), mh("aether_minnow", "Aether Minnow"), mh("needlefish", "Tri-Pointed Needlefish"), mh("threadfin_bream", "Threadfin Bream"), mh("mudbelly_tilapia", "Mudbelly Tilapia"), mh("rotslab_eel", "Rotslab Eel"), mh("polarflash_electron", "Polarflash Electron"), mh("mireback_carp", "Mireback Carp"), mh("blackwater_bream", "Blackwater Bream"), mh("stone_grouper", "Stone Grouper"), mh("shadeback_ray", "Shadeback Ray"), mh("glacial_silverfish", "Glacial Silverfish"), mh("hatchetfish", "Hatchetfish"), mh("moonlit_boomerang", "Moonlit Boomerang Fish"), mh("murkborne_ray", "Murkborne Ray"), mh("bamboo_catfish", "Bamboo Catfish"), mh("mossback_arapaima", "Mossback Arapaima"), mh("murk_stingray", "Murk Stingray"), mh("channel_sawfish", "Channel Sawfish"), mh("boned_sturgeon", "Boned Sturgeon"), mh("oarfish", "Oarfish"), mh("snakehead", "Snakehead", kh), mh("eldertide_leviathan", "Eldertide Leviathan", kh), mh("pithead", "Pithead"), mh("electric_eel", "Electric Eel"), mh("shadow_darter", "Shadow Darter"), mh("abyss_carp", "Abyss Carp"), mh("nomai_moray", "Nomai Moray"), mh("silver_dragonfish", "Silver Dragonfish"), mh("giant_moray", "Giant Moray"), mh("coelacanth", "Coelacanth", kh), mh("frost_herring", "Frost Herring"), mh("permafrost_halibut", "Permafrost Halibut"), mh("glacial_lanternfish", "Glacial Lanternfish"), mh("frozen_grenadier", "Frozen Grenadier"), mh("blackfin_icefish", "Blackfin Icefish"), mh("moonfish", "Moonfish"), mh("alpha_strongfish", "Alpha Moon Strongfish"), mh("deep_lanternfish", "Deepwater Lanternfish", kh), mh("pearlescent_moonfish", "Pearlescent Moonfish", kh), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: bh
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: Gh
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: Gh
      }],
      Oh = (new Map(Th.map((tt => [tt.id, tt]))), new Map),
      rh = new Map;
    for (const PU of Th) {
      for (const [tt, pt] of Object.entries(null !== (fh = PU.blocks) && void 0 !== fh ? fh : {})) {
        var fh;
        Oh.set(tt, {
          collection: PU,
          amount: pt
        })
      }
      for (const tt of null !== (Kh = PU.drops) && void 0 !== Kh ? Kh : []) {
        var Kh;
        rh.set(tt, PU)
      }
    }

    function ih(tt, pt) {
      let ht = 0;
      for (; ht < tt.tiers.length && pt >= tt.tiers[ht].amount;) ht++;
      return ht
    }
    const qh = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function oh(tt) {
      return qh[tt - 1]
    }
    const Ih = "skyblockCollectionsView";
    class Qh extends et {
      constructor(tt, pt) {
        let ht = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Lt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : tt => tt;
        super(tt, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = pt, this.locale = ht, this.itemName = Lt, this.counts = null, this.category = "mining", this.selected = Th[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = tt => {
          this.category = tt, this.selected = this.inCategory(tt)[0].id, this.emit()
        }, this.select = tt => {
          this.selected = tt, this.emit()
        }
      }
      setTranslator(tt, pt, ht) {
        this.translate = tt, this.locale = pt, this.itemName = ht, this.emit()
      }
      dm(tt) {
        if (!this.Wr)
          if ("collOpen" !== tt.kind) {
            (tt.collFull || null === this.counts) && (this.counts = new Map);
            for (const [pt, ht] of tt.collCounts) this.counts.set(pt, ht);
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
        var tt;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const pt = this.inCategory(this.category).map((tt => this.collectionView(tt))),
          ht = Th.reduce(((tt, pt) => tt + this.tierOf(pt)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: ph.map((tt => this.categoryView(tt))),
          collections: pt,
          detail: null !== (tt = pt.find((tt => tt.selected))) && void 0 !== tt ? tt : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(ht)
          })
        }
      }
      categoryView(tt) {
        const pt = this.inCategory(tt),
          ht = pt.reduce(((tt, pt) => tt + this.tierOf(pt)), 0),
          Lt = pt.reduce(((tt, pt) => tt + pt.tiers.length), 0);
        return {
          id: tt,
          label: this.translate(`skyblockGame:${tt}`),
          icon: op[tt],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(ht),
            target: this.number(Lt)
          }),
          selected: tt === this.category
        }
      }
      collectionView(tt) {
        var pt, ht;
        const Lt = null !== (pt = this.counts.get(tt.id)) && void 0 !== pt ? pt : 0,
          Rt = ih(tt, Lt),
          At = null !== (ht = tt.tiers[Rt]) && void 0 !== ht ? ht : null,
          bt = 0 === Rt ? 0 : tt.tiers[Rt - 1].amount;
        return {
          id: tt.id,
          name: this.itemName(tt.item),
          icon: tt.item,
          selected: tt.id === this.selected,
          locked: 0 === Lt,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Lt)
          }),
          tier: 0 === Rt ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Rt),
          percent: null === At ? 100 : Math.min(100, (Lt - bt) / (At.amount - bt) * 100),
          progress: null === At ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Lt),
            target: this.number(At.amount)
          }),
          nextReward: null === At ? null : this.reward(tt, At.coins, At.xp)
        }
      }
      reward(tt, pt, ht) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(pt),
          xp: this.number(ht),
          skill: this.translate(`skyblockGame:${tt.category}`)
        })
      }
      tierLabel(tt) {
        return this.translate("skyblockGame:collectionTier", {
          tier: oh(tt)
        })
      }
      tierOf(tt) {
        var pt;
        return ih(tt, null !== (pt = this.counts.get(tt.id)) && void 0 !== pt ? pt : 0)
      }
      inCategory(tt) {
        return Th.filter((pt => pt.category === tt))
      }
      number(tt) {
        return tt.toLocaleString(this.locale)
      }
    }
    const Yh = "skyblockPortalTransitView",
      Bh = "skyblockPortalArrival";
    class Dh {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.bm = tt, this.storage = pt, this.now = ht, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      dm(tt) {
        const pt = {
          zoneNameKey: tt.transitZoneNameKey,
          variation: tt.transitZoneVariation,
          colour: tt.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(Bh, pt), this.show("departure", pt.zoneNameKey, pt.colour, tt.transitDurationMs, tt.transitDurationMs + 1500, (() => {
          this.storage.removeItem(Bh)
        }))
      }
      resumeArrival(tt) {
        const pt = this.storage.getItem(Bh);
        this.storage.removeItem(Bh), null === pt || pt.variation !== tt || this.now() - pt.departedAt > 3e4 || this.show("arrival", pt.zoneNameKey, pt.colour, 3200, 2e4)
      }
      finishArrival(tt) {
        var pt;
        "arrival" === (null === (pt = this.view) || void 0 === pt ? void 0 : pt.phase) && this.view.token === tt && (this.clearTimer(), this.view = null, this.bm(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(tt, pt, ht, Lt, Rt, At) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: tt,
          zoneNameKey: pt,
          colour: ht,
          durationMs: Lt
        }, this.bm(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.bm(null), null === At || void 0 === At || At()
        }), Rt)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const Mh = "skyblockDailyRewardView",
      Ch = "skyblockDailyRewardCoin";
    class jh {
      constructor(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          Gt = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.bm = tt, this.isBusy = pt, this.holdQuestPopups = ht, this.onHeldCoinsChanged = Lt, this.onCoinLanded = Rt, this.onStarted = At, this.onFinished = bt, this.onItemLanded = Ut, this.now = Gt, this.held = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var tt, pt;
        return null !== (tt = null === (pt = this.playing) || void 0 === pt ? void 0 : pt.view) && void 0 !== tt ? tt : null
      }
      getHeldCoins() {
        var tt, pt;
        let ht = 0;
        for (const Lt of this.held) ht += Lt.coins;
        return ht - (null !== (tt = null === (pt = this.playing) || void 0 === pt ? void 0 : pt.released) && void 0 !== tt ? tt : 0)
      }
      dm(tt) {
        "dailyRewardClaimed" !== tt.kind ? (this.queue.push(tt), this.Pm()) : this.held.push({
          coins: tt.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      Pm() {
        const tt = this.now();
        if (null === this.playing) return this.releaseUnshown(tt), void this.startNext(tt);
        const pt = this.playing,
          ht = tt - pt.startedAt,
          Lt = pt.view.flyingCoins,
          Rt = function(tt, pt) {
            let ht = 0;
            for (; ht < pt && Xh(ht, pt) <= tt;) ht++;
            return ht
          }(ht, Lt);
        if (Rt !== pt.landed) {
          for (let tt = Rt - pt.landed > 2 ? Rt - 1 : pt.landed; tt < Rt; tt++) this.onCoinLanded(tt, Lt);
          pt.landed = Rt, pt.released = Math.round(pt.view.coins * Rt / Lt), this.onHeldCoinsChanged()
        }
        for (; pt.itemsLanded < pt.view.items.length && 2e3 + 160 * pt.itemsLanded + 630 <= ht;) this.onItemLanded(pt.itemsLanded), pt.itemsLanded++;
        ht >= pt.view.durationMs && (this.finish(), this.startNext(tt))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.bm(null)
      }
      startNext(tt) {
        if (0 === this.queue.length || this.isBusy()) return;
        const pt = this.queue.shift();
        this.token++;
        const ht = {
          token: this.token,
          day: pt.dailyRewardDay,
          coins: pt.dailyRewardCoins,
          items: pt.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: pt.dailyRewardDay === Ct ? 24 : 14
        };
        this.playing = {
          view: ht,
          startedAt: tt,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.bm(ht), this.onStarted(ht)
      }
      finish() {
        this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.bm(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(tt) {
        if (this.queue.length > 0 || 0 === this.held.length) return;
        const pt = this.held.length;
        this.held = this.held.filter((pt => tt - pt.receivedAt < 6e4)), this.held.length !== pt && this.onHeldCoinsChanged()
      }
    }

    function lh(tt, pt) {
      return 450 + 715 * tt / (pt - 1)
    }

    function Xh(tt, pt) {
      return lh(tt, pt) + 650
    }
    const sh = "skyblockMailboxView";
    class dh {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.bm = tt, this.isBusy = pt, this.onStarted = ht, this.now = Lt, this.waiting = [], this.playing = null, this.token = 0, this.itemName = tt => tt
      }
      getSnapshot() {
        var tt, pt;
        return null !== (tt = null === (pt = this.playing) || void 0 === pt ? void 0 : pt.view) && void 0 !== tt ? tt : null
      }
      setItemName(tt) {
        this.itemName = tt
      }
      dm(tt) {
        this.waiting.push(...tt.mailLetters), this.Pm()
      }
      Pm() {
        const tt = this.now();
        null !== this.playing && tt - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.bm(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(tt)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.bm(null)
      }
      start(tt) {
        const pt = this.waiting.slice(0, 3);
        this.token++;
        const ht = {
          token: this.token,
          letters: pt.map((tt => this.toView(tt))),
          more: this.waiting.length - pt.length,
          durationMs: 4500 + 700 * pt.length
        };
        this.waiting = [], this.playing = {
          view: ht,
          startedAt: tt
        }, this.bm(ht), this.onStarted(ht)
      }
      toView(tt) {
        return {
          coins: tt.mailCoins,
          items: tt.mailItems.map((tt => {
            var pt;
            return {
              itemName: tt.mailItemName,
              amount: tt.mailItemAmount,
              label: null !== (pt = tt.mailItemLabel) && void 0 !== pt ? pt : this.itemName(tt.mailItemName)
            }
          })),
          reasonKey: tt.mailReasonKey,
          reasonParams: tt.mailReasonParams
        }
      }
    }
    const Wh = "skyblockQuestGraphView",
      uh = "skyblockDevQuestJump";

    function Ph(tt) {
      if (0 === tt.length) return "";
      const pt = [`M ${tt[0].x} ${tt[0].y}`];
      for (let Lt = 1; Lt < tt.length - 1; Lt++) {
        const ht = tt[Lt + 1];
        pt.push(`Q ${tt[Lt].x} ${tt[Lt].y} ${(tt[Lt].x+ht.x)/2} ${(tt[Lt].y+ht.y)/2}`)
      }
      const ht = tt[tt.length - 1];
      return pt.push(`L ${ht.x} ${ht.y}`), pt.join(" ")
    }

    function gh(tt, pt) {
      return tt < pt ? `${tt}|${pt}` : `${pt}|${tt}`
    }
    class Fh extends et {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          Ut = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(tt, ht, Lt), this.translate = pt, this.requestJump = Rt, this.requestArrive = At, this.storage = bt, this.now = Ut, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = tt => {
          tt !== this.hoveredId && (this.hoveredId = tt, this.emit())
        }, this.jump = tt => {
          this.close(), this.requestJump(tt)
        }
      }
      dm(tt) {
        if (!this.Wr)
          if ("graph" !== tt.kind) {
            if ("jumping" === tt.kind) {
              const pt = {
                questId: tt.graphQuestId,
                variation: tt.graphVariation,
                completes: tt.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(uh, pt)
            }
          } else {
            const pt = ++this.graphCount;
            ht.e(144).then((() => ht(8809))).then((ht => {
              let {
                default: Lt
              } = ht;
              this.Wr || pt !== this.graphCount || (this.layout = function(tt, pt, ht) {
                var Lt, Rt;
                const At = new tt.graphlib.Graph;
                At.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), At.setDefaultEdgeLabel((() => ({})));
                const bt = new Set;
                for (const kt of pt) bt.add(kt.graphQuestId), At.setNode(kt.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const Ut = ht.filter((tt => bt.has(tt.graphFromId) && bt.has(tt.graphToId) && tt.graphFromId !== tt.graphToId)),
                  Gt = new Map;
                for (const kt of [...Ut].sort(((tt, pt) => Number("awaits" === tt.graphEdgeKind) - Number("awaits" === pt.graphEdgeKind)))) {
                  const tt = gh(kt.graphFromId, kt.graphToId);
                  Gt.has(tt) || (Gt.set(tt, kt), At.setEdge(kt.graphFromId, kt.graphToId))
                }
                tt.layout(At);
                const et = At.graph();
                return {
                  width: Math.ceil(null !== (Lt = et.width) && void 0 !== Lt ? Lt : 0),
                  height: Math.ceil(null !== (Rt = et.height) && void 0 !== Rt ? Rt : 0),
                  nodes: pt.map((tt => {
                    var pt, ht;
                    const Lt = At.node(tt.graphQuestId);
                    return {
                      node: tt,
                      left: (null !== (pt = Lt.x) && void 0 !== pt ? pt : 0) - 95,
                      top: (null !== (ht = Lt.y) && void 0 !== ht ? ht : 0) - 26
                    }
                  })),
                  edges: Ut.map((tt => {
                    var pt;
                    const ht = Gt.get(gh(tt.graphFromId, tt.graphToId)),
                      Lt = null !== (pt = At.edge(ht.graphFromId, ht.graphToId).points) && void 0 !== pt ? pt : [];
                    return {
                      edge: tt,
                      key: `${tt.graphFromId}|${tt.graphToId}|${tt.graphEdgeKind}`,
                      path: Ph(ht.graphFromId === tt.graphFromId ? Lt : [...Lt].reverse())
                    }
                  })),
                  plans: new Map(pt.map((tt => [tt.graphQuestId, new Set([tt.graphQuestId, ...tt.graphPlanIds])])))
                }
              }(Lt, tt.graphNodes, tt.graphEdges), this.show())
            })).catch((tt => {
              console.error("The quest graph could not be laid out", tt)
            }))
          }
      }
      resumeJump(tt) {
        const pt = this.storage.getItem(uh);
        this.storage.removeItem(uh), null === pt || pt.variation !== tt || this.now() - pt.departedAt > 6e4 || this.requestArrive(pt.questId, pt.completes)
      }
      setTranslator(tt) {
        this.translate = tt, this.emit()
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
        var tt, pt;
        return null !== (tt = null === this.hoveredId || null === (pt = this.layout) || void 0 === pt ? void 0 : pt.plans.get(this.hoveredId)) && void 0 !== tt ? tt : new Set
      }
      buildSnapshot() {
        const tt = this.layout;
        if (null === tt) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const pt = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: tt.width,
          height: tt.height,
          nodes: tt.nodes.map((tt => {
            let {
              node: ht,
              left: Lt,
              top: Rt
            } = tt;
            return {
              id: ht.graphQuestId,
              name: this.translate(ht.graphNameKey),
              detail: null === ht.graphGiverName ? ht.graphZoneId : `${ht.graphGiverName} \xb7 ${ht.graphZoneId}`,
              state: ht.graphState,
              left: Lt,
              top: Rt,
              inPlan: pt.has(ht.graphQuestId),
              hovered: ht.graphQuestId === this.hoveredId
            }
          })),
          edges: tt.edges.map((tt => {
            let {
              edge: ht,
              key: Lt,
              path: Rt
            } = tt;
            return {
              key: Lt,
              kind: ht.graphEdgeKind,
              path: Rt,
              inPlan: pt.has(ht.graphFromId) && pt.has(ht.graphToId)
            }
          })),
          planning: pt.size > 0
        }
      }
    }
    var nh = ht(41181);
    const vh = 250,
      Zh = 2150,
      yh = -2.8,
      Nh = 2.2,
      wh = -27,
      xh = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      Hh = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      Vh = Math.round(50 + 1e3 * (Hh.delay + Hh.period / 2)),
      ch = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      zh = Array.from({
        length: 26
      }, ((tt, pt) => {
        const ht = 2.39996 * pt,
          Lt = .5 + .618034 * pt % 1 * .23,
          Rt = pt % 3 !== 2;
        return {
          rune: Rt ? ch[7 * pt % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(ht)*Lt).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(ht)*Lt).toFixed(3)})`,
            "--spin": 40 * (pt % 5 - 2) + "deg",
            "--size": (Rt ? 1 + pt % 4 * .2 : .3 + pt % 2 * .15) + "rem",
            "--duration": `${(1.8+7*pt%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*pt%3).toFixed(2)}s`
          }
        }
      }));

    function ah(tt, pt) {
      return Array.from({
        length: 30 + 3 * tt + (pt ? 10 : 0)
      }, ((tt, pt) => {
        const ht = pt < 4,
          Lt = ht ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Rt = ht ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          At = ht ? 2.2 : .6 + Math.random(),
          bt = ht ? .3 : Math.random() < .5 ? .16 : .24,
          Ut = ht ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Lt,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Rt.toFixed(2)}rem`,
          "--length": `${At.toFixed(2)}rem`,
          "--width": `${bt}rem`,
          "--duration": `${Math.round(Ut)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function Eh(tt) {
      let {
        zeta: pt,
        period: ht
      } = tt;
      const Lt = 2 * Math.PI / ht;
      return {
        w: Lt,
        decay: pt * Lt / Math.sqrt(1 - pt * pt)
      }
    }
    let Sh = !1;

    function Jh() {
      if (Sh) return;
      Sh = !0;
      const tt = document.createElement("style");
      tt.textContent = function() {
        const tt = Eh(xh),
          pt = Eh(Hh),
          ht = pt => Math.exp(-tt.decay * pt) * Math.sin(tt.w * pt),
          Lt = ht(Math.atan(tt.w / tt.decay) / tt.w),
          Rt = .25,
          At = 2.15,
          bt = Math.round(215),
          Ut = [];
        for (let Gt = 0; Gt <= bt; Gt++) {
          const tt = Gt / bt * At;
          let et = Math.sin(Math.min(tt, Rt) / Rt * Math.PI / 2) ** 2,
            kt = 0,
            mt = 1,
            Tt = 1 - .2 * et,
            Ot = 1;
          if (tt >= Rt) {
            const bt = tt - Rt,
              Ut = Math.max(0, bt - .05);
            et = Math.exp(-Ut / .05), kt = ht(Ut + xh.lead * (1 - Math.exp(-Ut / xh.rush))) / Lt;
            const Gt = Ut - Hh.delay,
              rt = Gt <= 0 ? 0 : 1 - Math.exp(-pt.decay * Gt) * (Math.cos(pt.w * Gt) + pt.decay / pt.w * Math.sin(pt.w * Gt)),
              ft = Math.max(0, (tt - 1.77) / (At - 1.77));
            mt = (1 + (Hh.to - 1) * rt) * (1 + .08 * ft), Tt = 1.1 + 1.5 * Math.exp(-bt / .07) + .3 * Math.exp(-(((1e3 * bt - Vh) / 100) ** 2)) + .8 * ft, Ot = 1 - ft ** 1.5
          }
          const rt = .15 * et + yh * kt,
            ft = -.1 * et + Nh * kt,
            Kt = 3 * et + wh * kt;
          Ut.push(`${(Gt/bt*100).toFixed(3)}% { opacity: ${Ot.toFixed(3)}; transform: translate(${rt.toFixed(3)}rem, ${ft.toFixed(3)}rem) rotate(${Kt.toFixed(2)}deg) scale(${mt.toFixed(3)}); filter: brightness(${Tt.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${Ut.join(" ")} }`
      }(), document.head.append(tt)
    }
    const tL = "skyblockForgeView",
      pL = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class hL extends et {
      constructor(tt, pt, ht, Rt, At) {
        super(tt, ht, Rt), this.translate = pt, this.requestForge = At, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (tt, pt) => {
          var ht, Lt;
          null !== this.forging || (null !== (ht = this.owned[(0, nh.o)(pt, tt)]) && void 0 !== ht ? ht : 0) <= 0 || (this.selected[tt] = this.selected[tt] === pt ? null : pt, this.status = null, null === (Lt = this.onPartSelected) || void 0 === Lt || Lt.call(this), this.emit())
        }, this.forge = tt => {
          var pt, ht;
          const Rt = this.selectedParts();
          if (null === Rt || this.awaitingReply || null !== this.forging || !this.open) return;
          const At = (0, nh.n)(Rt);
          if (null === At || At.coalCost > this.coal) return;
          const bt = this.preview(At),
            Ut = null !== (pt = null === (ht = this.onForgeStarted) || void 0 === ht ? void 0 : ht.call(this, bt.tier, bt.named, tt)) && void 0 !== pt ? pt : () => {};
          if (this.dropArrival(), tt) {
            const tt = {
              id: ++this.forgeId,
              preview: bt,
              timers: [],
              stopSounds: Ut,
              landed: !1,
              reply: null
            };
            tt.timers.push(setTimeout((() => {
              tt.landed = !0, null !== tt.reply && (this.apply(tt.reply), tt.reply = null, this.emit())
            }), vh), setTimeout((() => {
              this.finishForge(tt)
            }), Zh)), this.forging = tt
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Lt.b), this.emit(), this.requestForge(Rt)
        }, this.snapshot = this.buildSnapshot()
      }
      dm(tt) {
        var pt;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === tt.forgeMessageKind) return this.dropForge(), this.apply(tt), this.status = null, this.show(), void(null === (pt = this.onOpened) || void 0 === pt || pt.call(this));
        const ht = this.forging;
        if (null !== ht && null !== tt.forgeRefusalKey) this.dropForge();
        else if (null !== ht && !ht.landed) return void(ht.reply = tt);
        this.apply(tt), this.emit()
      }
      apply(tt) {
        if (this.owned = tt.forgeOwnedParts, this.coal = tt.forgeCoalOwned, this.keepSelectionOwned("open" === tt.forgeMessageKind), null !== tt.forgeForgedSwordId) {
          var pt;
          const ht = (0, nh.n)(tt.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (pt = null === ht || void 0 === ht ? void 0 : ht.displayName) && void 0 !== pt ? pt : ""
            }
          }
        } else null !== tt.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: tt.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(tt) {
        this.translate = tt, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(tt) {
        var pt;
        this.forging = null;
        const ht = this.selectedParts(),
          Lt = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: tt.id,
          sameSword: null !== ht && (null === (pt = (0, nh.n)(ht)) || void 0 === pt ? void 0 : pt.displayName) === tt.preview.name,
          timer: Lt
        }, this.emit()
      }
      dropForge() {
        const tt = this.forging;
        if (null !== tt) {
          this.forging = null;
          for (const pt of tt.timers) clearTimeout(pt);
          tt.stopSounds(), null !== tt.reply && this.apply(tt.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var tt, pt, ht;
        const Lt = this.selectedParts(),
          Rt = null === Lt ? null : (0, nh.n)(Lt),
          At = null !== (tt = null === (pt = this.forging) || void 0 === pt ? void 0 : pt.preview) && void 0 !== tt ? tt : null === Rt ? null : this.preview(Rt);
        return {
          enabled: this.received,
          open: this.open,
          slots: nh.k.map((tt => ({
            kind: tt,
            label: this.translate(pL[tt]),
            parts: this.partsFor(tt)
          }))),
          coalOwned: this.coal,
          preview: At,
          unformedSword: nh.h[null !== (ht = this.selected.Blade) && void 0 !== ht ? ht : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((tt => tt > 0)),
          canForge: null !== At && !At.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(tt) {
        return {
          name: tt.displayName,
          lore: tt.lore,
          baseSword: tt.baseSword,
          enchantmentTier: tt.enchantmentTier,
          tier: Number(tt.enchantmentTier.slice(-1)),
          named: tt.named,
          stats: this.stats(tt),
          effects: tt.effects,
          coalCost: tt.coalCost,
          coalShort: null === this.forging && tt.coalCost > this.coal
        }
      }
      partsFor(tt) {
        const pt = [];
        for (const Lt of nh.g) {
          var ht;
          const Rt = (0, nh.o)(Lt, tt),
            At = null !== (ht = this.owned[Rt]) && void 0 !== ht ? ht : 0;
          At > 0 && pt.push({
            material: Lt,
            itemName: Rt,
            owned: At,
            selected: this.selected[tt] === Lt,
            placeholder: !1
          })
        }
        if (0 === pt.length) {
          const ht = nh.g[0];
          pt.push({
            material: ht,
            itemName: (0, nh.o)(ht, tt),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return pt
      }
      stats(tt) {
        const pt = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${tt.powerMultiplier.toFixed(2)}`,
          better: tt.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${tt.damageMultiplier.toFixed(2)}`,
          better: tt.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/tt.cooldownMultiplier).toFixed(2)}`,
          better: tt.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${tt.knockbackMultiplier.toFixed(2)}`,
          better: tt.knockbackMultiplier > 1
        }];
        return tt.reachBonus > 0 && pt.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${tt.reachBonus.toFixed(1)}`,
          better: !0
        }), tt.damageReduction > 0 && pt.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*tt.damageReduction)}%`,
          better: !0
        }), pt
      }
      selectedParts() {
        const {
          Blade: tt,
          Guard: pt,
          Handle: ht
        } = this.selected;
        return null === tt || null === pt || null === ht ? null : {
          blade: tt,
          guard: pt,
          handle: ht
        }
      }
      keepSelectionOwned(tt) {
        for (const ht of nh.k) {
          var pt;
          const Lt = this.selected[ht];
          if (null !== Lt && (null !== (pt = this.owned[(0, nh.o)(Lt, ht)]) && void 0 !== pt ? pt : 0) > 0) continue;
          if (!tt) {
            this.selected[ht] = null;
            continue
          }
          const Rt = [...nh.g].reverse().find((tt => {
            var pt;
            return (null !== (pt = this.owned[(0, nh.o)(tt, ht)]) && void 0 !== pt ? pt : 0) > 0
          }));
          this.selected[ht] = null !== Rt && void 0 !== Rt ? Rt : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const LL = "skyblockSmugglerView",
      RL = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class AL extends et {
      constructor(tt, pt, ht, Rt, At) {
        super(tt, ht, Rt), this.translate = pt, this.requestBuy = At, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = tt => tt, this.onBought = null, this.buy = tt => {
          const pt = this.deals[tt];
          void 0 !== pt && !this.awaitingReply && this.open && !this.soldOut.has(tt) && this.canAfford(pt) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Lt.b), this.emit(), this.requestBuy(this.day, tt))
        }, this.snapshot = this.buildSnapshot()
      }
      dm(tt) {
        if (this.received = !0, this.day = tt.smugglerDay, this.deals = tt.smugglerDeals, this.rivets = tt.smugglerRivetsOwned, this.crests = tt.smugglerCrestsOwned, this.soldOut = new Set(tt.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + tt.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === tt.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = tt.smugglerBoughtSlot, null !== tt.smugglerBoughtSlot) {
          var pt, ht;
          const Lt = this.deals[tt.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Lt ? "" : this.dealName(Lt),
              amount: String(null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.smugglerDealAmount) && void 0 !== pt ? pt : 0)
            }
          }, this.boughtCount++, null === (ht = this.onBought) || void 0 === ht || ht.call(this)
        } else null !== tt.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: tt.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(tt, pt, ht) {
        this.translate = tt, void 0 !== ht && (this.itemName = ht), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(tt) {
        if (null !== tt.smugglerDealUniqueName) return tt.smugglerDealUniqueName;
        const pt = RL[tt.smugglerDealItem];
        return void 0 === pt ? this.itemName(tt.smugglerDealItem) : this.translate(pt)
      }
      canAfford(tt) {
        return tt.smugglerDealRivets <= this.rivets && tt.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((tt, pt) => ({
            slot: pt,
            itemName: tt.smugglerDealItem,
            displayName: this.dealName(tt),
            enchantmentTier: tt.smugglerDealEnchantmentTier,
            amount: tt.smugglerDealAmount,
            rivets: tt.smugglerDealRivets,
            crests: tt.smugglerDealCrests,
            soldOut: this.soldOut.has(pt),
            justBought: this.boughtSlot === pt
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
    const bL = "skyblockPassageView",
      UL = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function GL(tt, pt) {
      return tt(UL[pt])
    }

    function eL(tt, pt, ht, Lt) {
      const Rt = Math.ceil((ht - Lt) / 864e5),
        At = GL(tt, pt);
      return Rt > 1 ? tt("skyblockGame:passageNextDays", {
        phase: At,
        days: String(Rt)
      }) : tt("skyblockGame:passageNextSoon", {
        phase: At
      })
    }
    class kL extends et {
      constructor(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(tt, ht, Lt), this.translate = pt, this.now = Rt, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = tt => tt, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      dm(tt) {
        this.message = tt, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(tt, pt, ht) {
        this.translate = tt, void 0 !== ht && (this.itemName = ht), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(tt) {
        return {
          itemName: tt.passageFish,
          displayName: this.itemName(tt.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(tt.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const tt = this.message;
        return null === tt ? {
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
          phase: tt.passagePhase,
          phaseName: GL(this.translate, tt.passagePhase),
          visitors: tt.passageVisitors.map((tt => this.describe(tt))),
          resting: this.describe(tt.passageResting),
          nextPhase: tt.passageNextPhase,
          next: eL(this.translate, tt.passageNextPhase, tt.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const mL = "skyblockKeepersChairView";
    class TL extends et {
      constructor(tt, pt, ht, Rt, At) {
        let bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(tt, ht, Rt), this.translate = pt, this.requestAim = At, this.now = bt, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = tt => tt, this.aim = tt => {
          !this.awaitingReply && this.open && this.atChair && tt !== this.favoured && (null === tt || this.islands.some((pt => pt.keepersChairIslandId === tt && pt.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Lt.b), this.emit(), this.requestAim(tt))
        }, this.snapshot = this.buildSnapshot()
      }
      dm(tt) {
        var pt, ht;
        this.received = !0;
        const Lt = this.favoured,
          Rt = this.atChair;
        var At;
        return this.islands = tt.keepersChairIslands, this.favoured = tt.keepersChairFavoured, this.passage = null !== (pt = tt.keepersChairPassage) && void 0 !== pt ? pt : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (ht = tt.keepersChairAtChair) || void 0 === ht || ht, "place" === tt.keepersChairMessageKind ? (!Rt && this.atChair && "refused" === (null === (At = this.status) || void 0 === At ? void 0 : At.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === tt.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== tt.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: tt.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Lt && (this.status = null === this.favoured ? {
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
      receivePassage(tt) {
        this.received && (this.passage = tt, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(tt, pt, ht) {
        this.translate = tt, void 0 !== ht && (this.itemName = ht), this.emit()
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
      islandName(tt) {
        const pt = this.islands.find((pt => pt.keepersChairIslandId === tt));
        return void 0 === pt ? tt : this.translate(pt.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const tt = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          pt = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((tt => {
            const pt = tt.keepersChairFeaturedFish;
            return {
              id: tt.keepersChairIslandId,
              name: this.translate(tt.keepersChairIslandNameKey),
              relit: tt.keepersChairIslandRelit,
              featuredFish: null === pt ? null : {
                itemName: pt,
                displayName: this.itemName(pt)
              },
              favoured: tt.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === tt ? null : {
            tone: tt.tone,
            text: this.translate(tt.key, null === tt.island ? void 0 : {
              island: this.islandName(tt.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === pt ? null : {
            phase: pt.keepersChairPassagePhase,
            phaseName: GL(this.translate, pt.keepersChairPassagePhase),
            nextPhase: pt.keepersChairPassageNextPhase,
            next: eL(this.translate, pt.keepersChairPassageNextPhase, pt.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const OL = "skyblockReachLogView",
      rL = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      fL = "Caught Fish",
      KL = [1, 2, 4];

    function iL(tt, pt) {
      return tt.map((tt => ({
        ...tt,
        reachLogPageFish: tt.reachLogPageFish.map((tt => ({
          ...tt,
          reachLogFishFresh: pt(tt)
        })))
      })))
    }
    class qL extends et {
      constructor(tt, pt, ht, Rt, At) {
        super(tt, ht, Rt), this.translate = pt, this.requestOpen = At, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = tt => tt, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Lt.b), this.emit(), this.requestOpen()))
        }, this.selectPage = tt => {
          this.pages.some((pt => pt.reachLogIslandId === tt)) && (this.selected = tt, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      dm(tt) {
        if (this.received = !0, "status" === tt.reachLogMessageKind) return !0 === tt.reachLogNews && this.markNews(), this.serverFresh = tt.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const pt = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== tt.reachLogMessageKind)
          if (this.pageViews = null, this.pages = iL(tt.reachLogPages, (tt => tt.reachLogFishFresh || this.heldFresh.has(tt.reachLogFishItem))), this.letGoShown = tt.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, pt) this.showPages();
          else {
            for (const tt of this.pages)
              for (const pt of tt.reachLogPageFish) pt.reachLogFishFresh && this.heldFresh.add(pt.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(tt, pt, ht) {
        this.translate = tt, this.pageViews = null, void 0 !== ht && (this.itemName = ht), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = iL(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var tt, pt, ht, Lt;
        const Rt = this.pages.find((tt => tt.reachLogPageFish.some((tt => tt.reachLogFishFresh))));
        if (void 0 !== Rt) return Rt.reachLogIslandId;
        if (null !== this.selected && this.pages.some((tt => tt.reachLogIslandId === this.selected))) return this.selected;
        return null !== (tt = null !== (pt = null === (ht = this.pages.filter((tt => tt.reachLogIslandAwake)).at(-1)) || void 0 === ht ? void 0 : ht.reachLogIslandId) && void 0 !== pt ? pt : null === (Lt = this.pages[0]) || void 0 === Lt ? void 0 : Lt.reachLogIslandId) && void 0 !== tt ? tt : null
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
        return this.pages.map((tt => {
          var pt;
          return {
            id: tt.reachLogIslandId,
            name: this.translate(tt.reachLogIslandNameKey),
            awake: tt.reachLogIslandAwake,
            gold: tt.reachLogPageGold,
            caught: tt.reachLogPageFish.filter((tt => tt.reachLogFishCaught && !tt.reachLogFishVisitor)).length,
            total: tt.reachLogPageFish.filter((tt => !tt.reachLogFishVisitor)).length,
            fish: tt.reachLogPageFish.map((tt => {
              const pt = tt.reachLogFishBestKg;
              return {
                itemName: tt.reachLogFishItem,
                name: tt.reachLogFishCaught ? this.itemName(tt.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: tt.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / tt.reachLogFishChance))
                }),
                best: tt.reachLogFishCaught ? null === pt ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: pt.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: tt.reachLogFishMarks,
                ribbons: KL.map((pt => 0 !== (tt.reachLogFishRibbons & pt))),
                glimmer: 0 !== (8 & tt.reachLogFishRibbons),
                halo: 0 !== (32 & tt.reachLogFishRibbons),
                fresh: tt.reachLogFishFresh,
                visitor: tt.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (pt = tt.reachLogPageReturner) && void 0 !== pt ? pt : null)
          }
        }))
      }
      buildReturner(tt) {
        return null === tt ? null : {
          itemName: tt.reachLogReturnerFishItem,
          line: this.translate(tt.reachLogReturnerLineKey, {
            name: this.translate(tt.reachLogReturnerNameKey),
            trinket: this.translate(tt.reachLogReturnerTrinketKey)
          }),
          back: tt.reachLogReturnerBack
        }
      }
      receivePassagePhase(tt) {
        null !== this.passagePhase && this.passagePhase !== tt && (this.pagesCurrent = !1), this.passagePhase = tt
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const oL = "skyblockLampLightView";
    class IL {
      constructor(tt, pt, ht) {
        this.bm = tt, this.translate = pt, this.requestCommand = ht, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.Wr = !1, this.getSnapshot = () => this.snapshot, this.setRelease = tt => {
          tt ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = tt => {
          this.send("buy", tt)
        }, this.socket = tt => {
          this.send("socket", null !== tt && void 0 !== tt ? tt : ut)
        }, this.wearTint = tt => {
          this.send("tint", null !== tt && void 0 !== tt ? tt : ut)
        }, this.setSituation = tt => {
          this.situation = tt, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      dm(tt) {
        if (this.message = tt, null !== tt.lampLightShop && (this.shop = tt.lampLightShop), "open" === tt.lampLightKind && (this.refusalKey = null), "reply" === tt.lampLightKind) {
          var pt, ht;
          const At = tt.lampLightReplyTag,
            bt = null !== At && At === (null === (pt = this.pendingOff) || void 0 === pt ? void 0 : pt.tag);
          var Lt, Rt;
          if (bt ? this.settleOff() : null !== At && At === (null === (ht = this.pending) || void 0 === ht ? void 0 : ht.tag) && this.settleReply(), this.refusalKey = tt.lampLightRefusalKey, null !== tt.lampLightBought && !bt) this.sparkle = {
            id: tt.lampLightBought,
            count: (null !== (Lt = null === (Rt = this.sparkle) || void 0 === Rt ? void 0 : Rt.count) && void 0 !== Lt ? Lt : 0) + 1
          }
        }
        tt.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === tt.lampLightKind && (this.lastGained = tt.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(tt) {
        tt !== this.atChair && (this.atChair = tt, tt && (this.refusalKey = null), this.emit())
      }
      setTranslator(tt, pt) {
        this.translate = tt, this.locale = null !== pt && void 0 !== pt ? pt : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Wr = !0
      }
      send(tt, pt) {
        var ht;
        null === this.pending && "ready" === (null === (ht = this.message) || void 0 === ht ? void 0 : ht.lampLightStatus) && this.atChair && (this.pending = this.request(tt, pt, (() => {
          this.pending = null
        })), this.emit())
      }
      request(tt, pt, ht) {
        const Rt = ++this.lastTag,
          At = setTimeout((() => {
            ht(), this.emit()
          }), Lt.b);
        return this.requestCommand({
          lampLightVerb: tt,
          lampLightChoice: pt,
          lampLightCommandTag: Rt
        }), {
          tag: Rt,
          timeout: At
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.Wr || (this.snapshot = this.buildSnapshot(), this.bm(this.snapshot))
      }
      formatLight(tt) {
        return Math.floor(tt).toLocaleString(this.locale)
      }
      formatPercent(tt) {
        const pt = 100 * tt;
        return pt >= 10 ? Math.round(pt).toLocaleString(this.locale) : pt.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(tt, pt) {
        if ("bite" === tt) return this.translate("skyblockGame:lampLightBite", {
          seconds: (pt.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === tt) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(pt.lampLightRareChance)
        });
        if ("notice" === tt) return null === pt.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(pt.lampLightNoticeChance)
        });
        const ht = "meter" === tt ? pt.lampLightMeterCatches : pt.lampLightBloomCatches;
        return null === ht ? null : this.translate("meter" === tt ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(ht))
        })
      }
      oddsLines(tt, pt) {
        const ht = (tt, pt) => {
            var ht;
            return null !== (ht = {
              bite: pt.lampLightBiteMs,
              rare: pt.lampLightRareChance,
              meter: pt.lampLightMeterCatches,
              bloom: pt.lampLightBloomCatches,
              notice: pt.lampLightNoticeChance
            } [tt]) && void 0 !== ht ? ht : 0
          },
          Lt = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Rt = [];
        for (const At of ["bite", "rare", "meter", "bloom", "notice"]) {
          const bt = this.formatOdds(At, tt),
            Ut = this.formatOdds(At, pt);
          if (null === bt || null === Ut || "bite" !== At && "rare" !== At && bt === Ut) continue;
          const Gt = ht(At, pt) - ht(At, tt),
            et = Lt[At] ? Gt < 0 : Gt > 0;
          Rt.push({
            label: At,
            before: bt,
            after: Ut,
            tone: bt === Ut ? "same" : et ? "better" : "worse"
          })
        }
        return Rt
      }
      charmView(tt, pt, ht) {
        const Lt = tt.lampLightCharmId.charAt(0).toUpperCase() + tt.lampLightCharmId.slice(1),
          Rt = "bloom" === this.situation;
        return {
          id: tt.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Lt}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Lt}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(tt.lampLightCharmCost)
          }),
          owned: tt.lampLightCharmOwned,
          affordable: ht >= tt.lampLightCharmCost,
          socketed: pt.lampLightSocketed === tt.lampLightCharmId,
          lines: this.oddsLines(Rt ? pt.lampLightBareBloom : pt.lampLightBareOpen, Rt ? tt.lampLightCharmBloom : tt.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var tt, pt, ht, Lt;
        const Rt = this.message,
          At = "ready" === (null === Rt || void 0 === Rt ? void 0 : Rt.lampLightStatus) ? this.shop : null,
          bt = null !== (tt = null === Rt || void 0 === Rt ? void 0 : Rt.lampLightBalance) && void 0 !== tt ? tt : 0,
          Ut = this.atChair,
          Gt = "loading" === (null === Rt || void 0 === Rt ? void 0 : Rt.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Rt || void 0 === Rt ? void 0 : Rt.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          et = "ready" !== (null === Rt || void 0 === Rt ? void 0 : Rt.lampLightStatus) || Ut ? null !== (pt = this.refusalKey) && void 0 !== pt ? pt : Gt : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Rt && "locked" !== Rt.lampLightStatus,
          status: null !== (ht = null === Rt || void 0 === Rt ? void 0 : Rt.lampLightStatus) && void 0 !== ht ? ht : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(bt)
          }),
          releasing: null !== (Lt = null === Rt || void 0 === Rt ? void 0 : Rt.lampLightReleasing) && void 0 !== Lt && Lt,
          gained: null === Rt || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Rt || void 0 === Rt ? void 0 : Rt.lampLightStatus) && Ut && null === this.pending,
          situation: this.situation,
          shop: null === At ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: At.lampLightOddsRod,
              island: this.translate(At.lampLightIslandNameKey)
            }),
            heldRod: null !== At.lampLightHeldRod,
            charms: At.lampLightCharms.map((tt => this.charmView(tt, At, bt))),
            tints: At.lampLightTints.map((tt => {
              const pt = tt.lampLightTintId,
                [ht, Lt, Rt] = tt.lampLightTintColour;
              return {
                id: pt,
                name: this.translate(`skyblockGame:lampLightTint${pt.charAt(0).toUpperCase()}${pt.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(tt.lampLightTintCost)
                }),
                owned: tt.lampLightTintOwned,
                affordable: bt >= tt.lampLightTintCost,
                wearing: At.lampLightTint === pt,
                colour: `rgb(${ht}, ${Lt}, ${Rt})`
              }
            })),
            wearingIslandColours: null === At.lampLightTint
          },
          notice: null === et ? null : this.translate(et),
          sparkle: this.sparkle
        }
      }
    }
    const QL = "skyblockMagmawardView";
    class YL {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.bm = tt, this.now = pt, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = yt.map((() => 0)), this.wornAt = yt.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      dm(tt) {
        var pt, ht;
        const Lt = yt.map(((pt, ht) => !0 === tt.magmawardPiecesWorn[ht]));
        if (!Lt.includes(!0)) return this.snapshot = null, void this.bm(null);
        const Rt = this.now(),
          At = this.snapshot;
        null === At && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const bt = tt.magmawardFuelCarried,
          Ut = !Lt.includes(!1);
        let Gt = null !== (pt = null === At || void 0 === At ? void 0 : At.pulse) && void 0 !== pt ? pt : null,
          et = null !== (ht = null === At || void 0 === At ? void 0 : At.flare) && void 0 !== ht ? ht : null;
        tt.magmawardFuelBurned ? (Gt = "burn", et = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Rt, this.flareAt = Rt) : null !== At && bt > At.fuel && (Gt = "gain", this.pulseToken++, this.pulseAt = Rt), Ut && null !== At && !At.fullSet && (et = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Rt, this.setLitAt = Rt);
        const kt = yt.map(((tt, pt) => (Lt[pt] && null !== At && !At.pieces[pt].worn && (this.wornTokens[pt]++, this.wornAt[pt] = Rt), {
          itemName: tt,
          worn: Lt[pt],
          wornToken: this.wornTokens[pt],
          justWorn: Lt[pt] && this.isPlaying(this.wornAt[pt], Rt)
        })));
        this.snapshot = {
          pieces: kt,
          wornCount: Lt.filter(Boolean).length,
          fullSet: Ut,
          fuel: bt,
          fuelState: bt <= 0 ? "empty" : bt <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Rt) ? Gt : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Rt) ? et : null,
          flareToken: this.flareToken,
          setLit: Ut && this.isPlaying(this.setLitAt, Rt),
          setLitToken: this.setLitToken
        }, this.bm(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.bm(null)
      }
      isPlaying(tt, pt) {
        return pt - tt < 1200
      }
    }
    const BL = "skyblockGlowtideView";
    class DL {
      constructor(tt) {
        this.bm = tt, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = tt => {
          this.arrow = tt, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      dm(tt) {
        this.bloom = tt.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.bm(null))
      }
      afterRender(tt, pt) {
        const ht = this.bloom;
        if (null === ht || null === tt) return;
        const Lt = ht.glowtideBloomX - tt[0],
          Rt = ht.glowtideBloomZ - tt[2],
          At = Math.hypot(Lt, Rt),
          bt = this.snapshot,
          Ut = null !== bt && void 0 !== bt && bt.inRange ? 1 : 0,
          Gt = At <= 12.5 + Ut && tt[1] - ht.glowtideBloomY <= 10 + Ut;
        !Gt || null !== bt && void 0 !== bt && bt.inRange || this.inRangeToken++;
        const et = {
          colour: ht.glowtideBloomColour,
          inRange: Gt,
          LO: Math.round(At),
          inRangeToken: this.inRangeToken
        };
        (null === bt || et.colour !== bt.colour || et.inRange !== bt.inRange || !Gt && et.LO !== bt.LO) && (this.snapshot = et, this.bm(et));
        const kt = Tt.d.computeShortestRotation(pt, (0, Tt.Mb)([Lt, 0, Rt]));
        null === this.arrow || Math.abs(kt - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${kt}rad)`, this.arrowTurn = kt)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.bm(null)
      }
    }
    const ML = "skyblockGlowMeterView";
    class CL {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.bm = tt, this.now = pt, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      dm(tt) {
        const pt = this.now(),
          {
            glowMeterFill: ht,
            glowMeterCapacity: Lt
          } = tt,
          Rt = ht >= Lt,
          At = this.snapshot;
        null !== At && (Rt && !At.full && (this.fullToken++, this.fullAt = pt), At.full && !Rt ? (this.burstToken++, this.burstAt = pt) : ht > At.fill && (this.gainToken++, this.gainAt = pt)), this.snapshot = {
          fill: ht,
          capacity: Lt,
          ratio: Math.min(1, Math.max(0, ht / Lt)),
          full: Rt,
          rares: tt.glowMeterRares,
          ready: Rt && this.isPlaying(this.fullAt, pt),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, pt),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, pt),
          gainToken: this.gainToken
        }, this.bm(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.bm(null)
      }
      isPlaying(tt, pt) {
        return pt - tt < 2e3
      }
    }
    const jL = "skyblockHushWaitView";
    class lL {
      constructor(tt) {
        this.bm = tt, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      dm(tt) {
        let {
          hushWaitMs: pt,
          hushWaitTotalMs: ht,
          hushWaitLines: Lt
        } = tt;
        if (this.clearTimers(), this.token++, 0 === Lt.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (pt <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Lt[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Rt = Math.max(null !== ht && void 0 !== ht ? ht : pt, pt),
          At = Rt - pt,
          bt = tt => Rt * tt / Lt.length,
          Ut = tt => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Rt,
              elapsedMs: At,
              line: Lt[tt],
              lineIndex: tt
            })
          };
        let Gt = 0;
        for (; Gt + 1 < Lt.length && bt(Gt + 1) <= At;) Gt++;
        Ut(Gt);
        for (let et = Gt + 1; et < Lt.length; et++) this.later(bt(et) - At, (() => {
          Ut(et)
        }));
        this.later(pt, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(tt) {
        this.snapshot = tt, this.bm(tt)
      }
      later(tt, pt) {
        this.timers.push(setTimeout(pt, tt))
      }
      clearTimers() {
        for (const tt of this.timers) clearTimeout(tt);
        this.timers = []
      }
    }
    const XL = "skyblockTideChartsView",
      sL = 36e5,
      dL = 864e5;

    function WL(tt, pt, ht) {
      const [Lt, Rt, At, bt] = tt.tideChartArea, Ut = Math.floor(pt), Gt = Math.floor(ht);
      return Ut >= Lt && Ut <= At && Gt >= Rt && Gt <= bt
    }

    function uL(tt, pt, ht) {
      const [Lt, Rt, At, bt] = tt.tideChartWater;
      return function(tt, pt, ht, Lt, Rt, At) {
        const bt = 4 - Nt(Math.floor(Rt) - (tt - ht), ht);
        return 5 * Nt(Math.floor(At) - (pt - Lt), Lt) + bt
      }(Lt, Rt, At, bt, pt, ht)
    }

    function PL(tt, pt, ht) {
      const Lt = tt.tideCharts;
      for (let Rt = 0; Rt < Lt.length; Rt++)
        if (WL(Lt[Rt], pt, ht)) return Lt[Rt];
      return null
    }

    function gL(tt, pt, ht) {
      const Lt = Math.max(0, pt - ht);
      return Lt > dL ? tt("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Lt / dL))
      }) : Lt > sL ? tt("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Lt / sL))
      }) : tt("skyblockGame:tideChartsTurnSoon")
    }
    class FL extends et {
      constructor(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(tt, ht, Lt), this.translate = pt, this.now = Rt, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.BO = tt => {
          this.picked = tt, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      dm(tt) {
        const pt = this.message;
        if (null !== pt)
          for (const Lt of tt.tideCharts) {
            var ht;
            const tt = pt.tideCharts.find((tt => tt.tideChartIsland === Lt.tideChartIsland)),
              Rt = Lt.tideChartLit & ~(null !== (ht = null === tt || void 0 === tt ? void 0 : tt.tideChartLit) && void 0 !== ht ? ht : 0);
            void 0 !== tt && 0 !== Rt && (this.pulse = {
              island: Lt.tideChartIsland,
              cells: Rt,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = tt, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(tt, pt) {
        var ht;
        const Lt = null === this.message || Number.isNaN(tt) ? null : PL(this.message, tt, pt),
          Rt = null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.tideChartIsland) && void 0 !== ht ? ht : null,
          At = null === Lt ? -1 : function(tt, pt, ht) {
            const [Lt, Rt, At, bt] = tt.tideChartWater;
            return function(tt, pt, ht, Lt, Rt, At, bt) {
              return ((Rt - tt) / (ht + bt)) ** 2 + ((At - pt) / (Lt + bt)) ** 2 <= 1
            }(Lt, Rt, At, bt, pt, ht, 2) ? uL(tt, pt, ht) : -1
          }(Lt, tt, pt);
        return (Rt !== this.hereIsland || At !== this.hereCell) && (this.hereIsland = Rt, this.hereCell = At, null !== Rt && (this.lastIsland = Rt), !0)
      }
      afterRender(tt) {
        if (null === this.message) return;
        this.lastX = null === tt ? Number.NaN : tt[0], this.lastZ = null === tt ? Number.NaN : tt[2];
        const pt = this.locate(this.lastX, this.lastZ),
          ht = this.expirePulses();
        (pt || ht || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const tt = this.now();
        return !(!this.open || tt - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = tt, gL(this.translate, this.message.tideChartTurnsInMs, tt - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(tt, pt) {
        const ht = null === this.message ? null : PL(this.message, tt, pt);
        if (null === ht) return;
        const Lt = uL(ht, tt, pt);
        0 === (ht.tideChartPreBlank & 1 << Lt) && (this.cast = {
          island: ht.tideChartIsland,
          cell: Lt,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const tt = this.now();
        let pt = !1;
        return 0 !== this.pulse.cells && tt - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, pt = !0), null !== this.cast && tt - this.cast.atMs >= 1500 && (this.cast = null, pt = !0), pt
      }
      setTranslator(tt) {
        this.translate = tt, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(tt, pt) {
        var ht;
        return null !== (ht = tt.tideCharts.find((tt => tt.tideChartIsland === pt))) && void 0 !== ht ? ht : null
      }
      describe(tt) {
        var pt, ht, Lt;
        const Rt = tt.tideChartIsland,
          At = [];
        for (let Ot = 0; Ot < 25; Ot++) {
          const pt = 1 << Ot;
          0 !== (tt.tideChartLit & pt) ? At.push("lit") : 0 !== (tt.tideChartClear & pt) ? At.push("clear") : 0 !== (tt.tideChartPreBlank & pt) ? At.push("shore") : At.push("water")
        }
        const bt = function(tt) {
            let pt = 0;
            for (let ht = tt >>> 0; 0 !== ht; ht &= ht - 1) pt++;
            return pt
          }(tt.tideChartLit),
          Ut = tt.tideChartInkCount,
          Gt = this.translate(tt.tideChartIslandNameKey),
          et = this.translate("skyblockGame:tideChartsLit", {
            lit: String(bt),
            ink: String(Ut)
          }),
          kt = null === tt.tideChartPictureNameKey ? null : this.translate(tt.tideChartPictureNameKey),
          mt = this.hereIsland === Rt && -1 !== this.hereCell ? this.hereCell : null,
          Tt = [`${Gt}: ${et}.`];
        if (null !== kt && Tt.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: kt
          })), null !== mt) {
          const tt = Math.floor(mt / 5) + 1,
            pt = mt % 5 + 1;
          Tt.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(tt),
            column: String(pt)
          }))
        }
        return {
          island: Rt,
          islandName: Gt,
          cells: At,
          hereCell: mt,
          lit: bt,
          ink: Ut,
          litText: et,
          pictureName: kt,
          gridLabel: Tt.join(" "),
          pulseCells: this.pulse.island === Rt ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (pt = this.cast) || void 0 === pt ? void 0 : pt.island) === Rt ? this.cast.cell : null,
          castToken: null !== (ht = null === (Lt = this.cast) || void 0 === Lt ? void 0 : Lt.token) && void 0 !== ht ? ht : 0
        }
      }
      buildSnapshot() {
        var tt, pt, ht;
        const Lt = this.message;
        if (null === Lt || 0 === Lt.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Rt = this.findChart(Lt, this.hereIsland),
          At = null !== (tt = null !== (pt = null !== (ht = this.findChart(Lt, this.open ? this.picked : null)) && void 0 !== ht ? ht : Rt) && void 0 !== pt ? pt : this.findChart(Lt, this.lastIsland)) && void 0 !== tt ? tt : Lt.tideCharts[0],
          bt = null === Rt ? null : this.describe(Rt);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: bt,
          card: At === Rt ? bt : this.describe(At),
          turnsText: gL(this.translate, Lt.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Lt.tideChartBookCount)
          }),
          tabs: Lt.tideCharts.map((tt => ({
            island: tt.tideChartIsland,
            name: this.translate(tt.tideChartIslandNameKey),
            selected: tt.tideChartIsland === At.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const nL = "skyblockRegularsView",
      vL = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      ZL = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function yL(tt, pt) {
      return "given" === tt ? pt.given : "owed" === tt ? pt.owed : pt.goal
    }
    class NL extends et {
      constructor(tt, pt, ht, Lt) {
        super(tt, ht, Lt), this.translate = pt, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = tt => tt, this.openIsland = tt => {
          this.selected = tt, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = tt => {
          this.selected = tt, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      dm(tt) {
        this.message = tt, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const tt = this.openedFromReachLog;
        return this.openedFromReachLog = !1, tt
      }
      setTranslator(tt, pt, ht) {
        this.translate = tt, void 0 !== ht && (this.itemName = ht), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(tt, pt, ht) {
        return {
          text: this.translate(yL(tt, pt), ht),
          given: "given" === tt
        }
      }
      describeRegular(tt, pt) {
        const ht = this.translate,
          Lt = null !== tt.regularKg,
          Rt = tt.regularMeetings,
          At = Lt ? 0 === Rt ? ht("skyblockGame:regularsNotMet") : 1 === Rt ? ht("skyblockGame:regularsMeetingsOne") : ht("skyblockGame:regularsMeetings", {
            count: Rt
          }) : "";
        return {
          id: tt.regularId,
          name: ht(tt.regularNameKey),
          line: ht(tt.regularLineKey),
          itemName: tt.regularFishItem,
          fishName: this.itemName(tt.regularFishItem),
          tagged: Lt,
          size: null === tt.regularKg ? ht("skyblockGame:regularsNotTagged") : ht("skyblockGame:regularsSize", {
            kg: tt.regularKg.toFixed(1)
          }),
          meetings: At,
          chance: ht("skyblockGame:regularsChance", {
            count: tt.regularOneInCasts
          }),
          resting: tt.regularRestingToday,
          gifts: [{
            text: ht("skyblockGame:regularsGiftFlare"),
            given: Rt >= 3
          }, this.describeGift(tt.regularTintGift, vL, {
            tint: ht(tt.regularTintNameKey)
          })],
          history: [...tt.regularHistory].reverse().map((tt => {
            const Lt = tt.regularMeetingKg.toFixed(1),
              Rt = pt - tt.regularMeetingDay;
            return Rt <= 0 ? ht("skyblockGame:regularsToday", {
              kg: Lt
            }) : ht("skyblockGame:regularsDaysAgo", {
              days: Rt,
              kg: Lt
            })
          }))
        }
      }
      describeIsland(tt, pt) {
        return {
          id: tt.regularsIslandId,
          name: this.translate(tt.regularsIslandNameKey),
          charm: this.describeGift(tt.regularsCharmGift, ZL, {
            charm: this.translate(tt.regularsCharmNameKey)
          }),
          regulars: tt.regularsList.map((tt => this.describeRegular(tt, pt)))
        }
      }
      buildSnapshot() {
        var tt, pt, ht, Lt;
        const Rt = this.message;
        if (null === Rt) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const At = Rt.regularsIslands.map((tt => this.describeIsland(tt, Rt.regularsToday))),
          bt = null !== (tt = null !== (pt = null === (ht = At.find((tt => tt.id === this.selected))) || void 0 === ht ? void 0 : ht.id) && void 0 !== pt ? pt : null === (Lt = At[0]) || void 0 === Lt ? void 0 : Lt.id) && void 0 !== tt ? tt : "";
        return {
          enabled: !0,
          open: this.open,
          selected: bt,
          islands: At
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const wL = "skyblockHiddenWatersView";
    class xL {
      constructor(tt) {
        this.bm = tt, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      dm(tt) {
        this.snapshot = function(tt) {
          const [pt, ht] = tt.hiddenWatersMapSize, Lt = (tt, Lt) => ({
            left: 1 - tt / pt,
            top: Lt / ht
          }), Rt = new Map;
          for (const [bt, Ut] of tt.hiddenWatersGlimpses) {
            var At;
            const tt = null !== (At = Rt.get(bt)) && void 0 !== At ? At : [];
            tt.push(Ut), Rt.set(bt, tt)
          }
          return {
            found: tt.hiddenWatersFound,
            total: tt.hiddenWatersTotal,
            aspect: ht / pt,
            pins: tt.hiddenWatersPins.map((tt => {
              let [pt, ht] = tt;
              return Lt(pt, ht)
            })),
            islands: tt.hiddenWatersIslands.map((tt => {
              let [Rt, At, bt, Ut] = tt;
              const {
                left: Gt,
                top: et
              } = Lt(bt + 1, At);
              return {
                left: Gt,
                top: et,
                width: (bt + 1 - Rt) / pt,
                height: (Ut + 1 - At) / ht
              }
            })),
            glimpses: Rt
          }
        }(tt), this.bm(this.snapshot)
      }
    }
    const HL = "skyblockDialogueView";
    class VL extends et {
      constructor(tt, pt, ht, Lt, Rt) {
        super(tt, ht, Lt), this.translate = pt, this.requestDialogue = Rt, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = tt => {
          this.selection = {
            kind: "quest",
            questId: tt
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = tt => {
          this.selection = {
            kind: "character",
            npcId: tt
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      dm(tt) {
        this.received = !0, this.scripts = tt.questDialogueScripts, this.speakers = new Map(tt.questDialogueSpeakers.map((tt => [tt.dialogueSpeakerId, tt]))), this.emit()
      }
      setTranslator(tt) {
        this.translate = tt, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var tt;
        const pt = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...pt,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const ht = this.selection;
        if ("quest" === ht.kind) {
          const tt = this.scripts.find((tt => tt.dialogueQuestId === ht.questId));
          return {
            ...pt,
            characters: [],
            questFocus: ht.questId,
            conversations: tt ? [this.conversation(tt)] : []
          }
        }
        const Lt = [];
        for (let At = this.scripts.length - 1; At >= 0; At--) {
          const tt = this.scripts[At].dialogueLines;
          for (let pt = tt.length - 1; pt >= 0; pt--) Lt.includes(tt[pt].dialogueSpeakerId) || Lt.push(tt[pt].dialogueSpeakerId)
        }
        const Rt = null !== ht.npcId && Lt.includes(ht.npcId) ? ht.npcId : null !== (tt = Lt[0]) && void 0 !== tt ? tt : null;
        return {
          ...pt,
          characters: Lt.map((tt => {
            var pt, ht;
            return {
              id: tt,
              styling: null !== (pt = null === (ht = this.speakers.get(tt)) || void 0 === ht ? void 0 : ht.dialogueSpeakerStyling) && void 0 !== pt ? pt : tt,
              selected: tt === Rt
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((tt => tt.dialogueLines.some((tt => tt.dialogueSpeakerId === Rt)))).map((tt => this.conversation(tt))).reverse()
        }
      }
      conversation(tt) {
        let pt = null;
        return {
          questId: tt.dialogueQuestId,
          questName: this.translate(tt.dialogueQuestNameKey),
          completed: tt.dialogueQuestCompleted,
          lines: tt.dialogueLines.map(((tt, ht) => {
            var Lt;
            const Rt = tt.dialogueSpeakerId === pt || null === (Lt = this.speakers.get(tt.dialogueSpeakerId)) || void 0 === Lt ? void 0 : Lt.dialogueSpeakerStyling;
            return pt = tt.dialogueSpeakerId, {
              key: ht,
              display: {
                line: {
                  translationKey: tt.dialogueLineKey,
                  params: this.params(tt.dialogueLineParams)
                },
                speakerName: Rt,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(tt) {
        if (void 0 !== tt) return Object.fromEntries(Object.entries(tt).map((tt => {
          let [pt, ht] = tt;
          return [pt, "string" === typeof ht ? ht : this.translate(ht.translationKey)]
        })))
      }
    }
    var cL = ht(702),
      zL = ht(1479),
      aL = ht(97);
    const EL = "skyblockAutographsView";

    function SL(tt) {
      const pt = cL.j[tt];
      return {
        label: pt.chatTag.map((tt => tt.str)).join(""),
        icon: pt.icon,
        colour: pt.mainRGB
      }
    }
    class JL extends et {
      constructor(tt) {
        let pt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = pt, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      dm(tt) {
        this.signatures = tt.autographSignatures, tt.autographOpen ? this.show() : this.emit()
      }
      setTranslator(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = pt, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var tt;
        const pt = null !== (tt = this.signatures) && void 0 !== tt ? tt : [],
          ht = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Lt = [...pt].sort(((tt, pt) => Number(null !== pt.autographRank) - Number(null !== tt.autographRank) || pt.autographSignedAtMs - tt.autographSignedAtMs)).map((tt => ({
            key: `${tt.autographSignedAtMs}|${tt.autographSignerName}`,
            name: (0, zL.b)(tt.autographSignerName, !aL.featureFlags.canSeeRealPlayerNames),
            rank: null === tt.autographRank ? null : SL(tt.autographRank),
            signedOn: ht.format(tt.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Lt,
          total: Lt.length,
          rankTotal: Lt.filter((tt => null !== tt.rank)).length
        }
      }
    }
    const tR = "skyblockHudView",
      pR = () => {},
      hR = {
        getItem: () => null,
        setItem: pR,
        removeItem: pR
      };
    class LR {
      constructor(tt) {
        let {
          translate: pt,
          translateWithIcons: ht,
          setMenuOpen: Lt = pR,
          dismissMenu: Rt = () => {
            Lt(!1)
          },
          publishSkills: At = pR,
          publishQuests: bt = pR,
          publishQuestNotification: Ut = pR,
          publishDungeons: Gt = pR,
          publishCollections: et = pR,
          publishMap: kt = pR,
          publishHud: Tt = pR,
          publishPortalTransit: Ot = pR,
          publishDailyReward: rt = pR,
          publishMailbox: ft = pR,
          publishQuestGraph: Kt = pR,
          publishForge: it = pR,
          publishSmuggler: qt = pR,
          publishKeepersChair: ot = pR,
          publishReachLog: It = pR,
          publishLampLight: Qt = pR,
          publishMagmaward: Bt = pR,
          publishGlowtide: Dt = pR,
          publishGlowMeter: Mt = pR,
          publishHushWait: Ct = pR,
          publishPassage: jt = pR,
          publishTideCharts: lt = pR,
          publishRegulars: Xt = pR,
          publishHiddenWaters: st = pR,
          publishDialogue: dt = pR,
          publishAutographs: Wt = pR,
          isLoadingScreenUp: ut = () => !1,
          onDailyRewardCoinLanded: Pt = pR,
          onDailyRewardStarted: gt = pR,
          onDailyRewardFinished: Ft = pR,
          onDailyRewardItemLanded: nt = pR,
          onMailboxStarted: vt = pR,
          journeyStorage: Zt = hR,
          requestTracking: yt = pR,
          requestTravel: Nt = pR,
          requestDungeonEnter: wt = pR,
          requestQuestJump: xt = pR,
          requestQuestArrive: Ht = pR,
          requestForge: Vt = pR,
          requestSmuggle: ct = pR,
          requestKeepersChairAim: zt = pR,
          requestReachLogOpen: Et = pR,
          requestLampLight: St = pR,
          requestDialogue: Jt = pR
        } = tt;
        this.navigation = void 0, this.map = void 0, this.compass = new Yt, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = tt => tt, this.close = () => {
          for (const tt of this.panels) tt.close()
        }, this.setMenuOpen = Lt, this.publishHud = Tt, this.portalTransit = new Dh(Ot, Zt), this.magmaward = new YL(Bt), this.glowtide = new DL(Dt), this.glowMeter = new CL(Mt), this.hushWait = new lL(Ct), this.dailyReward = new jh(rt, (() => ut() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (tt => {
          this.quests.setNotificationsHeld(tt)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Pt, gt, Ft, nt);
        const tp = tt => {
          this.panels.some((tt => tt.isOpen())) || (tt ? Rt() : this.setMenuOpen(!1))
        };
        this.skills = new Hp(At, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), pt, void 0, void 0, tp), this.quests = new Ep(bt, yt, pt, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, tp, Ut), this.dungeons = new th(Gt, pt, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, tp, wt), this.collections = new Qh(et, pt, (() => {
          this.beforePanelOpen(this.collections)
        }), tp), this.map = new mt(kt, Nt, pt, (() => {
          this.beforePanelOpen(this.map)
        }), tp), this.questGraph = new Fh(Kt, pt, (() => {
          this.beforePanelOpen(this.questGraph)
        }), tp, xt, Ht, Zt), this.forge = new hL(it, pt, (() => {
          this.beforePanelOpen(this.forge)
        }), tp, Vt), this.smuggler = new AL(qt, pt, (() => {
          this.beforePanelOpen(this.smuggler)
        }), tp, ct), this.lampLight = new IL(Qt, pt, St), this.keepersChair = new TL(ot, pt, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (tt => {
          this.lampLight.onChairClosed(), tp(tt)
        }), zt), this.reachLog = new qL(It, pt, (() => {
          this.beforePanelOpen(this.reachLog)
        }), tp, Et), this.passage = new kL(jt, pt, (() => {
          this.beforePanelOpen(this.passage)
        }), tp), this.tideCharts = new FL(lt, pt, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), tp), this.regulars = new NL(Xt, pt, (() => {
          this.beforePanelOpen(this.regulars)
        }), (tt => {
          this.regulars.takeReturnToReachLog() && !tt && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), tp(tt)
        })), this.hiddenWaters = new xL(st), this.dialogue = new VL(dt, pt, (() => {
          this.beforePanelOpen(this.dialogue)
        }), tp, Jt), this.autographs = new JL(Wt, (() => {
          this.beforePanelOpen(this.autographs)
        }), tp), this.mailbox = new dh(ft, (() => ut() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), vt), this.quests.translateWithIcons = null !== ht && void 0 !== ht ? ht : null, this.skills.onLevelUp = tt => {
          this.quests.notify(tt)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new wp(this.map, this.quests, this.compass, pt)
      }
      getHudSnapshot() {
        const tt = this.hudSnapshot,
          pt = this.dailyReward.getHeldCoins();
        return null === tt || pt <= 0 || !("hudPurseCoins" in tt) ? tt : {
          ...tt,
          hudPurseCoins: Math.max(0, tt.hudPurseCoins - pt)
        }
      }
      receiveHud(tt) {
        this.hudSnapshot = tt, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(tt) {
        this.setMenuOpen(!0);
        const pt = tt === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = tt;
        for (const ht of this.panels) ht === tt || pt && ht === this.reachLog || ht.close();
        this.openingPanel = null
      }
      setTranslator(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pt => this.resolveItemName(pt, tt);
        this.quests.translateWithIcons = null !== ht && void 0 !== ht ? ht : null, this.navigation.setTranslator(tt, pt), this.lampLight.setTranslator(tt, pt), this.mailbox.setItemName(Lt);
        for (const Rt of this.panels) Rt.setTranslator(tt, pt, Lt)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const tt of this.panels) tt.dispose()
      }
    }
    var RR = ht(1330),
      AR = ht.n(RR),
      bR = ht(22),
      UR = ht(40774),
      GR = ht(5789),
      eR = ht(2509),
      kR = ht(2353),
      mR = ht(37490),
      TR = ht(1418),
      OR = ht(1760),
      rR = ht(1504);

    function fR(tt) {
      let {
        controller: pt,
        minimap: ht,
        children: Lt
      } = tt;
      const Rt = (0, OR.i)(tR, pt.getHudSnapshot()),
        [At, bt] = (0, Dt.useState)(pt.skills.getSnapshot().overallLevel);
      (0, OR.e)(xp, (tt => {
        bt(tt.overallLevel)
      }));
      const Ut = (0, Dt.useRef)(null);
      (0, OR.e)(Ch, (tt => {
        ! function(tt, pt) {
          if (null === tt || "function" !== typeof tt.animate) return;
          const ht = pt ? 1.35 : 1.15;
          tt.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${ht})`
          }, {
            transform: "scale(1)"
          }], {
            duration: pt ? 320 : 160,
            easing: "ease-out"
          }), tt.classList.toggle("Receiving", !pt), pt && (tt.classList.remove("Shine"), tt.offsetWidth, tt.classList.add("Shine"))
        }(Ut.current, tt)
      }));
      const {
        t: Gt
      } = (0, TR.A)(), {
        isTouchScreen: et
      } = (0, bR.l)(["isTouchScreen"]), [kt, mt] = (0, Dt.useState)(null);
      return (0, GR.m)(kt, ".SkyblockRightHud"), null !== Rt || ht ? (0, rR.jsx)(UR.i, {
        placement: "topRight",
        children: (0, rR.jsxs)("div", {
          className: AR()("SkyblockRightHud", {
            TouchScreen: et
          }),
          children: [ht, null !== Rt && (0, rR.jsxs)("div", {
            ref: mt,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Rt ? (0, rR.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Rt.hudHelpText
            }) : (0, rR.jsxs)(rR.Fragment, {
              children: [(0, rR.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, rR.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, rR.jsx)("strong", {
                    style: {
                      color: Tt.I.cyanUiText
                    },
                    children: Gt(Rt.hudZoneNameKey)
                  }), null !== At && (0, rR.jsx)("span", {
                    style: {
                      color: Tt.I.goldUiText
                    },
                    children: Gt("skyblockGame:level", {
                      level: (0, mR.e)(At)
                    })
                  })]
                }), (0, rR.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: Ut,
                  children: [(0, rR.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, rR.jsx)(eR.e, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, mR.e)(Rt.hudPurseCoins)]
                })]
              }), Rt.hudClockText.length > 0 && (0, rR.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, rR.jsx)(kR.c, {
                  text: Rt.hudClockText
                })
              })]
            }), Lt, "hudZoneNameKey" in Rt && (0, rR.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var KR = ht(42814);

    function iR(tt) {
      let {
        controller: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)();
      return (0, rR.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: pt.display.mountPlayer,
        title: ht("skyblockGame:mapYouAreHere"),
        children: (0, rR.jsx)(KR.c, {
          icon: "player"
        })
      })
    }
    const qR = ht(42823),
      oR = Object.fromEntries(qR.keys().map((tt => [tt.replace(/^\.\/(.*)\.png$/, "$1"), qR(tt)])));

    function IR(tt, pt) {
      var ht;
      return null !== (ht = oR[tt]) && void 0 !== ht ? ht : oR[pt]
    }

    function QR(tt) {
      let {
        imageKey: pt,
        fallbackImageKey: ht,
        geometryKey: Lt,
        alt: Rt,
        className: At
      } = tt;
      const [bt, Ut] = (0, Dt.useState)((() => function(tt, pt) {
        return [{
          id: 0,
          imageKey: tt,
          geometryKey: pt,
          phase: "shown"
        }]
      }(pt, Lt))), Gt = function(tt, pt, ht) {
        const Lt = tt[tt.length - 1];
        if (Lt.imageKey === pt && Lt.geometryKey === ht) return tt;
        const Rt = {
          id: Lt.id + 1,
          imageKey: pt,
          geometryKey: ht,
          phase: "entering"
        };
        return Lt.geometryKey === ht ? [{
          ...Lt,
          phase: "leaving"
        }, Rt] : [Rt]
      }(bt, pt, Lt);
      return Gt !== bt && Ut(Gt), (0, rR.jsx)(rR.Fragment, {
        children: Gt.map((tt => (0, rR.jsx)("img", {
          className: AR()("SkyblockMapTerrainImage", At, {
            Entering: "entering" === tt.phase,
            Leaving: "leaving" === tt.phase
          }),
          src: IR(tt.imageKey, ht),
          alt: "leaving" === tt.phase ? "" : Rt,
          onAnimationEnd: () => {
            Ut((pt => function(tt, pt) {
              return tt.flatMap((tt => tt.id !== pt ? [tt] : "leaving" === tt.phase ? [] : [{
                ...tt,
                phase: "shown"
              }]))
            }(pt, tt.id)))
          }
        }, tt.id)))
      })
    }
    var YR = ht(6434),
      BR = ht(1762);

    function DR(tt) {
      if ("Tab" !== tt.key) return;
      const pt = Array.from(tt.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        ht = pt.indexOf(document.activeElement);
      var Lt;
      if (tt.shiftKey && ht <= 0) tt.preventDefault(), null === (Lt = pt.at(-1)) || void 0 === Lt || Lt.focus();
      else if (!tt.shiftKey && (-1 === ht || ht === pt.length - 1)) {
        var Rt;
        tt.preventDefault(), null === (Rt = pt[0]) || void 0 === Rt || Rt.focus()
      }
    }

    function MR() {
      const tt = (0, Dt.useRef)(null);
      return (0, Dt.useCallback)((pt => {
        var ht;
        pt ? (tt.current = document.activeElement, pt.focus()) : null === (ht = tt.current) || void 0 === ht || ht.focus()
      }), [])
    }

    function CR(tt) {
      let {
        percent: pt,
        label: ht,
        levelUpToken: Lt,
        colour: Rt
      } = tt;
      return (0, rR.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": ht,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": pt,
        "aria-valuetext": ht,
        children: [(0, rR.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${pt/100})`
          }
        }), null !== Lt && void 0 !== Lt && (0, rR.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Rt
          }
        }, Lt)]
      })
    }

    function jR(tt) {
      let {
        mount: pt
      } = tt;
      return (0, rR.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: pt,
        hidden: !0,
        children: (0, rR.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, rR.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, rR.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function lR(tt, pt, ht, Lt) {
      (0, Dt.useLayoutEffect)((() => {
        const Rt = tt.current;
        if (!ht || null === pt || void 0 === pt || !pt.local || !Rt) return;
        const At = Array.from(Rt.querySelectorAll(".SkyblockMapNode")),
          bt = [...pt.points, ...pt.portals],
          Ut = () => {
            const tt = Rt.clientWidth,
              ht = Rt.clientHeight,
              Ut = At.map(((Rt, At) => {
                const Ut = bt[At];
                return {
                  id: Ut.id,
                  portal: At >= pt.points.length,
                  x: Ut.position[0] * tt / 100,
                  y: Ut.position[1] * ht / 100,
                  width: Rt.offsetWidth / Lt,
                  height: Rt.offsetHeight / Lt
                }
              })),
              Gt = new Map(bt.map(((tt, pt) => [tt.id, At[pt]])));
            for (const pt of function(tt, pt, ht) {
                const Lt = [],
                  Rt = [...tt].sort(((tt, pt) => Number(pt.portal) - Number(tt.portal) || tt.id.localeCompare(pt.id)));
                for (const At of Rt) {
                  const tt = tt => Math.max(At.width / 2, Math.min(pt - At.width / 2, tt)),
                    Rt = tt => Math.max(At.height / 2, Math.min(ht - At.height / 2, tt)),
                    bt = [tt(At.x)],
                    Ut = [Rt(At.y)];
                  for (const pt of Lt) bt.push(tt(pt.x - (pt.width + At.width) / 2 - 4), tt(pt.x + (pt.width + At.width) / 2 + 4)), Ut.push(Rt(pt.y - (pt.height + At.height) / 2 - 4), Rt(pt.y + (pt.height + At.height) / 2 + 4));
                  let Gt = {
                      ...At,
                      x: bt[0],
                      y: Ut[0]
                    },
                    et = 1 / 0,
                    kt = 1 / 0;
                  for (const pt of new Set(bt))
                    for (const tt of new Set(Ut)) {
                      let ht = 0;
                      for (const bt of Lt) ht += Math.max(0, (At.width + bt.width) / 2 + 4 - Math.abs(pt - bt.x)) * Math.max(0, (At.height + bt.height) / 2 + 4 - Math.abs(tt - bt.y));
                      const Rt = (pt - At.x) ** 2 + (tt - At.y) ** 2;
                      (ht < et || ht === et && Rt < kt) && (Gt = {
                        ...At,
                        x: pt,
                        y: tt
                      }, et = ht, kt = Rt)
                    }
                  Lt.push(Gt)
                }
                return Lt
              }(Ut, tt, ht)) {
              const tt = Gt.get(pt.id);
              tt.style.left = `${pt.x}px`, tt.style.top = `${pt.y}px`
            }
          };
        Ut();
        const Gt = new ResizeObserver(Ut);
        Gt.observe(Rt);
        for (const tt of At) Gt.observe(tt);
        return () => {
          Gt.disconnect()
        }
      }), [tt, pt, ht, Lt])
    }
    var XR = ht(42903),
      sR = ht(42917);

    function dR(tt) {
      var pt, ht, Lt, Rt;
      let {
        controller: At,
        navigation: bt
      } = tt;
      const Ut = (0, OR.i)(kt, At.getSnapshot()),
        {
          t: Gt
        } = (0, TR.A)(),
        et = MR(),
        mt = Ut.presentation,
        Tt = (0, Dt.useRef)(null),
        Ot = (0, Dt.useRef)(null),
        rt = Boolean(Ut.open && (null === mt || void 0 === mt ? void 0 : mt.local) && mt.background),
        ft = (0, XR.d)(Tt, rt, `${Ut.open}|${Ut.tab}|${null===mt||void 0===mt||null===(pt=mt.background)||void 0===pt?void 0:pt.geometryKey}`, null !== (ht = null === mt || void 0 === mt || null === (Lt = mt.background) || void 0 === Lt ? void 0 : Lt.ratio) && void 0 !== ht ? ht : 2);
      if (lR(Ot, mt, Ut.open, ft.view.zoom), !mt || !Ut.open) return null;
      const Kt = mt.local ? mt.background : null,
        it = {
          "--map-ratio": String(null !== (Rt = null === Kt || void 0 === Kt ? void 0 : Kt.ratio) && void 0 !== Rt ? Rt : 2),
          backgroundColor: null === Kt || void 0 === Kt ? void 0 : Kt.colour
        },
        qt = {
          "--map-zoom": String(ft.view.zoom),
          transform: `translate(${100*ft.view.x}%, ${100*ft.view.y}%) scale(${ft.view.zoom})`
        };
      return (0, rR.jsx)(YR.b, {
        show: Ut.open,
        close: At.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: et,
          onKeyDown: DR,
          children: [(0, rR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, rR.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, rR.jsx)("h2", {
                id: "skyblockMapTitle",
                children: Gt("skyblockGame:map")
              }), mt.minimap && (0, rR.jsx)("p", {
                children: mt.minimap.caption
              })]
            }), (0, rR.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((tt => (0, rR.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": tt === Ut.tab ? "true" : void 0,
                className: AR()({
                  Selected: tt === Ut.tab
                }),
                "aria-pressed": tt === Ut.tab,
                onClick: () => {
                  At.selectTab(tt)
                },
                children: Gt("local" === tt ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, tt)))
            }), (0, rR.jsx)(BR.k, {
              padIgnore: !0,
              onClick: At.dismiss
            })]
          }), (0, rR.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, rR.jsxs)("div", {
              ref: Tt,
              className: AR()("SkyblockMapCanvas", {
                Local: mt.local,
                Overview: !mt.local,
                Zoomed: ft.view.zoom > 1
              }),
              style: it,
              children: [(0, rR.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: rt ? qt : void 0,
                children: (0, rR.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Ot,
                  children: [Kt && (0, rR.jsx)(QR, {
                    className: "SkyblockMapTerrain",
                    imageKey: Kt.imageKey,
                    fallbackImageKey: Kt.fallbackImageKey,
                    geometryKey: Kt.geometryKey,
                    alt: Kt.label
                  }), mt.local && (0, rR.jsx)(jR, {
                    mount: bt.display.mountMapSearchArea
                  }), !mt.local && (0, rR.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: mt.connections.map((tt => (0, rR.jsx)("line", {
                      className: AR()({
                        Explored: tt.explored
                      }),
                      x1: tt.start[0],
                      y1: tt.start[1],
                      x2: tt.end[0],
                      y2: tt.end[1]
                    }, tt.id)))
                  }), mt.points.map((tt => {
                    const pt = !mt.local && tt.thumbnail ? oR[tt.thumbnail] : void 0;
                    return (0, rR.jsxs)("div", {
                      className: AR()("SkyblockMapNode", {
                        Current: tt.current
                      }),
                      style: {
                        left: `${tt.position[0]}%`,
                        top: `${tt.position[1]}%`
                      },
                      children: [(0, rR.jsxs)(BR.e, {
                        className: AR()("SkyblockMapPin", {
                          Unknown: !tt.visited,
                          Current: tt.current
                        }),
                        disabled: Ut.pending,
                        onClick: () => {
                          At.travel(tt.travelKind, tt.travelId)
                        },
                        children: [pt && (0, rR.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: pt,
                          alt: ""
                        }), !pt && (0, rR.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, rR.jsx)(KR.c, {
                            icon: tt.icon
                          })
                        }), (0, rR.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: tt.name
                        })]
                      }), tt.current && (0, rR.jsx)("span", {
                        className: AR()("SkyblockMapHereBadge", {
                          Above: tt.position[1] > 50
                        }),
                        children: Gt("skyblockGame:mapYouAreHere")
                      })]
                    }, tt.id)
                  })), mt.portals.map((tt => (0, rR.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${tt.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${tt.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, rR.jsxs)(BR.e, {
                      className: "SkyblockMapPin",
                      disabled: Ut.pending,
                      onClick: () => {
                        At.travel(tt.travelKind, tt.travelId)
                      },
                      children: [(0, rR.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: tt.colour
                        },
                        "aria-hidden": "true",
                        children: (0, rR.jsx)(KR.c, {
                          icon: tt.icon
                        })
                      }), (0, rR.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: tt.name
                      })]
                    })
                  }, tt.id))), mt.local && (0, rR.jsx)(iR, {
                    controller: bt
                  })]
                })
              }), rt && (0, rR.jsx)(sR.b, {
                zoom: ft,
                zoomInLabel: Gt("skyblockGame:mapZoomIn"),
                zoomOutLabel: Gt("skyblockGame:mapZoomOut")
              }), (0, rR.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: Ut.feedback
              })]
            })
          }), (0, rR.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [mt.progress && (0, rR.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, rR.jsx)("span", {
                children: mt.progress
              }), (0, rR.jsx)(CR, {
                percent: mt.percent,
                label: mt.progress
              })]
            }), mt.noLandmarks && (0, rR.jsx)("span", {
              children: Gt("skyblockGame:mapNoLandmarks")
            }), mt.canTravel && (0, rR.jsx)("span", {
              className: "SkyblockMapHint",
              children: Gt("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function WR(tt) {
      let {
        view: pt,
        controller: ht,
        navigation: Lt
      } = tt;
      const {
        t: Rt
      } = (0, TR.A)(), {
        isTouchScreen: At
      } = (0, bR.l)(["isTouchScreen"]);
      return (0, rR.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Rt("skyblockGame:mapLocal"),
        children: [At && (0, rR.jsx)(BR.e, {
          className: "SkyblockMinimapOpen",
          onClick: ht.showLocal,
          children: Rt("skyblockGame:map")
        }), (0, rR.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: pt.colour
          },
          children: [(0, rR.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Lt.display.mountTerrain,
            style: {
              width: pt.width,
              height: pt.height
            },
            children: [(0, rR.jsx)(QR, {
              imageKey: pt.imageKey,
              fallbackImageKey: pt.fallbackImageKey,
              geometryKey: pt.geometryKey,
              alt: pt.label
            }), (0, rR.jsx)(jR, {
              mount: Lt.display.mountMinimapSearchArea
            }), pt.markers.map((tt => (0, rR.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${tt.position[0]}%`,
                top: `${tt.position[1]}%`,
                color: tt.colour
              },
              title: tt.name,
              children: (0, rR.jsx)(KR.c, {
                icon: tt.icon
              })
            }, tt.id)))]
          }), (0, rR.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Rt("skyblockGame:mapYouAreHere"),
            children: (0, rR.jsx)(KR.c, {
              icon: "player"
            })
          })]
        }), (0, rR.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: pt.caption
        })]
      })
    }

    function uR(tt) {
      let {
        controller: pt
      } = tt;
      return (0, rR.jsxs)("div", {
        className: "SkyblockCompass",
        ref: pt.display.mountCompass,
        children: [(0, rR.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, rR.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, rR.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function PR(tt) {
      let {
        controller: pt,
        surface: ht
      } = tt;
      const {
        t: Lt
      } = (0, TR.A)(), Rt = (0, OR.i)(xp, pt.getSnapshot()), At = MR();
      return Rt.enabled ? (0, rR.jsxs)(rR.Fragment, {
        children: ["hud" === ht && (0, rR.jsx)(UR.i, {
          placement: "statBars",
          children: Rt.hud && (0, rR.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Rt.hud.colour
            },
            children: [(0, rR.jsx)(CR, {
              percent: Rt.hud.skill.percent,
              label: Rt.hud.skill.xp,
              levelUpToken: Rt.hud.levelUpToken,
              colour: Rt.hud.colour
            }), (0, rR.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, rR.jsxs)("span", {
                children: [Rt.hud.skill.label, " \xb7 ", Rt.hud.skill.level]
              }), (0, rR.jsx)("span", {
                children: Rt.hud.gain
              })]
            })]
          })
        }), "hud" === ht && (0, rR.jsx)(UR.i, {
          children: Rt.hud && (0, rR.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, rR.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, rR.jsx)("strong", {
                children: Rt.hud.skill.label
              }), (0, rR.jsx)("span", {
                children: Rt.hud.gain
              })]
            }), (0, rR.jsx)(CR, {
              percent: Rt.hud.skill.percent,
              label: Rt.hud.skill.xp,
              levelUpToken: Rt.hud.levelUpToken,
              colour: Rt.hud.colour
            }), (0, rR.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, rR.jsx)("span", {
                children: Rt.hud.skill.level
              }), (0, rR.jsx)("span", {
                children: Rt.hud.skill.xp
              })]
            })]
          })
        }), "menu" === ht && (0, rR.jsx)(YR.b, {
          show: Rt.open,
          close: pt.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, rR.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: At,
            onKeyDown: DR,
            children: [(0, rR.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, rR.jsxs)("div", {
                children: [(0, rR.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Lt("skyblockGame:skills")
                }), (0, rR.jsx)("p", {
                  children: Lt("skyblockGame:skillsIntro")
                })]
              }), (0, rR.jsx)(BR.k, {
                padIgnore: !0,
                onClick: pt.dismiss
              })]
            }), (0, rR.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, rR.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Rt.skills.map((tt => (0, rR.jsxs)(BR.e, {
                  className: AR()("SkyblockSkillCard", {
                    Selected: tt.selected
                  }),
                  ariaPressed: tt.selected,
                  onClick: () => {
                    pt.select(tt.id)
                  },
                  children: [(0, rR.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, rR.jsx)(eR.e, {
                      itemName: tt.icon,
                      amount: 0
                    })
                  }), (0, rR.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, rR.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, rR.jsx)("strong", {
                        children: tt.label
                      }), (0, rR.jsx)("span", {
                        children: tt.level
                      })]
                    }), (0, rR.jsx)(CR, {
                      percent: tt.percent,
                      label: `${tt.label}: ${tt.xp}`
                    }), (0, rR.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: tt.xp
                    })]
                  })]
                }, tt.id)))
              }), Rt.detail && (0, rR.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, rR.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, rR.jsx)(eR.e, {
                    itemName: Rt.detail.icon,
                    amount: 0
                  })
                }), (0, rR.jsx)("h3", {
                  children: Rt.detail.label
                }), (0, rR.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Rt.detail.level
                }), (0, rR.jsx)("p", {
                  children: Rt.detail.description
                }), (0, rR.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, rR.jsx)("strong", {
                    children: Lt("skyblockGame:currentBenefit")
                  }), (0, rR.jsx)("span", {
                    children: Rt.detail.benefit
                  })]
                }), (0, rR.jsx)(CR, {
                  percent: Rt.detail.percent,
                  label: Rt.detail.xp
                }), (0, rR.jsx)("p", {
                  children: Rt.detail.xp
                }), (0, rR.jsx)("h4", {
                  children: Lt("skyblockGame:earnXp")
                }), (0, rR.jsx)("ul", {
                  children: Rt.detail.sources.map((tt => (0, rR.jsx)("li", {
                    children: tt
                  }, tt)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var gR = ht(1646),
      FR = ht(7186),
      nR = ht(424);

    function vR(tt) {
      let {
        item: pt
      } = tt;
      return (0, rR.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, rR.jsx)(eR.e, {
          itemName: pt,
          amount: 0
        })
      })
    }

    function ZR(tt) {
      let {
        name: pt,
        percent: ht,
        progress: Lt
      } = tt;
      return (0, rR.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, rR.jsx)(CR, {
          percent: ht,
          label: `${(0,nR.zb)(pt)}: ${Lt}`
        }), (0, rR.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Lt
        })]
      })
    }

    function yR(tt) {
      let {
        subquests: pt,
        showDescriptions: ht = !1
      } = tt;
      return (0, rR.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: pt.map((tt => {
          const pt = ht && "completed" === tt.status,
            Lt = (0, rR.jsxs)("li", {
              className: AR()("SkyblockQuestStep", tt.status, {
                JustFinished: tt.justFinished,
                JustUnlocked: tt.justUnlocked
              }),
              tabIndex: pt ? 0 : void 0,
              children: [null !== tt.iconItem && (0, rR.jsx)(vR, {
                item: tt.iconItem
              }), null === tt.iconItem && (0, rR.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === tt.status ? "\u2713" : "skipped" === tt.status ? "\u2212" : "\u25cb"
              }), (0, rR.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, rR.jsx)("strong", {
                  children: (0, rR.jsx)(FR.b, {
                    text: tt.name
                  })
                }), ht && !pt && (0, rR.jsx)("span", {
                  children: (0, rR.jsx)(FR.b, {
                    text: tt.description
                  })
                }), null !== tt.barPercent && (0, rR.jsx)(ZR, {
                  name: tt.name,
                  percent: tt.barPercent,
                  progress: tt.progress
                }), null === tt.barPercent && !pt && (0, rR.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: tt.statusLabel
                })]
              })]
            }, tt.id);
          return pt ? (0, rR.jsx)(gR.d, {
            delayShow: 200,
            tooltipInner: (0, rR.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, rR.jsx)("span", {
                children: (0, rR.jsx)(FR.b, {
                  text: tt.description
                })
              }), (0, rR.jsx)("strong", {
                children: tt.statusLabel
              })]
            }),
            children: Lt
          }, tt.id) : Lt
        }))
      })
    }

    function NR(tt) {
      let {
        quest: pt,
        select: ht
      } = tt;
      const {
        t: Lt
      } = (0, TR.A)(), Rt = pt.focusStep;
      return (0, rR.jsxs)(BR.e, {
        className: AR()("SkyblockQuestCard", {
          Selected: pt.selected,
          Tracked: pt.tracked
        }),
        onClick: () => {
          ht(pt.id)
        },
        children: [(0, rR.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, rR.jsx)("strong", {
            children: (0, rR.jsx)(FR.b, {
              text: pt.name
            })
          }), pt.tracked && (0, rR.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Lt("skyblockGame:currentQuest")
          })]
        }), Rt && (0, rR.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Rt.iconItem && (0, rR.jsx)(vR, {
            item: Rt.iconItem
          }), (0, rR.jsx)(ZR, {
            name: Rt.name,
            percent: Rt.barPercent,
            progress: Rt.progress
          })]
        }), (0, rR.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: pt.progress
        })]
      })
    }

    function wR(tt) {
      let {
        controller: pt,
        surface: ht
      } = tt;
      const Lt = (0, OR.i)(zp, pt.getSnapshot()),
        {
          t: Rt
        } = (0, TR.A)(),
        At = MR();
      return Lt.enabled ? (0, rR.jsxs)(rR.Fragment, {
        children: ["hud" === ht && (0, rR.jsx)(rR.Fragment, {
          children: Lt.tracked && (0, rR.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: cp,
            children: (0, rR.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Lt.trackedStepPulse > 0 && (0, rR.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Lt.trackedStepPulse), (0, rR.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Rt("skyblockGame:currentQuest")
              }), (0, rR.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, rR.jsx)("strong", {
                  children: (0, rR.jsx)(FR.b, {
                    text: Lt.tracked.name
                  })
                }), null !== Lt.tracked.clock && (0, rR.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Lt.tracked.clock
                })]
              }), (0, rR.jsx)(yR, {
                subquests: Lt.tracked.subquests
              })]
            })
          })
        }), "menu" === ht && (0, rR.jsx)(YR.b, {
          show: Lt.open,
          close: pt.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, rR.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: At,
            onKeyDown: DR,
            children: [(0, rR.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, rR.jsx)("div", {
                children: (0, rR.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Rt("skyblockGame:quests")
                })
              }), (0, rR.jsx)(BR.k, {
                padIgnore: !0,
                onClick: pt.dismiss
              })]
            }), (0, rR.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, rR.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, rR.jsx)("h3", {
                  children: Rt("skyblockGame:current")
                }), 0 === Lt.active.length && (0, rR.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Rt("skyblockGame:noActiveQuests")
                }), Lt.active.map((tt => (0, rR.jsx)(NR, {
                  quest: tt,
                  select: pt.select
                }, tt.id))), (0, rR.jsx)("h3", {
                  children: (0, rR.jsxs)("button", {
                    type: "button",
                    className: AR()("SkyblockQuestSectionToggle", {
                      Expanded: Lt.completedExpanded
                    }),
                    "aria-expanded": Lt.completedExpanded,
                    onClick: pt.toggleCompleted,
                    children: [(0, rR.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Rt("skyblockGame:completed"), (0, rR.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Lt.completed.length
                    })]
                  })
                }), Lt.completedExpanded && 0 === Lt.completed.length && (0, rR.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Rt("skyblockGame:noCompletedQuests")
                }), Lt.completedExpanded && Lt.completed.map((tt => (0, rR.jsx)(NR, {
                  quest: tt,
                  select: pt.select
                }, tt.id)))]
              }), Lt.detail && (0, rR.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Lt.detail.completed && (0, rR.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Rt("skyblockGame:completedQuest")
                }), (0, rR.jsx)("h3", {
                  children: (0, rR.jsx)(FR.b, {
                    text: Lt.detail.name
                  })
                }), (0, rR.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, rR.jsx)(FR.b, {
                    text: Lt.detail.description
                  })
                }), (0, rR.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Lt.detail.progress, null !== Lt.detail.clock && (0, rR.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Lt.detail.clock
                  })]
                }), (0, rR.jsx)(yR, {
                  subquests: Lt.detail.subquests,
                  showDescriptions: !0
                }), Lt.detail.tracked && (0, rR.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Lt.detail.trackLabel
                }), !Lt.detail.completed && !Lt.detail.tracked && (0, rR.jsx)(BR.m, {
                  onClick: pt.trackSelected,
                  disabled: !Lt.detail.canTrack,
                  children: Lt.detail.trackLabel
                }), Lt.detail.canViewDialogue && (0, rR.jsx)(BR.e, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: pt.viewDialogue,
                  children: Rt("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var xR = ht(1679),
      HR = ht(4455);

    function VR(tt, pt, ht, Lt, Rt) {
      const At = tt => "linear" === Rt ? tt : {
          LL: Rt,
          point: tt
        },
        bt = {};
      for (const [Ut, Gt] of Lt)
        for (const [pt, ht] of Object.entries(tt(Ut, Gt, At))) bt[pt] ??= {
          timeline: []
        }, bt[pt].timeline.push(ht);
      return {
        Sh: pt,
        loop: ht,
        tL: bt
      }
    }
    const cR = .547,
      zR = .022,
      aR = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      ER = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function SR(tt, pt, ht) {
      const {
        drop: Lt = 0,
        shift: Rt = 0,
        torso: At = 0,
        nod: bt = 0,
        tilt: Ut = 0,
        legs: Gt = [0, 0],
        arms: et = 0,
        spread: kt = 0
      } = pt, mt = cR * Math.cos(At) - zR * Math.sin(At), Tt = cR * Math.sin(At) + zR * Math.cos(At), Ot = ht([0, -Lt, Rt]);
      return {
        LowerBody: {
          timeFraction: tt,
          position: Ot,
          rotation: ht([0, 0, 0])
        },
        UpperBody: {
          timeFraction: tt,
          position: Ot,
          rotation: ht([At, 0, Ut])
        },
        HeadMesh: {
          timeFraction: tt,
          position: ht([0, mt - cR - Lt, Tt - zR + Rt]),
          rotation: ht([At + bt, 0, Ut])
        },
        LegLeftMesh: {
          timeFraction: tt,
          rotation: ht([Gt[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: tt,
          rotation: ht([Gt[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: tt,
          rotation: ht([et, 0, kt])
        },
        ArmRightMesh: {
          timeFraction: tt,
          rotation: ht([et, 0, -kt])
        }
      }
    }

    function JR(tt, pt, ht) {
      return VR(SR, tt, pt, ht, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function tA(tt) {
      return "number" === typeof tt ? [tt, tt] : tt
    }

    function pA(tt, pt, ht) {
      const {
        rise: Lt = 0,
        shift: Rt = 0,
        torso: At = 0,
        twist: bt = 0,
        tilt: Ut = 0,
        nod: Gt = 0,
        cock: et = 0,
        arms: kt = 0,
        spread: mt = 0
      } = pt, [Tt, Ot] = tA(kt), [rt, ft] = tA(mt);
      return {
        TorsoNode: {
          timeFraction: tt,
          position: ht([0, Lt, Rt]),
          rotation: ht([At, bt, Ut])
        },
        HeadMesh: {
          timeFraction: tt,
          rotation: ht([Gt, 0, et])
        },
        ArmLeftMesh: {
          timeFraction: tt,
          rotation: ht([Tt, 0, rt])
        },
        ArmRightMesh: {
          timeFraction: tt,
          rotation: ht([Ot, 0, -ft])
        }
      }
    }
    const hA = [1.0625, -1, 0];

    function LA(tt) {
      return "number" === typeof tt ? [tt, tt] : tt
    }

    function RA(tt, pt, ht) {
      const {
        drop: Lt = 0,
        shift: Rt = 0,
        torso: At = 0,
        tilt: bt = 0,
        nod: Ut = 0,
        cock: Gt = 0,
        legs: et = [0, 0],
        arms: kt = 0,
        spread: mt = 0
      } = pt, [Tt, Ot] = LA(kt), [rt, ft] = LA(mt), Kt = -At, it = -bt, [qt, ot, It] = function(tt, pt) {
        const [ht, Lt, Rt] = [-hA[0], hA[1], -hA[2]], At = ht * Math.cos(pt) - Lt * Math.sin(pt), bt = ht * Math.sin(pt) + Lt * Math.cos(pt);
        return [At - ht, -(bt * Math.cos(tt) - Rt * Math.sin(tt) - Lt), bt * Math.sin(tt) + Rt * Math.cos(tt) - Rt]
      }(Kt, it), Qt = ht([0, -Lt, Rt]);
      return {
        TorsoNode: {
          timeFraction: tt,
          position: ht([qt, ot - Lt, It + Rt]),
          rotation: ht([Kt, 0, it])
        },
        HeadMesh: {
          timeFraction: tt,
          rotation: ht([-Ut, 0, -Gt])
        },
        ArmLeftMesh: {
          timeFraction: tt,
          rotation: ht([-Tt, 0, -rt])
        },
        ArmRightMesh: {
          timeFraction: tt,
          rotation: ht([-Ot, 0, ft])
        },
        LegLeftMesh: {
          timeFraction: tt,
          position: Qt,
          rotation: ht([-et[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: tt,
          position: Qt,
          rotation: ht([-et[1], 0, 0])
        }
      }
    }
    var AA = ht(40442),
      bA = ht(42676),
      UA = ht(40437);

    function GA(tt, pt, ht) {
      var Lt, Rt;
      const At = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return tt + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - tt) * ht
        },
        [bt, Ut] = null !== (Lt = tt.legs) && void 0 !== Lt ? Lt : [0, 0],
        [Gt, et] = null !== (Rt = pt.legs) && void 0 !== Rt ? Rt : [0, 0];
      return {
        drop: At(tt.drop, pt.drop),
        shift: At(tt.shift, pt.shift),
        torso: At(tt.torso, pt.torso),
        nod: At(tt.nod, pt.nod),
        tilt: At(tt.tilt, pt.tilt),
        legs: [At(bt, Gt), At(Ut, et)],
        arms: At(tt.arms, pt.arms),
        spread: At(tt.spread, pt.spread)
      }
    }
    const eA = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      kA = JR(4400, !0, [
        [0, eA],
        [.16, {
          ...eA,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, eA],
        [.44, {
          ...eA,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, GA(eA, aR, .7)],
        [.66, GA(eA, aR, .78)],
        [.74, GA(eA, ER, .65)],
        [.86, {
          ...eA,
          drop: .14
        }],
        [1, eA]
      ], "catmull-rom-spline"),
      mA = {
        ...eA,
        drop: .14,
        torso: .3,
        spread: .4
      },
      TA = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      OA = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      rA = {
        caveGolem: kA,
        magmaGolem: JR(3600, !0, [
          [0, mA],
          [.12, {
            ...mA,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...mA,
            tilt: -.08
          }],
          [.4, {
            ...mA,
            tilt: .06,
            drop: .11
          }],
          [.52, GA(mA, aR, .9)],
          [.62, GA(mA, ER, .8)],
          [.7, GA(mA, ER, .45)],
          [.78, GA(mA, ER, .85)],
          [.9, {
            ...mA,
            drop: .17
          }],
          [1, mA]
        ], "catmull-rom-spline"),
        frostWraith: function(tt, pt, ht) {
          return VR(pA, tt, pt, ht, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, TA],
          [.14, {
            ...TA,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...TA,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...TA,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...TA,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...TA,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...TA,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...TA,
            rise: .16,
            tilt: -.04
          }],
          [1, TA]
        ], "catmull-rom-spline"),
        tikiTerror: function(tt, pt, ht) {
          return VR(RA, tt, pt, ht, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, OA],
          [.16, {
            ...OA,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, OA],
          [.44, {
            ...OA,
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
            ...OA,
            drop: .1
          }],
          [1, OA]
        ], "catmull-rom-spline")
      },
      fA = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      KA = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      iA = Object.fromEntries(Object.entries(rA).map((tt => {
        let [pt, ht] = tt;
        return [pt, (0, UA.c)((0, AA.e)(ht), pt)]
      })));

    function qA(tt) {
      const pt = function(tt) {
        var pt;
        const ht = (0, bA.h)(tt).poseRig;
        return null !== (pt = KA[tt]) && void 0 !== pt ? pt : void 0 === ht ? null : fA[ht]
      }(tt);
      return null === pt ? null : iA[pt]
    }

    function oA(tt) {
      return {
        "--difficulty-colour": tt
      }
    }
    const IA = (0, Dt.lazy)((() => (0, HR.b)(ht.e(256).then((() => ht(57702))), (tt => tt.MobPreview))));

    function QA(tt) {
      var pt, ht, Lt;
      let {
        picker: Rt,
        controller: At
      } = tt;
      const {
        t: bt
      } = (0, TR.A)(), Ut = MR(), {
        page: Gt
      } = Rt;
      return (0, rR.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: Ut,
        onKeyDown: tt => {
          "ArrowLeft" === tt.key ? (tt.preventDefault(), tt.stopPropagation(), At.previous()) : "ArrowRight" === tt.key ? (tt.preventDefault(), tt.stopPropagation(), At.next()) : DR(tt)
        },
        style: oA(Gt.colour),
        children: [(0, rR.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, rR.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Rt.dungeonName
          }), (0, rR.jsx)(BR.k, {
            padIgnore: !0,
            onClick: At.dismiss
          })]
        }), (0, rR.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, rR.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, rR.jsx)(BR.e, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Rt.canPrevious,
              onClick: At.previous,
              children: (0, rR.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, rR.jsx)(xR.e, {
                  name: "angle-up"
                })
              })
            }), (0, rR.jsxs)("div", {
              className: AR()("SkyblockBossPickerBoss", {
                Locked: !Gt.unlocked
              }),
              children: [null !== Gt.bossMobType && (0, rR.jsx)(Dt.Suspense, {
                fallback: (0, rR.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, rR.jsx)(IA, {
                  className: "SkyblockBossPickerModel",
                  mobType: Gt.bossMobType,
                  variation: Gt.bossMobVariation,
                  animation: null !== (pt = qA(Gt.bossMobType)) && void 0 !== pt ? pt : void 0
                })
              }), null === Gt.bossMobType && (0, rR.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, rR.jsx)(BR.e, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Rt.canNext,
              onClick: At.next,
              children: (0, rR.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, rR.jsx)(xR.e, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, rR.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, rR.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [Gt.beaten && (0, rR.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), Gt.label]
            }), (0, rR.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (ht = Gt.bossName) && void 0 !== ht ? ht : "???"
            }), (0, rR.jsxs)("span", {
              className: AR()("SkyblockBossPickerRecord", {
                Locked: null !== Gt.lockedHint
              }),
              children: [null !== Gt.lockedHintHighlight && (0, rR.jsxs)(rR.Fragment, {
                children: [Gt.lockedHintHighlight.before, (0, rR.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: oA(Gt.lockedHintHighlight.colour),
                  children: [null !== Gt.lockedHintHighlight.icon && (0, rR.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, rR.jsx)(eR.e, {
                      itemName: Gt.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), Gt.lockedHintHighlight.name]
                }), Gt.lockedHintHighlight.after]
              }), null === Gt.lockedHintHighlight && (null !== (Lt = Gt.lockedHint) && void 0 !== Lt ? Lt : Gt.summary)]
            })]
          }), (0, rR.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Rt.pages.map((tt => (0, rR.jsx)("span", {
              className: AR()("SkyblockBossPickerDot", {
                Current: tt.current,
                Locked: !tt.unlocked
              }),
              style: oA(tt.colour)
            }, tt.difficulty)))
          }), (0, rR.jsx)(BR.q, {
            className: "SkyblockBossPickerFight",
            disabled: !Gt.unlocked,
            onClick: At.enter,
            children: bt("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function YA(tt) {
      let {
        dungeon: pt,
        select: ht
      } = tt;
      return (0, rR.jsxs)(BR.e, {
        className: AR()("SkyblockDungeonCard", {
          Selected: pt.selected
        }),
        onClick: () => {
          ht(pt.id)
        },
        children: [(0, rR.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, rR.jsx)("strong", {
            children: pt.name
          }), (0, rR.jsx)("span", {
            children: pt.beatenSummary
          })]
        }), (0, rR.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: pt.difficulties.map((tt => (0, rR.jsxs)("span", {
            className: AR()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: tt.beaten
            }),
            style: oA(tt.colour),
            title: tt.summary,
            children: [tt.beaten && (0, rR.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), tt.label]
          }, tt.difficulty)))
        })]
      })
    }

    function BA(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(Jp, pt.getSnapshot()),
        {
          t: Lt
        } = (0, TR.A)(),
        Rt = MR();
      return ht.enabled ? (0, rR.jsxs)(YR.b, {
        show: ht.open,
        close: pt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [ht.picker && (0, rR.jsx)(QA, {
          picker: ht.picker,
          controller: pt
        }), !ht.picker && (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Rt,
          onKeyDown: DR,
          children: [(0, rR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Lt("skyblockGame:dungeons")
              }), (0, rR.jsx)("p", {
                children: Lt("skyblockGame:dungeonsIntro")
              })]
            }), (0, rR.jsx)(BR.k, {
              padIgnore: !0,
              onClick: pt.dismiss
            })]
          }), (0, rR.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, rR.jsx)("div", {
              className: "SkyblockDungeonList",
              children: ht.dungeons.map((tt => (0, rR.jsx)(YA, {
                dungeon: tt,
                select: pt.select
              }, tt.id)))
            }), ht.detail && (0, rR.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, rR.jsx)("h3", {
                children: ht.detail.name
              }), (0, rR.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: ht.detail.difficulties.map((tt => (0, rR.jsxs)("li", {
                  className: AR()("SkyblockDungeonRecord", {
                    Beaten: tt.beaten
                  }),
                  children: [(0, rR.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: oA(tt.colour),
                    children: [tt.beaten && (0, rR.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), tt.label]
                  }), (0, rR.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: tt.summary
                  })]
                }, tt.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function DA(tt) {
      let {
        collection: pt,
        select: ht
      } = tt;
      return (0, rR.jsxs)(BR.e, {
        className: AR()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: pt.selected,
          Locked: pt.locked
        }),
        ariaPressed: pt.selected,
        onClick: () => {
          ht(pt.id)
        },
        children: [(0, rR.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, rR.jsx)(eR.e, {
            itemName: pt.icon,
            amount: 0
          })
        }), (0, rR.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, rR.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, rR.jsx)("strong", {
              children: pt.name
            }), (0, rR.jsx)("span", {
              children: pt.tier
            })]
          }), (0, rR.jsx)(CR, {
            percent: pt.percent,
            label: `${pt.name}: ${pt.progress}`
          }), (0, rR.jsx)("span", {
            className: "SkyblockSkillXp",
            children: pt.progress
          })]
        })]
      })
    }

    function MA(tt) {
      let {
        collection: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)();
      return (0, rR.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, rR.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, rR.jsx)(eR.e, {
            itemName: pt.icon,
            amount: 0
          })
        }), (0, rR.jsx)("h3", {
          children: pt.name
        }), (0, rR.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: pt.tier
        }), (0, rR.jsx)("p", {
          children: pt.locked ? ht("skyblockGame:collectionLocked") : pt.count
        }), null !== pt.nextReward && (0, rR.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, rR.jsx)("strong", {
            children: ht("skyblockGame:collectionNextReward")
          }), (0, rR.jsx)("span", {
            children: pt.nextReward
          })]
        }), (0, rR.jsx)(CR, {
          percent: pt.percent,
          label: pt.progress
        }), (0, rR.jsx)("p", {
          children: pt.progress
        })]
      })
    }

    function CA(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(Ih, pt.getSnapshot()),
        {
          t: Lt
        } = (0, TR.A)(),
        Rt = MR();
      return ht.enabled ? (0, rR.jsx)(YR.b, {
        show: ht.open,
        close: pt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Rt,
          onKeyDown: DR,
          children: [(0, rR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Lt("skyblockGame:collections")
              }), (0, rR.jsxs)("p", {
                children: [Lt("skyblockGame:collectionsIntro"), " ", ht.tiersUnlocked]
              })]
            }), (0, rR.jsx)(BR.k, {
              padIgnore: !0,
              onClick: pt.dismiss
            })]
          }), (0, rR.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: ht.categories.map((tt => (0, rR.jsxs)(BR.e, {
              className: AR()("SkyblockCollectionCategory", {
                Selected: tt.selected
              }),
              ariaPressed: tt.selected,
              padTabSelected: tt.selected,
              onClick: () => {
                pt.selectCategory(tt.id)
              },
              children: [(0, rR.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, rR.jsx)(eR.e, {
                  itemName: tt.icon,
                  amount: 0
                })
              }), (0, rR.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, rR.jsx)("strong", {
                  children: tt.label
                }), (0, rR.jsx)("span", {
                  children: tt.tiers
                })]
              })]
            }, tt.id)))
          }), (0, rR.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, rR.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: ht.collections.map((tt => (0, rR.jsx)(DA, {
                collection: tt,
                select: pt.select
              }, tt.id)))
            }), ht.detail && (0, rR.jsx)(MA, {
              collection: ht.detail
            })]
          })]
        })
      }) : null
    }
    const jA = ["completed", "active", "available", "locked"],
      lA = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function XA(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(Wh, pt.getSnapshot()),
        {
          t: Lt
        } = (0, TR.A)(),
        Rt = MR();
      return ht.enabled ? (0, rR.jsx)(YR.b, {
        show: ht.open,
        close: pt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Rt,
          onKeyDown: DR,
          children: [(0, rR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Lt("skyblockDevQuests:title")
              }), (0, rR.jsx)("p", {
                children: Lt("skyblockDevQuests:intro")
              })]
            }), (0, rR.jsx)(BR.k, {
              onClick: pt.dismiss
            })]
          }), (0, rR.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [jA.map((tt => (0, rR.jsx)("span", {
              className: AR()("SkyblockQuestGraphLegendState", tt),
              children: Lt(`skyblockDevQuests:state_${tt}`)
            }, tt))), lA.map((tt => (0, rR.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, rR.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, rR.jsx)("line", {
                  className: AR()("SkyblockQuestGraphEdge", tt),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Lt(`skyblockDevQuests:edge_${tt}`)]
            }, tt)))]
          }), (0, rR.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, rR.jsxs)("div", {
              className: AR()("SkyblockQuestGraphCanvas", {
                Planning: ht.planning
              }),
              style: {
                width: ht.width,
                height: ht.height
              },
              children: [(0, rR.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: ht.width,
                height: ht.height,
                "aria-hidden": "true",
                children: [(0, rR.jsx)("defs", {
                  children: (0, rR.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, rR.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), ht.edges.map((tt => (0, rR.jsx)("path", {
                  className: AR()("SkyblockQuestGraphEdge", tt.kind, {
                    InPlan: tt.inPlan
                  }),
                  d: tt.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, tt.key)))]
              }), ht.nodes.map((tt => (0, rR.jsxs)("button", {
                type: "button",
                className: AR()("SkyblockQuestGraphNode", tt.state, {
                  InPlan: tt.inPlan,
                  Hovered: tt.hovered
                }),
                style: {
                  left: tt.left,
                  top: tt.top,
                  width: 190,
                  height: 52
                },
                title: tt.id,
                onMouseEnter: () => {
                  pt.hover(tt.id)
                },
                onMouseLeave: () => {
                  pt.hover(null)
                },
                onFocus: () => {
                  pt.hover(tt.id)
                },
                onBlur: () => {
                  pt.hover(null)
                },
                onClick: () => {
                  pt.jump(tt.id)
                },
                children: [(0, rR.jsx)("strong", {
                  children: tt.name
                }), (0, rR.jsx)("span", {
                  children: tt.detail
                })]
              }, tt.id)))]
            })
          })]
        })
      }) : null
    }
    const sA = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      dA = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${Vh}ms`,
        "--forge-duration": "2150ms"
      },
      WA = Array.from({
        length: 18
      }, ((tt, pt) => ({
        "--ember-left": `${(4+92*(.618034*pt%1)).toFixed(1)}%`,
        "--ember-size": 3 + pt % 3 * 2 + "px",
        "--ember-drift": 14 * (pt % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*pt%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*pt%8).toFixed(2)}s`
      })));

    function uA(tt) {
      if (tt.style.removeProperty("--part-size"), null === tt.parentElement || "wrap" === getComputedStyle(tt.parentElement).flexWrap) return;
      const pt = [...tt.children],
        ht = getComputedStyle(tt),
        Lt = parseFloat(ht.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Rt = (tt.clientHeight - parseFloat(ht.rowGap) * (pt.length - 1)) / pt.length,
        At = pt.map((tt => {
          const pt = getComputedStyle(tt),
            ht = tt.querySelector("h3"),
            At = tt.querySelector(".SkyblockForgeParts");
          if (null === ht || null === At) return Lt;
          const bt = Rt - parseFloat(pt.paddingTop) - parseFloat(pt.paddingBottom) - ht.offsetHeight - parseFloat(getComputedStyle(ht).marginBottom),
            Ut = parseFloat(getComputedStyle(At).columnGap),
            Gt = At.children.length;
          let et = 0;
          for (let Lt = 1; Lt <= Gt; Lt++) {
            const tt = Math.ceil(Gt / Lt);
            et = Math.max(et, Math.min((At.clientWidth - Ut * (Lt - 1)) / Lt, (bt - Ut * (tt - 1)) / tt))
          }
          return et
        }));
      tt.style.setProperty("--part-size", `${Math.floor(Math.max(Lt,Math.min(...At)))}px`)
    }

    function PA(tt) {
      var pt, ht, Lt, Rt, At;
      let {
        controller: bt
      } = tt;
      const Ut = (0, OR.i)(tL, bt.getSnapshot()),
        {
          t: Gt
        } = (0, TR.A)(),
        et = MR(),
        kt = function() {
          const tt = (0, Dt.useRef)(null),
            pt = (0, Dt.useRef)(null);
          return (0, Dt.useLayoutEffect)((() => {
            null !== tt.current && uA(tt.current)
          })), (0, Dt.useCallback)((ht => {
            var Lt;
            null === (Lt = pt.current) || void 0 === Lt || Lt.disconnect(), pt.current = null, tt.current = ht, null !== ht && (pt.current = new ResizeObserver((() => {
              uA(ht)
            })), pt.current.observe(ht))
          }), [])
        }(),
        mt = function(tt) {
          const pt = (0, Dt.useRef)(null);
          return (0, Dt.useLayoutEffect)((() => {
            const tt = pt.current;
            if (null !== tt) {
              tt.style.removeProperty("font-size");
              for (let pt = 1.7; pt > 1.1 && tt.scrollWidth > tt.clientWidth; pt -= .1) tt.style.fontSize = pt - .1 + "rem"
            }
          }), [tt]), (0, Dt.useCallback)((tt => {
            pt.current = tt
          }), [])
        }(null === (pt = Ut.preview) || void 0 === pt ? void 0 : pt.name),
        Ot = (0, Dt.useRef)(null),
        rt = (0, Dt.useRef)({}),
        ft = Ut.forging,
        Kt = null !== (ht = null === ft || void 0 === ft ? void 0 : ft.preview.tier) && void 0 !== ht ? ht : 0,
        it = null !== (Lt = null === ft || void 0 === ft ? void 0 : ft.preview.named) && void 0 !== Lt && Lt,
        qt = (0, Dt.useMemo)((() => {
          return null === ft ? null : {
            flames: (tt = Kt, pt = it, Array.from({
              length: 26 + 6 * tt + (pt ? 20 : 0)
            }, ((tt, pt) => {
              const ht = pt < 6,
                Lt = Math.random() * Math.PI * 2,
                Rt = ht ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                At = Math.cos(Lt) * Rt,
                bt = Math.sin(Lt) * Rt - 2 - 3 * Math.random(),
                Ut = Math.random(),
                [Gt, et, kt] = ht ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : Ut < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : Ut < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [Ut < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": Gt,
                "--x0": `${(.15*At).toFixed(2)}rem`,
                "--y0": `${(.15*bt).toFixed(2)}rem`,
                "--x": `${At.toFixed(2)}rem`,
                "--y": `${bt.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${et.toFixed(2)}rem`,
                "--duration": `${Math.round(kt)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: ah(Kt, it)
          };
          var tt, pt
        }), [null === ft || void 0 === ft ? void 0 : ft.id]);
      if (!Ut.enabled) return null;
      const ot = Ut.preview,
        It = Ut.arriving,
        Qt = null !== It && !It.sameSword,
        Yt = null !== ot && (0, rR.jsx)(eR.e, {
          itemName: ot.baseSword,
          amount: 0,
          enchantmentTier: ot.enchantmentTier
        });
      return (0, rR.jsx)(YR.b, {
        show: Ut.open,
        close: bt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: et,
          onKeyDown: DR,
          children: [(0, rR.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: WA.map(((tt, pt) => (0, rR.jsx)("span", {
              style: tt
            }, pt)))
          }), (0, rR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: Gt("skyblockGame:forgeTitle")
              }), (0, rR.jsx)("p", {
                children: Gt("skyblockGame:forgeIntro")
              })]
            }), (0, rR.jsx)(BR.k, {
              onClick: bt.dismiss
            })]
          }), (0, rR.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, rR.jsx)("div", {
              ref: kt,
              className: AR()("SkyblockForgeSlots", {
                Locked: null !== ft
              }),
              children: Ut.slots.map((tt => (0, rR.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, rR.jsx)("h3", {
                  children: tt.label
                }), (0, rR.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: tt.parts.map((pt => (0, rR.jsx)("button", {
                    type: "button",
                    className: AR()("SkyblockForgePart", {
                      Selected: pt.selected,
                      Missing: pt.placeholder
                    }),
                    disabled: pt.placeholder,
                    title: pt.placeholder ? Gt("skyblockGame:forgePickParts") : pt.itemName,
                    "aria-pressed": pt.selected,
                    onClick: () => {
                      bt.select(tt.kind, pt.material)
                    },
                    children: (0, rR.jsx)(eR.e, {
                      itemName: pt.itemName,
                      amount: pt.owned
                    })
                  }, pt.material)))
                })]
              }, tt.kind)))
            }), (0, rR.jsxs)("div", {
              className: AR()("SkyblockForgeAnvil", {
                Named: null === ot || void 0 === ot ? void 0 : ot.named
              }),
              style: {
                "--tier": null === ot ? "transparent" : Tt.sb[ot.enchantmentTier]
              },
              children: [(0, rR.jsxs)("div", {
                className: AR()("SkyblockForgeAltar", {
                  Forging: null !== ft
                }),
                style: null === ft ? void 0 : dA,
                children: [(0, rR.jsxs)("div", {
                  className: AR()("SkyblockForgeMount", {
                    Arrive: null !== It
                  }),
                  children: [null === ot && (0, rR.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, rR.jsx)(eR.e, {
                      itemName: Ut.unformedSword,
                      amount: 0
                    })
                  }), null !== ot && (0, rR.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== ot && null === ft && (0, rR.jsx)("div", {
                    ref: Ot,
                    className: "SkyblockForgeFloat",
                    children: (0, rR.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: Yt
                    })
                  }), null !== ot && (0, rR.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: zh.map(((tt, pt) => (0, rR.jsx)("span", {
                      className: AR()({
                        Rune: "" !== tt.rune
                      }),
                      style: tt.style,
                      children: tt.rune
                    }, pt)))
                  }), null !== ft && null !== qt && (0, rR.jsxs)(rR.Fragment, {
                    children: [(0, rR.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, rR.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: qt.flames.map(((tt, pt) => (0, rR.jsx)("span", {
                        style: tt
                      }, pt)))
                    }), (0, rR.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: rt.current,
                      children: (0, rR.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: Yt
                      })
                    }), (0, rR.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, rR.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (Kt >= 4 || it) && (0, rR.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, rR.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: qt.sparks.map(((tt, pt) => (0, rR.jsx)("span", {
                        style: tt
                      }, pt)))
                    }), (0, rR.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, rR.jsx)("p", {
                  className: AR()("SkyblockForgeStatus", null === (Rt = Ut.status) || void 0 === Rt ? void 0 : Rt.tone),
                  children: null === (At = Ut.status) || void 0 === At ? void 0 : At.text
                })]
              }), null === ot && (0, rR.jsx)("p", {
                className: AR()("SkyblockForgeName Waiting", {
                  ArriveText: Qt
                }),
                children: Gt(Ut.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== ot && (0, rR.jsx)("h3", {
                ref: mt,
                className: AR()("SkyblockForgeName", {
                  ArriveText: Qt
                }),
                title: ot.name,
                children: ot.name
              }), (null === ot || void 0 === ot ? void 0 : ot.named) && (0, rR.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: Gt("skyblockGame:forgeSecret")
              }), (0, rR.jsxs)(BR.q, {
                className: "SkyblockForgeButton",
                disabled: !Ut.canForge,
                title: null === ot ? void 0 : Gt("skyblockGame:forgeCoalOwned", {
                  owned: String(Ut.coalOwned)
                }),
                onClick: () => {
                  rt.current = function(tt) {
                    const pt = null === tt ? "none" : getComputedStyle(tt).transform,
                      ht = new DOMMatrixReadOnly("none" === pt ? void 0 : pt);
                    return {
                      "--settle-y": `${ht.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(ht.b,ht.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Ot.current), Jh(), bt.forge(!(0, Pp.c)())
                },
                children: [Gt("skyblockGame:forgeButton"), null !== ot && (0, rR.jsxs)("span", {
                  className: AR()("SkyblockForgeCost", {
                    Short: ot.coalShort
                  }),
                  children: [(0, rR.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, rR.jsx)(eR.e, {
                      itemName: nh.d,
                      amount: 0
                    })
                  }), ot.coalCost]
                })]
              })]
            }), (0, rR.jsxs)("div", {
              className: AR()("SkyblockForgeDetails", {
                Named: null === ot || void 0 === ot ? void 0 : ot.named
              }),
              children: [(0, rR.jsx)("p", {
                className: AR()("SkyblockForgeLore", {
                  ArriveText: Qt
                }),
                title: null === ot || void 0 === ot ? void 0 : ot.lore,
                children: null === ot || void 0 === ot ? void 0 : ot.lore
              }), (0, rR.jsxs)("dl", {
                className: AR()("SkyblockForgeStats", {
                  ArriveText: Qt
                }),
                children: [null === ot && sA.map((tt => (0, rR.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, rR.jsx)("dt", {
                    children: Gt(tt)
                  }), (0, rR.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, tt))), null === ot || void 0 === ot ? void 0 : ot.stats.map((tt => (0, rR.jsxs)("div", {
                  className: AR()("SkyblockForgeStat", {
                    Better: tt.better
                  }),
                  children: [(0, rR.jsx)("dt", {
                    children: tt.label
                  }), (0, rR.jsx)("dd", {
                    children: tt.value
                  })]
                }, tt.label)))]
              }), (0, rR.jsx)("ul", {
                className: AR()("SkyblockForgeEffects", {
                  ArriveText: Qt
                }),
                children: null === ot || void 0 === ot ? void 0 : ot.effects.map((tt => (0, rR.jsx)("li", {
                  children: tt
                }, tt)))
              })]
            })]
          })]
        })
      })
    }
    var gA = ht(42922);

    function FA(tt) {
      let {
        itemName: pt,
        amount: ht,
        owned: Lt
      } = tt;
      return (0, rR.jsxs)("span", {
        className: AR()("SmugglerPackPrice", {
          Short: ht > Lt
        }),
        children: [(0, rR.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, rR.jsx)(eR.e, {
            itemName: pt,
            amount: 0
          })
        }), (0, rR.jsx)("span", {
          children: (0, mR.e)(ht)
        })]
      })
    }

    function nA(tt, pt) {
      return pt.justBought ? tt.justBought : pt.soldOut ? tt.soldOut : tt.buy
    }

    function vA(tt) {
      let {
        keys: pt,
        deal: ht,
        pending: Lt,
        boughtCount: Rt,
        onBuy: At
      } = tt;
      const {
        t: bt
      } = (0, TR.A)(), Ut = function(tt) {
        return tt.prices.every((tt => {
          let {
            amount: pt,
            owned: ht
          } = tt;
          return pt <= ht
        }))
      }(ht);
      return (0, rR.jsxs)("div", {
        className: AR()("SmugglerPackPocket", {
          Bought: ht.justBought,
          Unaffordable: !Ut,
          SoldOut: ht.soldOut && !ht.justBought
        }),
        children: [(0, rR.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, rR.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, rR.jsx)(eR.e, {
            itemName: ht.itemName,
            amount: 0,
            enchantmentTier: ht.enchantmentTier
          }), ht.amount > 1 && (0, rR.jsx)("span", {
            className: "SmugglerPackAmount",
            children: bt(pt.amount, {
              amount: ht.amount
            })
          })]
        }), (0, rR.jsx)("h3", {
          children: ht.displayName
        }), (0, rR.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, rR.jsx)("div", {
            className: "SmugglerPackPrices",
            children: ht.prices.map((tt => (0, rR.jsx)(FA, {
              ...tt
            }, tt.itemName)))
          }), (0, rR.jsx)(BR.e, {
            className: "SmugglerPackBuy",
            disabled: ht.soldOut || !Ut || Lt,
            onClick: () => {
              At(ht.slot)
            },
            children: bt(nA(pt, ht))
          })]
        })]
      }, ht.justBought ? Rt : 0)
    }

    function ZA(tt) {
      let {
        keys: pt,
        open: ht,
        onDismiss: Lt,
        wallet: Rt,
        deals: At,
        rotatesAtMs: bt,
        status: Ut,
        pending: Gt,
        boughtCount: et,
        onBuy: kt,
        panelRef: mt,
        onKeyDown: Tt
      } = tt;
      const {
        t: Ot
      } = (0, TR.A)(), rt = (0, gA.e)(pt, bt, ht);
      return (0, rR.jsx)(YR.b, {
        show: ht,
        close: Lt,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, rR.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: mt,
          onKeyDown: Tt,
          children: [(0, rR.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, rR.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, rR.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Ot(pt.title)
              }), (0, rR.jsx)("p", {
                children: Ot(pt.intro)
              })]
            }), (0, rR.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, rR.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Rt.map((tt => {
                  let {
                    itemName: pt,
                    amount: ht
                  } = tt;
                  return (0, rR.jsx)(FA, {
                    itemName: pt,
                    amount: ht,
                    owned: ht
                  }, pt)
                }))
              }), (0, rR.jsx)(BR.k, {
                onClick: Lt
              })]
            })]
          }), (0, rR.jsx)("div", {
            className: "SmugglerPackPockets",
            children: At.map((tt => (0, rR.jsx)(vA, {
              keys: pt,
              deal: tt,
              pending: Gt,
              boughtCount: et,
              onBuy: kt
            }, tt.slot)))
          }), (0, rR.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, rR.jsx)("span", {
              className: "SmugglerPackRotates",
              children: rt
            }), null !== Ut && (0, rR.jsx)("span", {
              className: AR()("SmugglerPackStatus", Ut.tone),
              children: Ut.text
            })]
          })]
        })
      })
    }
    const yA = "Doom Rivet",
      NA = "Doom Crest",
      wA = {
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

    function xA(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(LL, pt.getSnapshot()),
        Lt = MR();
      return ht.enabled ? (0, rR.jsx)(ZA, {
        keys: wA,
        open: ht.open,
        onDismiss: pt.dismiss,
        wallet: [{
          itemName: yA,
          amount: ht.rivetsOwned
        }, {
          itemName: NA,
          amount: ht.crestsOwned
        }],
        deals: ht.deals.map((tt => ({
          ...tt,
          prices: [{
            itemName: yA,
            amount: tt.rivets,
            owned: ht.rivetsOwned
          }, {
            itemName: NA,
            amount: tt.crests,
            owned: ht.crestsOwned
          }].filter((tt => {
            let {
              amount: pt
            } = tt;
            return pt > 0
          }))
        }))),
        rotatesAtMs: ht.rotatesAtMs,
        status: ht.status,
        pending: ht.pending,
        boughtCount: ht.boughtCount,
        onBuy: pt.buy,
        panelRef: Lt,
        onKeyDown: DR
      }) : null
    }

    function HA(tt) {
      let {
        phase: pt,
        className: ht
      } = tt;
      return (0, rR.jsx)("span", {
        className: AR()("SkyblockMoon", `Moon-${pt}`, ht),
        "aria-hidden": "true"
      })
    }

    function VA(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(bL, pt.getSnapshot()),
        {
          t: Lt
        } = (0, TR.A)();
      return ht.enabled ? (0, rR.jsx)(UR.i, {
        placement: "statBars",
        children: (0, rR.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: AR()("SkyblockPassageChip", ht.open && "Open"),
          "aria-label": Lt("skyblockGame:passageChipLabel", {
            phase: ht.phaseName
          }),
          title: Lt("skyblockGame:passageChipLabel", {
            phase: ht.phaseName
          }),
          onMouseDown: tt => {
            tt.preventDefault()
          },
          onClick: pt.toggle,
          children: (0, rR.jsx)(HA, {
            phase: ht.phase
          }, ht.phase)
        })
      }) : null
    }

    function cA(tt) {
      let {
        fish: pt
      } = tt;
      return (0, rR.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, rR.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, rR.jsx)(eR.e, {
            itemName: pt.itemName,
            amount: 0
          })
        }), (0, rR.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, rR.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: pt.displayName
          }), (0, rR.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: pt.where
          })]
        })]
      })
    }

    function zA(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(bL, pt.getSnapshot()),
        {
          t: Lt
        } = (0, TR.A)(),
        Rt = MR();
      return ht.enabled ? (0, rR.jsx)(YR.b, {
        show: ht.open,
        close: pt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Rt,
          onKeyDown: DR,
          children: [(0, rR.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, rR.jsx)(HA, {
              phase: ht.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Lt("skyblockGame:passageTitle")
              }), (0, rR.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: ht.phaseName
              })]
            }), (0, rR.jsx)(BR.k, {
              padIgnore: !0,
              onClick: pt.dismiss
            })]
          }), (0, rR.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Lt("skyblockGame:passageIntro")
          }), (0, rR.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, rR.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, rR.jsx)("h3", {
                children: Lt("skyblockGame:passageVisiting")
              }), (0, rR.jsx)("ul", {
                className: "SkyblockPassageList",
                children: ht.visitors.map((tt => (0, rR.jsx)(cA, {
                  fish: tt
                }, tt.itemName)))
              })]
            }), (0, rR.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== ht.resting && (0, rR.jsxs)(rR.Fragment, {
                children: [(0, rR.jsx)("h3", {
                  children: Lt("skyblockGame:passageResting")
                }), (0, rR.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, rR.jsx)(cA, {
                    fish: ht.resting
                  })
                })]
              }), (0, rR.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, rR.jsx)(HA, {
                  phase: ht.nextPhase
                }), (0, rR.jsx)("span", {
                  children: ht.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function aA() {
      return (0, rR.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((tt => (0, rR.jsx)("i", {
          style: {
            "--sparkle-index": tt
          }
        }, tt)))
      })
    }

    function EA(tt) {
      var pt;
      let {
        charm: ht,
        view: Lt,
        controller: Rt
      } = tt;
      const {
        t: At
      } = (0, TR.A)(), bt = Lt.shop, Ut = (null === (pt = Lt.sparkle) || void 0 === pt ? void 0 : pt.id) === ht.id;
      return (0, rR.jsxs)("li", {
        className: AR()("SkyblockLampLightCharm", ht.owned && "Owned", ht.socketed && "Socketed"),
        children: [Ut && (0, rR.jsx)(aA, {}, Lt.sparkle.count), (0, rR.jsx)("h4", {
          children: ht.name
        }), (0, rR.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: ht.effect
        }), (0, rR.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: ht.lines.map((tt => (0, rR.jsxs)("li", {
            className: AR()("SkyblockLampLightOddsLine", "better" === tt.tone ? "Better" : "worse" === tt.tone ? "Worse" : "Same"),
            children: [(0, rR.jsx)("span", {
              className: "Before",
              children: tt.before
            }), (0, rR.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, rR.jsx)("span", {
              className: "After",
              children: tt.after
            })]
          }, tt.label)))
        }), (0, rR.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: ht.owned ? ht.socketed ? (0, rR.jsxs)(rR.Fragment, {
            children: [(0, rR.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: At("skyblockGame:lampLightSocketed")
            }), (0, rR.jsx)(BR.S, {
              disabled: !Lt.canCommand,
              ariaLabel: At("skyblockGame:lampLightRemoveLabel", {
                charm: ht.name
              }),
              onClick: () => {
                Rt.socket(null)
              },
              children: At("skyblockGame:lampLightRemove")
            })]
          }) : (0, rR.jsx)(BR.e, {
            disabled: !Lt.canCommand || !bt.heldRod,
            ariaLabel: At("skyblockGame:lampLightSocketLabel", {
              charm: ht.name
            }),
            onClick: () => {
              Rt.socket(ht.id)
            },
            children: At("skyblockGame:lampLightSocket")
          }) : (0, rR.jsx)(BR.e, {
            disabled: !Lt.canCommand || !ht.affordable,
            ariaLabel: At("skyblockGame:lampLightBuyLabel", {
              item: ht.name,
              cost: ht.cost
            }),
            onClick: () => {
              Rt.buy(ht.id)
            },
            children: ht.cost
          })
        })]
      })
    }

    function SA(tt) {
      var pt;
      let {
        tint: ht,
        view: Lt,
        controller: Rt
      } = tt;
      const {
        t: At
      } = (0, TR.A)();
      return (0, rR.jsxs)("li", {
        className: AR()("SkyblockLampLightTint", ht.wearing && "Wearing"),
        style: {
          "--tint-colour": ht.colour
        },
        children: [(null === (pt = Lt.sparkle) || void 0 === pt ? void 0 : pt.id) === ht.id && (0, rR.jsx)(aA, {}, Lt.sparkle.count), (0, rR.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, rR.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: ht.name
        }), ht.wearing ? (0, rR.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: At("skyblockGame:lampLightWearing")
        }) : (0, rR.jsx)(BR.e, {
          disabled: !Lt.canCommand || !ht.owned && !ht.affordable,
          ariaLabel: ht.owned ? At("skyblockGame:lampLightWearLabel", {
            tint: ht.name
          }) : At("skyblockGame:lampLightBuyLabel", {
            item: ht.name,
            cost: ht.cost
          }),
          onClick: () => {
            ht.owned ? Rt.wearTint(ht.id) : Rt.buy(ht.id)
          },
          children: ht.owned ? At("skyblockGame:lampLightWear") : ht.cost
        })]
      })
    }

    function JA(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(oL, pt.getSnapshot()),
        {
          t: Lt
        } = (0, TR.A)(),
        Rt = ht.shop;
      return (0, rR.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, rR.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, rR.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: ht.balance
          }), (0, rR.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": ht.releasing,
            className: AR()("SkyblockLampLightSwitch", ht.releasing && "On"),
            disabled: ht.releasing ? "ready" !== ht.status : !ht.canCommand,
            onClick: () => {
              pt.setRelease(!ht.releasing)
            },
            children: [(0, rR.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, rR.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Lt("skyblockGame:lampLightRelease")]
          }), (0, rR.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Lt("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== ht.notice && (0, rR.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: ht.notice
        }), null !== Rt && (0, rR.jsxs)(rR.Fragment, {
          children: [(0, rR.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, rR.jsx)("h3", {
              children: Lt("skyblockGame:lampLightCharms")
            }), (0, rR.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Rt.oddsFor
            }), (0, rR.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((tt => (0, rR.jsx)("button", {
                type: "button",
                "aria-pressed": ht.situation === tt,
                className: AR()("SkyblockLampLightSituation", ht.situation === tt && "Selected"),
                onClick: () => {
                  pt.setSituation(tt)
                },
                children: Lt("open" === tt ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, tt)))
            })]
          }), !Rt.heldRod && (0, rR.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Lt("skyblockGame:lampLightHoldRod")
          }), (0, rR.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Rt.charms.map((tt => (0, rR.jsx)(EA, {
              charm: tt,
              view: ht,
              controller: pt
            }, tt.id)))
          }), (0, rR.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, rR.jsx)("h3", {
              children: Lt("skyblockGame:lampLightTints")
            })
          }), (0, rR.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, rR.jsxs)("li", {
              className: AR()("SkyblockLampLightTint", "Islands", Rt.wearingIslandColours && "Wearing"),
              children: [(0, rR.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, rR.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Lt("skyblockGame:lampLightIslandColours")
              }), Rt.wearingIslandColours ? (0, rR.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Lt("skyblockGame:lampLightWearing")
              }) : (0, rR.jsx)(BR.e, {
                disabled: !ht.canCommand,
                ariaLabel: Lt("skyblockGame:lampLightWearLabel", {
                  tint: Lt("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  pt.wearTint(null)
                },
                children: Lt("skyblockGame:lampLightWear")
              })]
            }), Rt.tints.map((tt => (0, rR.jsx)(SA, {
              tint: tt,
              view: ht,
              controller: pt
            }, tt.id)))]
          })]
        })]
      })
    }

    function tb(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(oL, pt.getSnapshot()),
        {
          t: Lt
        } = (0, TR.A)();
      return ht.releasing ? (0, rR.jsx)(UR.i, {
        children: (0, rR.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            pt.setRelease(!1)
          },
          children: [(0, rR.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, rR.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Lt("skyblockGame:lampLightReleasing"), " \xb7 ", ht.balance]
          }), (0, rR.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Lt("skyblockGame:lampLightKeepCatches")
          }), null !== ht.gained && (0, rR.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: ht.gained.text
          }, ht.gained.count)]
        })
      }) : null
    }

    function pb(tt) {
      let {
        island: pt,
        view: ht,
        aim: Lt
      } = tt;
      const {
        t: Rt
      } = (0, TR.A)(), At = pt.featuredFish;
      return (0, rR.jsxs)("li", {
        className: AR()("SkyblockKeepersChairIsland", `Island-${pt.id}`, pt.favoured && "Aimed", !pt.relit && "Dark"),
        children: [(0, rR.jsx)("h3", {
          children: pt.name
        }), pt.relit && null !== At ? (0, rR.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, rR.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Rt("skyblockGame:keepersChairTideNotice")
          }), (0, rR.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, rR.jsx)(eR.e, {
              itemName: At.itemName,
              amount: 0
            })
          }), (0, rR.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: At.displayName
          })]
        }) : (0, rR.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, rR.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Rt("skyblockGame:keepersChairDark")
          })
        }), pt.relit && (pt.favoured ? (0, rR.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Rt("skyblockGame:keepersChairAimed")
        }) : (0, rR.jsx)(BR.e, {
          className: "SkyblockKeepersChairAim",
          disabled: !ht.canAim,
          ariaLabel: Rt("skyblockGame:keepersChairAimLabel", {
            island: pt.name
          }),
          onClick: () => {
            Lt(pt.id)
          },
          children: Rt("skyblockGame:keepersChairAim")
        }))]
      }, pt.favoured ? ht.aimedCount : 0)
    }

    function hb(tt) {
      let {
        controller: pt,
        lampLight: ht
      } = tt;
      const Lt = (0, OR.i)(mL, pt.getSnapshot()),
        Rt = (0, OR.i)(oL, ht.getSnapshot()),
        [At, bt] = (0, Dt.useState)("lamp"),
        {
          t: Ut
        } = (0, TR.A)(),
        Gt = MR();
      if (!Lt.enabled) return null;
      const et = "light" === At && Rt.enabled;
      return (0, rR.jsx)(YR.b, {
        show: Lt.open,
        close: pt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, rR.jsxs)("section", {
          className: AR()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", et && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: Gt,
          onKeyDown: DR,
          children: [(0, rR.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: Ut("skyblockGame:keepersChairTitle")
              }), (0, rR.jsx)("p", {
                children: Ut(et ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, rR.jsx)(BR.k, {
              padIgnore: !0,
              ariaLabel: Ut("skyblockGame:keepersChairClose"),
              onClick: pt.dismiss
            })]
          }), Rt.enabled && (0, rR.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((tt => (0, rR.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === tt === et,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === tt === et ? "true" : void 0,
              className: AR()("SkyblockKeepersChairTab", "light" === tt === et && "Selected"),
              onClick: () => {
                bt(tt)
              },
              children: [Ut("lamp" === tt ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === tt && (0, rR.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Rt.balance
              })]
            }, tt)))
          }), et ? (0, rR.jsx)(JA, {
            controller: ht
          }) : (0, rR.jsx)(Lb, {
            view: Lt,
            controller: pt
          })]
        })
      })
    }

    function Lb(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, TR.A)();
      return (0, rR.jsxs)(rR.Fragment, {
        children: [(0, rR.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: pt.islands.map((tt => (0, rR.jsx)(pb, {
            island: tt,
            view: pt,
            aim: ht.aim
          }, tt.id)))
        }), null !== pt.almanac && (0, rR.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, rR.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Lt("skyblockGame:passageTitle")
          }), (0, rR.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, rR.jsx)(HA, {
              phase: pt.almanac.phase
            }), pt.almanac.phaseName]
          }), (0, rR.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, rR.jsx)(HA, {
              phase: pt.almanac.nextPhase
            }), pt.almanac.next]
          })]
        }), (0, rR.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, rR.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Lt("skyblockGame:keepersChairFavour")
          }), pt.aimed && (0, rR.jsx)(BR.S, {
            className: "SkyblockKeepersChairRest",
            disabled: !pt.canAim,
            onClick: () => {
              ht.aim(null)
            },
            children: Lt("skyblockGame:keepersChairRest")
          })]
        }), null !== pt.status && (0, rR.jsx)("p", {
          className: AR()("SkyblockKeepersChairStatus", "refused" === pt.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: pt.status.text
        })]
      })
    }

    function Rb(tt) {
      let {
        controller: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)(), Lt = (0, OR.i)(OL, pt.getSnapshot());
      if (!Lt.enabled) return null;
      const Rt = Lt.freshCount > 0 ? ht("skyblockGame:reachLogOpenNews", {
        count: Lt.freshCount
      }) : ht("skyblockGame:reachLogOpen");
      return (0, rR.jsx)(UR.i, {
        placement: "statBars",
        children: (0, rR.jsxs)("button", {
          type: "button",
          className: AR()("SkyblockReachLogButton", Lt.freshCount > 0 && "HasNews", Lt.pending && "Pending"),
          "aria-label": Rt,
          title: Rt,
          onClick: pt.ask,
          children: [Lt.news && (0, rR.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Lt.newsToken}`), (0, rR.jsx)("span", {
            className: AR()("SkyblockReachLogIcon", Lt.news && "Jump"),
            "aria-hidden": "true",
            children: (0, rR.jsx)(eR.e, {
              itemName: fL,
              amount: 0
            })
          }, `icon:${Lt.newsToken}`), Lt.freshCount > 0 && (0, rR.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Lt.freshCount
          })]
        })
      })
    }

    function Ab(tt) {
      let {
        gift: pt
      } = tt;
      return (0, rR.jsx)("li", {
        className: AR()("SkyblockRegularsGift", pt.given && "Given"),
        children: pt.text
      })
    }

    function bb(tt) {
      let {
        regular: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)();
      return (0, rR.jsxs)("li", {
        className: AR()("SkyblockRegularsCard", pt.tagged ? "Tagged" : "Untagged", pt.resting && "Resting"),
        children: [(0, rR.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, rR.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: pt.fishName,
            children: (0, rR.jsx)(eR.e, {
              itemName: pt.itemName,
              amount: 0
            })
          }), (0, rR.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, rR.jsx)("h3", {
              children: pt.name
            }), (0, rR.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: pt.fishName
            })]
          })]
        }), (0, rR.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: pt.line
        }), (0, rR.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, rR.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: pt.size
          }), pt.tagged && (0, rR.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: pt.resting ? ht("skyblockGame:regularsResting") : pt.meetings
          })]
        }), (0, rR.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: pt.chance
        }), (0, rR.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: pt.gifts.map((tt => (0, rR.jsx)(Ab, {
            gift: tt
          }, tt.text)))
        }), pt.history.length > 0 && (0, rR.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: pt.history.map(((tt, pt) => (0, rR.jsx)("li", {
            children: tt
          }, pt)))
        })]
      })
    }

    function Ub(tt) {
      let {
        controller: pt,
        island: ht
      } = tt;
      const {
        t: Lt
      } = (0, TR.A)(), Rt = (0, OR.i)(nL, pt.getSnapshot()), At = Rt.islands.find((tt => tt.id === ht));
      if (!Rt.enabled || void 0 === At) return null;
      const bt = Lt("skyblockGame:regularsOpen");
      return (0, rR.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": bt,
        title: bt,
        onClick: () => {
          pt.openIsland(ht)
        },
        children: [(0, rR.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Lt("skyblockGame:regularsTitle")
        }), At.regulars.map((tt => (0, rR.jsx)("span", {
          className: AR()("SkyblockRegularsStripIcon", tt.tagged && "Tagged"),
          title: tt.name,
          children: (0, rR.jsx)(eR.e, {
            itemName: tt.itemName,
            amount: 0
          })
        }, tt.id)))]
      })
    }

    function Gb(tt) {
      var pt;
      let {
        controller: ht
      } = tt;
      const Lt = (0, OR.i)(nL, ht.getSnapshot()),
        {
          t: Rt
        } = (0, TR.A)(),
        At = MR();
      if (!Lt.enabled) return null;
      const bt = null !== (pt = Lt.islands.find((tt => tt.id === Lt.selected))) && void 0 !== pt ? pt : null;
      return (0, rR.jsx)(YR.b, {
        show: Lt.open,
        close: ht.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: At,
          onKeyDown: DR,
          children: [(0, rR.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Rt("skyblockGame:regularsTitle")
              }), (0, rR.jsx)("p", {
                children: Rt("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, rR.jsx)(BR.k, {
              padIgnore: !0,
              onClick: ht.dismiss
            })]
          }), (0, rR.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Lt.islands.map((tt => {
              const pt = tt.id === Lt.selected;
              return (0, rR.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": pt,
                "data-pad-tab": !0,
                "data-pad-selected": pt ? "true" : void 0,
                className: AR()("SkyblockReachLogTab", `Island-${tt.id}`, pt && "Selected", tt.charm.given && "GoldPage"),
                onClick: () => {
                  ht.selectIsland(tt.id)
                },
                children: (0, rR.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: tt.name
                })
              }, tt.id)
            }))
          }), (0, rR.jsxs)("div", {
            className: AR()("SkyblockRegularsPage", null !== bt && `Island-${bt.id}`),
            role: "tabpanel",
            children: [(0, rR.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Rt("skyblockGame:regularsHow")
            }), null !== bt && (0, rR.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: bt.regulars.map((tt => (0, rR.jsx)(bb, {
                regular: tt
              }, tt.id)))
            })]
          }), null !== bt && (0, rR.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, rR.jsx)("span", {
              className: AR()("SkyblockRegularsCharm", bt.charm.given && "Given"),
              children: bt.charm.text
            })
          })]
        })
      })
    }
    const eb = [{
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
      kb = Array.from({
        length: 6
      }, ((tt, pt) => ({
        "--x": `${(88*(.618034*pt%1)).toFixed(1)}%`,
        "--y": `${(10+37*pt%70).toFixed(1)}%`,
        "--size": 7 + pt % 3 * 3 + "rem",
        "--drift-x": 3 * (pt % 3 - 1) + "rem",
        "--drift-y": 2 * (pt % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + pt % 4 * 3 + "s",
        "--delay": 2.5 * -pt + "s"
      }))),
      mb = Array.from({
        length: 14
      }, ((tt, pt) => ({
        "--left": `${(3+94*((.618034*pt+.3)%1)).toFixed(1)}%`,
        "--size": 4 + pt % 4 * 2 + "px",
        "--sway": pt % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*pt%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*pt%12).toFixed(2)}s`
      }))),
      Tb = (0, Dt.memo)((function(tt) {
        let {
          island: pt
        } = tt;
        return (0, rR.jsxs)("div", {
          className: AR()("SkyblockReachLogDepths", null !== pt && `Island-${pt}`),
          "aria-hidden": "true",
          children: [eb.map(((tt, pt) => (0, rR.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: tt
          }, `shaft${pt}`))), kb.map(((tt, pt) => (0, rR.jsx)("span", {
            className: AR()("SkyblockReachLogMote", pt % 2 === 1 && "Violet"),
            style: tt
          }, `mote${pt}`))), mb.map(((tt, pt) => (0, rR.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: tt
          }, `bubble${pt}`)))]
        })
      })),
      Ob = 100;

    function rb(tt) {
      let {
        view: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)();
      if (null === pt || 0 === pt.total) return null;
      const Lt = Ob * pt.aspect,
        Rt = ht("skyblockGame:hiddenWatersCount", {
          found: pt.found,
          total: pt.total
        });
      return (0, rR.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${ht("skyblockGame:hiddenWatersTitle")}: ${Rt}`,
        children: [(0, rR.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Lt}`,
          "aria-hidden": "true",
          children: [pt.islands.map(((tt, pt) => (0, rR.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (tt.left + tt.width / 2) * Ob,
            cy: (tt.top + tt.height / 2) * Lt,
            rx: tt.width / 2 * Ob,
            ry: tt.height / 2 * Lt
          }, pt))), pt.pins.map(((tt, pt) => (0, rR.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: tt.left * Ob,
            cy: tt.top * Lt,
            r: 13
          }, pt)))]
        }), (0, rR.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, rR.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: ht("skyblockGame:hiddenWatersTitle")
          }), (0, rR.jsx)("span", {
            className: pt.found === pt.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Rt
          })]
        })]
      })
    }

    function fb(tt) {
      let {
        view: pt,
        island: ht
      } = tt;
      const {
        t: Lt
      } = (0, TR.A)(), Rt = null === pt || void 0 === pt ? void 0 : pt.glimpses.get(ht);
      return void 0 === Rt || 0 === Rt.length ? null : (0, rR.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, rR.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Lt("skyblockGame:hiddenWatersGlimpsed")
        }), (0, rR.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Rt.map((tt => (0, rR.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, rR.jsx)(eR.e, {
              itemName: tt,
              amount: 0
            })
          }, tt)))
        })]
      })
    }
    const Kb = ["Bronze", "Silver", "Gold"],
      ib = [{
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
      qb = ib.slice(0, 2);

    function ob(tt) {
      return tt ? ib : qb
    }

    function Ib(tt) {
      let {
        fish: pt,
        letGoShown: ht
      } = tt;
      const {
        t: Lt
      } = (0, TR.A)();
      return (0, rR.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [Kb.map(((tt, ht) => {
          const Rt = ht < pt.marks;
          return (0, rR.jsx)("span", {
            className: AR()("SkyblockReachLogPip", tt, Rt && "Earned", Rt && pt.fresh && ht === pt.marks - 1 && "Newest"),
            title: Lt(rL[ht])
          }, tt)
        })), (0, rR.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), ob(ht).map(((tt, ht) => (0, rR.jsx)("span", {
          className: AR()("SkyblockReachLogRibbon", tt.className, !0 === pt.ribbons[ht] && "Earned"),
          title: Lt(tt.titleKey)
        }, tt.className)))]
      })
    }

    function Qb(tt) {
      let {
        letGoShown: pt,
        haloShown: ht
      } = tt;
      const {
        t: Lt
      } = (0, TR.A)();
      return (0, rR.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, rR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Lt("skyblockGame:reachLogMarks"),
          children: [(0, rR.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Lt("skyblockGame:reachLogLegendMarks")]
        }), ob(pt).map((tt => (0, rR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Lt(tt.titleKey),
          children: [(0, rR.jsx)("span", {
            className: AR()("SkyblockReachLogRibbon", tt.className, "Earned")
          }), Lt(tt.legendKey)]
        }, tt.className))), (0, rR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Lt("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, rR.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Lt("skyblockGame:reachLogLegendGlimmer")]
        }), ht && (0, rR.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Lt("skyblockGame:reachLogHaloTitle"),
          children: [(0, rR.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Lt("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function Yb(tt) {
      let {
        returner: pt
      } = tt;
      return (0, rR.jsxs)("div", {
        className: AR()("SkyblockReachLogReturner", pt.back && "Back"),
        children: [(0, rR.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, rR.jsx)(eR.e, {
            itemName: pt.itemName,
            amount: 0
          })
        }), (0, rR.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: pt.line
        })]
      })
    }

    function Bb(tt) {
      let {
        fish: pt,
        letGoShown: ht
      } = tt;
      const {
        t: Lt
      } = (0, TR.A)();
      return (0, rR.jsxs)("li", {
        className: AR()("SkyblockReachLogCard", pt.caught ? "Caught" : "Unknown", pt.marks >= 3 && "GoldCard", pt.fresh && "Fresh", pt.visitor && "Visitor"),
        children: [pt.visitor && (0, rR.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Lt("skyblockGame:reachLogVisitor")
        }), pt.fresh && Array.from({
          length: 4
        }, ((tt, pt) => (0, rR.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, pt))), (0, rR.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [pt.halo && (0, rR.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Lt("skyblockGame:reachLogHaloTitle")
          }), (0, rR.jsx)(eR.e, {
            itemName: pt.itemName,
            amount: 0
          }), pt.glimmer && (0, rR.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Lt("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, rR.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: pt.name
        }), (0, rR.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: pt.chance
        }), (0, rR.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: pt.best
        }), (0, rR.jsx)(Ib, {
          fish: pt,
          letGoShown: ht
        })]
      })
    }

    function Db(tt) {
      let {
        page: pt,
        letGoShown: ht,
        hiddenWaters: Lt
      } = tt;
      const {
        t: Rt
      } = (0, TR.A)();
      return pt.awake ? (0, rR.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: pt.fish.map((tt => (0, rR.jsx)(Bb, {
          fish: tt,
          letGoShown: ht
        }, tt.itemName)))
      }) : (0, rR.jsxs)(rR.Fragment, {
        children: [(0, rR.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Rt("skyblockGame:reachLogAsleep")
        }), (0, rR.jsx)(fb, {
          view: Lt,
          island: pt.id
        })]
      })
    }

    function Mb(tt) {
      var pt, ht;
      let {
        controller: Lt,
        regulars: Rt,
        hiddenWaters: At
      } = tt;
      const bt = (0, OR.i)(OL, Lt.getSnapshot()),
        Ut = function(tt) {
          return (0, OR.i)(wL, tt.getSnapshot())
        }(At),
        Gt = (0, OR.i)(nL, Rt.getSnapshot()),
        {
          t: et
        } = (0, TR.A)(),
        kt = MR();
      if (!bt.enabled) return null;
      const mt = null !== (pt = bt.pages.find((tt => tt.id === bt.selected))) && void 0 !== pt ? pt : null;
      return (0, rR.jsx)(YR.b, {
        show: bt.open,
        close: Lt.dismiss,
        togglePointerLock: !1,
        className: AR()("SkyblockSkillsOverlay", Gt.open && "SkyblockReachLogUnderLedger"),
        children: (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: kt,
          onKeyDown: DR,
          children: [(0, rR.jsx)(Tb, {
            island: null !== (ht = null === mt || void 0 === mt ? void 0 : mt.id) && void 0 !== ht ? ht : null
          }), (0, rR.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: et("skyblockGame:reachLogTitle")
              }), (0, rR.jsx)("p", {
                children: et("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, rR.jsx)(rb, {
              view: Ut
            }), (0, rR.jsx)(BR.k, {
              padIgnore: !0,
              onClick: Lt.dismiss
            })]
          }), (0, rR.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: bt.pages.map((tt => {
              const pt = tt.id === bt.selected,
                ht = tt.fish.some((tt => tt.fresh));
              return (0, rR.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": pt,
                "data-pad-tab": !0,
                "data-pad-selected": pt ? "true" : void 0,
                className: AR()("SkyblockReachLogTab", `Island-${tt.id}`, pt && "Selected", !tt.awake && "Asleep", tt.gold && "GoldPage", ht && "HasNews"),
                onClick: () => {
                  Lt.selectPage(tt.id)
                },
                children: [(0, rR.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: tt.name
                }), tt.awake && (0, rR.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: et("skyblockGame:reachLogCaughtCount", {
                    caught: tt.caught,
                    total: tt.total
                  })
                })]
              }, tt.id)
            }))
          }), (0, rR.jsxs)("div", {
            className: AR()("SkyblockReachLogPage", null !== mt && `Island-${mt.id}`),
            role: "tabpanel",
            children: [null !== mt && (0, rR.jsx)(Db, {
              page: mt,
              letGoShown: bt.letGoShown,
              hiddenWaters: Ut
            }), !0 === (null === mt || void 0 === mt ? void 0 : mt.awake) && null !== mt.returner && (0, rR.jsx)(Yb, {
              returner: mt.returner
            }), !0 === (null === mt || void 0 === mt ? void 0 : mt.awake) && (0, rR.jsx)(Ub, {
              controller: Rt,
              island: mt.id
            })]
          }), (0, rR.jsx)("footer", {
            className: AR()("SkyblockReachLogFooter", null !== mt && `Island-${mt.id}`, !0 === (null === mt || void 0 === mt ? void 0 : mt.gold) && "GoldPage"),
            children: !0 === (null === mt || void 0 === mt ? void 0 : mt.gold) ? (0, rR.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: et("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, rR.jsxs)(rR.Fragment, {
              children: [(0, rR.jsx)(Qb, {
                letGoShown: bt.letGoShown,
                haloShown: !0 === (null === mt || void 0 === mt ? void 0 : mt.fish.some((tt => tt.halo)))
              }), (0, rR.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: et("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var Cb = ht(7179);

    function jb(tt) {
      let {
        conversation: pt,
        completedLabel: ht
      } = tt;
      return (0, rR.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, rR.jsxs)("header", {
          children: [(0, rR.jsx)("h3", {
            children: pt.questName
          }), pt.completed && (0, rR.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: ht
          })]
        }), pt.lines.map((tt => (0, rR.jsx)(Cb.e, {
          display: tt.display
        }, tt.key)))]
      })
    }

    function lb(tt) {
      let {
        controller: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)(), Lt = (0, OR.i)(HL, pt.getSnapshot()), Rt = MR();
      if (!Lt.enabled) return null;
      const At = !Lt.loading && 0 === Lt.conversations.length;
      return (0, rR.jsx)(YR.b, {
        show: Lt.open,
        close: pt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Rt,
          onKeyDown: DR,
          children: [(0, rR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: ht("skyblockDialogue:title")
              }), (0, rR.jsx)("p", {
                children: ht("skyblockDialogue:intro")
              })]
            }), (0, rR.jsx)(BR.k, {
              padIgnore: !0,
              onClick: pt.dismiss
            })]
          }), (0, rR.jsxs)("div", {
            className: AR()("SkyblockDialogueBody", {
              SingleColumn: null !== Lt.questFocus || 0 === Lt.characters.length
            }),
            children: [null === Lt.questFocus && Lt.characters.length > 0 && (0, rR.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Lt.characters.map((tt => (0, rR.jsx)(BR.e, {
                className: AR()("SkyblockDialogueCharacter", {
                  Selected: tt.selected
                }),
                onClick: () => {
                  pt.selectCharacter(tt.id)
                },
                children: (0, rR.jsx)(kR.c, {
                  text: tt.styling
                })
              }, tt.id)))
            }), (0, rR.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Lt.questFocus && (0, rR.jsx)(BR.e, {
                className: "SkyblockDialogueBack",
                onClick: pt.showCharacters,
                children: ht("skyblockDialogue:allCharacters")
              }), Lt.loading && (0, rR.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: ht("skyblockDialogue:loading")
              }), At && (0, rR.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: ht(null === Lt.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Lt.conversations.map((tt => (0, rR.jsx)(jb, {
                conversation: tt,
                completedLabel: Lt.completedLabel
              }, tt.questId)))]
            })]
          })]
        })
      })
    }

    function Xb(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(EL, pt.getSnapshot()),
        {
          t: Lt
        } = (0, TR.A)(),
        Rt = MR();
      return ht.enabled ? (0, rR.jsx)(YR.b, {
        show: ht.open,
        close: pt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Rt,
          onKeyDown: DR,
          children: [(0, rR.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Lt("skyblockGame:autographBook")
              }), (0, rR.jsx)("p", {
                children: Lt("skyblockGame:autographBookIntro")
              })]
            }), (0, rR.jsx)(BR.k, {
              padIgnore: !0,
              onClick: pt.dismiss
            })]
          }), (0, rR.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, rR.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, rR.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, rR.jsx)("strong", {
                  children: ht.total
                }), (0, rR.jsx)("span", {
                  children: Lt("skyblockGame:autographTotal")
                })]
              }), (0, rR.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, rR.jsx)("strong", {
                  children: ht.rankTotal
                }), (0, rR.jsx)("span", {
                  children: Lt("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === ht.entries.length ? (0, rR.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Lt("skyblockGame:autographBookEmpty")
            }) : (0, rR.jsx)("ul", {
              className: "SkyblockAutographList",
              children: ht.entries.map((tt => (0, rR.jsxs)("li", {
                className: AR()("SkyblockAutograph", {
                  Ranked: null !== tt.rank
                }),
                style: null === tt.rank ? void 0 : {
                  color: tt.rank.colour
                },
                children: [null !== tt.rank && (0, rR.jsx)(xR.e, {
                  className: "SkyblockAutographRankIcon",
                  name: tt.rank.icon,
                  kit: (0, xR.f)(tt.rank.icon)
                }), (0, rR.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, rR.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: tt.name
                  }), (0, rR.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== tt.rank && (0, rR.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: tt.rank.label
                    }), (0, rR.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: tt.signedOn
                    })]
                  })]
                })]
              }, tt.key)))
            })]
          })]
        })
      }) : null
    }
    const sb = (0, Dt.memo)((function(tt) {
        let {
          controller: pt
        } = tt;
        return (0, rR.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: pt.display.mountWaypoint,
          children: [(0, rR.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, rR.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, rR.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, rR.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, rR.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, rR.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      db = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function Wb(tt) {
      return "next" === tt.phase ? "\u2192" : db[tt.kind]
    }
    const ub = (0, Dt.memo)((function(tt) {
      let {
        controller: pt,
        display: ht
      } = tt;
      const Lt = (0, OR.i)(ap, pt.getNotificationSnapshot()),
        [Rt, At] = (0, Dt.useState)(!1);
      return (0, OR.e)("qteStateUpdated", (tt => {
        At(tt.isActive)
      })), (0, rR.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Rt ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Lt && (0, rR.jsxs)("div", {
          className: `SkyblockQuestNotification ${Lt.kind} ${Lt.phase}`,
          style: {
            "--quest-notification-duration": `${Lt.durationMs}ms`,
            ...Lt.accent && {
              "--quest-notification-accent": Lt.accent
            }
          },
          children: [(0, rR.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Lt.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, rR.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: Wb(Lt)
            }), Lt.iconItem && (0, rR.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, rR.jsx)(eR.e, {
                itemName: Lt.iconItem,
                amount: 0
              })
            })]
          }), (0, rR.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, rR.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Lt.title
            }), (0, rR.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, rR.jsx)(FR.b, {
                text: Lt.name
              })
            }), Lt.description && (0, rR.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, rR.jsx)(FR.b, {
                text: Lt.description
              })
            }), Lt.reward && (0, rR.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, rR.jsx)(FR.b, {
                text: Lt.reward
              })
            })]
          })]
        }, Lt.token), (null === Lt || void 0 === Lt ? void 0 : Lt.waypointNameKey) && (0, rR.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Lt.waypointNameKey,
          "data-notification-token": Lt.token,
          ref: ht.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Lt.token}`)]
      })
    }));

    function Pb(tt) {
      const pt = parseInt(tt.replace("#", ""), 16);
      return `${pt>>16&255}, ${pt>>8&255}, ${255&pt}`
    }
    const gb = (0, Dt.memo)((function(tt) {
      let {
        controller: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)(), Lt = (0, OR.i)(Yh, pt.getSnapshot());
      if (!Lt) return null;
      const Rt = "arrival" === Lt.phase;
      return (0, rR.jsxs)("div", {
        className: AR()("SkyblockPortalTransit", {
          Departure: !Rt,
          Arrival: Rt
        }),
        style: {
          "--portal-rgb": Pb(Lt.colour),
          "--portal-duration": `${Lt.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, rR.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, rR.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            pt.finishArrival(Lt.token)
          }
        }), (0, rR.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, rR.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Rt && (0, rR.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: ht("skyblockGame:portalTransitHeading")
          }), (0, rR.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: ht(Lt.zoneNameKey)
          })]
        })]
      }, Lt.token)
    }));

    function Fb() {
      const tt = document.querySelector(".SkyblockHudCoins"),
        pt = null === tt || void 0 === tt ? void 0 : tt.getBoundingClientRect();
      return pt && pt.width > 0 ? {
        x: pt.left + Math.min(pt.width, 24) / 2,
        y: pt.top + pt.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function nb(tt) {
      return {
        x: tt.left + tt.width / 2,
        y: tt.top + tt.height / 2
      }
    }

    function vb() {
      var tt;
      const pt = null === (tt = document.querySelector(".HotBar")) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
      return pt && pt.width > 0 ? nb(pt) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function Zb(tt) {
      let {
        items: pt,
        origins: ht,
        target: Lt
      } = tt;
      return (0, rR.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: pt.map(((tt, pt) => {
          const Rt = ht[pt];
          return (0, rR.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Rt.x}px`,
              top: `${Rt.y}px`,
              "--item-dx": Lt.x - Rt.x + "px",
              "--item-dy": Lt.y - Rt.y + "px",
              "--item-delay": 2e3 + 160 * pt + "ms",
              "--item-flight": "700ms"
            },
            children: (0, rR.jsx)(eR.e, {
              itemName: tt.dailyRewardItemName,
              amount: 0
            })
          }, tt.dailyRewardItemName)
        }))
      })
    }

    function yb(tt, pt) {
      const ht = -Math.PI / 2 + 1.25 * (tt / (pt - 1) * 2 - 1),
        Lt = 70 + tt % 3 * 22;
      return {
        x: Math.cos(ht) * Lt,
        y: Math.sin(ht) * Lt * .7
      }
    }

    function Nb(tt) {
      let {
        origin: pt,
        target: ht,
        count: Lt
      } = tt;
      const Rt = [];
      for (let At = 0; At < Lt; At++) {
        const tt = yb(At, Lt);
        Rt.push((0, rR.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${pt.x}px`,
            top: `${pt.y}px`,
            "--coin-bx": `${tt.x}px`,
            "--coin-by": `${tt.y}px`,
            "--coin-dx": ht.x - pt.x + "px",
            "--coin-dy": ht.y - pt.y + "px",
            "--coin-delay": `${lh(At,Lt)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, rR.jsx)(eR.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, At))
      }
      return (0, rR.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Rt
      })
    }

    function wb(tt) {
      let {
        day: pt
      } = tt;
      const ht = Mt[pt - 1];
      return (0, rR.jsxs)(rR.Fragment, {
        children: [(0, rR.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, rR.jsx)(eR.e, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, mR.e)(ht.dailyRewardCoins)]
        }), ht.dailyRewardItems.map((tt => (0, rR.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, rR.jsx)(eR.e, {
            itemName: tt.dailyRewardItemName,
            amount: 0
          }), "\xd7", tt.dailyRewardItemAmount]
        }, tt.dailyRewardItemName)))]
      })
    }

    function xb(tt) {
      let {
        day: pt
      } = tt;
      const ht = jt(pt);
      return (0, rR.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: Mt.map(((tt, Lt) => {
          const Rt = Lt + 1;
          return (0, rR.jsxs)("li", {
            className: AR()("SkyblockDailyRewardTile", {
              Claimed: Rt < pt && Rt !== ht,
              Today: Rt === pt,
              Tomorrow: Rt === ht,
              Jackpot: Rt === Ct
            }),
            children: [(0, rR.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Rt
            }), (0, rR.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, rR.jsx)(eR.e, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, mR.e)(tt.dailyRewardCoins)]
            }), tt.dailyRewardItems.map((tt => (0, rR.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, rR.jsx)(eR.e, {
                itemName: tt.dailyRewardItemName,
                amount: 0
              }), "\xd7", tt.dailyRewardItemAmount]
            }, tt.dailyRewardItemName)))]
          }, Rt)
        }))
      })
    }

    function Hb(tt) {
      let {
        view: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)(), Lt = (0, Dt.useRef)(null), Rt = (0, Dt.useRef)(null), [At, bt] = (0, Dt.useState)(null);
      (0, Dt.useLayoutEffect)((() => {
        var tt;
        const pt = null === (tt = Lt.current) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
        if (pt) {
          var ht, At;
          const tt = Array.from(null !== (ht = null === (At = Rt.current) || void 0 === At ? void 0 : At.children) && void 0 !== ht ? ht : [], (tt => nb(tt.getBoundingClientRect())));
          bt({
            origin: nb(pt),
            target: Fb(),
            itemOrigins: tt,
            itemTarget: vb()
          })
        }
      }), []);
      const Ut = jt(pt.day),
        Gt = function(tt, pt) {
          const [ht, Lt] = (0, Dt.useState)((() => (0, Pp.c)() ? tt : 0));
          return (0, Dt.useEffect)((() => {
            if ((0, Pp.c)()) return;
            const ht = performance.now();
            let Rt = 0;
            const At = bt => {
              const Ut = Math.min(Math.max((bt - ht) / pt, 0), 1);
              Lt(Math.round(tt * (1 - (1 - Ut) ** 3))), Ut < 1 && (Rt = requestAnimationFrame(At))
            };
            return Rt = requestAnimationFrame(At), () => {
              cancelAnimationFrame(Rt)
            }
          }), [tt, pt]), ht
        }(pt.coins, 450);
      return (0, rR.jsxs)("div", {
        className: AR()("SkyblockDailyReward", {
          Jackpot: pt.day === Ct
        }),
        style: {
          "--daily-duration": `${pt.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, rR.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, rR.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, rR.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, rR.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: ht("skyblockGame:dailyRewardTitle")
            }), (0, rR.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: ht("skyblockGame:dailyRewardDay", {
                day: String(pt.day)
              })
            })]
          }), (0, rR.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Lt,
            children: [(0, rR.jsx)(eR.e, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, rR.jsxs)("span", {
              children: ["+", (0, mR.e)(Gt)]
            })]
          }), pt.items.length > 0 && (0, rR.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Rt,
            children: pt.items.map((tt => (0, rR.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, rR.jsx)(eR.e, {
                itemName: tt.dailyRewardItemName,
                amount: 0
              }), "\xd7", tt.dailyRewardItemAmount]
            }, tt.dailyRewardItemName)))
          }), (0, rR.jsx)(xb, {
            day: pt.day
          }), (0, rR.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [ht("skyblockGame:dailyRewardComeBack"), (0, rR.jsx)(wb, {
              day: Ut
            })]
          })]
        }), null !== At && (0, rR.jsx)(Nb, {
          origin: At.origin,
          target: At.target,
          count: pt.flyingCoins
        }), null !== At && At.itemOrigins.length === pt.items.length && (0, rR.jsx)(Zb, {
          items: pt.items,
          origins: At.itemOrigins,
          target: At.itemTarget
        })]
      })
    }
    const Vb = (0, Dt.memo)((function(tt) {
        let {
          controller: pt
        } = tt;
        const ht = (0, OR.i)(Mh, pt.getSnapshot());
        return ht ? (0, rR.jsx)(Hb, {
          view: ht
        }, ht.token) : null
      })),
      cb = "Gold Coin";

    function zb(tt) {
      return 650 + 220 * tt
    }

    function ab(tt) {
      return {
        "--letter-delay": `${zb(tt)}ms`,
        "--letter-land": `${zb(tt)+300}ms`
      }
    }

    function Eb(tt) {
      let {
        letterCount: pt
      } = tt;
      return (0, rR.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, rR.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, rR.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, rR.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: pt
        }, ((tt, pt) => (0, rR.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: ab(pt),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, pt)))]
      })
    }

    function Sb(tt) {
      var pt, ht, Lt;
      let {
        letter: Rt,
        index: At
      } = tt;
      const {
        t: bt
      } = (0, TR.A)(), Ut = null !== (pt = null === (ht = Rt.items[0]) || void 0 === ht ? void 0 : ht.itemName) && void 0 !== pt ? pt : cb;
      return (0, rR.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: ab(At),
        children: [(0, rR.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, rR.jsx)(eR.e, {
            itemName: Ut,
            amount: 0
          })
        }), (0, rR.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: bt(Rt.reasonKey, null !== (Lt = Rt.reasonParams) && void 0 !== Lt ? Lt : void 0)
        }), (0, rR.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Rt.coins > 0 && (0, rR.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, rR.jsx)(eR.e, {
              itemName: cb,
              amount: 0
            }), "+", (0, mR.e)(Rt.coins)]
          }), Rt.items.map(((tt, pt) => (0, rR.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, rR.jsx)(eR.e, {
              itemName: tt.itemName,
              amount: 0
            }), tt.label, " \xd7", tt.amount]
          }, pt)))]
        })]
      })
    }

    function Jb(tt) {
      let {
        view: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)();
      return (0, rR.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${pt.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${zb(pt.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, rR.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, rR.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, rR.jsx)(Eb, {
              letterCount: pt.letters.length
            }), (0, rR.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: ht("skyblockGame:mailboxTitle")
            })]
          }), (0, rR.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: pt.letters.map(((tt, pt) => (0, rR.jsx)(Sb, {
              letter: tt,
              index: pt
            }, pt)))
          }), pt.more > 0 && (0, rR.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: ht("skyblockGame:mailboxMore", {
              count: String(pt.more)
            })
          })]
        })
      })
    }
    const tU = (0, Dt.memo)((function(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(sh, pt.getSnapshot());
      return ht ? (0, rR.jsx)(Jb, {
        view: ht
      }, ht.token) : null
    }));

    function pU(tt) {
      let {
        controller: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)(), Lt = (0, OR.i)(QL, pt.getSnapshot());
      if (null === Lt) return null;
      const Rt = Lt.fullSet ? "empty" === Lt.fuelState ? {
        text: ht("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: ht("skyblockGame:magmawardHudFullSet", {
          worn: String(Lt.wornCount)
        }),
        tone: "partial"
      };
      return (0, rR.jsx)(UR.i, {
        placement: "statBars",
        children: (0, rR.jsxs)("div", {
          className: AR()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Lt.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Lt.fullSet,
            "SkyblockMagmawardHud-armed": Lt.fullSet && "empty" !== Lt.fuelState
          }),
          children: [null !== Lt.flare && (0, rR.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Lt.flare}`
          }, `flare:${Lt.flareToken}`), (0, rR.jsx)("div", {
            className: AR()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Lt.setLit
            }),
            children: Lt.pieces.map(((tt, pt) => (0, rR.jsx)("div", {
              className: AR()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: tt.worn,
                SkyblockMagmawardPieceJustWorn: tt.justWorn
              }),
              children: (0, rR.jsx)(eR.e, {
                itemName: tt.itemName,
                amount: 0
              })
            }, `${pt}:${tt.wornToken}`)))
          }, `pieces:${Lt.setLitToken}`), (0, rR.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, rR.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, rR.jsxs)("div", {
              className: AR()("SkyblockMagmawardFuelCounter", Lt.pulse && `SkyblockMagmawardFuelCounter-${Lt.pulse}`),
              children: [(0, rR.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, rR.jsx)(eR.e, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, rR.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Lt.fuel
              })]
            }, `counter:${Lt.pulseToken}`), "burn" === Lt.pulse && (0, rR.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Lt.pulseToken}`)]
          }), Rt && (0, rR.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Rt.tone} SmallTextBold`,
            children: Rt.text
          })]
        })
      })
    }

    function hU(tt) {
      let {
        controller: pt
      } = tt;
      const {
        t: ht,
        selectedLanguage: Lt
      } = (0, TR.A)(), Rt = (0, OR.i)(BL, pt.getSnapshot());
      return null === Rt ? null : (0, rR.jsx)(UR.i, {
        placement: "statBars",
        children: (0, rR.jsxs)("div", {
          className: AR()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Rt.inRange
          }),
          style: {
            "--glowtide-colour": Rt.colour
          },
          "aria-label": ht("skyblockGame:glowtideChipLabel"),
          children: [(0, rR.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Rt.inRange ? (0, rR.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: ht("skyblockGame:glowtideChipInRange")
          }, `call:${Rt.inRangeToken}`) : (0, rR.jsxs)(rR.Fragment, {
            children: [(0, rR.jsx)("div", {
              ref: pt.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, rR.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: ht("skyblockGame:waypointDistance", {
                LO: Qt(Rt.LO, Lt.code)
              })
            })]
          })]
        })
      })
    }

    function LU(tt) {
      let {
        controller: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)(), Lt = (0, OR.i)(ML, pt.getSnapshot());
      return null === Lt ? null : (0, rR.jsx)(UR.i, {
        placement: "statBars",
        children: (0, rR.jsxs)("div", {
          className: AR()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Lt.full
          }),
          "aria-label": ht("skyblockGame:glowMeterLabel", {
            fill: String(Lt.fill),
            capacity: String(Lt.capacity)
          }),
          children: [Lt.burst && (0, rR.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Lt.burstToken}`), (0, rR.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, rR.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Lt.ratio})`
              }
            }), Lt.gained && (0, rR.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Lt.gainToken}`), Lt.full && Array.from({
              length: 5
            }, ((tt, pt) => (0, rR.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, pt)))]
          }), Lt.full && Lt.rares.map((tt => (0, rR.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, rR.jsx)(eR.e, {
              itemName: tt,
              amount: 0
            })
          }, tt))), Lt.ready && (0, rR.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, rR.jsx)("span", {
              children: ht("skyblockGame:glowMeterReady")
            })
          }, `ready:${Lt.fullToken}`)]
        })
      })
    }

    function RU(tt) {
      let {
        controller: pt
      } = tt;
      const {
        t: ht
      } = (0, TR.A)(), Lt = (0, OR.i)(jL, pt.getSnapshot());
      if (null === Lt) return null;
      const Rt = "waiting" === Lt.phase,
        At = {
          animationDuration: `${Lt.waitMs}ms`,
          animationDelay: -Lt.elapsedMs + "ms"
        },
        bt = Rt ? void 0 : {
          animationDuration: `${Lt.waitMs}ms`
        };
      return (0, rR.jsxs)("div", {
        className: Rt ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Rt && (0, rR.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((tt, pt) => (0, rR.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, pt))), (0, rR.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: At
          }), (0, rR.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, rR.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, rR.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: At
            })]
          }), (0, rR.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, rR.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: bt,
          children: ht(Lt.line)
        }, Lt.lineIndex)]
      }, Lt.token)
    }

    function AU(tt) {
      let {
        chart: pt,
        showHere: ht,
        className: Lt
      } = tt;
      return (0, rR.jsx)("div", {
        className: AR()("SkyblockTideChartGrid", Lt, null !== pt.pictureName && "Complete"),
        "aria-hidden": "true",
        children: pt.cells.map(((tt, Lt) => {
          const Rt = 0 !== (pt.pulseCells & 1 << Lt),
            At = pt.castCell === Lt;
          return (0, rR.jsx)("span", {
            className: AR()("SkyblockTideChartCell", `Cell-${tt}`, Rt && "Pulse", At && "Cast", ht && pt.hereCell === Lt && "Here")
          }, `${Lt}:${Rt?`p${pt.pulseToken}`:""}:${At?`c${pt.castToken}`:""}`)
        }))
      })
    }

    function bU(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(XL, pt.getSnapshot()),
        {
          t: Lt
        } = (0, TR.A)(),
        Rt = ht.chip;
      if (!ht.enabled || null === Rt) return null;
      const At = Lt("skyblockGame:tideChartsChipLabel", {
        island: Rt.islandName,
        lit: String(Rt.lit),
        ink: String(Rt.ink)
      });
      return (0, rR.jsx)(UR.i, {
        placement: "statBars",
        children: (0, rR.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: AR()("SkyblockTideChartsChip", ht.open && "Open", null !== Rt.pictureName && "Complete"),
          "aria-label": At,
          title: At,
          onMouseDown: tt => {
            tt.preventDefault()
          },
          onClick: pt.toggle,
          children: [(0, rR.jsx)(AU, {
            chart: Rt,
            showHere: !1,
            className: "Mini"
          }), (0, rR.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Rt.lit, "/", Rt.ink]
          })]
        })
      })
    }

    function UU(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, OR.i)(XL, pt.getSnapshot()),
        {
          t: Lt
        } = (0, TR.A)(),
        Rt = MR(),
        At = ht.card;
      return ht.enabled && null !== At ? (0, rR.jsx)(YR.b, {
        show: ht.open,
        close: pt.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, rR.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Rt,
          onKeyDown: DR,
          children: [(0, rR.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, rR.jsxs)("div", {
              children: [(0, rR.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Lt("skyblockGame:tideChartsTitle")
              }), (0, rR.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Lt("skyblockGame:tideChartsIntro")
              })]
            }), (0, rR.jsx)(BR.k, {
              padIgnore: !0,
              ariaLabel: Lt("skyblockGame:tideChartsClose"),
              onClick: pt.dismiss
            })]
          }), ht.tabs.length > 1 && (0, rR.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Lt("skyblockGame:tideChartsIslands"),
            children: ht.tabs.map((tt => (0, rR.jsx)("button", {
              type: "button",
              className: AR()("SkyblockTideChartsTab", tt.selected && "Selected"),
              "aria-pressed": tt.selected,
              onClick: () => {
                pt.BO(tt.island)
              },
              children: tt.name
            }, tt.island)))
          }), (0, rR.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, rR.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": At.gridLabel,
              children: (0, rR.jsx)(AU, {
                chart: At,
                showHere: !0,
                className: "Large"
              })
            }), (0, rR.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, rR.jsx)("h3", {
                children: At.islandName
              }), (0, rR.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: At.litText
              }), null === At.pictureName ? (0, rR.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Lt("skyblockGame:tideChartsPictureHidden")
              }) : (0, rR.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Lt("skyblockGame:tideChartsPictureRevealed", {
                  picture: At.pictureName
                })
              }, At.pictureName), (0, rR.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, rR.jsxs)("li", {
                  children: [(0, rR.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Lt("skyblockGame:tideChartsLegendLit")]
                }), (0, rR.jsxs)("li", {
                  children: [(0, rR.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Lt("skyblockGame:tideChartsLegendClear")]
                }), null !== At.hereCell && (0, rR.jsxs)("li", {
                  children: [(0, rR.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Lt("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, rR.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, rR.jsx)("span", {
                  children: ht.turnsText
                }), (0, rR.jsx)("span", {
                  children: ht.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function GU(tt) {
      var pt;
      let {
        controller: ht
      } = tt;
      const {
        selectedLanguage: Lt
      } = (0, TR.A)(), Rt = Lt.code;
      (0, Dt.useEffect)((() => {
        ht.setTranslator(((tt, pt) => (0, TR.w)(Rt, tt, pt)), Rt, ((tt, pt) => (0, TR.r)(Rt, tt, pt)))
      }), [ht, Rt]);
      const At = (0, OR.i)(kt, ht.map.getSnapshot()),
        {
          openInGameMenuName: bt
        } = (0, bR.l)(["openInGameMenuName"]);
      return (0, rR.jsxs)(rR.Fragment, {
        children: [(0, rR.jsx)(ub, {
          controller: ht.quests,
          display: ht.navigation.display
        }), At.enabled && !bt && (0, rR.jsx)(uR, {
          controller: ht.navigation
        }), (0, rR.jsx)(fR, {
          controller: ht,
          minimap: At.enabled && (null === (pt = At.presentation) || void 0 === pt ? void 0 : pt.minimap) && (0, rR.jsx)(WR, {
            view: At.presentation.minimap,
            navigation: ht.navigation,
            controller: ht.map
          }),
          children: (0, rR.jsx)(wR, {
            controller: ht.quests,
            surface: "hud"
          })
        }), (0, rR.jsx)(sb, {
          controller: ht.navigation
        }), (0, rR.jsx)(gb, {
          controller: ht.portalTransit
        }), (0, rR.jsx)(Vb, {
          controller: ht.dailyReward
        }), (0, rR.jsx)(tU, {
          controller: ht.mailbox
        }), (0, rR.jsx)(pU, {
          controller: ht.magmaward
        }), (0, rR.jsx)(hU, {
          controller: ht.glowtide
        }), (0, rR.jsx)(VA, {
          controller: ht.passage
        }), (0, rR.jsx)(bU, {
          controller: ht.tideCharts
        }), (0, rR.jsx)(LU, {
          controller: ht.glowMeter
        }), (0, rR.jsx)(Rb, {
          controller: ht.reachLog
        }), (0, rR.jsx)(RU, {
          controller: ht.hushWait
        }), (0, rR.jsx)(tb, {
          controller: ht.lampLight
        }), (0, rR.jsx)(PR, {
          controller: ht.skills,
          surface: "hud"
        })]
      })
    }

    function eU(tt) {
      let {
        controller: pt
      } = tt;
      return (0, rR.jsxs)(rR.Fragment, {
        children: [(0, rR.jsx)(dR, {
          controller: pt.map,
          navigation: pt.navigation
        }), (0, rR.jsx)(PR, {
          controller: pt.skills,
          surface: "menu"
        }), (0, rR.jsx)(wR, {
          controller: pt.quests,
          surface: "menu"
        }), (0, rR.jsx)(BA, {
          controller: pt.dungeons
        }), (0, rR.jsx)(CA, {
          controller: pt.collections
        }), (0, rR.jsx)(XA, {
          controller: pt.questGraph
        }), (0, rR.jsx)(PA, {
          controller: pt.forge
        }), (0, rR.jsx)(xA, {
          controller: pt.smuggler
        }), (0, rR.jsx)(hb, {
          controller: pt.keepersChair,
          lampLight: pt.lampLight
        }), (0, rR.jsx)(Mb, {
          controller: pt.reachLog,
          regulars: pt.regulars,
          hiddenWaters: pt.hiddenWaters
        }), (0, rR.jsx)(Gb, {
          controller: pt.regulars
        }), (0, rR.jsx)(zA, {
          controller: pt.passage
        }), (0, rR.jsx)(UU, {
          controller: pt.tideCharts
        }), (0, rR.jsx)(lb, {
          controller: pt.dialogue
        }), (0, rR.jsx)(Xb, {
          controller: pt.autographs
        })]
      })
    }
    var kU = ht(40308);
    const mU = vh + Vh;

    function TU(tt, pt) {
      const ht = [{
        sound: "rpgKnifeSlice1",
        beat: vh,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: vh,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: vh,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: vh,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: vh,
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
        BO: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: mU + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        BO: !0,
        beat: mU + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: mU + 60,
        lead: 180,
        volume: .5 + .06 * tt,
        rate: .82 + .07 * tt
      }];
      return tt >= 4 && ht.push({
        sound: "exp_levelup",
        beat: mU + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), pt && ht.push({
        sound: "trumpetFlare",
        beat: mU + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), ht.push({
        sound: "harp_pling",
        beat: Zh,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), ht
    }
    class OU {
      constructor(tt) {
        this.deps = tt, this.pending = new Map, this.localHook = null
      }
      hookWaiting(tt, pt) {
        this.pending.delete(tt);
        const ht = this.deps.now();
        if (null === pt) {
          var Lt;
          if ((null === (Lt = this.localHook) || void 0 === Lt ? void 0 : Lt.hookId) === tt) {
            const tt = ht >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(tt)
          }
          return
        }
        const Rt = ht + pt;
        this.settle(tt, Rt) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(tt, {
          untilMs: ht + 1e3,
          biteAtMs: Rt
        }))
      }
      getLocalHook() {
        var tt, pt;
        return null !== (tt = null === (pt = this.localHook) || void 0 === pt ? void 0 : pt.hookId) && void 0 !== tt ? tt : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const tt = this.deps.now();
        for (const [pt, {
            untilMs: ht,
            biteAtMs: Lt
          }] of this.pending)(this.settle(pt, Lt) || tt > ht) && this.pending.delete(pt)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(tt, pt) {
        const ht = this.deps.getLineOwner(tt);
        if (null === ht) return !1;
        if (!this.deps.isLocalPlayer(ht)) return !0;
        if (this.localHook = {
            hookId: tt,
            biteAtMs: pt
          }, !this.deps.isHushWaiting()) {
          const [pt, ht] = this.deps.getHookPosition(tt);
          this.deps.onCastLanded(pt, ht)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var rU = ht(3658);
    const fU = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      KU = {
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
    class iU {
      constructor(tt) {
        this.deps = tt, this.tell = null
      }
      receiveTell(tt) {
        let {
          biteTellTier: pt
        } = tt;
        this.tell = {
          tier: pt,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(tt) {
        const pt = this.tell;
        if (this.tell = null, !tt) return;
        const ht = null !== pt && this.deps.now() - pt.atMs <= 3e3 ? pt.tier : 0;
        this.deps.vibrate(fU[ht])
      }
      burstAtHook() {
        const tt = this.tell,
          pt = this.deps.getLocalHookPosition();
        null === tt || tt.burst || null === pt || (tt.burst = !0, this.deps.playParticles(function(tt, pt) {
          let [ht, Lt, Rt] = pt;
          const {
            count: At,
            rise: bt,
            colour: Ut
          } = KU[tt], [Gt, et, kt] = Ut;
          return {
            texture: "glint",
            pos1: [ht - .3, Lt, Rt - .3],
            pos2: [ht + .3, Lt + .2, Rt + .3],
            dir1: [-.6, bt, -.6],
            dir2: [.6, 1.4 * bt, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: At,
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
              minColor: [Gt, et, kt, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [Gt, et, kt, 0],
              maxColor: [Gt, et, kt, 0]
            }],
            blendMode: rU.h.Add,
            hideDist: 48
          }
        }(tt.tier, pt)))
      }
    }
    var qU = ht(1460),
      oU = ht(2395),
      IU = ht(39),
      QU = ht(42929),
      YU = ht(864);
    const BU = YU.e.Di * YU.e.playerEyeToHeightRatio;
    class DU {
      constructor(tt) {
        this.host = tt, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      dm(tt) {
        this.lava = tt, this.nextUpdateAt = 0
      }
      Pm() {
        var tt;
        const pt = this.host.now();
        if (pt < this.nextUpdateAt) return;
        this.nextUpdateAt = pt + 250;
        const ht = this.host.playerPosition(),
          Lt = ht && this.findNearest([ht[0], ht[1] + BU, ht[2]]);
        if (!Lt || Lt.LO >= 40) return void this.stop();
        const Rt = .5 * Math.min(1, (40 - Lt.LO) / 8);
        this.loop ? this.loop.setRelativeVolume(Rt) : this.loop = this.host.play("lavaFlow", Rt, Lt.position, 40 + BU, 9, !0), null === (tt = this.loop) || void 0 === tt || tt.setPosition(Lt.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var tt;
        null === (tt = this.loop) || void 0 === tt || tt.stop(), this.loop = null
      }
      findNearest(tt) {
        let pt = -1,
          ht = 1 / 0;
        for (let Lt = 0; Lt < this.lava.length; Lt += 3) {
          const Rt = this.lava[Lt] - tt[0],
            At = this.lava[Lt + 1] - tt[1],
            bt = this.lava[Lt + 2] - tt[2],
            Ut = Rt * Rt + At * At + bt * bt;
          Ut < ht && (ht = Ut, pt = Lt)
        }
        return pt < 0 ? null : {
          position: [this.lava[pt], this.lava[pt + 1], this.lava[pt + 2]],
          LO: Math.sqrt(ht)
        }
      }
    }
    var MU = ht(2504),
      CU = ht(42935);
    const jU = {
      "Grey Portal": "Gray"
    };
    for (const PU of Tt.Tc) jU[`${PU} Portal`] = PU;
    const lU = Object.keys(jU),
      XU = Object.fromEntries(lU.map((tt => [tt, (0, Tt.V)(Tt.I[`${(0,Tt.Ue)(jU[tt])}Team`])])));
    Object.fromEntries(lU.map((tt => [tt, Tt.I[`${(0,Tt.Ue)(jU[tt])}UiText`]])));
    class sU {
      constructor(tt, pt) {
        this.presentation = tt, this.portal = pt, this.unlocked = void 0
      }
      dm(tt) {
        const pt = !1 === this.unlocked && tt;
        this.unlocked = tt, this.Pm();
        const {
          min: ht,
          max: Lt,
          unlockedBlock: Rt
        } = this.portal;
        if (pt && this.presentation.hasChunk(...ht)) {
          const [tt, pt, At] = XU[Rt];
          this.presentation.playParticles({
            pos1: [...ht],
            pos2: Lt.map((tt => tt + 1)),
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
              minColor: [tt, pt, At, 1],
              maxColor: [Math.min(255, tt + 55), Math.min(255, pt + 55), Math.min(255, At + 90), 1]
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
      Pm() {
        var tt;
        const pt = this.unlocked ? this.portal.unlockedBlock : null !== (tt = this.portal.lockedBlock) && void 0 !== tt ? tt : "Light Gray Portal",
          {
            min: ht,
            max: Lt
          } = this.portal;
        for (let Rt = ht[0]; Rt <= Lt[0]; Rt++)
          for (let tt = ht[1]; tt <= Lt[1]; tt++)
            for (let At = ht[2]; At <= Lt[2]; At++) this.presentation.hasChunk(Rt, tt, At) && this.presentation.FQ(Rt, tt, At) !== pt && this.presentation.Li(Rt, tt, At, pt)
      }
    }
    var dU = ht(42810);
    ht(42792);
    const WU = {
        farming_1: {
          raises: tt => "NPC" === tt.type && "chef" === tt.variation,
          rise: .4
        },
        fishing_1: {
          raises: tt => "Draugr Warper" === tt.type,
          rise: .4
        }
      },
      uU = (tt, pt, ht, Lt) => {
        let {
          localPlayerId: At
        } = Lt;
        const bt = new LR({
          translate: (tt, pt) => (0, TR.w)(qU.f.get().getCurrentLanguageCode(), tt, pt),
          translateWithIcons: (tt, pt) => (0, TR.r)(qU.f.get().getCurrentLanguageCode(), tt, pt),
          setMenuOpen: tt => {
            tt ? (0, Vt.x)() : (0, Vt.i)()
          },
          dismissMenu: Vt.j,
          publishSkills: tt => {
            ct.m.bm(xp, tt, !0)
          },
          publishQuests: tt => {
            ct.m.bm(zp, tt, !0)
          },
          publishQuestNotification: tt => {
            ct.m.bm(ap, tt, !0)
          },
          publishDungeons: tt => {
            ct.m.bm(Jp, tt, !0)
          },
          publishCollections: tt => {
            ct.m.bm(Ih, tt, !0)
          },
          publishMap: tt => {
            ct.m.bm(kt, tt, !0)
          },
          publishHud: tt => {
            ct.m.bm(tR, tt, !0)
          },
          publishPortalTransit: tt => {
            ct.m.bm(Yh, tt, !0)
          },
          isLoadingScreenUp: () => bR.b.get("loadingOverlayVisible"),
          publishDailyReward: tt => {
            ct.m.bm(Mh, tt, !0)
          },
          publishMailbox: tt => {
            ct.m.bm(sh, tt, !0)
          },
          publishQuestGraph: tt => {
            ct.m.bm(Wh, tt, !0)
          },
          publishForge: tt => {
            ct.m.bm(tL, tt, !0)
          },
          publishSmuggler: tt => {
            ct.m.bm(LL, tt, !0)
          },
          publishKeepersChair: tt => {
            ct.m.bm(mL, tt, !0)
          },
          publishReachLog: tt => {
            ct.m.bm(OL, tt, !0)
          },
          publishLampLight: tt => {
            ct.m.bm(oL, tt, !0)
          },
          publishMagmaward: tt => {
            ct.m.bm(QL, tt, !0)
          },
          publishGlowtide: tt => {
            ct.m.bm(BL, tt, !0)
          },
          publishGlowMeter: tt => {
            ct.m.bm(ML, tt, !0)
          },
          publishHushWait: tt => {
            ct.m.bm(jL, tt, !0)
          },
          publishPassage: tt => {
            ct.m.bm(bL, tt, !0)
          },
          publishTideCharts: tt => {
            ct.m.bm(XL, tt, !0)
          },
          publishRegulars: tt => {
            ct.m.bm(nL, tt, !0)
          },
          publishHiddenWaters: tt => {
            ct.m.bm(wL, tt, !0)
          },
          publishDialogue: tt => {
            ct.m.bm(HL, tt, !0)
          },
          publishAutographs: tt => {
            ct.m.bm(EL, tt, !0)
          },
          onDailyRewardStarted: tt => {
            st.playSound(At, tt.day === Ct ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (tt, pt) => {
            st.playSound(At, "exp_collect", .35, 1 + .6 * tt / (pt - 1)), ct.m.bm(Ch, tt === pt - 1)
          },
          onDailyRewardItemLanded: tt => {
            st.playSound(At, "pickUp", .6, 1 + .15 * tt)
          },
          onMailboxStarted: () => {
            st.playSound(At, "rpgMetalClick", .6, 1), st.playSound(At, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            st.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: IU.h,
          requestTracking: tt => {
            st.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: tt
            })
          },
          requestDungeonEnter: (tt, pt) => {
            st.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: tt,
              dungeonEnterDifficulty: pt
            })
          },
          requestQuestJump: tt => {
            st.sendMessageToServer(Wt, {
              devQuestsAction: "jump",
              devQuestsQuestId: tt
            })
          },
          requestQuestArrive: (tt, pt) => {
            st.sendMessageToServer(Wt, {
              devQuestsAction: "arrive",
              devQuestsQuestId: tt,
              devQuestsCompletes: pt
            })
          },
          requestForge: tt => {
            let {
              blade: pt,
              guard: ht,
              handle: Lt
            } = tt;
            st.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: pt,
              forgeGuard: ht,
              forgeHandle: Lt
            })
          },
          requestDialogue: () => {
            st.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (tt, pt) => {
            st.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: tt,
              smugglerSlot: pt
            })
          },
          requestKeepersChairAim: tt => {
            st.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: tt
            })
          },
          requestReachLogOpen: () => {
            st.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: tt => {
            st.sendMessageToServer("skyblockLampLightCommand", tt)
          },
          requestTravel: tt => {
            st.sendMessageToServer("skyblockMapTravel", tt)
          }
        });
        let Ut, Gt, et, mt, Ot, rt, ot, It, Qt, Yt, Mt, jt, Xt, st, dt = null;
        const ut = WU[null !== ht && void 0 !== ht ? ht : ""],
          nt = (tt, pt) => {
            null !== ut && void 0 !== ut && ut.raises(pt) && st.setNametagOffset(tt, ut.rise)
          },
          yt = new iU({
            getLocalHookPosition: () => {
              const tt = Nt.getLocalHook();
              return null !== tt && st.checkValid(tt) ? st.EY(tt) : null
            },
            playParticles: tt => {
              st.playParticleEffect(tt)
            },
            vibrate: tt => {
              zt.g.play("fishBite", tt)
            },
            now: () => performance.now()
          }),
          Nt = new OU({
            getLineOwner: tt => st.checkValid(tt) ? st.getLineOwner(tt) : null,
            isLocalPlayer: tt => st.isLocalPlayer(tt),
            getHookPosition: tt => {
              const [pt, , ht] = st.EY(tt);
              return [pt, ht]
            },
            isHushWaiting: () => {
              var tt;
              return "waiting" === (null === (tt = bt.hushWait.getSnapshot()) || void 0 === tt ? void 0 : tt.phase)
            },
            onCastLanded: (tt, pt) => {
              bt.tideCharts.castLanded(tt, pt)
            },
            onLocalHookSettled: () => {
              yt.onLocalHookSettled()
            },
            onLocalWaitEnded: tt => {
              yt.onLocalWaitEnded(tt)
            },
            now: () => performance.now()
          }),
          Et = new DU({
            now: () => performance.now(),
            playerPosition: () => st.checkValid(At) ? st.EY(At) : null,
            play: (tt, pt, ht, Lt, Rt, bt) => st.playSound(At, tt, pt, 1, {
              gA: ht,
              maxHearDist: Lt,
              refDistance: Rt
            }, bt)
          }),
          St = new Map;
        let Jt;
        return {
          plugins: {
            lavaParticles: (0, Ht.e)(At, (() => !Et.listsLava))
          },
          onCreate: tt => {
            st = tt, dt = new CU.SkyblockEntityFacing(tt, ut ? nt : null), bt.portalTransit.resumeArrival(null !== ht && void 0 !== ht ? ht : null), (null !== ht && void 0 !== ht ? ht : Rt) === Rt && (Jt = ct.m.subscribe("toggleMenu", (tt => {
              "inventory|Workbench" === tt && "cross_to_hub" === bt.quests.getTrackedQuestId() && st.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [Lt, Rt] of Object.entries(null !== (pt = Pt[null !== ht && void 0 !== ht ? ht : ""]) && void 0 !== pt ? pt : {})) {
              var pt;
              St.set(Lt, new sU({
                hasChunk: (pt, ht, Lt) => tt.isBlockInLoadedChunk(pt, ht, Lt),
                FQ: (pt, ht, Lt) => tt.blockIdToBlockName(tt.getBlockId(pt, ht, Lt)),
                Li: (pt, ht, Lt, Rt) => {
                  tt.Li(pt, ht, Lt, Rt)
                },
                playParticles: pt => {
                  tt.playParticleEffect(pt)
                }
              }, Rt))
            }
            Xt = (0, MU.i)((tt => (0, jp.f)(tt) ? (0, jp.d)(tt) : null)), bt.resolveItemName = (pt, ht) => {
              const Lt = tt.getItemStat(At, pt, "displayName");
              return Lt && "object" === typeof Lt && "translationKey" in Lt ? ht(Lt.translationKey, (0, TR.q)(Lt.params, oU.e.shown)) : "string" === typeof Lt ? ht(Lt) : pt
            }, bt.quests.notifications.onShown = tt => {
              "quest" === tt ? st.playSound(At, "magicAccent1", 1, 1) : "skillLevel" === tt ? st.playSound(At, "magicAccent1", 1, .6) : "landmark" === tt ? st.playSound(At, "trumpetFlare", 1, .6) : "npcNote" === tt ? st.playSound(At, "magicAccent2", .8, 1.1) : "started" === tt ? st.playSound(At, (0, kU.e)("bigDrumSwish"), 1, 1) : st.playSound(At, (0, kU.e)("rpgHandleSmallLeather"), 1, 1)
            }, bt.forge.onPartSelected = () => {
              st.playSound(At, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, bt.forge.onOpened = () => {
              ! function(tt) {
                tt.preloadSounds(TU(4, !0).map((tt => tt.sound)))
              }(tt)
            }, bt.forge.onForgeStarted = (pt, ht, Lt) => function(tt, pt, ht, Lt, Rt) {
              const At = [],
                bt = [],
                Ut = ht => {
                  const Lt = tt.playSound(pt, ht.BO ? (0, kU.e)(ht.sound) : ht.sound, ht.volume, ht.rate);
                  Lt && (bt.push(Lt), void 0 !== ht.cutAfter && At.push(setTimeout((() => {
                    Lt.fade(Lt.getVolume(), 0, 300)
                  }), ht.cutAfter)))
                };
              for (const Gt of TU(ht, Lt)) Rt ? At.push(setTimeout((() => {
                Ut(Gt)
              }), Math.max(0, Gt.beat - Gt.lead / Gt.rate))) : Gt.beat !== vh && "magicAccent2" !== Gt.sound && "trumpetFlare" !== Gt.sound || Ut(Gt);
              return () => {
                for (const tt of At) clearTimeout(tt);
                for (const tt of bt) tt.fade(tt.getVolume(), 0, 120)
              }
            }(tt, At, pt, ht, Lt), bt.smuggler.onBought = () => {
              (0, QU.d)(st, At)
            }, bt.compass.register(new ft(bt.map, !0)), bt.compass.register(new ft(bt.map, !1)), bt.compass.register(new it(bt.map)), bt.compass.register(new qt((() => bt.quests.getSnapshot().compassTarget)));
            for (const ht of ["enemy", "npc"]) bt.compass.register(new Kt(bt.map, ht, (pt => tt.checkValid(pt) ? tt.EY(pt) : void 0), (pt => tt.isAlive(pt))))
          },
          onAfterRender: (tt, pt) => {
            const ht = st.checkValid(At) ? st.EY(At) : null;
            bt.navigation.afterRender(ht, performance.now(), pt), bt.glowtide.afterRender(ht, pt.cameraHeading), bt.tideCharts.afterRender(ht), Nt.afterRender()
          },
          onClose: () => {
            var tt, pt, ht, Lt, Rt, At, kt, Tt, rt, ft, Kt, it, qt, Bt, Dt;
            Jt && ct.m.unsubscribe(Jt), null === (tt = Xt) || void 0 === tt || tt(), Et.dispose(), null === (pt = dt) || void 0 === pt || pt.dispose(), Nt.dispose(), bt.dispose(), null === (ht = Ut) || void 0 === ht || ht(), null === (Lt = Gt) || void 0 === Lt || Lt(), null === (Rt = et) || void 0 === Rt || Rt(), null === (At = mt) || void 0 === At || At(), null === (kt = Ot) || void 0 === kt || kt(), null === (Tt = ot) || void 0 === Tt || Tt(), null === (rt = undefined) || void 0 === rt || rt(), null === (ft = It) || void 0 === ft || ft(), null === (Kt = Qt) || void 0 === Kt || Kt(), null === (it = Yt) || void 0 === it || it(), null === (qt = Mt) || void 0 === qt || qt(), null === (Bt = undefined) || void 0 === Bt || Bt(), null === (Dt = jt) || void 0 === Dt || Dt()
          },
          onPlayerChangeBlock: (tt, pt, Lt, Rt, Ut, Gt) => {
            if (tt === At && "Air" === Gt) {
              const tt = st.getClientOption(At, "creative");
              bt.skills.predictBlock([pt, Lt, Rt], Ut, tt);
              const Gt = function(tt, pt) {
                  if ("hub" === pt || "farming_1" === pt || "mining_1" === pt) return !vt.has(tt) || "hub" !== pt && "mining_1" !== pt ? Object.hasOwn(Ft, tt) ? Ft[tt] : void 0 : gt
                }(Ut, ht),
                et = ("hub" === ht || "mining_1" === ht) && (Tt.Od.some((tt => tt === Ut)) || Object.hasOwn(Zt, Ut) || "mining_1" === ht && "Block of Coal" === Ut);
              tt || void 0 === Gt && !et || st.Li(pt, Lt, Rt, null !== Gt && void 0 !== Gt ? Gt : gt)
            }
          },
          onPlayerAttackEntity: (tt, pt) => {
            if (tt !== At || "Player" !== st.getEntityType(pt)) return;
            const [ht, Lt, Rt] = st.EY(pt);
            st.burstParticlePreset("critical", [ht, Lt + 1, Rt], 10)
          },
          onChangeBlockFail: tt => {
            for (const {
                AA: pt
              }
              of tt) bt.skills.rejectBlock(pt)
          },
          onReceivedMessageFromServer: (tt, pt) => {
            if ("skyblockGatedPortal" === tt) {
              var ht;
              const [tt, Lt] = pt;
              return void(null === (ht = St.get(tt)) || void 0 === ht || ht.dm(Lt))
            }
            if ("skyblockDailyReward" === tt) return void bt.dailyReward.dm(pt);
            if ("skyblockMailbox" === tt) return void bt.mailbox.dm(pt);
            if ("skyblockPortalTransit" === tt) return void bt.portalTransit.dm(pt);
            if ("skyblockLava" === tt) return void Et.dm(pt);
            if ("skyblockForge" === tt) return void bt.forge.dm(pt);
            if ("skyblockMagmaward" === tt) return void bt.magmaward.dm(pt);
            if ("skyblockGlowtide" === tt) return void bt.glowtide.dm(pt);
            if ("skyblockGlowMeter" === tt) return void bt.glowMeter.dm(pt);
            if ("skyblockHushWait" === tt) return void bt.hushWait.dm(pt);
            if ("skyblockPassage" === tt) {
              const tt = pt;
              return bt.passage.dm(tt), bt.reachLog.receivePassagePhase(tt.passagePhase), Yt ??= (0, Bt.x)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: bt.passage.show
              }), void bt.keepersChair.receivePassage({
                keepersChairPassagePhase: tt.passagePhase,
                keepersChairPassageNextPhase: tt.passageNextPhase,
                keepersChairPassageTurnsInMs: tt.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === tt) {
              const tt = pt;
              return bt.tideCharts.dm(tt), void(tt.tideCharts.length > 0 && (Mt ??= (0, Bt.x)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: bt.tideCharts.show
              })))
            }
            if (tt === wt.C) {
              var Lt;
              const {
                hookId: tt,
                waiting: ht
              } = pt;
              return void Nt.hookWaiting(tt, null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.remainingMs) && void 0 !== Lt ? Lt : null)
            }
            if ("skyblockBiteTell" === tt) return void yt.receiveTell(pt);
            if ("skyblockSmuggler" === tt) return void bt.smuggler.dm(pt);
            if ("skyblockKeepersChair" === tt) return bt.keepersChair.dm(pt), void bt.lampLight.setAtChair(bt.keepersChair.isAtChair());
            if ("skyblockLampLight" === tt) {
              const tt = pt;
              var Rt;
              if (bt.lampLight.dm(tt), tt.lampLightReleasing) Qt ??= (0, Bt.x)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  bt.lampLight.setRelease(!1)
                }
              });
              else null === (Rt = Qt) || void 0 === Rt || Rt(), Qt = void 0;
              return
            }
            if ("skyblockRegulars" === tt) return void bt.regulars.dm(pt);
            if ("skyblockHiddenWaters" === tt) return void bt.hiddenWaters.dm(pt);
            if ("skyblockReachLog" === tt) return bt.reachLog.dm(pt), void(It ??= (0, Bt.x)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: fL
              },
              onClick: bt.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === tt) {
              for (const [tt, ht, Lt, Rt] of pt) st.Li(tt, ht, Lt, Rt);
              return
            }
            if ("skyblockHud" === tt) bt.receiveHud(pt);
            else if ("skyblockMap" === tt) bt.map.dm(pt);
            else if (tt === xt.g) bt.skills.dm(pt);
            else if (tt === lt && "dialogue" === pt.kind) bt.dialogue.dm(pt);
            else if (tt === lt) bt.quests.dm(pt);
            else if ("skyblockDungeons" === tt) bt.dungeons.dm(pt);
            else if ("sbCollections" === tt) bt.collections.dm(pt);
            else if ("skyblockQuestGraph" === tt) bt.questGraph.dm(pt);
            else {
              if ("skyblockAutographs" !== tt) return;
              bt.autographs.dm(pt)
            }
            if (!Gt && bt.map.getSnapshot().enabled) {
              const tt = (0, Bt.x)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: bt.map.show
                }),
                pt = (0, Vt.F)(bt.map.show);
              Gt = () => {
                tt(), pt()
              }
            }!et && bt.skills.getSnapshot().enabled && (et = (0, Bt.x)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: bt.skills.show
            })), !ot && bt.collections.getSnapshot().enabled && (ot = (0, Bt.x)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: bt.collections.show
            })), !mt && bt.quests.getSnapshot().enabled && (mt = (0, Bt.x)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: bt.quests.show
            })), !jt && bt.autographs.getSnapshot().enabled && (jt = (0, Bt.x)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: bt.autographs.show
            }));
            const At = bt.dungeons.getSnapshot().enabled;
            var kt;
            (et || mt || At) && rt !== At && (rt = At, null === (kt = Ot) || void 0 === kt || kt(), Ot = (0, Bt.x)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: dU
              },
              disabled: !At,
              panel: !0,
              onClick: bt.dungeons.show
            }));
            Ut || (Ut = (0, Vt.L)((0, Dt.createElement)(GU, {
              controller: bt
            }), {
              content: (0, Dt.createElement)(eU, {
                controller: bt
              }),
              onClose: bt.close
            }))
          },
          Pm: () => {
            var tt;
            for (const pt of St.values()) pt.Pm();
            Et.Pm(), null === (tt = dt) || void 0 === tt || tt.Pm(), bt.skills.Pm(), bt.quests.Pm(), bt.dailyReward.Pm(), bt.mailbox.Pm(), bt.map.Pm()
          }
        }
      }
  },
  42756: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      g: () => Rt
    });
    var Lt = ht(432);
    const Rt = (0, Lt.Mb)([0, 0, -1]),
      At = [{
        name: "S",
        bearing: (0, Lt.Mb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Lt.Mb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Rt
      }, {
        name: "W",
        bearing: (0, Lt.Mb)([1, 0, 0])
      }]
  },
  42748: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      d: () => At
    });
    var Lt = ht(42756);

    function Rt(tt, pt, ht) {
      return [100 * (ht.mapMaxX - tt) / (ht.mapMaxX - ht.mapMinX), 100 * (pt - ht.mapMinZ) / (ht.mapMaxZ - ht.mapMinZ)]
    }

    function At(tt, pt, ht, At) {
      const [bt, Ut] = Rt(tt, pt, At), Gt = Lt.g - ht;
      return {
        rotation: Gt,
        transform: `rotate(${Gt}rad) translate(-${bt}%, -${Ut}%)`
      }
    }
  },
  42771: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => wt
    });
    var Lt = ht(900),
      Rt = ht(97),
      At = ht(3658),
      bt = ht(41982),
      Ut = ht(42776),
      Gt = ht(864),
      et = ht(40308),
      kt = ht(26);
    const mt = [.5, .75],
      Tt = [.9, 1.1],
      Ot = Gt.e.Di * Gt.e.playerEyeToHeightRatio;
    class rt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kt;
        this.localPlayerId = tt, this.ambientLoops = pt, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          gA: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var tt, pt;
          null === (tt = this.loops[0]) || void 0 === tt || tt.setRelativeVolume(this.levels[0]), null === (pt = this.loops[1]) || void 0 === pt || pt.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(tt, pt, ht) {
        ot(this.ear, tt[0], tt[1] + Ot, tt[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - pt, .001)), this.upStretch = Math.max(1, 9 / Math.max(ht + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(tt, pt, ht, Lt) {
        if (!this.loopsOn) return;
        const Rt = this.earSq(tt + .5, pt + 1, ht + .5);
        Rt < this.nearestSq && (this.nearestSq = Rt, ot(this.nearest, tt + .5, pt + 1, ht + .5), ot(this.nearestCell, tt, pt, ht), this.nearestId = Lt)
      }
      endSweep(tt, pt, ht) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && it(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < it(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), qt(this.secondCell, this.firstCell), this.secondId = this.firstId, qt(this.second, this.placed[1])), this.place(tt, 0, this.nearest), qt(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(tt, pt, ht) ? this.place(tt, 1, this.second) : this.stopLoop(1))
      }
      pop(tt, pt) {
        var ht;
        if (it(pt[0], pt[1], pt[2], this.ear) > 36) return;
        const Lt = (0, et.e)("lavaPop");
        Lt && (qt(this.popAt, pt), null === (ht = tt.playSound(this.localPlayerId, Lt, It(mt), It(Tt), this.popSettings)) || void 0 === ht || ht.setPannerAttr(ft))
      }
      loopAt(tt) {
        return this.loops[tt] ? this.placed[tt] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (kt.m.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (kt.m.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(tt, pt, ht) {
        let {
          xs: Lt,
          ys: Rt,
          zs: At,
          blockIds: bt
        } = pt, Ut = -1, Gt = 81;
        for (let ft = 0; ft < ht; ft++) {
          const tt = Lt[ft] + .5,
            pt = Rt[ft] + 1,
            ht = At[ft] + .5;
          if (it(tt, pt, ht, this.nearest) < 25) continue;
          const bt = this.earSq(tt, pt, ht);
          bt < Gt && (Gt = bt, Ut = ft)
        }
        const [et, kt, mt] = this.secondCell, [Tt, Ot, rt] = this.second;
        return !!(this.loops[1] && tt.getBlockId(et, kt, mt) === this.secondId && 0 === tt.getBlockId(et, kt + 1, mt) && it(Tt, Ot, rt, this.nearest) >= 25 && Math.sqrt(this.earSq(Tt, Ot, rt)) < Math.min(9, Math.sqrt(Gt) + 2)) || !(Ut < 0) && (ot(this.secondCell, Lt[Ut], Rt[Ut], At[Ut]), this.secondId = bt[Ut], ot(this.second, Lt[Ut] + .5, Rt[Ut] + 1, At[Ut] + .5), !0)
      }
      place(tt, pt, ht) {
        const Lt = Math.sqrt(this.earSq(ht[0], ht[1], ht[2])),
          Rt = Math.max(0, Math.min(1, (9 - Lt) / 5)),
          At = Math.sqrt(it(ht[0], ht[1] + Ot, ht[2], this.ear)),
          bt = .6 * Rt * Math.min(1, 4 / At);
        qt(this.placed[pt], ht);
        const Ut = this.loops[pt];
        Ut ? Math.abs(bt - this.levels[pt]) > .002 && (this.levels[pt] = bt, Ut.setRelativeVolume(bt)) : (this.levels[pt] = bt, this.loops[pt] = tt.playSound(this.localPlayerId, "lavaNear", bt, 1, void 0, !0), this.volumeWatch ??= kt.m.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= kt.m.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(tt, pt, ht) {
        const Lt = pt - this.ear[1];
        return (tt - this.ear[0]) ** 2 + (Lt * (Lt > 0 ? this.upStretch : this.downStretch)) ** 2 + (ht - this.ear[2]) ** 2
      }
      stopLoop(tt) {
        var pt;
        null === (pt = this.loops[tt]) || void 0 === pt || pt.stop(), this.loops[tt] = null
      }
    }
    const ft = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Kt() {
      return !0
    }

    function it(tt, pt, ht, Lt) {
      return (tt - Lt[0]) ** 2 + (pt - Lt[1]) ** 2 + (ht - Lt[2]) ** 2
    }

    function qt(tt, pt) {
      tt[0] = pt[0], tt[1] = pt[1], tt[2] = pt[2]
    }

    function ot(tt, pt, ht, Lt) {
      tt[0] = pt, tt[1] = ht, tt[2] = Lt
    }

    function It(tt) {
      let [pt, ht] = tt;
      return pt + Math.random() * (ht - pt)
    }
    const Qt = 17,
      Yt = Math.ceil(4.25),
      Bt = 64,
      Dt = 6 - .3 * Math.SQRT2,
      Mt = {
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
        blendMode: At.h.Add,
        soft: !1
      },
      Ct = {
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
        blendMode: At.h.Add,
        soft: !1
      },
      jt = {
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
        blendMode: At.h.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      lt = {
        ...jt,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Xt = [.45, 0, .45],
      st = [.04, 0, .04],
      dt = [.08, 0, .08],
      Wt = [.35, 0, .35];

    function ut(tt, pt) {
      return Math.ceil((pt * tt.life[1] + 1) * tt.count)
    }
    const Pt = ut(Mt, 4),
      gt = ut(Ct, .5),
      Ft = ut(jt, .5),
      nt = ut(lt, .6);

    function vt(tt, pt, ht, Lt, Rt, At, bt) {
      tt.xs[pt] = ht, tt.ys[pt] = Lt, tt.zs[pt] = Rt, tt.blockIds[pt] = At, tt.surfaceYs[pt] = bt
    }

    function Zt() {
      return {
        xs: new Int32Array(Bt),
        ys: new Int32Array(Bt),
        zs: new Int32Array(Bt),
        blockIds: new Uint16Array(Bt),
        surfaceYs: new Float32Array(Bt)
      }
    }
    class yt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = tt, this.sounds = pt, this.lava = new Uint8Array(65536), this.fluidColumn = (0, bt.q)(), this.embers = new Ut.f(Mt, Pt, Xt), this.pops = new Ut.f(Ct, gt, st), this.popSmoke = new Ut.f(jt, Ft, dt), this.smoke = new Ut.f(lt, nt, Wt), this.live = Zt(), this.count = 0, this.next = Zt(), this.seen = 0, this.nearLive = Zt(), this.nearCount = 0, this.nearNext = Zt(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Yt * Qt), this.heights = new Int32Array(Yt * Qt), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const ht of (0, bt.i)("lava")) this.lava[ht] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(tt, pt) {
        this.frame++;
        const ht = tt.particlesEnabled();
        if (ht || this.sounds) {
          if (this.band < 4) this.sweepBand(tt);
          else {
            const pt = performance.now();
            if (pt - this.lastSweepMs >= 500) {
              const ht = tt.getPositionView(this.localPlayerId);
              if (!ht) return void this.reset();
              this.lastSweepMs = pt, this.startSweep(ht), this.sweepBand(tt)
            }
          }
          this.emit(tt, Math.min(pt, 250) / 1e3, ht)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var tt;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (tt = this.sounds) || void 0 === tt || tt.stop()
      }
      startSweep(tt) {
        var pt;
        this.x0 = Math.floor(tt[0]) - 8, this.y0 = Math.floor(tt[1]) - 5, this.z0 = Math.floor(tt[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = tt[0], this.ear[1] = tt[1] + Ot, this.ear[2] = tt[2], this.feetY = tt[1], this.band = 0, null === (pt = this.sounds) || void 0 === pt || pt.beginSweep(tt, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(tt) {
        const {
          ids: pt,
          heights: ht,
          next: Lt,
          nearNext: Rt,
          ear: At,
          x0: Ut,
          y0: Gt
        } = this, et = this.z0 + this.band * Yt, kt = Math.min(et + Yt, this.z0 + Qt), mt = (kt - et) * Qt;
        tt.readColumnTops(Ut, et, Ut + Qt, kt, Gt, Gt + 5 + 3 + 1, this.lava, pt, ht);
        const Tt = tt.drawsLoweredFluidTops();
        for (let ft = 0; ft < mt; ft++) {
          var Ot;
          const Gt = pt[ft];
          if (0 === Gt) continue;
          const kt = Ut + ft % Qt,
            mt = ht[ft],
            rt = et + Math.floor(ft / Qt);
          if (!tt.isBlockInLoadedChunk(kt, mt + 1, rt) || 0 !== tt.getBlockId(kt, mt + 1, rt)) continue;
          null === (Ot = this.sounds) || void 0 === Ot || Ot.offer(kt, mt, rt, Gt), this.seen++;
          const Kt = this.seen <= Bt ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            it = mt + 1 - (Tt ? (this.fluidColumn[Gt] & bt.c) / 16 : 0);
          Kt < Bt && vt(Lt, Kt, kt, mt, rt, Gt, it);
          const qt = kt + .5 - At[0],
            ot = rt + .5 - At[2],
            It = Math.max(Math.abs(it - At[1]), Math.abs(it - this.feetY));
          if (qt * qt + It * It + ot * ot <= Dt * Dt) {
            this.nearSeen++;
            const tt = this.nearSeen <= Bt ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            tt < Bt && vt(Rt, tt, kt, mt, rt, Gt, it)
          }
        }
        var rt;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, Bt), this.next = this.live, this.live = Lt, this.nearCount = Math.min(this.nearSeen, Bt), this.nearNext = this.nearLive, this.nearLive = Rt, null === (rt = this.sounds) || void 0 === rt || rt.endSweep(tt, Lt, this.count))
      }
      emit(tt, pt, ht) {
        const Lt = this.count;
        if (0 === Lt) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Rt;
        (this.emberBudget = Nt(this.emberBudget, Lt, 3, 4, pt), this.popBudget = Nt(this.popBudget, this.nearCount, 14, .5, pt), this.smokeBudget = Nt(this.smokeBudget, Lt, 6, .6, pt), ht && this.emberBudget >= 1 && this.pickCell(tt, this.live, Lt, 0) && this.embers.emit(tt, this.centre, this.frame) && this.emberBudget--, ht && this.smokeBudget >= 1 && this.pickCell(tt, this.live, Lt, 0) && this.smoke.emit(tt, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(tt, this.nearLive, this.nearCount, .3) && (!ht || this.pops.emit(tt, this.centre, this.frame))) && (ht && this.popSmoke.emit(tt, this.centre, this.frame), null === (Rt = this.sounds) || void 0 === Rt || Rt.pop(tt, this.centre), this.popBudget--)
      }
      pickCell(tt, pt, ht, Lt) {
        const Rt = Math.floor(Math.random() * ht),
          At = pt.xs[Rt],
          bt = pt.ys[Rt],
          Ut = pt.zs[Rt];
        if (tt.getBlockId(At, bt, Ut) !== pt.blockIds[Rt] || 0 !== tt.getBlockId(At, bt + 1, Ut)) return !1;
        const Gt = this.centre;
        return Gt[0] = At + .5 + Lt * (2 * Math.random() - 1), Gt[1] = pt.surfaceYs[Rt], Gt[2] = Ut + .5 + Lt * (2 * Math.random() - 1), !0
      }
    }

    function Nt(tt, pt, ht, Lt, Rt) {
      return Math.min(tt + Math.min(pt / ht, Lt) * Rt, 2)
    }

    function wt(tt, pt) {
      let ht;
      const At = new yt(tt, new rt(tt, pt));
      return {
        onCreate(tt) {
          ht = tt,
            function() {
              return "undefined" !== typeof window && (tt = (0, Rt.isMobile)(), pt = (0, Lt.b)(), tt && null !== pt && xt.has(pt));
              var tt, pt
            }() && At.drawNoParticles()
        },
        onAfterRender(tt) {
          At.onAfterRender(ht, tt)
        },
        onClose() {
          At.dispose()
        }
      }
    }
    const xt = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  40199: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      g: () => Lt
    });
    const Lt = "skyblockSkills",
      Rt = "skills_test_gym"
  },
  42826: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  42835: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  42843: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  42852: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  42859: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  42863: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  42872: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  42877: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  42882: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  42884: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  42891: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  42893: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  42899: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  42901: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);