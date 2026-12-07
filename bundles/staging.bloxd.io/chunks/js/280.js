export const id = 280;
export const ids = [66, 280];
export const modules = {
  42220: (bb, Lb, Qb) => {
    var Yb = {
      "./combat_1.png": 42228,
      "./dungeon_crumbling_crypt.png": 42232,
      "./dungeon_frozen_hollow.png": 42239,
      "./dungeon_wildwood_grove.png": 42248,
      "./dungeons.png": 42252,
      "./farming_1.png": 42259,
      "./fishing_1.png": 42264,
      "./hub.png": 42266,
      "./island.png": 42271,
      "./mining_1.png": 42274,
      "./mining_1_bridge.png": 42276,
      "./mining_1_gallery.png": 42282,
      "./mining_1_hollow.png": 42289,
      "./mining_1_village.png": 42295
    };

    function Vb(bb) {
      var Lb = Hb(bb);
      return Qb(Lb)
    }

    function Hb(bb) {
      if (!Qb.o(Yb, bb)) {
        var Lb = new Error("Cannot find module '" + bb + "'");
        throw Lb.code = "MODULE_NOT_FOUND", Lb
      }
      return Yb[bb]
    }
    Vb.keys = function() {
      return Object.keys(Yb)
    }, Vb.resolve = Hb, bb.exports = Vb, Vb.id = 42220
  },
  42316: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      e: () => Hb
    });
    const Yb = new WeakMap;

    function Vb(bb, Lb) {
      return Yb.set(bb, Lb), bb
    }

    function Hb(bb) {
      var Lb;
      return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : null
    }
  },
  42166: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    class Yb {
      constructor(bb, Lb, Qb) {
        this.YF = bb, this.beforeOpen = Lb, this.afterClose = Qb, this.open = !1, this.lG = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.lG && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(bb) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(bb)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.lG = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.lG || (this.snapshot = this.buildSnapshot(), this.YF(this.snapshot))
      }
    }
  },
  42339: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      SkyblockEntityFacing: () => rb,
      needsSkyblockEntityFacing: () => Sb
    });
    var Yb = Qb(740),
      Vb = Qb(3524),
      Hb = Qb(42343);

    function Sb(bb, Lb) {
      if (bb.metaInfo === Yb.e || "Iron Guardian" === bb.type || "Gold Guardian" === bb.type) return !0;
      if ("Pig" === bb.type) return "sitting" === bb.pose;
      if ("Person" !== bb.meshKind || void 0 === bb.meshOpts) return !1;
      let Qb = null === Lb || void 0 === Lb ? void 0 : Lb.get(bb.meshOpts);
      if (void 0 === Qb) {
        var Hb, Sb;
        const Yb = (0, Vb.i)(bb);
        Qb = !1, "pig_napoleon" === (null === Yb || void 0 === Yb || null === (Hb = Yb.opts.textures) || void 0 === Hb ? void 0 : Hb.head) ? Qb = !0 : "npc_pig_head" === (null === Yb || void 0 === Yb || null === (Sb = Yb.opts.textures) || void 0 === Sb ? void 0 : Sb.head) && (Qb = "sitting" === Yb.opts.pose || "sitting"), Lb && (Lb.size >= 256 && Lb.clear(), Lb.set(bb.meshOpts, Qb))
      }
      return "sitting" === Qb ? "sitting" === bb.pose : Qb
    }(0, Hb.f)("skyblock", ((bb, Lb) => {
      Lb.setFacingTolerance(Sb(bb) ? 0 : null)
    }));
    class rb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = bb, this.alsoVisit = Lb, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = bb => {
          var Lb;
          const Qb = this.api.getEntityInfo(bb);
          Qb && (Sb(Qb, this.meshFacingCache) && (this.api.setFacingTolerance(bb, 0), this.nextFacing.add(bb)), null === (Lb = this.alsoVisit) || void 0 === Lb || Lb.call(this, bb, Qb))
        }
      }
      pF() {
        const {
          api: bb
        } = this, Lb = this.nextFacing;
        bb.forEachEntity(this.visit);
        for (const Qb of this.facing) Lb.has(Qb) || bb.setFacingTolerance(Qb, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Lb
      }
      dispose() {
        for (const bb of this.facing) this.api.setFacingTolerance(bb, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  },
  42149: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => or
    });
    var Yb = Qb(42085);
    const Vb = "island";
    var Hb = Qb(42156);

    function Sb(bb, Lb, Qb) {
      const Yb = "local" === Lb,
        Sb = bb.background,
        fb = Lb => Sb ? (0, Hb.d)(Lb[0] - bb.mapOrigin[0], Lb[2] - bb.mapOrigin[2], Sb.bounds) : [50, 50],
        mb = (bb.insideDungeon ? [] : bb.landmarks).map((bb => {
          var Lb, Yb;
          return {
            id: bb.id,
            name: Qb(bb.visited && bb.nameKey ? null !== (Lb = bb.mapLabelKey) && void 0 !== Lb ? Lb : bb.nameKey : "skyblockGame:mapUnknown"),
            icon: bb.visited && null !== (Yb = bb.icon) && void 0 !== Yb ? Yb : "unknown",
            visited: bb.visited,
            current: !1,
            position: fb(bb.position),
            travelKind: "landmark",
            travelId: bb.id
          }
        })),
        Ab = bb.zones.map((Lb => {
          var Yb;
          return {
            id: Lb.id,
            name: Qb(Lb.visited && Lb.nameKey ? Lb.nameKey : "skyblockGame:mapUnknown"),
            icon: Lb.visited && null !== (Yb = Lb.icon) && void 0 !== Yb ? Yb : "unknown",
            visited: Lb.visited,
            current: Lb.id === bb.zoneId,
            position: Lb.position,
            thumbnail: Lb.visited ? Lb.id : void 0,
            travelKind: "zone",
            travelId: Lb.id
          }
        })),
        Fb = bb.insideDungeon || !Sb ? [] : bb.portals.map((bb => {
          var Lb;
          return {
            id: bb.id,
            name: Qb(null !== (Lb = bb.nameKey) && void 0 !== Lb ? Lb : "skyblockGame:mapUnknown"),
            icon: bb.visited ? "dungeons" === bb.destination ? "portal_orange" : "portal" : "unknown",
            visited: bb.visited,
            current: !1,
            position: fb(bb.position),
            colour: bb.colour,
            travelKind: "zone",
            travelId: bb.destination
          }
        })),
        wb = Yb ? mb : Ab,
        Xb = wb.filter((bb => bb.visited)).length,
        Gb = Sb ? (Sb.bounds.mapMaxX - Sb.bounds.mapMinX) / (Sb.bounds.mapMaxZ - Sb.bounds.mapMinZ) : 2,
        Tb = Sb ? JSON.stringify([Sb.bounds, bb.mapOrigin]) : "";
      return {
        local: Yb,
        points: wb,
        portals: Yb ? Fb : [],
        progress: wb.length ? Qb("skyblockGame:mapDiscovered", {
          current: String(Xb),
          total: String(wb.length)
        }) : null,
        percent: wb.length ? 100 * Xb / wb.length : 0,
        canTravel: [...wb, ...Yb ? Fb : []].some((bb => bb.visited && !bb.current)),
        noLandmarks: Yb && !bb.insideDungeon && 0 === mb.length,
        background: Sb ? {
          imageKey: Sb.imageKey,
          fallbackImageKey: bb.zoneId,
          geometryKey: Tb,
          label: Qb(Sb.labelKey),
          colour: Sb.backgroundColour,
          ratio: Gb
        } : null,
        connections: rb(bb.zones),
        minimap: Sb ? {
          imageKey: Sb.imageKey,
          fallbackImageKey: bb.zoneId,
          geometryKey: Tb,
          label: Qb(Sb.labelKey),
          colour: Sb.backgroundColour,
          caption: Qb(bb.zoneId === Vb ? "skyblockGame:zoneIsland" : Sb.labelKey),
          width: (Sb.bounds.mapMaxX - Sb.bounds.mapMinX) / Sb.minimapSpan * 100 + "%",
          height: (Sb.bounds.mapMaxZ - Sb.bounds.mapMinZ) / Sb.minimapSpan * 100 + "%",
          markers: [...mb, ...Fb]
        } : null
      }
    }

    function rb(bb) {
      const Lb = new Set;
      return bb.flatMap((Qb => Qb.connections.flatMap((Yb => {
        const Vb = bb.find((bb => bb.id === Yb)),
          Hb = [Qb.id, Yb].sort().join("|");
        return !Vb || Lb.has(Hb) ? [] : (Lb.add(Hb), [{
          id: `${Qb.id}-${Yb}`,
          start: Qb.position,
          end: Vb.position,
          explored: Qb.visited && Vb.visited
        }])
      }))))
    }
    var fb = Qb(42166);
    class mb extends fb.c {}
    const Ab = "skyblockMapView";
    class Fb extends mb {
      constructor(bb, Lb, Qb) {
        let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(bb, Vb, Hb), this.requestTravel = Lb, this.translate = Qb, this.now = Sb, this.entities = [], this.map = null, this.tab = "local", this.pending = null, this.nextRequestId = 0, this.feedbackKey = "", this.snapshot = {
          presentation: null,
          enabled: !1,
          open: !1,
          tab: "local",
          map: null,
          pending: !1,
          feedback: ""
        }, this.showLocal = () => {
          this.selectTab("local"), this.show()
        }, this.selectTab = bb => {
          this.tab = bb, this.feedbackKey = "", this.emit()
        }, this.travel = (bb, Lb) => {
          if (!this.map || this.pending || this.lG) return;
          const Qb = ("zone" === bb ? this.map.zones : this.map.landmarks).find((bb => bb.id === Lb));
          if (Qb) {
            if (this.map.insideDungeon) this.feedbackKey = "skyblockGame:mapDungeonTravelDisabled";
            else if ("fastTravelEnabled" in Qb && !Qb.fastTravelEnabled) this.feedbackKey = "skyblockGame:mapLandmarkTravelDisabled";
            else if (Qb.visited)
              if ("zone" === bb && Lb === this.map.zoneId) this.feedbackKey = "skyblockGame:mapAlreadyHere";
              else {
                const Qb = ++this.nextRequestId;
                this.pending = {
                  requestId: Qb,
                  expiresAt: this.now() + Yb.d
                }, this.feedbackKey = "skyblockGame:mapTravelling", this.requestTravel({
                  mapTravelKind: bb,
                  mapTravelTargetId: Lb,
                  mapTravelRequestId: Qb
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
      setTranslator(bb) {
        this.translate = bb, this.emit()
      }
      JF(bb) {
        var Lb;
        if (!this.lG)
          if ("entities" !== bb.kind)
            if ("open" !== bb.kind) {
              var Qb, Yb;
              if ("snapshot" === bb.kind)(null === (Qb = bb.snapshot) || void 0 === Qb ? void 0 : Qb.zoneId) !== (null === (Yb = this.map) || void 0 === Yb ? void 0 : Yb.zoneId) && (this.pending = null, this.feedbackKey = ""), this.map = bb.snapshot, !this.map && this.open && this.close();
              else if ("travelQueued" === bb.kind) {
                var Vb;
                bb.requestId === (null === (Vb = this.pending) || void 0 === Vb ? void 0 : Vb.requestId) && (this.pending.expiresAt = 1 / 0, this.close())
              } else if (bb.requestId === (null === (Lb = this.pending) || void 0 === Lb ? void 0 : Lb.requestId)) {
                var Hb;
                this.pending = null, this.feedbackKey = null !== (Hb = bb.errorKey) && void 0 !== Hb ? Hb : "", null === bb.errorKey && this.close()
              }
              this.emit()
            } else this.show();
        else this.entities = bb.entities
      }
      pF() {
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
          presentation: this.map ? Sb(this.map, this.tab, this.translate) : null,
          enabled: this.isEnabled(),
          open: this.open,
          tab: this.tab,
          map: this.map,
          pending: null !== this.pending,
          feedback: this.feedbackKey ? this.translate(this.feedbackKey) : ""
        }
      }
    }
    var wb = Qb(445);
    const Xb = 67.5 * Math.PI / 180;

    function Gb(bb, Lb) {
      const Qb = Math.abs(bb);
      if (Qb > Xb || Lb.trackHalfWidth <= 0) return null;
      const Yb = Lb.trackHalfWidth,
        Vb = Lb.screenHalfWidth / (Lb.tanHalfFovX * Math.max(.5, Math.cos(Lb.pitch))),
        Hb = Math.min(Math.atan(.6 * Yb / Vb), .75 * Xb),
        Sb = Vb * Math.tan(Hb);
      let rb;
      if (Qb <= Hb) rb = Vb * Math.tan(Qb);
      else {
        const bb = Xb - Hb,
          Lb = Math.max(0, Vb * bb / (Math.cos(Hb) ** 2 * (Yb - Sb)) - 1),
          fb = (Qb - Hb) / bb;
        rb = Sb + (Yb - Sb) * (1 + Lb) * fb / (1 + Lb * fb)
      }
      return 50 + Math.sign(bb) * rb * 50 / Yb
    }
    class Tb {
      constructor(bb, Lb) {
        this.map = bb, this.visited = Lb, this.id = void 0, this.enabled = !0, this.range = 96, this.limit = 40, this.id = Lb ? "landmarks" : "unknownLandmarks"
      }
      getPoints() {
        const bb = this.map.getSnapshot().map;
        return !bb || bb.insideDungeon ? [] : bb.landmarks.filter((bb => bb.visited === this.visited)).map((bb => {
          var Lb, Qb;
          return {
            id: `landmark:${bb.id}`,
            position: bb.position,
            icon: null !== (Lb = bb.icon) && void 0 !== Lb ? Lb : "unknown",
            nameKey: null !== (Qb = bb.nameKey) && void 0 !== Qb ? Qb : "skyblockGame:compassUnknown",
            kind: this.visited ? "landmark" : "unknown"
          }
        }))
      }
    }
    class kb {
      constructor(bb, Lb, Qb, Yb) {
        this.map = bb, this.kind = Lb, this.position = Qb, this.alive = Yb, this.id = void 0, this.enabled = !0, this.range = void 0, this.limit = void 0, this.id = Lb, this.range = "enemy" === Lb ? 48 : 64, this.limit = 12
      }
      KJ(bb) {
        if ("enemy" !== this.kind || this.alive(bb.RY)) return this.position(bb.RY)
      }
      getPoints() {
        const bb = [];
        for (const Yb of this.map.getEntities()) {
          if (Yb.kind !== this.kind || "enemy" === this.kind && !this.alive(Yb.compassEntityId)) continue;
          const Vb = this.position(Yb.compassEntityId);
          var Lb, Qb;
          if (Vb) bb.push({
            id: `${this.kind}:${Yb.compassEntityId}`,
            RY: Yb.compassEntityId,
            kind: this.kind,
            icon: null !== (Lb = Yb.icon) && void 0 !== Lb ? Lb : Yb.npcSkin ? `npc_${Yb.npcSkin}` : this.kind,
            displayName: Yb.displayName,
            position: Vb,
            nameKey: null !== (Qb = Yb.nameKey) && void 0 !== Qb ? Qb : "enemy" === this.kind ? "skyblockGame:compassEnemy" : "skyblockGame:compassNpc"
          })
        }
        return bb
      }
    }
    class ib {
      constructor(bb) {
        this.map = bb, this.id = "portals", this.enabled = !0, this.range = 96, this.limit = 12
      }
      getPoints() {
        const bb = this.map.getSnapshot().map;
        return !bb || bb.insideDungeon ? [] : bb.portals.map((bb => {
          var Lb;
          return {
            id: "portal:" + bb.id,
            kind: "portal",
            position: bb.position,
            nameKey: null !== (Lb = bb.nameKey) && void 0 !== Lb ? Lb : "skyblockGame:compassUnvisitedZone",
            icon: bb.visited ? "dungeons" === bb.destination ? "portal_orange" : "portal" : "unknown",
            colour: bb.colour
          }
        }))
      }
    }
    class ab {
      constructor(bb) {
        this.target = bb, this.id = "quest", this.enabled = !0, this.range = 1 / 0, this.limit = 1
      }
      getPoints() {
        const bb = this.target();
        return bb ? [{
          id: "quest",
          kind: "quest",
          icon: "quest",
          position: bb.position,
          nameKey: bb.nameKey
        }] : []
      }
    }

    function lb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb.position;
      const Vb = Yb[0] - Lb[0],
        Hb = Yb[2] - Lb[2];
      return {
        ...bb,
        position: Yb,
        offset: wb.b.computeShortestRotation(Qb, (0, wb.Nb)([Vb, 0, Hb])),
        distance: Math.hypot(Vb, Yb[1] - Lb[1], Hb)
      }
    }
    let Nb;

    function sb(bb, Lb) {
      var Qb;
      return (null === (Qb = Nb) || void 0 === Qb ? void 0 : Qb.locale) !== Lb && (Nb = {
        locale: Lb,
        near: new Intl.NumberFormat(Lb, {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        }),
        far: new Intl.NumberFormat(Lb, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 0
        })
      }), (bb < 10 ? Nb.near : Nb.far).format(bb)
    }
    class xb {
      constructor() {
        this.providers = new Map, this.candidates = [], this.refreshAt = 0
      }
      register(bb) {
        return this.providers.set(bb.id, bb), this.refreshAt = 0, () => {
          this.providers.get(bb.id) === bb && (this.providers.delete(bb.id), this.refreshAt = 0)
        }
      }
      frame(bb, Lb, Qb) {
        if (Qb >= this.refreshAt) {
          this.refreshAt = Qb + 200, this.candidates = [];
          for (const Lb of this.providers.values()) {
            if (!Lb.enabled) continue;
            const Qb = Lb.getPoints().map((Lb => {
              const Qb = Lb.position;
              return {
                point: Lb,
                distance: Math.hypot(Qb[0] - bb[0], Qb[1] - bb[1], Qb[2] - bb[2])
              }
            })).filter((bb => bb.distance <= Lb.range)).sort(((bb, Lb) => bb.distance - Lb.distance)).slice(0, Lb.limit);
            for (const {
                point: bb
              }
              of Qb) this.candidates.push({
              provider: Lb,
              point: bb
            })
          }
        }
        const Yb = [];
        for (const {
            point: Vb,
            provider: Hb
          }
          of this.candidates) {
          if (!Hb.enabled) continue;
          const Qb = Hb.KJ ? Hb.KJ(Vb) : Vb.position;
          if (Qb) {
            const Hb = lb(Vb, bb, Lb, Qb);
            Math.abs(Hb.offset) <= Xb && Yb.push(Hb)
          }
        }
        return Yb
      }
      dispose() {
        this.providers.clear(), this.candidates = []
      }
    }
    var zb = Qb(3861),
      Pb = Qb(73);
    const gb = [{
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
      Jb = gb.length;

    function eb(bb) {
      return bb >= Jb ? 1 : bb + 1
    }
    const Kb = "skyblockQuests",
      pb = Object.freeze({
        easy: "skyblockGame:difficultyEasy",
        medium: "skyblockGame:difficultyMedium",
        hard: "skyblockGame:difficultyHard",
        insane: "skyblockGame:difficultyInsane"
      }),
      Mb = Object.freeze({
        easy: "#77b326",
        medium: "#eac03d",
        hard: "#df7622",
        insane: "#e74d4d"
      });

    function ob(bb) {
      let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      const Qb = Math.max(0, Math.floor(bb)),
        Yb = Math.floor(Qb % 1e3 / 100),
        Vb = Math.floor(Qb / 1e3),
        Hb = Vb % 60,
        Sb = Math.floor(Vb / 60),
        rb = Sb % 60,
        fb = Math.floor(Sb / 60),
        mb = bb => bb < 10 ? `0${bb}` : String(bb),
        Ab = Lb ? `.${Yb}` : "";
      return fb > 0 ? `${fb}:${mb(rb)}:${mb(Hb)}${Ab}` : `${rb}:${mb(Hb)}${Ab}`
    }
    const jb = "skyblockDevQuests",
      Ib = "none",
      Eb = {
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
      Ob = "Compressed Messy Stone",
      Bb = {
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
      hb = ["Stone", "Diorite", "Andesite", "Granite"],
      tb = new Set(hb),
      Cb = (Object.keys(Bb), {
        "Pure Coal Ore": "Coal Ore",
        "Pure Iron Ore": "Iron Ore",
        "Pure Gold Ore": "Gold Ore",
        "Pure Diamond Ore": "Diamond Ore",
        "Pure Moonstone Ore": "Moonstone Ore"
      });
    const qb = ["Magmasteel Helmet", "Magmasteel Chestplate", "Magmasteel Gauntlets", "Magmasteel Leggings", "Magmasteel Boots"];

    function ub(bb, Lb) {
      const Qb = Math.floor(5 * bb / (2 * Lb + 1));
      return Math.min(4, Math.max(0, Qb))
    }
    var cb = Qb(773);
    var yb = Qb(39619);
    var Wb = Qb(42169),
      Db = Qb(3852),
      Ub = Qb(30),
      Zb = Qb(11067);
    const nb = ["foraging", "combat", "mining", "farming", "fishing", "exploration"],
      vb = 1e3;

    function Rb(bb) {
      return Math.max(0, bb)
    }

    function db(bb) {
      return 1 + .01 * Rb(bb)
    }

    function bL(bb) {
      return 1 + .005 * Rb(bb)
    }

    function LL(bb) {
      return 1 + .005 * Rb(bb)
    }

    function QL(bb) {
      return .01 * Rb(bb)
    }

    function YL(bb) {
      return 150 / (150 + Rb(bb))
    }

    function VL(bb) {
      return 1 + .002 * Rb(bb)
    }

    function HL(bb) {
      return Math.round(10 * bb) / 10
    }

    function SL(bb, Lb) {
      switch (bb) {
        case "foraging":
          return {
            translationKey: "skyblockGame:foragingBenefit", percent: HL(100 * (bL(Lb) - 1))
          };
        case "combat":
          return {
            translationKey: "skyblockGame:combatBenefit", percent: HL(100 * (db(Lb) - 1))
          };
        case "mining":
          return {
            translationKey: "skyblockGame:miningBenefit", percent: HL(100 * (LL(Lb) - 1))
          };
        case "farming":
          return {
            translationKey: "skyblockGame:farmingBenefit", percent: HL(100 * QL(Lb))
          };
        case "fishing":
          return {
            translationKey: "skyblockGame:fishingBenefit", percent: HL(100 * (1 - YL(Lb)))
          };
        case "exploration":
          return {
            translationKey: "skyblockGame:explorationBenefit", percent: HL(100 * (VL(Lb) - 1))
          }
      }
    }

    function rL(bb) {
      return "farming" === bb ? 200 : 100
    }

    function fL(bb, Lb) {
      if (!Number.isSafeInteger(bb) || bb < 0) throw new Error("Skill XP must be a non-negative safe integer");
      const Qb = rL(Lb),
        Yb = bb => function(bb, Lb) {
          return rL(bb) * Lb * (Lb + 1) / 2
        }(Lb, bb);
      let Vb = Math.min(vb, Math.floor((Math.sqrt(8 * bb / Qb + 1) - 1) / 2));
      return Vb < vb && Yb(Vb + 1) <= bb ? Vb++ : Yb(Vb) > bb && Vb--, {
        totalXp: bb,
        level: Vb,
        xpIntoLevel: bb - Yb(Vb),
        xpForNextLevel: Vb === vb ? null : Qb * (Vb + 1)
      }
    }
    const mL = new Set(["Apple Block", "Plum Block", "Coconut Block", "Pear Block", "Cherry Block", "Mango Block", "Banana Block"]);

    function AL(bb) {
      return mL.has(bb)
    }
    const FL = new Set(wb.yb);

    function wL(bb) {
      return FL.has(bb)
    }
    new Set(["Watermelon", "Melon", "Wheat|FreshlyGrown", "Rice|FreshlyGrown", "Corn Plant|FreshlyGrown", "Chili Pepper Plant|FreshlyGrown", "Chili Pepper Plant|Lava|FreshlyGrown", "Tomato Plant|FreshlyGrown", "Tomato Plant|Top|FreshlyGrown", "Carrot Plant|FreshlyGrown", "Potato Plant|FreshlyGrown", "Sugar Cane Plant|FreshlyGrown", "Sugar Cane Plant|Top|FreshlyGrown", "Coffee Plant|FreshlyGrown", "Lettuce Plant|FreshlyGrown", "Cauliflower Plant|FreshlyGrown", "Parsnip Plant|FreshlyGrown", "Red Cabbage Plant|FreshlyGrown", "Beetroot Plant|FreshlyGrown"]);
    const XL = {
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
      GL = {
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
      TL = {
        ...GL,
        ...Object.fromEntries(Object.entries(Cb).map((bb => {
          let [Lb, Qb] = bb;
          return [Lb, 9 * GL[Qb]]
        })))
      },
      kL = {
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
      iL = {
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
    const aL = {
        foraging: "Iron Axe",
        combat: "Iron Sword",
        mining: "Iron Pickaxe",
        farming: "Iron Hoe",
        fishing: "Rusty Rod",
        exploration: "Compass"
      },
      lL = {
        foraging: [80, 220, 100],
        combat: [240, 70, 70],
        mining: [60, 220, 240],
        farming: [245, 220, 60],
        fishing: [70, 120, 245],
        exploration: [255, 180, 70]
      };

    function NL(bb) {
      return `rgb(${lL[bb].join(", ")})`
    }

    function sL(bb, Lb, Qb) {
      if (!Qb) return bb(Lb);
      const Yb = {};
      for (const [Vb, Hb] of Object.entries(Qb)) Yb[Vb] = "string" === typeof Hb ? Hb : bb(Hb.translationKey);
      return bb(Lb, Yb)
    }
    class xL {
      constructor(bb, Lb) {
        this.now = bb, this.getJournal = Lb, this.pending = [], this.current = null, this.followUp = null, this.shownAt = 0, this.expiresAt = 0, this.token = 0, this.zA = !1, this.onShown = () => {}
      }
      enqueue(bb) {
        const Lb = zL(bb);
        if (Lb) this.pending.push(bb);
        else {
          const Lb = this.pending.findIndex(zL);
          this.pending.splice(-1 === Lb ? this.pending.length : Lb, 0, bb)
        }
        return (null === this.current || null !== this.followUp && !Lb) && (this.advance(), !0)
      }
      setHeld(bb) {
        return this.zA = bb, !bb && null === this.current && this.pending.length > 0 && (this.advance(), !0)
      }
      pF() {
        const bb = this.getJournal(),
          Lb = this.followUp;
        if (null !== this.current && this.now() >= this.expiresAt) return this.showFollowUp(null === Lb ? this.findFollowUp(this.current) : null), !0;
        if ("explore" === (null === Lb || void 0 === Lb ? void 0 : Lb.kind) && bb && bb.active.length > 0) return this.showFollowUp(this.findFollowUp(this.current)), !0;
        if ("step" === (null === Lb || void 0 === Lb ? void 0 : Lb.kind)) {
          const bb = this.findFollowUp(this.current);
          if ("step" !== (null === bb || void 0 === bb ? void 0 : bb.kind) || bb.questId !== Lb.questId || bb.step.id !== Lb.step.id) return this.showFollowUp(bb, this.expiresAt), !0
        }
        return !1
      }
      clear() {
        this.pending = [], this.current = null, this.followUp = null, this.expiresAt = 0
      }
      getView(bb, Lb, Qb) {
        var Yb, Vb, Hb, Sb;
        if (null === this.current) return null;
        if ("skillLevel" === this.current.questCompletionKind) return this.getSkillLevelView(this.current, bb, Qb);
        if ("landmark" === this.current.questCompletionKind) return this.getLandmarkView(this.current, bb);
        if ("npcNote" === this.current.questCompletionKind) return this.getNpcNoteView(this.current, bb, Lb);
        const {
          questCompletionKind: rb,
          questCompletionNameKey: fb
        } = this.current, mb = "step" === this.current.questCompletionKind ? this.current.questCompletionNameParams : void 0, Ab = "quest" === this.current.questCompletionKind ? this.current.questCompletionCoins : 0, Fb = "step" === (null === (Yb = this.followUp) || void 0 === Yb ? void 0 : Yb.kind) ? this.followUp : null, wb = "explore" === (null === (Vb = this.followUp) || void 0 === Vb ? void 0 : Vb.kind);
        let Xb;
        return Xb = wb ? bb("skyblockGame:questExploreTitle") : null !== Fb ? "quest" === rb ? bb("skyblockGame:questNextQuestTitle", {
          quest: bb(Fb.questNameKey)
        }) : bb("skyblockGame:questNextStepTitle") : bb("started" === rb ? "skyblockGame:questStartedTitle" : "quest" === rb ? "skyblockGame:questCompletedTitle" : "skyblockGame:subquestCompletedTitle"), {
          token: this.token,
          kind: null === this.followUp ? rb : "step",
          phase: null === this.followUp ? "completion" : "next",
          title: Xb,
          name: wb ? Lb("skyblockGame:questExploreName") : null !== Fb ? sL(Lb, Fb.step.nameKey, Fb.step.nameParams) : sL(Lb, fb, mb),
          description: wb ? Lb("skyblockGame:questExploreDescription") : null === Fb ? null : sL(Lb, Fb.step.descriptionKey, Fb.step.descriptionParams),
          reward: null === this.followUp && Ab > 0 ? Lb("skyblockGame:questCoinRewardSuffix", {
            amount: Ab.toLocaleString(Qb)
          }) : null,
          iconItem: null !== (Hb = null === Fb || void 0 === Fb ? void 0 : Fb.step.questIconItem) && void 0 !== Hb ? Hb : null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null !== Fb && (null === (Sb = this.getJournal()) || void 0 === Sb ? void 0 : Sb.trackedQuestId) === Fb.questId ? Fb.step.nameKey : null
        }
      }
      getSkillLevelView(bb, Lb, Qb) {
        let {
          skill: Yb,
          beforeLevel: Vb,
          level: Hb
        } = bb;
        const Sb = SL(Yb, Vb),
          rb = SL(Yb, Hb);
        return {
          token: this.token,
          kind: "skillLevel",
          phase: "completion",
          title: Lb(`skyblockGame:${Yb}`),
          name: Lb("skyblockGame:skillLevelUp", {
            to: Hb.toLocaleString(Qb)
          }),
          description: Sb.percent === rb.percent ? null : Lb(`${rb.translationKey}Change`, {
            before: Sb.percent.toLocaleString(Qb),
            after: rb.percent.toLocaleString(Qb)
          }),
          reward: null,
          iconItem: aL[Yb],
          accent: NL(Yb),
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getLandmarkView(bb, Lb) {
        let {
          landmarkNameKey: Qb
        } = bb;
        return {
          token: this.token,
          kind: "landmark",
          phase: "completion",
          title: Lb("skyblockGame:landmarkDiscovered"),
          name: Lb(Qb),
          description: null,
          reward: null,
          iconItem: null,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      getNpcNoteView(bb, Lb, Qb) {
        let {
          titleKey: Yb,
          textKey: Vb,
          params: Hb = {},
          nameKeys: Sb = {},
          iconItem: rb = null
        } = bb;
        const fb = {
          ...Hb
        };
        for (const [mb, Ab] of Object.entries(Sb)) fb[mb] = Lb(Ab);
        return {
          token: this.token,
          kind: "npcNote",
          phase: "completion",
          title: Lb(Yb),
          name: Qb(Vb, fb),
          description: null,
          reward: null,
          iconItem: rb,
          accent: null,
          durationMs: this.expiresAt - this.shownAt,
          waypointNameKey: null
        }
      }
      durationMs() {
        var bb;
        if (null !== this.followUp) return 5600;
        switch (null === (bb = this.current) || void 0 === bb ? void 0 : bb.questCompletionKind) {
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
      showFollowUp(bb, Lb) {
        null === bb || this.zA ? this.advance() : (this.followUp = bb, this.token++, this.shownAt = this.now(), this.expiresAt = null !== Lb && void 0 !== Lb ? Lb : this.shownAt + this.durationMs())
      }
      findFollowUp(bb) {
        var Lb;
        const Qb = this.getJournal();
        if (!Qb || this.hasPendingQuestPopup() || zL(bb)) return null;
        const Yb = "started" === bb.questCompletionKind ? Qb.active.some((Lb => Lb.id === bb.questCompletionQuestId)) : "quest" === bb.questCompletionKind ? Qb.completed.some((Lb => Lb.id === bb.questCompletionQuestId)) : [...Qb.active, ...Qb.completed].some((Lb => Lb.id === bb.questCompletionQuestId && Lb.subquests.some((Lb => Lb.id === bb.questCompletionStepId && "completed" === Lb.status))));
        if (!Yb) return null;
        if ("quest" === bb.questCompletionKind && 0 === Qb.active.length && !this.hasPendingQuestPopup()) return {
          kind: "explore"
        };
        const Vb = Qb.active.find((bb => bb.id === Qb.trackedQuestId)),
          Hb = null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb.subquests.find((bb => "ready" === bb.status))) && void 0 !== Lb ? Lb : null === Vb || void 0 === Vb ? void 0 : Vb.subquests.find((bb => "active" === bb.status));
        return Hb ? {
          kind: "step",
          questId: Vb.id,
          questNameKey: Vb.nameKey,
          step: Hb
        } : null
      }
      hasPendingQuestPopup() {
        return this.pending.some((bb => !zL(bb)))
      }
      advance() {
        var bb;
        this.current = this.zA ? null : null !== (bb = this.pending.shift()) && void 0 !== bb ? bb : null, this.followUp = null, null !== this.current && (this.token++, this.shownAt = this.now(), this.expiresAt = this.shownAt + this.durationMs(), this.onShown(this.current.questCompletionKind))
      }
    }

    function zL(bb) {
      return PL(bb.questCompletionKind)
    }

    function PL(bb) {
      return "skillLevel" === bb || "landmark" === bb || "npcNote" === bb
    }
    var gL = Qb(42185),
      JL = Qb(42187),
      eL = Qb(42131),
      KL = Qb(3548);
    const pL = [{
      lobes: [3, 4],
      amount: [.04, .055]
    }, {
      lobes: [5, 6, 7],
      amount: [.025, .035]
    }];

    function ML(bb) {
      const Lb = new KL.h(bb);
      return {
        radius: 45,
        squareness: 3,
        wobbles: pL.map((bb => {
          let {
            lobes: Qb,
            amount: Yb
          } = bb;
          return {
            lobes: Qb[Math.floor(Lb.next() * Qb.length)],
            amount: Yb[0] + Lb.next() * (Yb[1] - Yb[0]),
            phase: 2 * Lb.next() * Math.PI
          }
        })),
        samples: 160
      }
    }

    function oL(bb) {
      let {
        radius: Lb,
        squareness: Qb,
        wobbles: Yb,
        samples: Vb
      } = bb;
      const Hb = [];
      for (let Sb = 0; Sb < Vb; Sb++) {
        const bb = 2 * Math.PI * Sb / Vb,
          rb = Math.cos(bb),
          fb = Math.sin(bb),
          mb = Lb * (Math.abs(rb) ** Qb + Math.abs(fb) ** Qb) ** (-1 / Qb) * Yb.reduce(((Lb, Qb) => {
            let {
              lobes: Yb,
              amount: Vb,
              phase: Hb
            } = Qb;
            return Lb + Vb * Math.sin(Yb * bb + Hb)
          }), 1);
        Hb.push(`${(50+mb*rb).toFixed(2)} ${(50+mb*fb).toFixed(2)}`)
      }
      return `M${Hb.join("L")}Z`
    }
    var jL = Qb(4423);
    const IL = ".InGameHeaderContainer, .TopRightElementsLeft > :not(.TopRightAlerts), .TopRightAlerts > *, .TopRightElementsRight > *, .MiddleTextTopContainer";
    class EL {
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
        }, this.stopLayout = null, this.stopWaypoint = null, this.stopWaypointOrigin = null, this.waypointOriginToken = null, this.waypointLaunch = null, this.markers = new Map, this.cardinals = [], this.frame = null, this.lG = !1, this.mountCompass = bb => {
          var Lb;
          if (null === (Lb = this.stopLayout) || void 0 === Lb || Lb.call(this), this.stopLayout = null, this.markers.clear(), this.cardinals = [], this.compass = null, !bb || this.lG) return;
          const Qb = bb.querySelector(".SkyblockCompassTrack");
          this.compass = {
            root: bb,
            track: Qb,
            label: bb.querySelector(".SkyblockCompassLabel")
          }, Qb.replaceChildren();
          for (let Vb = 0; Vb < 4; Vb++) {
            const bb = document.createElement("span");
            bb.className = "SkyblockCompassCardinal", Qb.appendChild(bb), this.cardinals.push(bb)
          }
          const Yb = (0, eL.e)(IL, [bb], this.layout);
          this.stopLayout = () => {
            Yb(), Qb.replaceChildren()
          }, this.render(this.frame)
        }, this.mountTerrain = bb => {
          this.terrain = this.lG ? null : bb, this.render(this.frame)
        }, this.mountMinimapSearchArea = bb => {
          this.mountSearchArea("minimap", bb)
        }, this.mountMapSearchArea = bb => {
          this.mountSearchArea("map", bb)
        }, this.mountPlayer = bb => {
          this.player = this.lG ? null : bb, this.render(this.frame)
        }, this.mountWaypoint = bb => {
          var Lb, Qb;
          if (null === (Lb = this.stopWaypoint) || void 0 === Lb || Lb.call(this), this.stopWaypoint = null, this.waypoint = null, this.markerIcon = null, !bb || this.lG) return;
          const Yb = bb.querySelector(".SkyblockQuestWaypointMarker");
          Yb.replaceChildren((0, JL.e)("quest")), this.markerIcon = "quest", this.waypoint = {
            root: bb,
            marker: Yb,
            clip: bb.querySelector(".SkyblockQuestWaypointTextClip"),
            text: bb.querySelector(".SkyblockQuestWaypointText"),
            label: bb.querySelector(".SkyblockQuestWaypointLabel"),
            distance: bb.querySelector(".SkyblockQuestWaypointDistance"),
            hint: bb.querySelector(".SkyblockQuestWaypointHint")
          };
          const Vb = () => {
              this.waypointMarkerSize = {
                width: Yb.offsetWidth,
                height: Yb.offsetHeight
              }, this.waypointInset = {
                x: Yb.offsetWidth / 2 + 8,
                top: Yb.offsetHeight + 8,
                bottom: 8
              }
            },
            Hb = new ResizeObserver((() => {
              Vb(), this.render(this.frame)
            }));
          Hb.observe(Yb, {
            box: "border-box"
          });
          const Sb = () => {
            this.viewport = {
              width: window.innerWidth,
              height: window.innerHeight
            }
          };
          window.addEventListener("resize", Sb), null === (Qb = window.visualViewport) || void 0 === Qb || Qb.addEventListener("resize", Sb), this.stopWaypoint = () => {
            var bb;
            Hb.disconnect(), window.removeEventListener("resize", Sb), null === (bb = window.visualViewport) || void 0 === bb || bb.removeEventListener("resize", Sb)
          }, Sb(), Vb(), this.render(this.frame)
        }, this.mountWaypointOrigin = bb => {
          var Lb;
          if (null === (Lb = this.stopWaypointOrigin) || void 0 === Lb || Lb.call(this), this.stopWaypointOrigin = null, this.waypointLaunch = null, this.waypointOriginToken = bb && !this.lG ? Number(bb.dataset.notificationToken) : null, bb && !this.lG && !(0, jL.d)()) {
            const Lb = {
              nameKey: bb.dataset.waypointNameKey,
              x: 0,
              y: 0,
              startedAt: null
            };
            this.waypointLaunch = Lb;
            const Qb = () => {
                const Qb = bb.getBoundingClientRect();
                Lb.x = (Qb.left + Qb.width / 2) / window.innerWidth * 100, Lb.y = (Qb.top + Qb.height / 2) / window.innerHeight * 100
              },
              Yb = new ResizeObserver(Qb);
            Yb.observe(bb.parentElement), Yb.observe(bb), window.addEventListener("resize", Qb), this.stopWaypointOrigin = () => {
              Yb.disconnect(), window.removeEventListener("resize", Qb)
            }, Qb()
          }
          this.render(this.frame)
        }, this.layout = () => {
          if (!this.compass) return;
          const bb = this.compass.root,
            Lb = getComputedStyle(bb),
            Qb = getComputedStyle(document.documentElement),
            Yb = parseFloat(Qb.fontSize),
            Vb = parseFloat(Lb.getPropertyValue("--compass-icon-size")) * Yb,
            Hb = "1" === Lb.getPropertyValue("--compass-fit-top").trim(),
            Sb = Hb ? 1 : 8,
            rb = Array.from(document.querySelectorAll(IL), (bb => {
              var Lb;
              return (null !== (Lb = bb.querySelector(".MiddleTextTop")) && void 0 !== Lb ? Lb : bb).getBoundingClientRect()
            })).filter((bb => bb.width > 0 && bb.height > 0));
          let fb = (parseFloat(Qb.getPropertyValue("--notchTop")) || 0) + Sb,
            mb = "";
          if (Hb) {
            const Lb = window.innerWidth / 2,
              Qb = bb.getBoundingClientRect().height,
              Hb = [fb, ...rb.map((bb => Math.max(fb, bb.bottom + Sb)))].sort(((bb, Lb) => bb - Lb));
            for (const bb of Hb) {
              let Hb = Lb - 8;
              for (const Yb of rb) Yb.bottom + Sb <= bb || Yb.top >= bb + Qb + Sb || (Hb = Math.min(Hb, Yb.right <= Lb ? Lb - Yb.right - 8 : Yb.left - Lb - 8));
              const Ab = 2 * Hb - Vb;
              if (Ab >= 16 * Yb) {
                mb = `${Ab}px`, fb = bb;
                break
              }
            }
          }
          bb.style.maxWidth !== mb && (bb.style.maxWidth = mb);
          const Ab = bb.getBoundingClientRect(),
            Fb = this.compassSize.trackHalfWidth;
          if (Ab.width > 0) {
            const bb = this.compass.track.getBoundingClientRect();
            this.compassSize = {
              trackHalfWidth: bb.width / 2,
              screenHalfWidth: window.innerWidth / 2
            }, this.compassSpacing = 4 * Vb / bb.width
          }
          if (!mb)
            for (const wb of rb) wb.right > Ab.left - 8 && wb.left < Ab.right + 8 && (fb = Math.max(fb, wb.bottom + Sb));
          bb.style.top = `${fb}px`, this.compassSize.trackHalfWidth !== Fb && this.render(this.frame)
        }
      }
      mountSearchArea(bb, Lb) {
        this.searchAreas[bb] = this.lG ? null : Lb, this.render(this.frame)
      }
      render(bb) {
        if (this.lG) return;
        if (this.frame = bb, this.compass && (OL(this.compass.root, !bb), bb)) {
          const Lb = this.compassSize.trackHalfWidth / 50;
          bb.compass.cardinals.forEach(((bb, Qb) => {
            const Yb = this.cardinals[Qb];
            Yb.textContent !== bb.name && (Yb.textContent = bb.name), OL(Yb, bb.hidden), Yb.style.translate = bb.left * Lb + "px"
          }));
          const Qb = new Set;
          bb.compass.markers.forEach(((Yb, Vb) => {
            var Hb;
            Qb.add(Yb.id);
            let Sb = this.markers.get(Yb.id);
            Sb || (Sb = document.createElement("span"), Sb.className = "SkyblockCompassMarker", this.markers.set(Yb.id, Sb), this.compass.track.appendChild(Sb)), Sb.dataset.icon !== Yb.icon && (Sb.dataset.icon = Yb.icon, Sb.replaceChildren((0, JL.e)(Yb.icon))), Sb.style.color = null !== (Hb = Yb.colour) && void 0 !== Hb ? Hb : "", Sb.style.translate = Yb.left * Lb + "px", Sb.style.zIndex = String(bb.compass.markers.length - Vb), Sb.title !== Yb.name && (Sb.title = Yb.name)
          }));
          for (const [bb, Yb] of this.markers) Qb.has(bb) || (Yb.remove(), this.markers.delete(bb));
          this.compass.label.textContent !== bb.compass.label && (this.compass.label.textContent = bb.compass.label)
        }
        this.terrain && (OL(this.terrain, !(null !== bb && void 0 !== bb && bb.minimap)), null !== bb && void 0 !== bb && bb.minimap && (this.terrain.style.transform = bb.minimap.transform, this.terrain.style.setProperty("--minimap-icon-rotation", bb.minimap.iconRotation)));
        const Lb = null === bb || void 0 === bb ? void 0 : bb.searchArea;
        for (const Qb of [this.searchAreas.minimap, this.searchAreas.map])
          if (Qb && (OL(Qb, !Lb), Lb)) {
            if (this.searchAreaPath.seed !== Lb.shapeSeed && (this.searchAreaPath = {
                seed: Lb.shapeSeed,
                d: oL(ML(Lb.shapeSeed))
              }), Qb.dataset.shapeSeed !== Lb.shapeSeed) {
              Qb.dataset.shapeSeed = Lb.shapeSeed;
              for (const bb of Qb.querySelectorAll("path")) bb.setAttribute("d", this.searchAreaPath.d)
            }
            Qb.style.left = `${Lb.left}%`, Qb.style.top = `${Lb.top}%`, Qb.style.width = `${Lb.width}%`, Qb.style.height = `${Lb.height}%`
          } if (this.player && (OL(this.player, !(null !== bb && void 0 !== bb && bb.player) || bb.player.hidden), null !== bb && void 0 !== bb && bb.player && (this.player.style.left = `${bb.player.left}%`, this.player.style.top = `${bb.player.top}%`, this.player.style.setProperty("--map-player-rotation", bb.player.rotation))), this.waypoint) {
          const {
            root: Lb,
            marker: Qb,
            clip: Yb,
            text: Vb,
            label: Hb,
            distance: Sb,
            hint: rb
          } = this.waypoint, fb = !(null !== bb && void 0 !== bb && bb.waypoint) || null !== bb.waypoint.popupToken && bb.waypoint.popupToken !== this.waypointOriginToken;
          OL(Lb, fb);
          let mb = 1;
          const Ab = this.waypointLaunch;
          if (!fb && Ab && bb.waypoint.nameKey === Ab.nameKey) {
            const bb = performance.now();
            Ab.startedAt ??= bb, mb = Math.min(1, Math.max(0, (bb - Ab.startedAt - 450) / 1e3)), Qb.style.opacity = String(Math.min(1, (bb - Ab.startedAt) / 150)), 1 === mb && (this.waypointLaunch = null)
          } else Qb.style.opacity = "", Ab && null !== Ab.startedAt && (this.waypointLaunch = null);
          if (Lb.classList.toggle("Launching", mb < 1), null !== bb && void 0 !== bb && bb.waypoint) {
            const Lb = this.waypointInset,
              fb = "quest_talk" === bb.waypoint.markerIcon ? function(bb, Lb, Qb) {
                if (!bb.text || null === bb.blockHeight || 0 === bb.nearness) return bb;
                const Yb = bb.blockHeight / 100 * Qb.height,
                  Vb = -bb.nearness * (BL * Yb + Lb.width / 2),
                  Hb = bb.nearness * (hL * Yb + Lb.height / 2);
                return {
                  ...bb,
                  text: {
                    x: bb.text.x + Vb / Qb.width * 100,
                    y: bb.text.y + Hb / Qb.height * 100
                  }
                }
              }(bb.waypoint, this.waypointMarkerSize, this.viewport) : bb.waypoint,
              Fb = (0, gL.b)(fb, Lb, this.viewport),
              wb = mb * mb * (3 - 2 * mb),
              Xb = mb < 1 ? Ab.x + (Fb.x - Ab.x) * wb : Fb.x,
              Gb = mb < 1 ? Ab.y + (Fb.y - Ab.y) * wb : Fb.y;
            Qb.style.translate = `${Xb}vw ${Gb}vh`, Yb.style.clipPath = `inset(${Lb.top}px ${Lb.x}px ${Lb.bottom}px)`, OL(Vb, mb < 1 || !bb.waypoint.text), Vb.style.opacity = String(1 - bb.waypoint.nearness), bb.waypoint.text && (Vb.style.translate = `${bb.waypoint.text.x}vw ${bb.waypoint.text.y}vh`), Hb.textContent !== bb.waypoint.name && (Hb.textContent = bb.waypoint.name), this.markerIcon !== bb.waypoint.markerIcon && (this.markerIcon = bb.waypoint.markerIcon, Qb.replaceChildren((0, JL.e)(this.markerIcon))), Sb.textContent !== bb.waypoint.distance && (Sb.textContent = bb.waypoint.distance), OL(rb, null === bb.waypoint.hint), null !== bb.waypoint.hint && rb.textContent !== bb.waypoint.hint && (rb.textContent = bb.waypoint.hint)
          }
        }
      }
      dispose() {
        var bb, Lb;
        this.mountWaypointOrigin(null), this.render(null), null === (bb = this.stopLayout) || void 0 === bb || bb.call(this), this.stopLayout = null, null === (Lb = this.stopWaypoint) || void 0 === Lb || Lb.call(this), this.stopWaypoint = null, this.compass = null, this.terrain = null, this.searchAreas = {
          minimap: null,
          map: null
        }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.lG = !0
      }
    }

    function OL(bb, Lb) {
      bb.hidden !== Lb && (bb.hidden = Lb)
    }
    const BL = .55,
      hL = .6;
    var tL = Qb(42160);
    const CL = {
      talk: "quest_talk",
      search: "quest_search"
    };
    class qL {
      constructor(bb, Lb, Qb, Yb) {
        this.map = bb, this.quests = Lb, this.compass = Qb, this.display = new EL, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.lG = !1, this.snapshot = null, this.texts = new Map, this.translate = Yb
      }
      setTranslator(bb, Lb) {
        this.translate = bb, this.locale = Lb, this.metresFormat = new Intl.NumberFormat(Lb), this.texts.clear()
      }
      translateCached(bb, Lb) {
        const Qb = void 0 === Lb ? bb : `${bb} ${Lb}`;
        let Yb = this.texts.get(Qb);
        return void 0 === Yb && (this.texts.size >= 500 && this.texts.clear(), Yb = this.translate(bb, void 0 === Lb ? void 0 : {
          distance: Lb
        }), this.texts.set(Qb, Yb)), Yb
      }
      getSnapshot() {
        return this.snapshot
      }
      afterRender(bb, Lb, Qb) {
        if (this.lG) return;
        if (!bb) return this.snapshot = null, void this.display.render(null);
        const Yb = this.map.getSnapshot().map,
          Vb = Qb.cameraHeading,
          Sb = {
            ...this.display.compassSize,
            tanHalfFovX: Qb.tanHalfFovX,
            pitch: Qb.cameraPitch
          },
          rb = [];
        if (Yb)
          for (const Hb of this.compass.frame(bb, Vb, Lb)) {
            const bb = Gb(Hb.offset, Sb);
            null !== bb && rb.push({
              ...Hb,
              left: bb
            })
          }
        const fb = function(bb, Lb) {
            const Qb = [],
              Yb = bb => "quest" === bb.kind ? bb.distance - 1 : bb.distance,
              Vb = [...bb].sort(((bb, Lb) => Yb(bb) - Yb(Lb) || bb.id.localeCompare(Lb.id)));
            for (const Hb of Vb) {
              let bb = !1;
              if ("quest" !== Hb.kind)
                for (const Yb of Qb)
                  if (Math.abs(Yb.left - Hb.left) < Lb) {
                    bb = !0;
                    break
                  } bb || Qb.push(Hb)
            }
            return Qb
          }(rb, this.display.compassSpacing),
          mb = function(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 36,
              Qb = null;
            for (const Yb of bb) Math.abs(Yb.offset) <= Lb && (!Qb || Yb.distance < Qb.distance || Yb.distance === Qb.distance && Math.abs(Yb.offset) < Math.abs(Qb.offset)) && (Qb = Yb);
            return Qb
          }(fb),
          Ab = bb => {
            var Lb;
            return null !== (Lb = bb.displayName) && void 0 !== Lb ? Lb : this.translateCached(bb.nameKey)
          },
          Fb = {
            compass: {
              markers: fb.map((bb => ({
                id: bb.id,
                icon: bb.icon,
                colour: bb.colour,
                name: Ab(bb),
                left: bb.left
              }))),
              cardinals: tL.d.map((bb => {
                let {
                  name: Lb,
                  bearing: Qb
                } = bb;
                const Yb = Gb(wb.b.computeShortestRotation(Vb, Qb), Sb);
                return {
                  name: Lb,
                  left: null !== Yb && void 0 !== Yb ? Yb : 0,
                  hidden: null === Yb
                }
              })),
              label: mb ? `${Ab(mb)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",sb(mb.distance,this.locale))}` : ""
            },
            minimap: null,
            searchArea: null,
            player: null,
            waypoint: null
          };
        if (null !== Yb && void 0 !== Yb && Yb.background) {
          const Lb = bb[0] - Yb.mapOrigin[0],
            Qb = bb[2] - Yb.mapOrigin[2],
            {
              rotation: Sb,
              transform: rb
            } = (0, Hb.g)(Lb, Qb, Vb, Yb.background.bounds);
          Fb.minimap = {
            transform: rb,
            iconRotation: -Sb + "rad"
          };
          const [fb, mb] = (0, Hb.d)(Lb, Qb, Yb.background.bounds);
          Fb.player = {
            left: fb,
            top: mb,
            hidden: fb < 0 || mb < 0 || fb > 100 || mb > 100,
            rotation: -Sb + "rad"
          }
        }
        const {
          waypoint: Xb
        } = this.quests.getSnapshot();
        if ("search" === (null === Xb || void 0 === Xb ? void 0 : Xb.questMarkerIcon) && null !== Yb && void 0 !== Yb && Yb.background) {
          const {
            bounds: bb
          } = Yb.background, [Lb, Qb] = (0, Hb.d)(Xb.position[0] - Yb.mapOrigin[0], Xb.position[2] - Yb.mapOrigin[2], bb);
          Fb.searchArea = {
            left: Lb,
            top: Qb,
            width: 6400 / (bb.mapMaxX - bb.mapMinX),
            height: 6400 / (bb.mapMaxZ - bb.mapMinZ),
            shapeSeed: Xb.nameKey
          }
        }
        const Tb = this.quests.getNotificationSnapshot(),
          kb = "completion" === (null === Tb || void 0 === Tb ? void 0 : Tb.phase) && !PL(Tb.kind);
        if (Xb && !kb) {
          const Lb = Math.hypot(...Xb.position.map(((Lb, Qb) => Lb - bb[Qb]))),
            Yb = Math.round(Lb),
            Vb = "talk" === Xb.questMarkerIcon ? Math.min(1, Math.max(0, (10 - Lb) / 5)) : 0,
            Hb = Qb.projectWorldPosToViewport(Xb.position),
            Sb = Hb && Qb.projectWorldPosToViewport([Xb.position[0], Xb.position[1] - 1, Xb.position[2]]);
          Fb.waypoint = {
            ...Qb.projectWorldPosToScreenPos(Xb.position),
            text: Hb,
            nearness: Vb * Vb * (3 - 2 * Vb),
            blockHeight: Hb && Sb ? Sb.y - Hb.y : null,
            name: this.translateCached(Xb.nameKey),
            nameKey: Xb.nameKey,
            markerIcon: Xb.questMarkerIcon ? CL[Xb.questMarkerIcon] : "quest",
            popupToken: (null === Tb || void 0 === Tb ? void 0 : Tb.waypointNameKey) === Xb.nameKey ? Tb.token : null,
            distance: this.translateCached("skyblockGame:waypointDistance", this.metresFormat.format(Yb)),
            hint: "search" === Xb.questMarkerIcon && Math.hypot(Xb.position[0] - bb[0], Xb.position[2] - bb[2]) <= 32 ? this.translateCached("skyblockGame:waypointSearchHint") : null
          }
        }
        this.snapshot = Fb, this.display.render(Fb)
      }
      dispose() {
        this.lG = !0, this.snapshot = null, this.display.dispose()
      }
    }
    const uL = "skyblockSkillsView";
    class cL extends mb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Qb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bb => bb,
          Yb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Vb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bb => bb;
        super(bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.now = Lb, this.translate = Qb, this.locale = Yb, this.itemName = Vb, this.progress = null, this.selected = "foraging", this.pending = new Map, this.recent = null, this.nextLevelUpToken = 0, this.onLevelUp = () => {}, this.skillText = new Map, this.sourceText = new Map, this.numberFormat = void 0, this.snapshot = {
          enabled: !1,
          open: !1,
          skills: [],
          detail: null,
          overallLevel: null,
          hud: null
        }, this.select = bb => {
          this.selected = bb, this.emit()
        }, this.numberFormat = new Intl.NumberFormat(this.locale)
      }
      setTranslator(bb, Lb, Qb) {
        this.translate = bb, Lb !== this.locale && (this.numberFormat = new Intl.NumberFormat(Lb)), this.locale = Lb, this.itemName = Qb, this.skillText.clear(), this.sourceText.clear(), this.emit()
      }
      text(bb) {
        let Lb = this.skillText.get(bb);
        return Lb || (Lb = {
          label: this.translate(`skyblockGame:${bb}`),
          description: this.translate(`skyblockGame:${bb}Description`)
        }, this.skillText.set(bb, Lb)), Lb
      }
      sources(bb) {
        if ("mining" === bb || "fishing" === bb) return this.buildSources(bb);
        let Lb = this.sourceText.get(bb);
        return Lb || (Lb = this.buildSources(bb), this.sourceText.set(bb, Lb)), Lb
      }
      buildSources(bb) {
        const Lb = this.translate;
        return "exploration" === bb ? [Lb("skyblockGame:explorationZoneSource", {
          xp: this.number(100)
        }), Lb("skyblockGame:explorationLandmarkSource", {
          xp: this.number(50)
        })] : "foraging" === bb ? [Lb("skyblockGame:logSource", {
          xp: this.number(XL["Maple Log"])
        })] : "combat" === bb ? [Lb("skyblockGame:creatureKillSource"), Lb("skyblockGame:noEnvironmentalXp")] : "farming" === bb ? [Lb("skyblockGame:cropSource", {
          xp: this.number(kL["Wheat|FreshlyGrown"])
        }), Lb("skyblockGame:terrainFarmingSource", {
          xp: this.number(2)
        }), Lb("skyblockGame:noYoungCropXp")] : Object.entries("mining" === bb ? TL : iL).map((bb => {
          let [Qb, Yb] = bb;
          return Lb("skyblockGame:itemXpSource", {
            item: this.itemName(Qb),
            xp: this.number(Yb)
          })
        }))
      }
      number(bb) {
        return this.numberFormat.format(bb)
      }
      benefit(bb, Lb) {
        const Qb = SL(bb, Lb);
        return this.translate(Qb.translationKey, {
          bonus: this.number(Qb.percent)
        })
      }
      JF(bb) {
        if (!this.lG) {
          if ("snapshot" === bb.kind) this.progress = bb.progress, this.pending.clear(), this.recent = null;
          else if ("award" === bb.kind && this.progress) {
            const {
              award: Lb
            } = bb;
            this.progress = {
              ...this.progress,
              [Lb.skill]: Lb.after
            };
            for (const [bb, Yb] of this.pending) Yb.skill === Lb.skill && this.pending.delete(bb);
            const Qb = Lb.after.level > Lb.before.level;
            this.recordGain(Lb.skill, Lb.amount, Qb ? ++this.nextLevelUpToken : null), Qb && this.onLevelUp({
              questCompletionKind: "skillLevel",
              skill: Lb.skill,
              beforeLevel: Lb.before.level,
              level: Lb.after.level
            })
          } else {
            if ("rejectBlock" === bb.kind) return void this.rejectBlock(bb.position);
            if ("open" === bb.kind) return void this.show()
          }
          this.emit()
        }
      }
      predictBlock(bb, Lb, Qb) {
        if (!this.progress || this.lG || Qb) return;
        const Yb = function(bb, Lb) {
          const Qb = bb.split("|")[0];
          return "Air" === Lb || Lb === `Barkless ${bb}` ? Object.hasOwn(XL, Qb) ? {
            skill: "foraging",
            amount: XL[Qb]
          } : "Air" !== Lb ? null : Object.hasOwn(TL, bb) ? {
            skill: "mining",
            amount: TL[bb]
          } : AL(bb) ? {
            skill: "farming",
            amount: 10
          } : wL(bb) ? {
            skill: "foraging",
            amount: 2
          } : Object.hasOwn(kL, bb) ? {
            skill: "farming",
            amount: kL[bb]
          } : Object.hasOwn(Bb, bb) ? {
            skill: "farming",
            amount: 2
          } : null : null
        }(Lb, "Air");
        if (!Yb) return;
        const Vb = bb.join(",");
        if (this.pending.has(Vb)) return;
        const Hb = this.predictedProgress(Yb.skill).totalXp + Yb.amount;
        Number.isSafeInteger(Hb) && (this.pending.set(Vb, {
          ...Yb,
          expires: this.now() + 2e3
        }), this.recordGain(Yb.skill, 0), this.emit())
      }
      rejectBlock(bb) {
        this.pending.delete(bb.join(",")) && this.emit()
      }
      pF() {
        if (this.lG) return;
        let bb = !1;
        for (const [Lb, Qb] of this.pending) Qb.expires <= this.now() && (this.pending.delete(Lb), bb = !0);
        this.recent && this.recent.expires <= this.now() && (this.recent = null, bb = !0), bb && this.emit()
      }
      dispose() {
        this.progress = null, this.pending.clear(), this.recent = null, super.dispose()
      }
      recordGain(bb, Lb) {
        var Qb, Yb;
        let Vb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const Hb = (null === (Qb = this.recent) || void 0 === Qb ? void 0 : Qb.skill) === bb && this.recent.expires > this.now() ? this.recent.confirmed : 0,
          Sb = (null === (Yb = this.recent) || void 0 === Yb ? void 0 : Yb.skill) === bb && this.recent.expires > this.now() ? this.recent.levelUpToken : null;
        this.recent = {
          skill: bb,
          confirmed: Hb + Lb,
          expires: this.now() + 3e3,
          levelUpToken: null !== Vb && void 0 !== Vb ? Vb : Sb
        }
      }
      pendingXp(bb) {
        let Lb = 0;
        for (const Qb of this.pending.values()) Qb.skill === bb && (Lb += Qb.amount);
        return Lb
      }
      predictedProgress(bb) {
        const Lb = this.progress[bb],
          Qb = this.pendingXp(bb);
        return Qb ? fL(Lb.totalXp + Qb, bb) : Lb
      }
      isEnabled() {
        return null !== this.progress
      }
      buildSnapshot() {
        var bb, Lb, Qb;
        const Yb = this.progress ? nb.map((bb => {
            const Lb = this.predictedProgress(bb);
            return {
              ...this.text(bb),
              icon: aL[bb],
              benefit: this.benefit(bb, Lb.level),
              sources: this.sources(bb),
              id: bb,
              selected: bb === this.selected,
              level: this.translate("skyblockGame:level", {
                level: this.number(Lb.level)
              }),
              xp: null === Lb.xpForNextLevel ? this.translate("skyblockGame:max") : this.translate("skyblockGame:xpProgress", {
                current: this.number(Lb.xpIntoLevel),
                target: this.number(Lb.xpForNextLevel)
              }),
              percent: null === Lb.xpForNextLevel ? 100 : Math.min(100, Lb.xpIntoLevel / Lb.xpForNextLevel * 100)
            }
          })) : [],
          Vb = Yb.find((bb => {
            var Lb;
            return bb.id === (null === (Lb = this.recent) || void 0 === Lb ? void 0 : Lb.skill)
          })),
          Hb = this.recent ? this.recent.confirmed + this.pendingXp(this.recent.skill) : 0;
        return {
          enabled: this.isEnabled(),
          open: this.open,
          skills: Yb,
          detail: null !== (bb = Yb.find((bb => bb.selected))) && void 0 !== bb ? bb : null,
          overallLevel: this.progress ? nb.reduce(((bb, Lb) => bb + this.predictedProgress(Lb).level), 0) : null,
          hud: Vb && Hb > 0 ? {
            skill: Vb,
            gain: this.translate("skyblockGame:xpGain", {
              xp: this.number(Hb)
            }),
            levelUpToken: null !== (Lb = null === (Qb = this.recent) || void 0 === Qb ? void 0 : Qb.levelUpToken) && void 0 !== Lb ? Lb : null,
            colour: NL(Vb.id)
          } : null
        }
      }
    }
    const yL = Math.max(1600, 600, 950) + 400,
      WL = {
        "--quest-step-flash": "1600ms",
        "--quest-step-pop": "600ms",
        "--quest-step-unlock": "500ms",
        "--quest-step-unlock-delay": "450ms"
      },
      DL = "skyblockQuestsView",
      UL = "skyblockQuestNotificationView";
    class ZL extends mb {
      constructor(bb, Lb, Qb) {
        let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now,
          Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "en-GB",
          rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {};
        super(bb, Vb, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {}), this.requestTracking = Lb, this.translate = Qb, this.now = Hb, this.locale = Sb, this.publishNotification = rb, this.notifications = void 0, this.notificationSnapshot = null, this.authoritative = null, this.receivedAt = 0, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.compassTarget = null, this.waypoint = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, this.onTrackedStepFinished = () => {}, this.onViewDialogue = null, this.translateWithIcons = null, this.snapshot = {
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
          var bb, Lb;
          this.selected = null !== (bb = null === (Lb = this.authoritative) || void 0 === Lb ? void 0 : Lb.trackedQuestId) && void 0 !== bb ? bb : null, this.show()
        }, this.select = bb => {
          this.selected = bb, this.emit()
        }, this.toggleCompleted = () => {
          this.completedExpanded = !this.completedExpanded, this.emit()
        }, this.trackSelected = () => {
          const bb = this.snapshot.detail;
          !this.lG && null !== bb && void 0 !== bb && bb.canTrack && (this.trackReplyDeadline = this.now() + Yb.d, this.requestTracking(bb.id), this.emit())
        }, this.viewDialogue = () => {
          const bb = this.snapshot.detail;
          var Lb;
          bb && (null === (Lb = this.onViewDialogue) || void 0 === Lb || Lb.call(this, bb.id))
        }, this.notifications = new xL(Hb, (() => this.authoritative))
      }
      getTrackedQuestId() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.authoritative) || void 0 === Lb ? void 0 : Lb.trackedQuestId) && void 0 !== bb ? bb : null
      }
      notify(bb) {
        !this.lG && this.notifications.enqueue(bb) && this.emitNotification()
      }
      setNotificationsHeld(bb) {
        (this.notifications.setHeld(bb) || bb) && this.emitNotification()
      }
      pF() {
        var bb, Lb;
        if (this.lG) return;
        this.notifications.pF() && this.emitNotification();
        let Qb = !1;
        null !== this.trackReplyDeadline && this.now() >= this.trackReplyDeadline && (this.trackReplyDeadline = null, Qb = !0), this.trackedChange && this.now() >= this.trackedChange.expiresAt && (this.trackedChange = null, Qb = !0);
        const Yb = nL(this.authoritative);
        null !== Yb && void 0 !== Yb && null !== (bb = Yb.questClock) && void 0 !== bb && bb.running && this.clockText(Yb) !== (null === (Lb = this.snapshot.tracked) || void 0 === Lb ? void 0 : Lb.clock) && (Qb = !0), Qb && this.emit()
      }
      setTranslator(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = bb, this.locale = Lb, this.emitNotification(), this.emit()
      }
      JF(bb) {
        if (!this.lG)
          if ("completion" === bb.kind) this.notify(bb.questCompletion);
          else if ("landmark" === bb.kind) this.notify({
          questCompletionKind: "landmark",
          landmarkNameKey: bb.landmarkDiscoveredNameKey
        });
        else if ("npcNote" === bb.kind) {
          var Lb, Qb, Yb;
          this.notify({
            questCompletionKind: "npcNote",
            titleKey: bb.npcNoteTitleKey,
            textKey: bb.npcNoteTextKey,
            params: null !== (Lb = bb.npcNoteParams) && void 0 !== Lb ? Lb : {},
            nameKeys: null !== (Qb = bb.npcNoteNameKeys) && void 0 !== Qb ? Qb : {},
            iconItem: null !== (Yb = bb.npcNoteIconItem) && void 0 !== Yb ? Yb : null
          })
        } else if ("open" === bb.kind) this.show();
        else if ("guidance" === bb.kind) this.waypoint = bb.waypoint, this.compassTarget = bb.compassTarget, this.snapshot = {
          ...this.snapshot,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        };
        else if ("snapshot" === bb.kind) {
          this.authoritative = bb.snapshot, this.notifications.pF() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
          const Lb = this.trackedStepPulse;
          this.updateTrackedStepPulse(bb.snapshot), this.emit(), this.trackedStepPulse > Lb && this.onTrackedStepFinished()
        }
      }
      dispose() {
        this.notifications.clear(), this.emitNotification(), this.authoritative = null, this.selected = null, this.completedExpanded = !1, this.trackReplyDeadline = null, this.waypoint = null, this.compassTarget = null, this.trackedSteps = null, this.trackedStepPulse = 0, this.trackedChange = null, super.dispose()
      }
      emitNotification() {
        this.lG || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
      }
      questTextTranslator() {
        var bb;
        return null !== (bb = this.translateWithIcons) && void 0 !== bb ? bb : this.translate
      }
      clockText(bb) {
        const Lb = bb.questClock;
        if (!Lb) return null;
        const Qb = Lb.elapsedMs + (Lb.running ? this.now() - this.receivedAt : 0);
        return void 0 === Lb.countdownFromMs ? ob(Qb, !1) : ob(1e3 * Math.ceil(Math.max(0, Lb.countdownFromMs - Qb) / 1e3), !1)
      }
      updateTrackedStepPulse(bb) {
        var Lb, Qb, Yb;
        const Vb = nL(bb);
        if (!Vb) return this.trackedSteps = null, this.trackedStepPulse = 0, void(this.trackedChange = null);
        const Hb = bb => Vb.subquests.filter((Lb => bb(Lb.status))).map((bb => bb.id)),
          Sb = Hb((bb => "completed" === bb || "skipped" === bb)),
          rb = Hb((bb => "locked" !== bb)),
          fb = (null === (Lb = this.trackedSteps) || void 0 === Lb ? void 0 : Lb.questId) === Vb.id && Vb.progress >= this.trackedSteps.progress ? this.trackedSteps : null;
        if (fb) {
          const bb = Sb.filter((bb => !fb.finished.has(bb))),
            Lb = Hb((bb => "active" === bb || "ready" === bb)).filter((bb => !fb.unlocked.has(bb)));
          bb.length > 0 && this.trackedStepPulse++, (bb.length > 0 || Lb.length > 0) && (this.trackedChange = {
            finished: new Set(bb),
            unlocked: new Set(Lb),
            expiresAt: this.now() + yL
          })
        } else {
          var mb;
          this.trackedStepPulse = (null === (mb = this.trackedSteps) || void 0 === mb ? void 0 : mb.questId) === Vb.id ? this.trackedStepPulse : 0, this.trackedChange = null
        }
        this.trackedSteps = {
          questId: Vb.id,
          progress: Vb.progress,
          finished: new Set([...null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.finished) && void 0 !== Qb ? Qb : [], ...Sb]),
          unlocked: new Set([...null !== (Yb = null === fb || void 0 === fb ? void 0 : fb.unlocked) && void 0 !== Yb ? Yb : [], ...rb])
        }
      }
      entry(bb, Lb) {
        var Qb, Yb;
        const Vb = bb.id === (null === (Qb = this.authoritative) || void 0 === Qb ? void 0 : Qb.trackedQuestId),
          Hb = null !== this.trackReplyDeadline,
          Sb = this.questTextTranslator(),
          rb = bb.subquests.map((Lb => {
            var Qb, Yb, Hb, rb, fb, mb;
            const Ab = null !== (Qb = Lb.handInNpcName) && void 0 !== Qb ? Qb : bb.giverName,
              Fb = this.translate("skyblockGame:progress", {
                current: Lb.progress.toLocaleString(this.locale),
                target: Lb.target.toLocaleString(this.locale)
              }),
              wb = {
                active: null,
                locked: "skyblockGame:subquestLocked",
                ready: Ab ? "skyblockGame:subquestReady" : "skyblockGame:subquestReadyNoNpc",
                completed: "skyblockGame:completed",
                skipped: "skyblockGame:subquestSkipped"
              } [Lb.status],
              Xb = "active" === Lb.status || "ready" === Lb.status;
            return {
              id: Lb.id,
              name: sL(Sb, Lb.nameKey, Lb.nameParams),
              description: sL(Sb, Lb.descriptionKey, Lb.descriptionParams),
              progress: Fb,
              status: Lb.status,
              statusLabel: wb ? this.translate(wb, {
                npc: Ab
              }) : Fb,
              iconItem: Xb && null !== (Yb = Lb.questIconItem) && void 0 !== Yb ? Yb : null,
              barPercent: "active" === Lb.status && Lb.showsProgressBar ? Math.min(100, 100 * Lb.progress / Lb.target) : null,
              justFinished: Vb && null !== (Hb = null === (rb = this.trackedChange) || void 0 === rb ? void 0 : rb.finished.has(Lb.id)) && void 0 !== Hb && Hb,
              justUnlocked: Vb && null !== (fb = null === (mb = this.trackedChange) || void 0 === mb ? void 0 : mb.unlocked.has(Lb.id)) && void 0 !== fb && fb
            }
          }));
        return {
          id: bb.id,
          name: sL(Sb, bb.nameKey, bb.nameParams),
          description: sL(Sb, bb.descriptionKey, bb.descriptionParams),
          progress: Lb ? this.translate("skyblockGame:completed") : this.translate("skyblockGame:stepsProgress", {
            current: bb.progress.toLocaleString(this.locale),
            target: bb.target.toLocaleString(this.locale)
          }),
          completed: Lb,
          tracked: Vb,
          selected: bb.id === this.selected,
          canTrack: !Lb && !Vb && !Hb,
          trackLabel: this.translate(Vb ? "skyblockGame:trackingQuest" : Hb ? "skyblockGame:updating" : "skyblockGame:trackQuest"),
          canViewDialogue: null !== this.onViewDialogue && "dungeon_run" !== bb.id,
          subquests: rb,
          focusStep: null !== (Yb = rb.find((bb => null !== bb.barPercent))) && void 0 !== Yb ? Yb : null,
          clock: this.clockText(bb)
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
        const Ab = [...null !== (bb = null === (Lb = this.authoritative) || void 0 === Lb ? void 0 : Lb.active) && void 0 !== bb ? bb : [], ...null !== (Qb = null === (Yb = this.authoritative) || void 0 === Yb ? void 0 : Yb.completed) && void 0 !== Qb ? Qb : []];
        var Fb, wb, Xb, Gb;
        Ab.some((bb => bb.id === this.selected)) || (this.selected = null !== (Fb = null !== (wb = null === (Xb = this.authoritative) || void 0 === Xb ? void 0 : Xb.trackedQuestId) && void 0 !== wb ? wb : null === (Gb = Ab[0]) || void 0 === Gb ? void 0 : Gb.id) && void 0 !== Fb ? Fb : null);
        const Tb = null !== (Vb = null === (Hb = this.authoritative) || void 0 === Hb ? void 0 : Hb.active.map((bb => this.entry(bb, !1)))) && void 0 !== Vb ? Vb : [];
        Tb.sort(((bb, Lb) => Number(Lb.tracked) - Number(bb.tracked)));
        const kb = null !== (Sb = null === (rb = this.authoritative) || void 0 === rb ? void 0 : rb.completed.map((bb => this.entry(bb, !0)))) && void 0 !== Sb ? Sb : [];
        return {
          enabled: this.isEnabled(),
          open: this.open,
          active: Tb,
          completed: kb,
          completedExpanded: this.completedExpanded,
          detail: null !== (fb = [...Tb, ...kb].find((bb => bb.selected))) && void 0 !== fb ? fb : null,
          tracked: null !== (mb = Tb.find((bb => bb.tracked))) && void 0 !== mb ? mb : null,
          trackedStepPulse: this.trackedStepPulse,
          waypoint: this.waypoint,
          compassTarget: this.compassTarget
        }
      }
    }

    function nL(bb) {
      var Lb;
      return null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.active.find((Lb => Lb.id === bb.trackedQuestId))) && void 0 !== Lb ? Lb : null
    }
    const vL = "skyblockDungeonsView";
    class RL extends mb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB",
          Yb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {};
        super(bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {}), this.translate = Lb, this.locale = Qb, this.requestEnter = Yb, this.authoritative = null, this.selected = null, this.pickerDungeonId = null, this.pageIndex = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          dungeons: [],
          detail: null,
          picker: null
        }, this.select = bb => {
          this.selected = bb, this.emit()
        }, this.previous = () => {
          this.turnTo(this.pageIndex - 1)
        }, this.next = () => {
          this.turnTo(this.pageIndex + 1)
        }, this.enter = () => {
          const bb = this.pickerEntry(),
            Lb = null === bb || void 0 === bb ? void 0 : bb.difficulties[this.pageIndex];
          void 0 !== Lb && null !== Lb.unlockedBoss && (this.close(), this.requestEnter(bb.id, Lb.difficulty))
        }
      }
      setTranslator(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.translate = bb, this.locale = Lb, this.emit()
      }
      JF(bb) {
        var Lb, Qb;
        if (!this.lG) return "open" === bb.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== bb.kind ? "snapshot" === bb.kind && (this.authoritative = bb.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (Lb = null === (Qb = this.pickerEntry()) || void 0 === Qb ? void 0 : Qb.difficulties.length) && void 0 !== Lb ? Lb : 1) - 1)), null === bb.snapshot && this.open ? this.close() : this.emit()) : this.choose(bb.chooseDungeonId))
      }
      dispose() {
        this.authoritative = null, this.selected = null, this.pickerDungeonId = null, super.dispose()
      }
      onClosed() {
        this.pickerDungeonId = null
      }
      choose(bb) {
        var Lb;
        const Qb = null === (Lb = this.authoritative) || void 0 === Lb ? void 0 : Lb.dungeons.find((Lb => Lb.id === bb));
        void 0 !== Qb ? this.open && this.pickerDungeonId === bb || (this.pickerDungeonId = bb, this.pageIndex = Math.max(0, Qb.difficulties.findLastIndex((bb => null !== bb.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknown dungeon ${bb}`)
      }
      turnTo(bb) {
        var Lb, Qb;
        const Yb = null !== (Lb = null === (Qb = this.pickerEntry()) || void 0 === Qb ? void 0 : Qb.difficulties.length) && void 0 !== Lb ? Lb : 0;
        bb < 0 || bb >= Yb || bb === this.pageIndex || (this.pageIndex = bb, this.emit())
      }
      pickerEntry() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.authoritative) || void 0 === Lb ? void 0 : Lb.dungeons.find((bb => bb.id === this.pickerDungeonId))) && void 0 !== bb ? bb : null
      }
      difficulty(bb) {
        const Lb = bb.completions > 0,
          Qb = null === bb.bestMs ? null : ob(bb.bestMs);
        return {
          difficulty: bb.difficulty,
          label: this.translate(pb[bb.difficulty]),
          colour: Mb[bb.difficulty],
          beaten: Lb,
          bestTime: Qb,
          completions: bb.completions,
          summary: Lb ? [null === Qb ? null : this.translate("skyblockGame:dungeonBestTime", {
            time: Qb
          }), this.translate("skyblockGame:dungeonCompletions", {
            completions: bb.completions.toLocaleString(this.locale)
          })].filter((bb => null !== bb)).join(" \xb7 ") : this.translate("skyblockGame:dungeonNotCompleted")
        }
      }
      entry(bb) {
        const Lb = bb.difficulties.map((bb => this.difficulty(bb))),
          Qb = Lb.filter((bb => bb.beaten)).length;
        return {
          id: bb.id,
          name: this.translate(bb.nameKey),
          selected: bb.id === this.selected,
          beatenSummary: `${Qb} / ${Lb.length}`,
          difficulties: Lb
        }
      }
      picker() {
        const bb = this.pickerEntry();
        if (null === bb || 0 === bb.difficulties.length) return null;
        const Lb = bb.difficulties.map(((Lb, Qb) => {
          var Yb, Vb, Hb, Sb;
          const rb = Lb.unlockedBoss,
            fb = null === rb ? this.lockedHint(bb, Qb) : null;
          return {
            ...this.difficulty(Lb),
            unlocked: null !== rb,
            bossName: null === rb ? null : this.translate(rb.bossNameKey),
            bossMobType: null !== (Yb = null === rb || void 0 === rb ? void 0 : rb.bossMobType) && void 0 !== Yb ? Yb : null,
            bossMobVariation: null !== (Vb = null === rb || void 0 === rb ? void 0 : rb.bossMobVariation) && void 0 !== Vb ? Vb : null,
            lockedHint: null !== (Hb = null === fb || void 0 === fb ? void 0 : fb.text) && void 0 !== Hb ? Hb : null,
            lockedHintHighlight: null !== (Sb = null === fb || void 0 === fb ? void 0 : fb.highlight) && void 0 !== Sb ? Sb : null,
            current: Qb === this.pageIndex
          }
        }));
        return {
          dungeonName: this.translate(bb.nameKey),
          pages: Lb,
          page: Lb[this.pageIndex],
          canPrevious: this.pageIndex > 0,
          canNext: this.pageIndex < Lb.length - 1
        }
      }
      lockedHint(bb, Lb) {
        var Qb, Yb, Vb;
        if (0 === Lb && "number" === typeof bb.combatLevelLock) {
          const Lb = this.translate("skyblockGame:dungeonBossLockedCombatLevel", {
            level: bb.combatLevelLock
          });
          return this.hintHighlighting("skyblockGame:dungeonBossLockedCombat", {}, "skill", {
            name: Lb,
            colour: NL("combat"),
            icon: aL.combat
          })
        }
        const Hb = null !== (Qb = null === (Yb = this.authoritative) || void 0 === Yb ? void 0 : Yb.dungeons) && void 0 !== Qb ? Qb : [],
          Sb = Lb > 0 ? bb : null !== (Vb = Hb[Hb.indexOf(bb) - 1]) && void 0 !== Vb ? Vb : null,
          rb = Lb > 0 ? bb.difficulties[Lb - 1] : null === Sb || void 0 === Sb ? void 0 : Sb.difficulties[0];
        if (null === Sb || void 0 === rb) return null;
        const fb = this.translate(Sb.nameKey);
        if (null === rb.unlockedBoss) return Sb === bb ? this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseen", {}, rb.difficulty) : this.hintNamingDifficulty("skyblockGame:dungeonBossLockedUnseenElsewhere", {
          dungeon: fb
        }, rb.difficulty);
        const mb = this.translate(rb.unlockedBoss.bossNameKey);
        return Sb === bb ? this.hintNamingDifficulty("skyblockGame:dungeonBossLocked", {
          boss: mb
        }, rb.difficulty) : {
          text: this.translate("skyblockGame:dungeonBossLockedElsewhere", {
            boss: mb,
            dungeon: fb
          }),
          highlight: null
        }
      }
      hintNamingDifficulty(bb, Lb, Qb) {
        return this.hintHighlighting(bb, Lb, "difficulty", {
          name: this.translate(pb[Qb]),
          colour: Mb[Qb],
          icon: null
        })
      }
      hintHighlighting(bb, Lb, Qb, Yb) {
        let {
          name: Vb,
          colour: Hb,
          icon: Sb
        } = Yb;
        const rb = this.translate(bb, {
          ...Lb,
          [Qb]: "\x01"
        }).split("\x01");
        return {
          text: this.translate(bb, {
            ...Lb,
            [Qb]: Vb
          }),
          highlight: 2 === rb.length ? {
            before: rb[0],
            name: Vb,
            after: rb[1],
            colour: Hb,
            icon: Sb
          } : null
        }
      }
      isEnabled() {
        return null !== this.authoritative
      }
      buildSnapshot() {
        var bb, Lb, Qb;
        const Yb = null !== (bb = null === (Lb = this.authoritative) || void 0 === Lb ? void 0 : Lb.dungeons) && void 0 !== bb ? bb : [];
        var Vb, Hb;
        Yb.some((bb => bb.id === this.selected)) || (this.selected = null !== (Vb = null === (Hb = Yb[0]) || void 0 === Hb ? void 0 : Hb.id) && void 0 !== Vb ? Vb : null);
        const Sb = Yb.map((bb => this.entry(bb)));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          dungeons: Sb,
          detail: null !== (Qb = Sb.find((bb => bb.selected))) && void 0 !== Qb ? Qb : null,
          picker: null === this.pickerDungeonId ? null : this.picker()
        }
      }
    }
    const dL = ["mining", "farming", "foraging", "fishing", "combat"],
      bQ = [25, 50, 100, 200, 400, 750, 1250, 2e3, 3e3],
      LQ = [20, 40, 80, 150, 300, 500, 800, 1200, 2e3];

    function QQ() {
      for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
      return Lb.map(((bb, Lb) => ({
        amount: bb,
        coins: bQ[Lb],
        xp: LQ[Lb]
      })))
    }
    const YQ = QQ(100, 250, 500, 1e3, 2500, 5e3, 1e4, 25e3, 5e4),
      VQ = QQ(50, 100, 250, 1e3, 2500, 5e3, 1e4, 25e3),
      HQ = QQ(50, 100, 250, 500, 1e3, 2500, 5e3),
      SQ = QQ(25, 50, 100, 250, 500, 1e3),
      rQ = QQ(10, 25, 50, 100, 250, 500, 1e3),
      fQ = QQ(1, 5, 10, 25, 50);

    function mQ(bb, Lb) {
      return {
        id: bb,
        category: "fishing",
        item: Lb,
        drops: [Lb],
        tiers: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rQ
      }
    }
    const AQ = [{
        id: "coal",
        category: "mining",
        item: "Coal",
        blocks: {
          "Coal Ore": 1,
          "Pure Coal Ore": 9,
          "Block of Coal": 3
        },
        tiers: VQ
      }, {
        id: "iron",
        category: "mining",
        item: "Raw Iron",
        blocks: {
          "Iron Ore": 1,
          "Pure Iron Ore": 9
        },
        tiers: HQ
      }, {
        id: "gold",
        category: "mining",
        item: "Raw Gold",
        blocks: {
          "Gold Ore": 1,
          "Pure Gold Ore": 9
        },
        tiers: HQ
      }, {
        id: "diamond",
        category: "mining",
        item: "Diamond",
        blocks: {
          "Diamond Ore": 1,
          "Pure Diamond Ore": 9
        },
        tiers: SQ
      }, {
        id: "moonstone",
        category: "mining",
        item: "Moonstone",
        blocks: {
          "Moonstone Ore": 1,
          "Pure Moonstone Ore": 9
        },
        tiers: SQ
      }, {
        id: "stone",
        category: "mining",
        item: "Stone",
        blocks: {
          Stone: 1
        },
        tiers: VQ
      }, {
        id: "wheat",
        category: "farming",
        item: "Wheat",
        blocks: {
          "Wheat|FreshlyGrown": 1
        },
        tiers: YQ
      }, {
        id: "carrot",
        category: "farming",
        item: "Carrot",
        blocks: {
          "Carrot Plant|FreshlyGrown": 1
        },
        tiers: YQ
      }, {
        id: "potato",
        category: "farming",
        item: "Raw Potato",
        blocks: {
          "Potato Plant|FreshlyGrown": 1
        },
        tiers: YQ
      }, {
        id: "beetroot",
        category: "farming",
        item: "Beetroot",
        blocks: {
          "Beetroot Plant|FreshlyGrown": 1
        },
        tiers: HQ
      }, {
        id: "melon",
        category: "farming",
        item: "Melon",
        blocks: {
          Melon: 1
        },
        tiers: VQ
      }, {
        id: "watermelon",
        category: "farming",
        item: "Watermelon",
        blocks: {
          Watermelon: 1
        },
        tiers: VQ
      }, {
        id: "maple_log",
        category: "foraging",
        item: "Maple Log",
        blocks: {
          "Maple Log": 1
        },
        tiers: VQ
      }, {
        id: "pear_log",
        category: "foraging",
        item: "Pear Log",
        blocks: {
          "Pear Log": 1
        },
        tiers: HQ
      }, {
        id: "palm_log",
        category: "foraging",
        item: "Palm Log",
        blocks: {
          "Palm Log": 1
        },
        tiers: HQ
      }, mQ("wheatfish", "Wheatfish"), mQ("darter", "Darter"), mQ("sunset_minnow", "Sunset Minnow"), mQ("root_flounder", "Root Flounder"), mQ("greenfin_loach", "Greenfin Loach"), mQ("red_strongfish", "Red Strongfish"), mQ("green_strongfish", "Green Strongfish"), mQ("boomerang_fish", "Boomerang Fish"), mQ("seahorse", "Seahorse"), mQ("spined_stickleback", "Spined Stickleback"), mQ("moon_strongfish", "Moon Strongfish"), mQ("boulder_bass", "Boulder Bass"), mQ("grass_snapper", "Grass Snapper"), mQ("crystal_wheatfish", "Crystalized Wheatfish", fQ), mQ("moonstone_pupfish", "Moonstone Pupfish", fQ), mQ("reedglass_minnow", "Reedglass Minnow"), mQ("mangrove_herring", "Mangrove Herring"), mQ("mudline_perch", "Mudline Perch"), mQ("coastal_mullet", "Coastal Mullet"), mQ("reef_sardine", "Reef Sardine"), mQ("root_perch", "Root Perch"), mQ("driftwood_catfish", "Driftwood Catfish"), mQ("aether_minnow", "Aether Minnow"), mQ("needlefish", "Tri-Pointed Needlefish"), mQ("threadfin_bream", "Threadfin Bream"), mQ("mudbelly_tilapia", "Mudbelly Tilapia"), mQ("rotslab_eel", "Rotslab Eel"), mQ("polarflash_electron", "Polarflash Electron"), mQ("mireback_carp", "Mireback Carp"), mQ("blackwater_bream", "Blackwater Bream"), mQ("stone_grouper", "Stone Grouper"), mQ("shadeback_ray", "Shadeback Ray"), mQ("glacial_silverfish", "Glacial Silverfish"), mQ("hatchetfish", "Hatchetfish"), mQ("moonlit_boomerang", "Moonlit Boomerang Fish"), mQ("murkborne_ray", "Murkborne Ray"), mQ("bamboo_catfish", "Bamboo Catfish"), mQ("mossback_arapaima", "Mossback Arapaima"), mQ("murk_stingray", "Murk Stingray"), mQ("channel_sawfish", "Channel Sawfish"), mQ("boned_sturgeon", "Boned Sturgeon"), mQ("oarfish", "Oarfish"), mQ("snakehead", "Snakehead", fQ), mQ("eldertide_leviathan", "Eldertide Leviathan", fQ), mQ("pithead", "Pithead"), mQ("electric_eel", "Electric Eel"), mQ("shadow_darter", "Shadow Darter"), mQ("abyss_carp", "Abyss Carp"), mQ("nomai_moray", "Nomai Moray"), mQ("silver_dragonfish", "Silver Dragonfish"), mQ("giant_moray", "Giant Moray"), mQ("coelacanth", "Coelacanth", fQ), mQ("frost_herring", "Frost Herring"), mQ("permafrost_halibut", "Permafrost Halibut"), mQ("glacial_lanternfish", "Glacial Lanternfish"), mQ("frozen_grenadier", "Frozen Grenadier"), mQ("blackfin_icefish", "Blackfin Icefish"), mQ("moonfish", "Moonfish"), mQ("alpha_strongfish", "Alpha Moon Strongfish"), mQ("deep_lanternfish", "Deepwater Lanternfish", fQ), mQ("pearlescent_moonfish", "Pearlescent Moonfish", fQ), {
        id: "rotten_flesh",
        category: "combat",
        item: "Rotten Flesh",
        drops: ["Rotten Flesh"],
        tiers: VQ
      }, {
        id: "rotten_brain",
        category: "combat",
        item: "Rotten Brain",
        drops: ["Rotten Brain"],
        tiers: SQ
      }, {
        id: "iron_fragment",
        category: "combat",
        item: "Iron Fragment",
        drops: ["Iron Fragment"],
        tiers: SQ
      }],
      FQ = (new Map(AQ.map((bb => [bb.id, bb]))), new Map),
      wQ = new Map;
    for (const jr of AQ) {
      for (const [bb, Lb] of Object.entries(null !== (XQ = jr.blocks) && void 0 !== XQ ? XQ : {})) {
        var XQ;
        FQ.set(bb, {
          collection: jr,
          amount: Lb
        })
      }
      for (const bb of null !== (GQ = jr.drops) && void 0 !== GQ ? GQ : []) {
        var GQ;
        wQ.set(bb, jr)
      }
    }

    function TQ(bb, Lb) {
      let Qb = 0;
      for (; Qb < bb.tiers.length && Lb >= bb.tiers[Qb].amount;) Qb++;
      return Qb
    }
    const kQ = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];

    function iQ(bb) {
      return kQ[bb - 1]
    }
    const aQ = "skyblockCollectionsView";
    class lQ extends mb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "en-GB",
          Yb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : bb => bb;
        super(bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {}), this.translate = Lb, this.locale = Qb, this.itemName = Yb, this.counts = null, this.category = "mining", this.selected = AQ[0].id, this.snapshot = {
          enabled: !1,
          open: !1,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        }, this.selectCategory = bb => {
          this.category = bb, this.selected = this.inCategory(bb)[0].id, this.emit()
        }, this.select = bb => {
          this.selected = bb, this.emit()
        }
      }
      setTranslator(bb, Lb, Qb) {
        this.translate = bb, this.locale = Lb, this.itemName = Qb, this.emit()
      }
      JF(bb) {
        if (!this.lG)
          if ("collOpen" !== bb.kind) {
            (bb.collFull || null === this.counts) && (this.counts = new Map);
            for (const [Lb, Qb] of bb.collCounts) this.counts.set(Lb, Qb);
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
        var bb;
        if (null === this.counts) return {
          enabled: !1,
          open: this.open,
          categories: [],
          collections: [],
          detail: null,
          tiersUnlocked: ""
        };
        const Lb = this.inCategory(this.category).map((bb => this.collectionView(bb))),
          Qb = AQ.reduce(((bb, Lb) => bb + this.tierOf(Lb)), 0);
        return {
          enabled: !0,
          open: this.open,
          categories: dL.map((bb => this.categoryView(bb))),
          collections: Lb,
          detail: null !== (bb = Lb.find((bb => bb.selected))) && void 0 !== bb ? bb : null,
          tiersUnlocked: this.translate("skyblockGame:collectionTiersUnlocked", {
            count: this.number(Qb)
          })
        }
      }
      categoryView(bb) {
        const Lb = this.inCategory(bb),
          Qb = Lb.reduce(((bb, Lb) => bb + this.tierOf(Lb)), 0),
          Yb = Lb.reduce(((bb, Lb) => bb + Lb.tiers.length), 0);
        return {
          id: bb,
          label: this.translate(`skyblockGame:${bb}`),
          icon: aL[bb],
          tiers: this.translate("skyblockGame:collectionProgress", {
            current: this.number(Qb),
            target: this.number(Yb)
          }),
          selected: bb === this.category
        }
      }
      collectionView(bb) {
        var Lb, Qb;
        const Yb = null !== (Lb = this.counts.get(bb.id)) && void 0 !== Lb ? Lb : 0,
          Vb = TQ(bb, Yb),
          Hb = null !== (Qb = bb.tiers[Vb]) && void 0 !== Qb ? Qb : null,
          Sb = 0 === Vb ? 0 : bb.tiers[Vb - 1].amount;
        return {
          id: bb.id,
          name: this.itemName(bb.item),
          icon: bb.item,
          selected: bb.id === this.selected,
          locked: 0 === Yb,
          count: this.translate("skyblockGame:collectionCount", {
            count: this.number(Yb)
          }),
          tier: 0 === Vb ? this.translate("skyblockGame:collectionNoTier") : this.tierLabel(Vb),
          percent: null === Hb ? 100 : Math.min(100, (Yb - Sb) / (Hb.amount - Sb) * 100),
          progress: null === Hb ? this.translate("skyblockGame:max") : this.translate("skyblockGame:collectionProgress", {
            current: this.number(Yb),
            target: this.number(Hb.amount)
          }),
          nextReward: null === Hb ? null : this.reward(bb, Hb.coins, Hb.xp)
        }
      }
      reward(bb, Lb, Qb) {
        return this.translate("skyblockGame:collectionReward", {
          coins: this.number(Lb),
          xp: this.number(Qb),
          skill: this.translate(`skyblockGame:${bb.category}`)
        })
      }
      tierLabel(bb) {
        return this.translate("skyblockGame:collectionTier", {
          tier: iQ(bb)
        })
      }
      tierOf(bb) {
        var Lb;
        return TQ(bb, null !== (Lb = this.counts.get(bb.id)) && void 0 !== Lb ? Lb : 0)
      }
      inCategory(bb) {
        return AQ.filter((Lb => Lb.category === bb))
      }
      number(bb) {
        return bb.toLocaleString(this.locale)
      }
    }
    const NQ = "skyblockPortalTransitView",
      sQ = "skyblockPortalArrival";
    class xQ {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
        this.YF = bb, this.storage = Lb, this.now = Qb, this.view = null, this.token = 0, this.hideTimer = null
      }
      getSnapshot() {
        return this.view
      }
      JF(bb) {
        const Lb = {
          zoneNameKey: bb.transitZoneNameKey,
          variation: bb.transitZoneVariation,
          colour: bb.transitColour,
          departedAt: this.now()
        };
        this.storage.setItem(sQ, Lb), this.show("departure", Lb.zoneNameKey, Lb.colour, bb.transitDurationMs, bb.transitDurationMs + 1500, (() => {
          this.storage.removeItem(sQ)
        }))
      }
      resumeArrival(bb) {
        const Lb = this.storage.getItem(sQ);
        this.storage.removeItem(sQ), null === Lb || Lb.variation !== bb || this.now() - Lb.departedAt > 3e4 || this.show("arrival", Lb.zoneNameKey, Lb.colour, 3200, 2e4)
      }
      finishArrival(bb) {
        var Lb;
        "arrival" === (null === (Lb = this.view) || void 0 === Lb ? void 0 : Lb.phase) && this.view.token === bb && (this.clearTimer(), this.view = null, this.YF(null))
      }
      dispose() {
        this.clearTimer()
      }
      show(bb, Lb, Qb, Yb, Vb, Hb) {
        this.clearTimer(), this.view = {
          token: ++this.token,
          phase: bb,
          zoneNameKey: Lb,
          colour: Qb,
          durationMs: Yb
        }, this.YF(this.view), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.view = null, this.YF(null), null === Hb || void 0 === Hb || Hb()
        }), Vb)
      }
      clearTimer() {
        null !== this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    const zQ = "skyblockDailyRewardView",
      PQ = "skyblockDailyRewardCoin";
    class gQ {
      constructor(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : () => {},
          rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : () => {},
          fb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : performance.now.bind(performance);
        this.YF = bb, this.isBusy = Lb, this.holdQuestPopups = Qb, this.onHeldCoinsChanged = Yb, this.onCoinLanded = Vb, this.onStarted = Hb, this.onFinished = Sb, this.onItemLanded = rb, this.now = fb, this.zA = [], this.queue = [], this.playing = null, this.token = 0
      }
      getSnapshot() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.playing) || void 0 === Lb ? void 0 : Lb.view) && void 0 !== bb ? bb : null
      }
      getHeldCoins() {
        var bb, Lb;
        let Qb = 0;
        for (const Yb of this.zA) Qb += Yb.coins;
        return Qb - (null !== (bb = null === (Lb = this.playing) || void 0 === Lb ? void 0 : Lb.released) && void 0 !== bb ? bb : 0)
      }
      JF(bb) {
        "dailyRewardClaimed" !== bb.kind ? (this.queue.push(bb), this.pF()) : this.zA.push({
          coins: bb.dailyRewardCoins,
          receivedAt: this.now()
        })
      }
      pF() {
        const bb = this.now();
        if (null === this.playing) return this.releaseUnshown(bb), void this.startNext(bb);
        const Lb = this.playing,
          Qb = bb - Lb.startedAt,
          Yb = Lb.view.flyingCoins,
          Vb = function(bb, Lb) {
            let Qb = 0;
            for (; Qb < Lb && eQ(Qb, Lb) <= bb;) Qb++;
            return Qb
          }(Qb, Yb);
        if (Vb !== Lb.landed) {
          for (let bb = Vb - Lb.landed > 2 ? Vb - 1 : Lb.landed; bb < Vb; bb++) this.onCoinLanded(bb, Yb);
          Lb.landed = Vb, Lb.released = Math.round(Lb.view.coins * Vb / Yb), this.onHeldCoinsChanged()
        }
        for (; Lb.itemsLanded < Lb.view.items.length && 2e3 + 160 * Lb.itemsLanded + 630 <= Qb;) this.onItemLanded(Lb.itemsLanded), Lb.itemsLanded++;
        Qb >= Lb.view.durationMs && (this.finish(), this.startNext(bb))
      }
      dispose() {
        null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.zA = [], this.YF(null)
      }
      startNext(bb) {
        if (0 === this.queue.length || this.isBusy()) return;
        const Lb = this.queue.shift();
        this.token++;
        const Qb = {
          token: this.token,
          day: Lb.dailyRewardDay,
          coins: Lb.dailyRewardCoins,
          items: Lb.dailyRewardItems,
          durationMs: 5e3,
          flyingCoins: Lb.dailyRewardDay === Jb ? 24 : 14
        };
        this.playing = {
          view: Qb,
          startedAt: bb,
          landed: 0,
          released: 0,
          itemsLanded: 0
        }, this.holdQuestPopups(!0), this.YF(Qb), this.onStarted(Qb)
      }
      finish() {
        this.zA.shift(), this.playing = null, this.holdQuestPopups(!1), this.YF(null), this.onHeldCoinsChanged(), this.onFinished()
      }
      releaseUnshown(bb) {
        if (this.queue.length > 0 || 0 === this.zA.length) return;
        const Lb = this.zA.length;
        this.zA = this.zA.filter((Lb => bb - Lb.receivedAt < 6e4)), this.zA.length !== Lb && this.onHeldCoinsChanged()
      }
    }

    function JQ(bb, Lb) {
      return 450 + 715 * bb / (Lb - 1)
    }

    function eQ(bb, Lb) {
      return JQ(bb, Lb) + 650
    }
    const KQ = "skyblockMailboxView";
    class pQ {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : performance.now.bind(performance);
        this.YF = bb, this.isBusy = Lb, this.onStarted = Qb, this.now = Yb, this.waiting = [], this.playing = null, this.token = 0, this.itemName = bb => bb
      }
      getSnapshot() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.playing) || void 0 === Lb ? void 0 : Lb.view) && void 0 !== bb ? bb : null
      }
      setItemName(bb) {
        this.itemName = bb
      }
      JF(bb) {
        this.waiting.push(...bb.mailLetters), this.pF()
      }
      pF() {
        const bb = this.now();
        null !== this.playing && bb - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.YF(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(bb)
      }
      dispose() {
        this.playing = null, this.waiting = [], this.YF(null)
      }
      start(bb) {
        const Lb = this.waiting.slice(0, 3);
        this.token++;
        const Qb = {
          token: this.token,
          letters: Lb.map((bb => this.toView(bb))),
          more: this.waiting.length - Lb.length,
          durationMs: 4500 + 700 * Lb.length
        };
        this.waiting = [], this.playing = {
          view: Qb,
          startedAt: bb
        }, this.YF(Qb), this.onStarted(Qb)
      }
      toView(bb) {
        return {
          coins: bb.mailCoins,
          items: bb.mailItems.map((bb => {
            var Lb;
            return {
              itemName: bb.mailItemName,
              amount: bb.mailItemAmount,
              label: null !== (Lb = bb.mailItemLabel) && void 0 !== Lb ? Lb : this.itemName(bb.mailItemName)
            }
          })),
          reasonKey: bb.mailReasonKey,
          reasonParams: bb.mailReasonParams
        }
      }
    }
    const MQ = "skyblockQuestGraphView",
      oQ = "skyblockDevQuestJump";

    function jQ(bb) {
      if (0 === bb.length) return "";
      const Lb = [`M ${bb[0].x} ${bb[0].y}`];
      for (let Yb = 1; Yb < bb.length - 1; Yb++) {
        const Qb = bb[Yb + 1];
        Lb.push(`Q ${bb[Yb].x} ${bb[Yb].y} ${(bb[Yb].x+Qb.x)/2} ${(bb[Yb].y+Qb.y)/2}`)
      }
      const Qb = bb[bb.length - 1];
      return Lb.push(`L ${Qb.x} ${Qb.y}`), Lb.join(" ")
    }

    function IQ(bb, Lb) {
      return bb < Lb ? `${bb}|${Lb}` : `${Lb}|${bb}`
    }
    class EQ extends mb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {},
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
          Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {},
          Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => {},
          Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {}
          },
          rb = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : Date.now;
        super(bb, Qb, Yb), this.translate = Lb, this.requestJump = Vb, this.requestArrive = Hb, this.storage = Sb, this.now = rb, this.layout = null, this.hoveredId = null, this.graphCount = 0, this.snapshot = {
          enabled: !1,
          open: !1,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        }, this.hover = bb => {
          bb !== this.hoveredId && (this.hoveredId = bb, this.emit())
        }, this.jump = bb => {
          this.close(), this.requestJump(bb)
        }
      }
      JF(bb) {
        if (!this.lG)
          if ("graph" !== bb.kind) {
            if ("jumping" === bb.kind) {
              const Lb = {
                questId: bb.graphQuestId,
                variation: bb.graphVariation,
                completes: bb.graphCompletesOnArrival,
                departedAt: this.now()
              };
              this.storage.setItem(oQ, Lb)
            }
          } else {
            const Lb = ++this.graphCount;
            Qb.e(143).then((() => Qb(8436))).then((Qb => {
              let {
                default: Yb
              } = Qb;
              this.lG || Lb !== this.graphCount || (this.layout = function(bb, Lb, Qb) {
                var Yb, Vb;
                const Hb = new bb.graphlib.Graph;
                Hb.setGraph({
                  rankdir: "LR",
                  ranksep: 70,
                  nodesep: 14,
                  marginx: 24,
                  marginy: 24
                }), Hb.setDefaultEdgeLabel((() => ({})));
                const Sb = new Set;
                for (const Ab of Lb) Sb.add(Ab.graphQuestId), Hb.setNode(Ab.graphQuestId, {
                  width: 190,
                  height: 52
                });
                const rb = Qb.filter((bb => Sb.has(bb.graphFromId) && Sb.has(bb.graphToId) && bb.graphFromId !== bb.graphToId)),
                  fb = new Map;
                for (const Ab of [...rb].sort(((bb, Lb) => Number("awaits" === bb.graphEdgeKind) - Number("awaits" === Lb.graphEdgeKind)))) {
                  const bb = IQ(Ab.graphFromId, Ab.graphToId);
                  fb.has(bb) || (fb.set(bb, Ab), Hb.setEdge(Ab.graphFromId, Ab.graphToId))
                }
                bb.layout(Hb);
                const mb = Hb.graph();
                return {
                  width: Math.ceil(null !== (Yb = mb.width) && void 0 !== Yb ? Yb : 0),
                  height: Math.ceil(null !== (Vb = mb.height) && void 0 !== Vb ? Vb : 0),
                  nodes: Lb.map((bb => {
                    var Lb, Qb;
                    const Yb = Hb.node(bb.graphQuestId);
                    return {
                      node: bb,
                      left: (null !== (Lb = Yb.x) && void 0 !== Lb ? Lb : 0) - 95,
                      top: (null !== (Qb = Yb.y) && void 0 !== Qb ? Qb : 0) - 26
                    }
                  })),
                  edges: rb.map((bb => {
                    var Lb;
                    const Qb = fb.get(IQ(bb.graphFromId, bb.graphToId)),
                      Yb = null !== (Lb = Hb.edge(Qb.graphFromId, Qb.graphToId).points) && void 0 !== Lb ? Lb : [];
                    return {
                      edge: bb,
                      key: `${bb.graphFromId}|${bb.graphToId}|${bb.graphEdgeKind}`,
                      path: jQ(Qb.graphFromId === bb.graphFromId ? Yb : [...Yb].reverse())
                    }
                  })),
                  plans: new Map(Lb.map((bb => [bb.graphQuestId, new Set([bb.graphQuestId, ...bb.graphPlanIds])])))
                }
              }(Yb, bb.graphNodes, bb.graphEdges), this.show())
            })).catch((bb => {
              console.error("The quest graph could not be laid out", bb)
            }))
          }
      }
      resumeJump(bb) {
        const Lb = this.storage.getItem(oQ);
        this.storage.removeItem(oQ), null === Lb || Lb.variation !== bb || this.now() - Lb.departedAt > 6e4 || this.requestArrive(Lb.questId, Lb.completes)
      }
      setTranslator(bb) {
        this.translate = bb, this.emit()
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
        var bb, Lb;
        return null !== (bb = null === this.hoveredId || null === (Lb = this.layout) || void 0 === Lb ? void 0 : Lb.plans.get(this.hoveredId)) && void 0 !== bb ? bb : new Set
      }
      buildSnapshot() {
        const bb = this.layout;
        if (null === bb) return {
          enabled: !1,
          open: this.open,
          width: 0,
          height: 0,
          nodes: [],
          edges: [],
          planning: !1
        };
        const Lb = this.getPlan();
        return {
          enabled: !0,
          open: this.open,
          width: bb.width,
          height: bb.height,
          nodes: bb.nodes.map((bb => {
            let {
              node: Qb,
              left: Yb,
              top: Vb
            } = bb;
            return {
              id: Qb.graphQuestId,
              name: this.translate(Qb.graphNameKey),
              detail: null === Qb.graphGiverName ? Qb.graphZoneId : `${Qb.graphGiverName} \xb7 ${Qb.graphZoneId}`,
              state: Qb.graphState,
              left: Yb,
              top: Vb,
              inPlan: Lb.has(Qb.graphQuestId),
              hovered: Qb.graphQuestId === this.hoveredId
            }
          })),
          edges: bb.edges.map((bb => {
            let {
              edge: Qb,
              key: Yb,
              path: Vb
            } = bb;
            return {
              key: Yb,
              kind: Qb.graphEdgeKind,
              path: Vb,
              inPlan: Lb.has(Qb.graphFromId) && Lb.has(Qb.graphToId)
            }
          })),
          planning: Lb.size > 0
        }
      }
    }
    var OQ = Qb(40580);
    const BQ = 250,
      hQ = 2150,
      tQ = -2.8,
      CQ = 2.2,
      qQ = -27,
      uQ = {
        zeta: .34,
        period: .7,
        lead: .1,
        rush: .04
      },
      cQ = {
        zeta: .45,
        period: .55,
        delay: .12,
        to: 1.25
      },
      yQ = Math.round(50 + 1e3 * (cQ.delay + cQ.period / 2)),
      WQ = "\u16a0\u16a2\u16a6\u16a8\u16b1\u16b2\u16b7\u16b9\u16ba\u16be\u16c1\u16c3\u16c7\u16c8\u16c9\u16ca\u16cf\u16d2\u16d6\u16d7\u16da\u16dc\u16de\u16df",
      DQ = Array.from({
        length: 26
      }, ((bb, Lb) => {
        const Qb = 2.39996 * Lb,
          Yb = .5 + .618034 * Lb % 1 * .23,
          Vb = Lb % 3 !== 2;
        return {
          rune: Vb ? WQ[7 * Lb % 24] : "",
          style: {
            "--from-x": `calc(var(--sword-size) * ${(Math.cos(Qb)*Yb).toFixed(3)})`,
            "--from-y": `calc(var(--sword-size) * ${(Math.sin(Qb)*Yb).toFixed(3)})`,
            "--spin": 40 * (Lb % 5 - 2) + "deg",
            "--size": (Vb ? 1 + Lb % 4 * .2 : .3 + Lb % 2 * .15) + "rem",
            "--duration": `${(1.8+7*Lb%5*.35).toFixed(2)}s`,
            "--delay": `${(-.83*Lb%3).toFixed(2)}s`
          }
        }
      }));

    function UQ(bb, Lb) {
      return Array.from({
        length: 30 + 3 * bb + (Lb ? 10 : 0)
      }, ((bb, Lb) => {
        const Qb = Lb < 4,
          Yb = Qb ? "#fff" : Math.random() < .25 ? "#ff922b" : "#ffe08a",
          Vb = Qb ? 7 + 3 * Math.random() : 3.5 + 5 * Math.random(),
          Hb = Qb ? 2.2 : .6 + Math.random(),
          Sb = Qb ? .3 : Math.random() < .5 ? .16 : .24,
          rb = Qb ? 600 + 100 * Math.random() : 280 + 280 * Math.random();
        return {
          "--c": Yb,
          "--angle": `${Math.round(220*(Math.random()-.5)+15)}deg`,
          "--distance": `${Vb.toFixed(2)}rem`,
          "--length": `${Hb.toFixed(2)}rem`,
          "--width": `${Sb}rem`,
          "--duration": `${Math.round(rb)}ms`,
          "--delay": `${Math.round(40*Math.random())}ms`,
          "--fall": `${(1+Math.random()).toFixed(2)}rem`
        }
      }))
    }

    function ZQ(bb) {
      let {
        zeta: Lb,
        period: Qb
      } = bb;
      const Yb = 2 * Math.PI / Qb;
      return {
        w: Yb,
        decay: Lb * Yb / Math.sqrt(1 - Lb * Lb)
      }
    }
    let nQ = !1;

    function vQ() {
      if (nQ) return;
      nQ = !0;
      const bb = document.createElement("style");
      bb.textContent = function() {
        const bb = ZQ(uQ),
          Lb = ZQ(cQ),
          Qb = Lb => Math.exp(-bb.decay * Lb) * Math.sin(bb.w * Lb),
          Yb = Qb(Math.atan(bb.w / bb.decay) / bb.w),
          Vb = .25,
          Hb = 2.15,
          Sb = Math.round(215),
          rb = [];
        for (let fb = 0; fb <= Sb; fb++) {
          const bb = fb / Sb * Hb;
          let mb = Math.sin(Math.min(bb, Vb) / Vb * Math.PI / 2) ** 2,
            Ab = 0,
            Fb = 1,
            wb = 1 - .2 * mb,
            Xb = 1;
          if (bb >= Vb) {
            const Sb = bb - Vb,
              rb = Math.max(0, Sb - .05);
            mb = Math.exp(-rb / .05), Ab = Qb(rb + uQ.lead * (1 - Math.exp(-rb / uQ.rush))) / Yb;
            const fb = rb - cQ.delay,
              Gb = fb <= 0 ? 0 : 1 - Math.exp(-Lb.decay * fb) * (Math.cos(Lb.w * fb) + Lb.decay / Lb.w * Math.sin(Lb.w * fb)),
              Tb = Math.max(0, (bb - 1.77) / (Hb - 1.77));
            Fb = (1 + (cQ.to - 1) * Gb) * (1 + .08 * Tb), wb = 1.1 + 1.5 * Math.exp(-Sb / .07) + .3 * Math.exp(-(((1e3 * Sb - yQ) / 100) ** 2)) + .8 * Tb, Xb = 1 - Tb ** 1.5
          }
          const Gb = .15 * mb + tQ * Ab,
            Tb = -.1 * mb + CQ * Ab,
            kb = 3 * mb + qQ * Ab;
          rb.push(`${(fb/Sb*100).toFixed(3)}% { opacity: ${Xb.toFixed(3)}; transform: translate(${Gb.toFixed(3)}rem, ${Tb.toFixed(3)}rem) rotate(${kb.toFixed(2)}deg) scale(${Fb.toFixed(3)}); filter: brightness(${wb.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier) 55%, transparent)); }`)
        }
        return `@keyframes SkyblockForgeSwordBurst { ${rb.join(" ")} }`
      }(), document.head.append(bb)
    }
    const RQ = "skyblockForgeView",
      dQ = {
        Blade: "skyblockGame:forgeSlotBlade",
        Guard: "skyblockGame:forgeSlotGuard",
        Handle: "skyblockGame:forgeSlotHandle"
      };
    class bY extends mb {
      constructor(bb, Lb, Qb, Vb, Hb) {
        super(bb, Qb, Vb), this.translate = Lb, this.requestForge = Hb, this.snapshot = void 0, this.owned = {}, this.coal = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.forging = null, this.forgeId = 0, this.arriving = null, this.selected = {
          Blade: null,
          Guard: null,
          Handle: null
        }, this.onForgeStarted = null, this.onPartSelected = null, this.onOpened = null, this.select = (bb, Lb) => {
          var Qb, Yb;
          null !== this.forging || (null !== (Qb = this.owned[(0, OQ.l)(Lb, bb)]) && void 0 !== Qb ? Qb : 0) <= 0 || (this.selected[bb] = this.selected[bb] === Lb ? null : Lb, this.status = null, null === (Yb = this.onPartSelected) || void 0 === Yb || Yb.call(this), this.emit())
        }, this.forge = bb => {
          var Lb, Qb;
          const Vb = this.selectedParts();
          if (null === Vb || this.awaitingReply || null !== this.forging || !this.open) return;
          const Hb = (0, OQ.j)(Vb);
          if (null === Hb || Hb.coalCost > this.coal) return;
          const Sb = this.preview(Hb),
            rb = null !== (Lb = null === (Qb = this.onForgeStarted) || void 0 === Qb ? void 0 : Qb.call(this, Sb.tier, Sb.named, bb)) && void 0 !== Lb ? Lb : () => {};
          if (this.dropArrival(), bb) {
            const bb = {
              id: ++this.forgeId,
              preview: Sb,
              timers: [],
              stopSounds: rb,
              landed: !1,
              reply: null
            };
            bb.timers.push(setTimeout((() => {
              bb.landed = !0, null !== bb.reply && (this.apply(bb.reply), bb.reply = null, this.emit())
            }), BQ), setTimeout((() => {
              this.finishForge(bb)
            }), hQ)), this.forging = bb
          }
          this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Yb.d), this.emit(), this.requestForge(Vb)
        }, this.snapshot = this.buildSnapshot()
      }
      JF(bb) {
        var Lb;
        if (this.received = !0, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === bb.forgeMessageKind) return this.dropForge(), this.apply(bb), this.status = null, this.show(), void(null === (Lb = this.onOpened) || void 0 === Lb || Lb.call(this));
        const Qb = this.forging;
        if (null !== Qb && null !== bb.forgeRefusalKey) this.dropForge();
        else if (null !== Qb && !Qb.landed) return void(Qb.reply = bb);
        this.apply(bb), this.emit()
      }
      apply(bb) {
        if (this.owned = bb.forgeOwnedParts, this.coal = bb.forgeCoalOwned, this.keepSelectionOwned("open" === bb.forgeMessageKind), null !== bb.forgeForgedSwordId) {
          var Lb;
          const Qb = (0, OQ.j)(bb.forgeForgedSwordId);
          this.status = {
            tone: "forged",
            key: "skyblockGame:forgeForged",
            params: {
              sword: null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.displayName) && void 0 !== Lb ? Lb : ""
            }
          }
        } else null !== bb.forgeRefusalKey && (this.status = {
          tone: "refused",
          key: bb.forgeRefusalKey,
          params: {}
        })
      }
      setTranslator(bb) {
        this.translate = bb, this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.dropForge(), this.dropArrival(), this.status = null, this.awaitingReply = !1, this.clearReplyTimeout()
      }
      finishForge(bb) {
        var Lb;
        this.forging = null;
        const Qb = this.selectedParts(),
          Yb = setTimeout((() => {
            this.arriving = null, this.emit()
          }), 400);
        this.arriving = {
          id: bb.id,
          sameSword: null !== Qb && (null === (Lb = (0, OQ.j)(Qb)) || void 0 === Lb ? void 0 : Lb.displayName) === bb.preview.name,
          timer: Yb
        }, this.emit()
      }
      dropForge() {
        const bb = this.forging;
        if (null !== bb) {
          this.forging = null;
          for (const Lb of bb.timers) clearTimeout(Lb);
          bb.stopSounds(), null !== bb.reply && this.apply(bb.reply)
        }
      }
      dropArrival() {
        null !== this.arriving && (clearTimeout(this.arriving.timer), this.arriving = null)
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        var bb, Lb, Qb;
        const Yb = this.selectedParts(),
          Vb = null === Yb ? null : (0, OQ.j)(Yb),
          Hb = null !== (bb = null === (Lb = this.forging) || void 0 === Lb ? void 0 : Lb.preview) && void 0 !== bb ? bb : null === Vb ? null : this.preview(Vb);
        return {
          enabled: this.received,
          open: this.open,
          slots: OQ.h.map((bb => ({
            kind: bb,
            label: this.translate(dQ[bb]),
            parts: this.partsFor(bb)
          }))),
          coalOwned: this.coal,
          preview: Hb,
          unformedSword: OQ.f[null !== (Qb = this.selected.Blade) && void 0 !== Qb ? Qb : "Iron"].baseSword,
          anyParts: Object.values(this.owned).some((bb => bb > 0)),
          canForge: null !== Hb && !Hb.coalShort && !this.awaitingReply && null === this.forging,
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
      preview(bb) {
        return {
          name: bb.displayName,
          lore: bb.lore,
          baseSword: bb.baseSword,
          enchantmentTier: bb.enchantmentTier,
          tier: Number(bb.enchantmentTier.slice(-1)),
          named: bb.named,
          stats: this.stats(bb),
          effects: bb.effects,
          coalCost: bb.coalCost,
          coalShort: null === this.forging && bb.coalCost > this.coal
        }
      }
      partsFor(bb) {
        const Lb = [];
        for (const Yb of OQ.e) {
          var Qb;
          const Vb = (0, OQ.l)(Yb, bb),
            Hb = null !== (Qb = this.owned[Vb]) && void 0 !== Qb ? Qb : 0;
          Hb > 0 && Lb.push({
            material: Yb,
            itemName: Vb,
            owned: Hb,
            selected: this.selected[bb] === Yb,
            placeholder: !1
          })
        }
        if (0 === Lb.length) {
          const Qb = OQ.e[0];
          Lb.push({
            material: Qb,
            itemName: (0, OQ.l)(Qb, bb),
            owned: 0,
            selected: !1,
            placeholder: !0
          })
        }
        return Lb
      }
      stats(bb) {
        const Lb = [{
          label: this.translate("skyblockGame:forgeStatPower"),
          value: `\xd7${bb.powerMultiplier.toFixed(2)}`,
          better: bb.powerMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatDamage"),
          value: `\xd7${bb.damageMultiplier.toFixed(2)}`,
          better: bb.damageMultiplier > 1
        }, {
          label: this.translate("skyblockGame:forgeStatSpeed"),
          value: `\xd7${(1/bb.cooldownMultiplier).toFixed(2)}`,
          better: bb.cooldownMultiplier < 1
        }, {
          label: this.translate("skyblockGame:forgeStatKnockback"),
          value: `\xd7${bb.knockbackMultiplier.toFixed(2)}`,
          better: bb.knockbackMultiplier > 1
        }];
        return bb.reachBonus > 0 && Lb.push({
          label: this.translate("skyblockGame:forgeStatReach"),
          value: `+${bb.reachBonus.toFixed(1)}`,
          better: !0
        }), bb.damageReduction > 0 && Lb.push({
          label: this.translate("skyblockGame:forgeStatDefence"),
          value: `${Math.round(100*bb.damageReduction)}%`,
          better: !0
        }), Lb
      }
      selectedParts() {
        const {
          Blade: bb,
          Guard: Lb,
          Handle: Qb
        } = this.selected;
        return null === bb || null === Lb || null === Qb ? null : {
          blade: bb,
          guard: Lb,
          handle: Qb
        }
      }
      keepSelectionOwned(bb) {
        for (const Qb of OQ.h) {
          var Lb;
          const Yb = this.selected[Qb];
          if (null !== Yb && (null !== (Lb = this.owned[(0, OQ.l)(Yb, Qb)]) && void 0 !== Lb ? Lb : 0) > 0) continue;
          if (!bb) {
            this.selected[Qb] = null;
            continue
          }
          const Vb = [...OQ.e].reverse().find((bb => {
            var Lb;
            return (null !== (Lb = this.owned[(0, OQ.l)(bb, Qb)]) && void 0 !== Lb ? Lb : 0) > 0
          }));
          this.selected[Qb] = null !== Vb && void 0 !== Vb ? Vb : null
        }
      }
      dispose() {
        this.received = !1, this.dropForge(), this.dropArrival(), this.clearReplyTimeout(), super.dispose()
      }
    }
    const LY = "skyblockSmugglerView",
      QY = {
        "Red Firecracker Pebble": "skyblockGame:mortarStrike",
        "Purple Firecracker Pebble": "skyblockGame:interdimensionalStrike"
      };
    class YY extends mb {
      constructor(bb, Lb, Qb, Vb, Hb) {
        super(bb, Qb, Vb), this.translate = Lb, this.requestBuy = Hb, this.snapshot = void 0, this.day = 0, this.deals = [], this.rivets = 0, this.crests = 0, this.soldOut = new Set, this.rotatesAtMs = 0, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.boughtSlot = null, this.boughtCount = 0, this.itemName = bb => bb, this.onBought = null, this.buy = bb => {
          const Lb = this.deals[bb];
          void 0 !== Lb && !this.awaitingReply && this.open && !this.soldOut.has(bb) && this.canAfford(Lb) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Yb.d), this.emit(), this.requestBuy(this.day, bb))
        }, this.snapshot = this.buildSnapshot()
      }
      JF(bb) {
        if (this.received = !0, this.day = bb.smugglerDay, this.deals = bb.smugglerDeals, this.rivets = bb.smugglerRivetsOwned, this.crests = bb.smugglerCrestsOwned, this.soldOut = new Set(bb.smugglerSoldOutSlots), this.rotatesAtMs = Date.now() + bb.smugglerRotatesInMs, this.awaitingReply = !1, this.clearReplyTimeout(), "open" === bb.smugglerMessageKind) return this.status = null, this.boughtSlot = null, void this.show();
        if (this.boughtSlot = bb.smugglerBoughtSlot, null !== bb.smugglerBoughtSlot) {
          var Lb, Qb;
          const Yb = this.deals[bb.smugglerBoughtSlot];
          this.status = {
            tone: "bought",
            key: "skyblockGame:smugglerBought",
            params: {
              item: void 0 === Yb ? "" : this.dealName(Yb),
              amount: String(null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.smugglerDealAmount) && void 0 !== Lb ? Lb : 0)
            }
          }, this.boughtCount++, null === (Qb = this.onBought) || void 0 === Qb || Qb.call(this)
        } else null !== bb.smugglerRefusalKey && (this.status = {
          tone: "refused",
          key: bb.smugglerRefusalKey,
          params: {}
        });
        this.emit()
      }
      setTranslator(bb, Lb, Qb) {
        this.translate = bb, void 0 !== Qb && (this.itemName = Qb), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.status = null, this.boughtSlot = null, this.awaitingReply = !1, this.clearReplyTimeout(), this.boughtCount = 0
      }
      dealName(bb) {
        if (null !== bb.smugglerDealUniqueName) return bb.smugglerDealUniqueName;
        const Lb = QY[bb.smugglerDealItem];
        return void 0 === Lb ? this.itemName(bb.smugglerDealItem) : this.translate(Lb)
      }
      canAfford(bb) {
        return bb.smugglerDealRivets <= this.rivets && bb.smugglerDealCrests <= this.crests
      }
      clearReplyTimeout() {
        null !== this.replyTimeout && (clearTimeout(this.replyTimeout), this.replyTimeout = null)
      }
      buildSnapshot() {
        return {
          enabled: this.received,
          open: this.open,
          deals: this.deals.map(((bb, Lb) => ({
            slot: Lb,
            itemName: bb.smugglerDealItem,
            displayName: this.dealName(bb),
            enchantmentTier: bb.smugglerDealEnchantmentTier,
            amount: bb.smugglerDealAmount,
            rivets: bb.smugglerDealRivets,
            crests: bb.smugglerDealCrests,
            soldOut: this.soldOut.has(Lb),
            justBought: this.boughtSlot === Lb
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
    const VY = "skyblockPassageView",
      HY = {
        new: "skyblockGame:passagePhaseNew",
        waxing: "skyblockGame:passagePhaseWaxing",
        full: "skyblockGame:passagePhaseFull",
        waning: "skyblockGame:passagePhaseWaning"
      };

    function SY(bb, Lb) {
      return bb(HY[Lb])
    }

    function rY(bb, Lb, Qb, Yb) {
      const Vb = Math.ceil((Qb - Yb) / 864e5),
        Hb = SY(bb, Lb);
      return Vb > 1 ? bb("skyblockGame:passageNextDays", {
        phase: Hb,
        days: String(Vb)
      }) : bb("skyblockGame:passageNextSoon", {
        phase: Hb
      })
    }
    class fY extends mb {
      constructor(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(bb, Qb, Yb), this.translate = Lb, this.now = Vb, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.itemName = bb => bb, this.toggle = () => {
          this.open ? this.dismiss() : this.show()
        }, this.snapshot = this.buildSnapshot()
      }
      JF(bb) {
        this.message = bb, this.receivedAtMs = this.now(), this.emit()
      }
      setTranslator(bb, Lb, Qb) {
        this.translate = bb, void 0 !== Qb && (this.itemName = Qb), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describe(bb) {
        return {
          itemName: bb.passageFish,
          displayName: this.itemName(bb.passageFish),
          where: this.translate("skyblockGame:passageInWater", {
            water: this.translate(bb.passageFishWaterKey)
          })
        }
      }
      buildSnapshot() {
        const bb = this.message;
        return null === bb ? {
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
          phase: bb.passagePhase,
          phaseName: SY(this.translate, bb.passagePhase),
          visitors: bb.passageVisitors.map((bb => this.describe(bb))),
          resting: this.describe(bb.passageResting),
          nextPhase: bb.passageNextPhase,
          next: rY(this.translate, bb.passageNextPhase, bb.passageTurnsInMs, this.now() - this.receivedAtMs)
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const mY = "skyblockKeepersChairView";
    class AY extends mb {
      constructor(bb, Lb, Qb, Vb, Hb) {
        let Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now;
        super(bb, Qb, Vb), this.translate = Lb, this.requestAim = Hb, this.now = Sb, this.snapshot = void 0, this.islands = [], this.favoured = null, this.received = !1, this.awaitingReply = !1, this.replyTimeout = null, this.status = null, this.aimedCount = 0, this.passage = null, this.passageReceivedAtMs = 0, this.atChair = !0, this.itemName = bb => bb, this.aim = bb => {
          !this.awaitingReply && this.open && this.atChair && bb !== this.favoured && (null === bb || this.islands.some((Lb => Lb.keepersChairIslandId === bb && Lb.keepersChairIslandRelit))) && (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Yb.d), this.emit(), this.requestAim(bb))
        }, this.snapshot = this.buildSnapshot()
      }
      JF(bb) {
        var Lb, Qb;
        this.received = !0;
        const Yb = this.favoured,
          Vb = this.atChair;
        var Hb;
        return this.islands = bb.keepersChairIslands, this.favoured = bb.keepersChairFavoured, this.passage = null !== (Lb = bb.keepersChairPassage) && void 0 !== Lb ? Lb : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (Qb = bb.keepersChairAtChair) || void 0 === Qb || Qb, "place" === bb.keepersChairMessageKind ? (!Vb && this.atChair && "refused" === (null === (Hb = this.status) || void 0 === Hb ? void 0 : Hb.tone) && (this.status = null), void this.emit()) : (this.awaitingReply = !1, this.clearReplyTimeout(), "open" === bb.keepersChairMessageKind ? (this.status = null, void this.show()) : void(this.open ? (null !== bb.keepersChairRefusalKey ? this.status = {
          tone: "refused",
          key: bb.keepersChairRefusalKey,
          island: null
        } : this.favoured !== Yb && (this.status = null === this.favoured ? {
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
      receivePassage(bb) {
        this.received && (this.passage = bb, this.passageReceivedAtMs = this.now(), this.emit())
      }
      setTranslator(bb, Lb, Qb) {
        this.translate = bb, void 0 !== Qb && (this.itemName = Qb), this.emit()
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
      islandName(bb) {
        const Lb = this.islands.find((Lb => Lb.keepersChairIslandId === bb));
        return void 0 === Lb ? bb : this.translate(Lb.keepersChairIslandNameKey)
      }
      buildSnapshot() {
        const bb = this.atChair ? this.status : {
            tone: "refused",
            key: "skyblockGame:keepersChairTooFar",
            island: null
          },
          Lb = this.passage;
        return {
          enabled: this.received,
          open: this.open,
          islands: this.islands.map((bb => {
            const Lb = bb.keepersChairFeaturedFish;
            return {
              id: bb.keepersChairIslandId,
              name: this.translate(bb.keepersChairIslandNameKey),
              relit: bb.keepersChairIslandRelit,
              featuredFish: null === Lb ? null : {
                itemName: Lb,
                displayName: this.itemName(Lb)
              },
              favoured: bb.keepersChairIslandId === this.favoured
            }
          })),
          aimed: null !== this.favoured,
          canAim: this.atChair && !this.awaitingReply,
          status: null === bb ? null : {
            tone: bb.tone,
            text: this.translate(bb.key, null === bb.island ? void 0 : {
              island: this.islandName(bb.island)
            })
          },
          aimedCount: this.aimedCount,
          almanac: null === Lb ? null : {
            phase: Lb.keepersChairPassagePhase,
            phaseName: SY(this.translate, Lb.keepersChairPassagePhase),
            nextPhase: Lb.keepersChairPassageNextPhase,
            next: rY(this.translate, Lb.keepersChairPassageNextPhase, Lb.keepersChairPassageTurnsInMs, this.now() - this.passageReceivedAtMs)
          }
        }
      }
      dispose() {
        this.received = !1, this.passage = null, this.atChair = !0, this.clearReplyTimeout(), super.dispose()
      }
    }
    const FY = "skyblockReachLogView",
      wY = ["skyblockGame:reachLogBronze", "skyblockGame:reachLogSilver", "skyblockGame:reachLogGold"],
      XY = "Caught Fish",
      GY = [1, 2, 4];

    function TY(bb, Lb) {
      return bb.map((bb => ({
        ...bb,
        reachLogPageFish: bb.reachLogPageFish.map((bb => ({
          ...bb,
          reachLogFishFresh: Lb(bb)
        })))
      })))
    }
    class kY extends mb {
      constructor(bb, Lb, Qb, Vb, Hb) {
        super(bb, Qb, Vb), this.translate = Lb, this.requestOpen = Hb, this.snapshot = void 0, this.pages = [], this.pagesCurrent = !1, this.serverFresh = 0, this.passagePhase = null, this.heldFresh = new Set, this.shown = !1, this.received = !1, this.selected = null, this.letGoShown = !1, this.awaitingReply = !1, this.replyTimeout = null, this.newsToken = 0, this.news = !1, this.pageViews = null, this.newsTimeout = null, this.itemName = bb => bb, this.ask = () => {
          !this.received || this.open || this.awaitingReply || (this.pagesCurrent && 0 === this.serverFresh ? this.showPages() : (this.awaitingReply = !0, this.replyTimeout = setTimeout((() => {
            this.replyTimeout = null, this.awaitingReply = !1, this.emit()
          }), Yb.d), this.emit(), this.requestOpen()))
        }, this.selectPage = bb => {
          this.pages.some((Lb => Lb.reachLogIslandId === bb)) && (this.selected = bb, this.emit())
        }, this.snapshot = this.buildSnapshot()
      }
      JF(bb) {
        if (this.received = !0, "status" === bb.reachLogMessageKind) return !0 === bb.reachLogNews && this.markNews(), this.serverFresh = bb.reachLogFreshCount, this.pagesCurrent = !1, void this.emit();
        const Lb = this.awaitingReply;
        if (this.awaitingReply = !1, this.clearReplyTimeout(), "unavailable" !== bb.reachLogMessageKind)
          if (this.pageViews = null, this.pages = TY(bb.reachLogPages, (bb => bb.reachLogFishFresh || this.heldFresh.has(bb.reachLogFishItem))), this.letGoShown = bb.reachLogLetGoRibbonShown, this.pagesCurrent = !0, this.serverFresh = 0, Lb) this.showPages();
          else {
            for (const bb of this.pages)
              for (const Lb of bb.reachLogPageFish) Lb.reachLogFishFresh && this.heldFresh.add(Lb.reachLogFishItem);
            this.emit()
          }
        else this.emit()
      }
      setTranslator(bb, Lb, Qb) {
        this.translate = bb, this.pageViews = null, void 0 !== Qb && (this.itemName = Qb), this.emit()
      }
      isEnabled() {
        return this.received
      }
      onClosed() {
        this.shown && (this.shown = !1, this.pageViews = null, this.pages = TY(this.pages, (() => !1)))
      }
      showPages() {
        this.heldFresh.clear(), this.selected = this.pickPage(), this.show(), this.shown = this.isOpen()
      }
      pickPage() {
        var bb, Lb, Qb, Yb;
        const Vb = this.pages.find((bb => bb.reachLogPageFish.some((bb => bb.reachLogFishFresh))));
        if (void 0 !== Vb) return Vb.reachLogIslandId;
        if (null !== this.selected && this.pages.some((bb => bb.reachLogIslandId === this.selected))) return this.selected;
        return null !== (bb = null !== (Lb = null === (Qb = this.pages.filter((bb => bb.reachLogIslandAwake)).at(-1)) || void 0 === Qb ? void 0 : Qb.reachLogIslandId) && void 0 !== Lb ? Lb : null === (Yb = this.pages[0]) || void 0 === Yb ? void 0 : Yb.reachLogIslandId) && void 0 !== bb ? bb : null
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
        return this.pages.map((bb => {
          var Lb;
          return {
            id: bb.reachLogIslandId,
            name: this.translate(bb.reachLogIslandNameKey),
            awake: bb.reachLogIslandAwake,
            gold: bb.reachLogPageGold,
            caught: bb.reachLogPageFish.filter((bb => bb.reachLogFishCaught && !bb.reachLogFishVisitor)).length,
            total: bb.reachLogPageFish.filter((bb => !bb.reachLogFishVisitor)).length,
            fish: bb.reachLogPageFish.map((bb => {
              const Lb = bb.reachLogFishBestKg;
              return {
                itemName: bb.reachLogFishItem,
                name: bb.reachLogFishCaught ? this.itemName(bb.reachLogFishItem) : this.translate("skyblockGame:reachLogUnknownFish"),
                caught: bb.reachLogFishCaught,
                chance: this.translate("skyblockGame:reachLogChance", {
                  count: Math.max(1, Math.round(1 / bb.reachLogFishChance))
                }),
                best: bb.reachLogFishCaught ? null === Lb ? this.translate("skyblockGame:reachLogNoSize") : this.translate("skyblockGame:reachLogBest", {
                  kg: Lb.toFixed(1)
                }) : this.translate("skyblockGame:reachLogNotCaught"),
                marks: bb.reachLogFishMarks,
                ribbons: GY.map((Lb => 0 !== (bb.reachLogFishRibbons & Lb))),
                glimmer: 0 !== (8 & bb.reachLogFishRibbons),
                halo: 0 !== (32 & bb.reachLogFishRibbons),
                fresh: bb.reachLogFishFresh,
                visitor: bb.reachLogFishVisitor
              }
            })),
            returner: this.buildReturner(null !== (Lb = bb.reachLogPageReturner) && void 0 !== Lb ? Lb : null)
          }
        }))
      }
      buildReturner(bb) {
        return null === bb ? null : {
          itemName: bb.reachLogReturnerFishItem,
          line: this.translate(bb.reachLogReturnerLineKey, {
            name: this.translate(bb.reachLogReturnerNameKey),
            trinket: this.translate(bb.reachLogReturnerTrinketKey)
          }),
          back: bb.reachLogReturnerBack
        }
      }
      receivePassagePhase(bb) {
        null !== this.passagePhase && this.passagePhase !== bb && (this.pagesCurrent = !1), this.passagePhase = bb
      }
      dispose() {
        this.received = !1, this.pagesCurrent = !1, this.passagePhase = null, this.heldFresh.clear(), this.clearReplyTimeout(), this.clearNewsTimeout(), super.dispose()
      }
    }
    const iY = "skyblockLampLightView";
    class aY {
      constructor(bb, Lb, Qb) {
        this.YF = bb, this.translate = Lb, this.requestCommand = Qb, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGained = 0, this.atChair = !0, this.sparkle = null, this.locale = "en", this.lG = !1, this.getSnapshot = () => this.snapshot, this.setRelease = bb => {
          bb ? this.send("releaseCatches", "on") : null === this.pendingOff && (this.pendingOff = this.request("releaseCatches", "off", (() => {
            this.pendingOff = null
          })), this.emit())
        }, this.buy = bb => {
          this.send("buy", bb)
        }, this.socket = bb => {
          this.send("socket", null !== bb && void 0 !== bb ? bb : Ib)
        }, this.wearTint = bb => {
          this.send("tint", null !== bb && void 0 !== bb ? bb : Ib)
        }, this.setSituation = bb => {
          this.situation = bb, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      JF(bb) {
        if (this.message = bb, null !== bb.lampLightShop && (this.shop = bb.lampLightShop), "open" === bb.lampLightKind && (this.refusalKey = null), "reply" === bb.lampLightKind) {
          var Lb, Qb;
          const Hb = bb.lampLightReplyTag,
            Sb = null !== Hb && Hb === (null === (Lb = this.pendingOff) || void 0 === Lb ? void 0 : Lb.tag);
          var Yb, Vb;
          if (Sb ? this.settleOff() : null !== Hb && Hb === (null === (Qb = this.pending) || void 0 === Qb ? void 0 : Qb.tag) && this.settleReply(), this.refusalKey = bb.lampLightRefusalKey, null !== bb.lampLightBought && !Sb) this.sparkle = {
            id: bb.lampLightBought,
            count: (null !== (Yb = null === (Vb = this.sparkle) || void 0 === Vb ? void 0 : Vb.count) && void 0 !== Yb ? Yb : 0) + 1
          }
        }
        bb.lampLightReleasing || (this.settleOff(), this.gainedCount = 0), "released" === bb.lampLightKind && (this.lastGained = bb.lampLightGained, this.gainedCount++), this.emit()
      }
      setAtChair(bb) {
        bb !== this.atChair && (this.atChair = bb, bb && (this.refusalKey = null), this.emit())
      }
      setTranslator(bb, Lb) {
        this.translate = bb, this.locale = null !== Lb && void 0 !== Lb ? Lb : this.locale, this.emit()
      }
      onChairClosed() {
        this.refusalKey = null, this.emit()
      }
      dispose() {
        this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.lG = !0
      }
      send(bb, Lb) {
        var Qb;
        null === this.pending && "ready" === (null === (Qb = this.message) || void 0 === Qb ? void 0 : Qb.lampLightStatus) && this.atChair && (this.pending = this.request(bb, Lb, (() => {
          this.pending = null
        })), this.emit())
      }
      request(bb, Lb, Qb) {
        const Vb = ++this.lastTag,
          Hb = setTimeout((() => {
            Qb(), this.emit()
          }), Yb.d);
        return this.requestCommand({
          lampLightVerb: bb,
          lampLightChoice: Lb,
          lampLightCommandTag: Vb
        }), {
          tag: Vb,
          timeout: Hb
        }
      }
      settleOff() {
        null !== this.pendingOff && (clearTimeout(this.pendingOff.timeout), this.pendingOff = null)
      }
      settleReply() {
        null !== this.pending && (clearTimeout(this.pending.timeout), this.pending = null)
      }
      emit() {
        this.lG || (this.snapshot = this.buildSnapshot(), this.YF(this.snapshot))
      }
      formatLight(bb) {
        return Math.floor(bb).toLocaleString(this.locale)
      }
      formatPercent(bb) {
        const Lb = 100 * bb;
        return Lb >= 10 ? Math.round(Lb).toLocaleString(this.locale) : Lb.toLocaleString(this.locale, {
          maximumFractionDigits: 1
        })
      }
      formatOdds(bb, Lb) {
        if ("bite" === bb) return this.translate("skyblockGame:lampLightBite", {
          seconds: (Lb.lampLightBiteMs / 1e3).toLocaleString(this.locale, {
            maximumFractionDigits: 1
          })
        });
        if ("rare" === bb) return this.translate("skyblockGame:lampLightRare", {
          percent: this.formatPercent(Lb.lampLightRareChance)
        });
        if ("notice" === bb) return null === Lb.lampLightNoticeChance ? null : this.translate("skyblockGame:lampLightNotice", {
          percent: this.formatPercent(Lb.lampLightNoticeChance)
        });
        const Qb = "meter" === bb ? Lb.lampLightMeterCatches : Lb.lampLightBloomCatches;
        return null === Qb ? null : this.translate("meter" === bb ? "skyblockGame:lampLightMeter" : "skyblockGame:lampLightBloomLasts", {
          catches: String(Math.round(Qb))
        })
      }
      oddsLines(bb, Lb) {
        const Qb = (bb, Lb) => {
            var Qb;
            return null !== (Qb = {
              bite: Lb.lampLightBiteMs,
              rare: Lb.lampLightRareChance,
              meter: Lb.lampLightMeterCatches,
              bloom: Lb.lampLightBloomCatches,
              notice: Lb.lampLightNoticeChance
            } [bb]) && void 0 !== Qb ? Qb : 0
          },
          Yb = {
            bite: !0,
            rare: !1,
            meter: !0,
            bloom: !1,
            notice: !1
          },
          Vb = [];
        for (const Hb of ["bite", "rare", "meter", "bloom", "notice"]) {
          const Sb = this.formatOdds(Hb, bb),
            rb = this.formatOdds(Hb, Lb);
          if (null === Sb || null === rb || "bite" !== Hb && "rare" !== Hb && Sb === rb) continue;
          const fb = Qb(Hb, Lb) - Qb(Hb, bb),
            mb = Yb[Hb] ? fb < 0 : fb > 0;
          Vb.push({
            label: Hb,
            before: Sb,
            after: rb,
            tone: Sb === rb ? "same" : mb ? "better" : "worse"
          })
        }
        return Vb
      }
      charmView(bb, Lb, Qb) {
        const Yb = bb.lampLightCharmId.charAt(0).toUpperCase() + bb.lampLightCharmId.slice(1),
          Vb = "bloom" === this.situation;
        return {
          id: bb.lampLightCharmId,
          name: this.translate(`skyblockGame:lampLightCharm${Yb}`),
          effect: this.translate(`skyblockGame:lampLightCharm${Yb}Effect`),
          cost: this.translate("skyblockGame:lampLightCost", {
            light: this.formatLight(bb.lampLightCharmCost)
          }),
          owned: bb.lampLightCharmOwned,
          affordable: Qb >= bb.lampLightCharmCost,
          socketed: Lb.lampLightSocketed === bb.lampLightCharmId,
          lines: this.oddsLines(Vb ? Lb.lampLightBareBloom : Lb.lampLightBareOpen, Vb ? bb.lampLightCharmBloom : bb.lampLightCharmOpen)
        }
      }
      buildSnapshot() {
        var bb, Lb, Qb, Yb;
        const Vb = this.message,
          Hb = "ready" === (null === Vb || void 0 === Vb ? void 0 : Vb.lampLightStatus) ? this.shop : null,
          Sb = null !== (bb = null === Vb || void 0 === Vb ? void 0 : Vb.lampLightBalance) && void 0 !== bb ? bb : 0,
          rb = this.atChair,
          fb = "loading" === (null === Vb || void 0 === Vb ? void 0 : Vb.lampLightStatus) ? "skyblockGame:lampLightLoading" : "unreadable" === (null === Vb || void 0 === Vb ? void 0 : Vb.lampLightStatus) ? "skyblockGame:lampLightUnreadable" : null,
          mb = "ready" !== (null === Vb || void 0 === Vb ? void 0 : Vb.lampLightStatus) || rb ? null !== (Lb = this.refusalKey) && void 0 !== Lb ? Lb : fb : "skyblockGame:lampLightTooFar";
        return {
          enabled: null !== Vb && "locked" !== Vb.lampLightStatus,
          status: null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.lampLightStatus) && void 0 !== Qb ? Qb : "loading",
          balance: this.translate("skyblockGame:lampLightBalance", {
            light: this.formatLight(Sb)
          }),
          releasing: null !== (Yb = null === Vb || void 0 === Vb ? void 0 : Vb.lampLightReleasing) && void 0 !== Yb && Yb,
          gained: null === Vb || 0 === this.gainedCount ? null : {
            text: this.translate("skyblockGame:lampLightGained", {
              light: this.formatLight(this.lastGained)
            }),
            count: this.gainedCount
          },
          canCommand: "ready" === (null === Vb || void 0 === Vb ? void 0 : Vb.lampLightStatus) && rb && null === this.pending,
          situation: this.situation,
          shop: null === Hb ? null : {
            oddsFor: this.translate("skyblockGame:lampLightOddsFor", {
              rod: Hb.lampLightOddsRod,
              island: this.translate(Hb.lampLightIslandNameKey)
            }),
            heldRod: null !== Hb.lampLightHeldRod,
            charms: Hb.lampLightCharms.map((bb => this.charmView(bb, Hb, Sb))),
            tints: Hb.lampLightTints.map((bb => {
              const Lb = bb.lampLightTintId,
                [Qb, Yb, Vb] = bb.lampLightTintColour;
              return {
                id: Lb,
                name: this.translate(`skyblockGame:lampLightTint${Lb.charAt(0).toUpperCase()}${Lb.slice(1)}`),
                cost: this.translate("skyblockGame:lampLightCost", {
                  light: this.formatLight(bb.lampLightTintCost)
                }),
                owned: bb.lampLightTintOwned,
                affordable: Sb >= bb.lampLightTintCost,
                wearing: Hb.lampLightTint === Lb,
                colour: `rgb(${Qb}, ${Yb}, ${Vb})`
              }
            })),
            wearingIslandColours: null === Hb.lampLightTint
          },
          notice: null === mb ? null : this.translate(mb),
          sparkle: this.sparkle
        }
      }
    }
    const lY = "skyblockMagmawardView";
    class NY {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.YF = bb, this.now = Lb, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = qb.map((() => 0)), this.wornAt = qb.map((() => -1 / 0))
      }
      getSnapshot() {
        return this.snapshot
      }
      JF(bb) {
        var Lb, Qb;
        const Yb = qb.map(((Lb, Qb) => !0 === bb.magmawardPiecesWorn[Qb]));
        if (!Yb.includes(!0)) return this.snapshot = null, void this.YF(null);
        const Vb = this.now(),
          Hb = this.snapshot;
        null === Hb && (this.wornTokens.fill(0), this.wornAt.fill(-1 / 0), this.setLitAt = -1 / 0);
        const Sb = bb.magmawardFuelCarried,
          rb = !Yb.includes(!1);
        let fb = null !== (Lb = null === Hb || void 0 === Hb ? void 0 : Hb.pulse) && void 0 !== Lb ? Lb : null,
          mb = null !== (Qb = null === Hb || void 0 === Hb ? void 0 : Hb.flare) && void 0 !== Qb ? Qb : null;
        bb.magmawardFuelBurned ? (fb = "burn", mb = "burn", this.pulseToken++, this.flareToken++, this.pulseAt = Vb, this.flareAt = Vb) : null !== Hb && Sb > Hb.fuel && (fb = "gain", this.pulseToken++, this.pulseAt = Vb), rb && null !== Hb && !Hb.fullSet && (mb = "fullSet", this.flareToken++, this.setLitToken++, this.flareAt = Vb, this.setLitAt = Vb);
        const Ab = qb.map(((bb, Lb) => (Yb[Lb] && null !== Hb && !Hb.pieces[Lb].worn && (this.wornTokens[Lb]++, this.wornAt[Lb] = Vb), {
          itemName: bb,
          worn: Yb[Lb],
          wornToken: this.wornTokens[Lb],
          justWorn: Yb[Lb] && this.isPlaying(this.wornAt[Lb], Vb)
        })));
        this.snapshot = {
          pieces: Ab,
          wornCount: Yb.filter(Boolean).length,
          fullSet: rb,
          fuel: Sb,
          fuelState: Sb <= 0 ? "empty" : Sb <= 3 ? "low" : "ok",
          pulse: this.isPlaying(this.pulseAt, Vb) ? fb : null,
          pulseToken: this.pulseToken,
          flare: this.isPlaying(this.flareAt, Vb) ? mb : null,
          flareToken: this.flareToken,
          setLit: rb && this.isPlaying(this.setLitAt, Vb),
          setLitToken: this.setLitToken
        }, this.YF(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.YF(null)
      }
      isPlaying(bb, Lb) {
        return Lb - bb < 1200
      }
    }
    const sY = "skyblockGlowtideView";
    class xY {
      constructor(bb) {
        this.YF = bb, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = bb => {
          this.arrow = bb, this.arrowTurn = NaN
        }
      }
      getSnapshot() {
        return this.snapshot
      }
      JF(bb) {
        this.bloom = bb.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.YF(null))
      }
      afterRender(bb, Lb) {
        const Qb = this.bloom;
        if (null === Qb || null === bb) return;
        const Yb = Qb.glowtideBloomX - bb[0],
          Vb = Qb.glowtideBloomZ - bb[2],
          Hb = Math.hypot(Yb, Vb),
          Sb = this.snapshot,
          rb = null !== Sb && void 0 !== Sb && Sb.inRange ? 1 : 0,
          fb = Hb <= 12.5 + rb && bb[1] - Qb.glowtideBloomY <= 10 + rb;
        !fb || null !== Sb && void 0 !== Sb && Sb.inRange || this.inRangeToken++;
        const mb = {
          colour: Qb.glowtideBloomColour,
          inRange: fb,
          distance: Math.round(Hb),
          inRangeToken: this.inRangeToken
        };
        (null === Sb || mb.colour !== Sb.colour || mb.inRange !== Sb.inRange || !fb && mb.distance !== Sb.distance) && (this.snapshot = mb, this.YF(mb));
        const Ab = wb.b.computeShortestRotation(Lb, (0, wb.Nb)([Yb, 0, Vb]));
        null === this.arrow || Math.abs(Ab - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${Ab}rad)`, this.arrowTurn = Ab)
      }
      dispose() {
        this.bloom = null, this.arrow = null, this.snapshot = null, this.YF(null)
      }
    }
    const zY = "skyblockGlowMeterView";
    class PY {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.YF = bb, this.now = Lb, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
      }
      getSnapshot() {
        return this.snapshot
      }
      JF(bb) {
        const Lb = this.now(),
          {
            glowMeterFill: Qb,
            glowMeterCapacity: Yb
          } = bb,
          Vb = Qb >= Yb,
          Hb = this.snapshot;
        null !== Hb && (Vb && !Hb.full && (this.fullToken++, this.fullAt = Lb), Hb.full && !Vb ? (this.burstToken++, this.burstAt = Lb) : Qb > Hb.fill && (this.gainToken++, this.gainAt = Lb)), this.snapshot = {
          fill: Qb,
          capacity: Yb,
          ratio: Math.min(1, Math.max(0, Qb / Yb)),
          full: Vb,
          rares: bb.glowMeterRares,
          ready: Vb && this.isPlaying(this.fullAt, Lb),
          fullToken: this.fullToken,
          burst: this.isPlaying(this.burstAt, Lb),
          burstToken: this.burstToken,
          gained: this.isPlaying(this.gainAt, Lb),
          gainToken: this.gainToken
        }, this.YF(this.snapshot)
      }
      dispose() {
        this.snapshot = null, this.YF(null)
      }
      isPlaying(bb, Lb) {
        return Lb - bb < 2e3
      }
    }
    const gY = "skyblockHushWaitView";
    class JY {
      constructor(bb) {
        this.YF = bb, this.snapshot = null, this.token = 0, this.timers = []
      }
      getSnapshot() {
        return this.snapshot
      }
      JF(bb) {
        let {
          hushWaitMs: Lb,
          hushWaitTotalMs: Qb,
          hushWaitLines: Yb
        } = bb;
        if (this.clearTimers(), this.token++, 0 === Yb.length) return console.warn("Skyblock: a Hush wait message came without a line"), void this.show(null);
        if (Lb <= 0) return this.show({
          token: this.token,
          phase: "abandoned",
          waitMs: 3500,
          elapsedMs: 0,
          line: Yb[0],
          lineIndex: 0
        }), void this.later(3500, (() => {
          this.show(null)
        }));
        const Vb = Math.max(null !== Qb && void 0 !== Qb ? Qb : Lb, Lb),
          Hb = Vb - Lb,
          Sb = bb => Vb * bb / Yb.length,
          rb = bb => {
            this.show({
              token: this.token,
              phase: "waiting",
              waitMs: Vb,
              elapsedMs: Hb,
              line: Yb[bb],
              lineIndex: bb
            })
          };
        let fb = 0;
        for (; fb + 1 < Yb.length && Sb(fb + 1) <= Hb;) fb++;
        rb(fb);
        for (let mb = fb + 1; mb < Yb.length; mb++) this.later(Sb(mb) - Hb, (() => {
          rb(mb)
        }));
        this.later(Lb, (() => {
          this.show(null)
        }))
      }
      dispose() {
        this.clearTimers(), this.show(null)
      }
      show(bb) {
        this.snapshot = bb, this.YF(bb)
      }
      later(bb, Lb) {
        this.timers.push(setTimeout(Lb, bb))
      }
      clearTimers() {
        for (const bb of this.timers) clearTimeout(bb);
        this.timers = []
      }
    }
    const eY = "skyblockTideChartsView",
      KY = 36e5,
      pY = 864e5;

    function MY(bb, Lb, Qb) {
      const [Yb, Vb, Hb, Sb] = bb.tideChartArea, rb = Math.floor(Lb), fb = Math.floor(Qb);
      return rb >= Yb && rb <= Hb && fb >= Vb && fb <= Sb
    }

    function oY(bb, Lb, Qb) {
      const [Yb, Vb, Hb, Sb] = bb.tideChartWater;
      return function(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = 4 - ub(Math.floor(Vb) - (bb - Qb), Qb);
        return 5 * ub(Math.floor(Hb) - (Lb - Yb), Yb) + Sb
      }(Yb, Vb, Hb, Sb, Lb, Qb)
    }

    function jY(bb, Lb, Qb) {
      const Yb = bb.tideCharts;
      for (let Vb = 0; Vb < Yb.length; Vb++)
        if (MY(Yb[Vb], Lb, Qb)) return Yb[Vb];
      return null
    }

    function IY(bb, Lb, Qb) {
      const Yb = Math.max(0, Lb - Qb);
      return Yb > pY ? bb("skyblockGame:tideChartsTurnDays", {
        days: String(Math.ceil(Yb / pY))
      }) : Yb > KY ? bb("skyblockGame:tideChartsTurnHours", {
        hours: String(Math.ceil(Yb / KY))
      }) : bb("skyblockGame:tideChartsTurnSoon")
    }
    class EY extends mb {
      constructor(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Date.now;
        super(bb, Qb, Yb), this.translate = Lb, this.now = Vb, this.snapshot = void 0, this.message = null, this.receivedAtMs = 0, this.hereIsland = null, this.hereCell = -1, this.lastX = Number.NaN, this.lastZ = Number.NaN, this.picked = null, this.lastIsland = null, this.pulse = {
          island: "",
          cells: 0,
          token: 0,
          atMs: 0
        }, this.cast = null, this.castToken = 0, this.turnsCheckedAtMs = 0, this.toggle = () => {
          this.open ? this.dismiss() : (this.picked = null, this.show())
        }, this.wX = bb => {
          this.picked = bb, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      JF(bb) {
        const Lb = this.message;
        if (null !== Lb)
          for (const Yb of bb.tideCharts) {
            var Qb;
            const bb = Lb.tideCharts.find((bb => bb.tideChartIsland === Yb.tideChartIsland)),
              Vb = Yb.tideChartLit & ~(null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.tideChartLit) && void 0 !== Qb ? Qb : 0);
            void 0 !== bb && 0 !== Vb && (this.pulse = {
              island: Yb.tideChartIsland,
              cells: Vb,
              token: this.pulse.token + 1,
              atMs: this.now()
            })
          }
        this.message = bb, this.receivedAtMs = this.now(), this.locate(this.lastX, this.lastZ), this.emit()
      }
      locate(bb, Lb) {
        var Qb;
        const Yb = null === this.message || Number.isNaN(bb) ? null : jY(this.message, bb, Lb),
          Vb = null !== (Qb = null === Yb || void 0 === Yb ? void 0 : Yb.tideChartIsland) && void 0 !== Qb ? Qb : null,
          Hb = null === Yb ? -1 : function(bb, Lb, Qb) {
            const [Yb, Vb, Hb, Sb] = bb.tideChartWater;
            return function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
              return ((Vb - bb) / (Qb + Sb)) ** 2 + ((Hb - Lb) / (Yb + Sb)) ** 2 <= 1
            }(Yb, Vb, Hb, Sb, Lb, Qb, 2) ? oY(bb, Lb, Qb) : -1
          }(Yb, bb, Lb);
        return (Vb !== this.hereIsland || Hb !== this.hereCell) && (this.hereIsland = Vb, this.hereCell = Hb, null !== Vb && (this.lastIsland = Vb), !0)
      }
      afterRender(bb) {
        if (null === this.message) return;
        this.lastX = null === bb ? Number.NaN : bb[0], this.lastZ = null === bb ? Number.NaN : bb[2];
        const Lb = this.locate(this.lastX, this.lastZ),
          Qb = this.expirePulses();
        (Lb || Qb || this.turnsChanged()) && this.emit()
      }
      turnsChanged() {
        const bb = this.now();
        return !(!this.open || bb - this.turnsCheckedAtMs < 3e4 || null === this.message) && (this.turnsCheckedAtMs = bb, IY(this.translate, this.message.tideChartTurnsInMs, bb - this.receivedAtMs) !== this.snapshot.turnsText)
      }
      castLanded(bb, Lb) {
        const Qb = null === this.message ? null : jY(this.message, bb, Lb);
        if (null === Qb) return;
        const Yb = oY(Qb, bb, Lb);
        0 === (Qb.tideChartPreBlank & 1 << Yb) && (this.cast = {
          island: Qb.tideChartIsland,
          cell: Yb,
          token: ++this.castToken,
          atMs: this.now()
        }, this.emit())
      }
      expirePulses() {
        const bb = this.now();
        let Lb = !1;
        return 0 !== this.pulse.cells && bb - this.pulse.atMs >= 1500 && (this.pulse = {
          ...this.pulse,
          cells: 0
        }, Lb = !0), null !== this.cast && bb - this.cast.atMs >= 1500 && (this.cast = null, Lb = !0), Lb
      }
      setTranslator(bb) {
        this.translate = bb, this.emit()
      }
      isEnabled() {
        return null !== this.message && this.message.tideCharts.length > 0
      }
      onClosed() {
        this.picked = null
      }
      findChart(bb, Lb) {
        var Qb;
        return null !== (Qb = bb.tideCharts.find((bb => bb.tideChartIsland === Lb))) && void 0 !== Qb ? Qb : null
      }
      describe(bb) {
        var Lb, Qb, Yb;
        const Vb = bb.tideChartIsland,
          Hb = [];
        for (let Xb = 0; Xb < 25; Xb++) {
          const Lb = 1 << Xb;
          0 !== (bb.tideChartLit & Lb) ? Hb.push("lit") : 0 !== (bb.tideChartClear & Lb) ? Hb.push("clear") : 0 !== (bb.tideChartPreBlank & Lb) ? Hb.push("shore") : Hb.push("water")
        }
        const Sb = function(bb) {
            let Lb = 0;
            for (let Qb = bb >>> 0; 0 !== Qb; Qb &= Qb - 1) Lb++;
            return Lb
          }(bb.tideChartLit),
          rb = bb.tideChartInkCount,
          fb = this.translate(bb.tideChartIslandNameKey),
          mb = this.translate("skyblockGame:tideChartsLit", {
            lit: String(Sb),
            ink: String(rb)
          }),
          Ab = null === bb.tideChartPictureNameKey ? null : this.translate(bb.tideChartPictureNameKey),
          Fb = this.hereIsland === Vb && -1 !== this.hereCell ? this.hereCell : null,
          wb = [`${fb}: ${mb}.`];
        if (null !== Ab && wb.push(this.translate("skyblockGame:tideChartsPictureRevealed", {
            picture: Ab
          })), null !== Fb) {
          const bb = Math.floor(Fb / 5) + 1,
            Lb = Fb % 5 + 1;
          wb.push(this.translate("skyblockGame:tideChartsHereCell", {
            row: String(bb),
            column: String(Lb)
          }))
        }
        return {
          island: Vb,
          islandName: fb,
          cells: Hb,
          hereCell: Fb,
          lit: Sb,
          ink: rb,
          litText: mb,
          pictureName: Ab,
          gridLabel: wb.join(" "),
          pulseCells: this.pulse.island === Vb ? this.pulse.cells : 0,
          pulseToken: this.pulse.token,
          castCell: (null === (Lb = this.cast) || void 0 === Lb ? void 0 : Lb.island) === Vb ? this.cast.cell : null,
          castToken: null !== (Qb = null === (Yb = this.cast) || void 0 === Yb ? void 0 : Yb.token) && void 0 !== Qb ? Qb : 0
        }
      }
      buildSnapshot() {
        var bb, Lb, Qb;
        const Yb = this.message;
        if (null === Yb || 0 === Yb.tideCharts.length) return {
          enabled: !1,
          open: !1,
          chip: null,
          card: null,
          turnsText: "",
          bookText: "",
          tabs: []
        };
        const Vb = this.findChart(Yb, this.hereIsland),
          Hb = null !== (bb = null !== (Lb = null !== (Qb = this.findChart(Yb, this.open ? this.picked : null)) && void 0 !== Qb ? Qb : Vb) && void 0 !== Lb ? Lb : this.findChart(Yb, this.lastIsland)) && void 0 !== bb ? bb : Yb.tideCharts[0],
          Sb = null === Vb ? null : this.describe(Vb);
        return this.turnsCheckedAtMs = this.now(), {
          enabled: !0,
          open: this.open,
          chip: Sb,
          card: Hb === Vb ? Sb : this.describe(Hb),
          turnsText: IY(this.translate, Yb.tideChartTurnsInMs, this.now() - this.receivedAtMs),
          bookText: this.translate("skyblockGame:tideChartsBook", {
            count: String(Yb.tideChartBookCount)
          }),
          tabs: Yb.tideCharts.map((bb => ({
            island: bb.tideChartIsland,
            name: this.translate(bb.tideChartIslandNameKey),
            selected: bb.tideChartIsland === Hb.tideChartIsland
          })))
        }
      }
      dispose() {
        this.message = null, this.hereIsland = null, this.hereCell = -1, this.cast = null, super.dispose()
      }
    }
    const OY = "skyblockRegularsView",
      BY = {
        goal: "skyblockGame:regularsGiftTint",
        given: "skyblockGame:regularsGiftTint",
        owed: "skyblockGame:regularsGiftTintOwed"
      },
      hY = {
        goal: "skyblockGame:regularsCharmGoal",
        given: "skyblockGame:regularsCharmGiven",
        owed: "skyblockGame:regularsCharmOwed"
      };

    function tY(bb, Lb) {
      return "given" === bb ? Lb.given : "owed" === bb ? Lb.owed : Lb.goal
    }
    class CY extends mb {
      constructor(bb, Lb, Qb, Yb) {
        super(bb, Qb, Yb), this.translate = Lb, this.snapshot = void 0, this.message = null, this.selected = "", this.openedFromReachLog = !1, this.itemName = bb => bb, this.openIsland = bb => {
          this.selected = bb, this.openedFromReachLog = !0, this.show()
        }, this.selectIsland = bb => {
          this.selected = bb, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      JF(bb) {
        this.message = bb, this.emit()
      }
      isOverReachLog() {
        return this.open && this.openedFromReachLog
      }
      takeReturnToReachLog() {
        const bb = this.openedFromReachLog;
        return this.openedFromReachLog = !1, bb
      }
      setTranslator(bb, Lb, Qb) {
        this.translate = bb, void 0 !== Qb && (this.itemName = Qb), this.emit()
      }
      isEnabled() {
        return null !== this.message
      }
      describeGift(bb, Lb, Qb) {
        return {
          text: this.translate(tY(bb, Lb), Qb),
          given: "given" === bb
        }
      }
      describeRegular(bb, Lb) {
        const Qb = this.translate,
          Yb = null !== bb.regularKg,
          Vb = bb.regularMeetings,
          Hb = Yb ? 0 === Vb ? Qb("skyblockGame:regularsNotMet") : 1 === Vb ? Qb("skyblockGame:regularsMeetingsOne") : Qb("skyblockGame:regularsMeetings", {
            count: Vb
          }) : "";
        return {
          id: bb.regularId,
          name: Qb(bb.regularNameKey),
          line: Qb(bb.regularLineKey),
          itemName: bb.regularFishItem,
          fishName: this.itemName(bb.regularFishItem),
          tagged: Yb,
          size: null === bb.regularKg ? Qb("skyblockGame:regularsNotTagged") : Qb("skyblockGame:regularsSize", {
            kg: bb.regularKg.toFixed(1)
          }),
          meetings: Hb,
          chance: Qb("skyblockGame:regularsChance", {
            count: bb.regularOneInCasts
          }),
          resting: bb.regularRestingToday,
          gifts: [{
            text: Qb("skyblockGame:regularsGiftFlare"),
            given: Vb >= 3
          }, this.describeGift(bb.regularTintGift, BY, {
            tint: Qb(bb.regularTintNameKey)
          })],
          history: [...bb.regularHistory].reverse().map((bb => {
            const Yb = bb.regularMeetingKg.toFixed(1),
              Vb = Lb - bb.regularMeetingDay;
            return Vb <= 0 ? Qb("skyblockGame:regularsToday", {
              kg: Yb
            }) : Qb("skyblockGame:regularsDaysAgo", {
              days: Vb,
              kg: Yb
            })
          }))
        }
      }
      describeIsland(bb, Lb) {
        return {
          id: bb.regularsIslandId,
          name: this.translate(bb.regularsIslandNameKey),
          charm: this.describeGift(bb.regularsCharmGift, hY, {
            charm: this.translate(bb.regularsCharmNameKey)
          }),
          regulars: bb.regularsList.map((bb => this.describeRegular(bb, Lb)))
        }
      }
      buildSnapshot() {
        var bb, Lb, Qb, Yb;
        const Vb = this.message;
        if (null === Vb) return {
          enabled: !1,
          open: !1,
          selected: "",
          islands: []
        };
        const Hb = Vb.regularsIslands.map((bb => this.describeIsland(bb, Vb.regularsToday))),
          Sb = null !== (bb = null !== (Lb = null === (Qb = Hb.find((bb => bb.id === this.selected))) || void 0 === Qb ? void 0 : Qb.id) && void 0 !== Lb ? Lb : null === (Yb = Hb[0]) || void 0 === Yb ? void 0 : Yb.id) && void 0 !== bb ? bb : "";
        return {
          enabled: !0,
          open: this.open,
          selected: Sb,
          islands: Hb
        }
      }
      dispose() {
        this.message = null, super.dispose()
      }
    }
    const qY = "skyblockHiddenWatersView";
    class uY {
      constructor(bb) {
        this.YF = bb, this.snapshot = null
      }
      getSnapshot() {
        return this.snapshot
      }
      JF(bb) {
        this.snapshot = function(bb) {
          const [Lb, Qb] = bb.hiddenWatersMapSize, Yb = (bb, Yb) => ({
            left: 1 - bb / Lb,
            top: Yb / Qb
          }), Vb = new Map;
          for (const [Sb, rb] of bb.hiddenWatersGlimpses) {
            var Hb;
            const bb = null !== (Hb = Vb.get(Sb)) && void 0 !== Hb ? Hb : [];
            bb.push(rb), Vb.set(Sb, bb)
          }
          return {
            found: bb.hiddenWatersFound,
            total: bb.hiddenWatersTotal,
            aspect: Qb / Lb,
            pins: bb.hiddenWatersPins.map((bb => {
              let [Lb, Qb] = bb;
              return Yb(Lb, Qb)
            })),
            islands: bb.hiddenWatersIslands.map((bb => {
              let [Vb, Hb, Sb, rb] = bb;
              const {
                left: fb,
                top: mb
              } = Yb(Sb + 1, Hb);
              return {
                left: fb,
                top: mb,
                width: (Sb + 1 - Vb) / Lb,
                height: (rb + 1 - Hb) / Qb
              }
            })),
            glimpses: Vb
          }
        }(bb), this.YF(this.snapshot)
      }
    }
    const cY = "skyblockDialogueView";
    class yY extends mb {
      constructor(bb, Lb, Qb, Yb, Vb) {
        super(bb, Qb, Yb), this.translate = Lb, this.requestDialogue = Vb, this.snapshot = void 0, this.enabled = !1, this.scripts = [], this.speakers = new Map, this.received = !1, this.selection = {
          kind: "character",
          npcId: null
        }, this.showCharacters = () => {
          this.selection = {
            kind: "character",
            npcId: "character" === this.selection.kind ? this.selection.npcId : null
          }, this.requestDialogue(), this.show()
        }, this.showQuest = bb => {
          this.selection = {
            kind: "quest",
            questId: bb
          }, this.requestDialogue(), this.show()
        }, this.selectCharacter = bb => {
          this.selection = {
            kind: "character",
            npcId: bb
          }, this.emit()
        }, this.snapshot = this.buildSnapshot()
      }
      JF(bb) {
        this.received = !0, this.scripts = bb.questDialogueScripts, this.speakers = new Map(bb.questDialogueSpeakers.map((bb => [bb.dialogueSpeakerId, bb]))), this.emit()
      }
      setTranslator(bb) {
        this.translate = bb, this.emit()
      }
      isEnabled() {
        return this.enabled
      }
      buildSnapshot() {
        var bb;
        const Lb = {
          enabled: this.enabled,
          open: this.open,
          loading: !this.received,
          completedLabel: this.translate("skyblockDialogue:completed")
        };
        if (!this.open) return {
          ...Lb,
          characters: [],
          questFocus: null,
          conversations: []
        };
        const Qb = this.selection;
        if ("quest" === Qb.kind) {
          const bb = this.scripts.find((bb => bb.dialogueQuestId === Qb.questId));
          return {
            ...Lb,
            characters: [],
            questFocus: Qb.questId,
            conversations: bb ? [this.conversation(bb)] : []
          }
        }
        const Yb = [];
        for (let Hb = this.scripts.length - 1; Hb >= 0; Hb--) {
          const bb = this.scripts[Hb].dialogueLines;
          for (let Lb = bb.length - 1; Lb >= 0; Lb--) Yb.includes(bb[Lb].dialogueSpeakerId) || Yb.push(bb[Lb].dialogueSpeakerId)
        }
        const Vb = null !== Qb.npcId && Yb.includes(Qb.npcId) ? Qb.npcId : null !== (bb = Yb[0]) && void 0 !== bb ? bb : null;
        return {
          ...Lb,
          characters: Yb.map((bb => {
            var Lb, Qb;
            return {
              id: bb,
              styling: null !== (Lb = null === (Qb = this.speakers.get(bb)) || void 0 === Qb ? void 0 : Qb.dialogueSpeakerStyling) && void 0 !== Lb ? Lb : bb,
              selected: bb === Vb
            }
          })),
          questFocus: null,
          conversations: this.scripts.filter((bb => bb.dialogueLines.some((bb => bb.dialogueSpeakerId === Vb)))).map((bb => this.conversation(bb))).reverse()
        }
      }
      conversation(bb) {
        let Lb = null;
        return {
          questId: bb.dialogueQuestId,
          questName: this.translate(bb.dialogueQuestNameKey),
          completed: bb.dialogueQuestCompleted,
          lines: bb.dialogueLines.map(((bb, Qb) => {
            var Yb;
            const Vb = bb.dialogueSpeakerId === Lb || null === (Yb = this.speakers.get(bb.dialogueSpeakerId)) || void 0 === Yb ? void 0 : Yb.dialogueSpeakerStyling;
            return Lb = bb.dialogueSpeakerId, {
              key: Qb,
              display: {
                line: {
                  translationKey: bb.dialogueLineKey,
                  params: this.params(bb.dialogueLineParams)
                },
                speakerName: Vb,
                animateIn: !1
              }
            }
          }))
        }
      }
      params(bb) {
        if (void 0 !== bb) return Object.fromEntries(Object.entries(bb).map((bb => {
          let [Lb, Qb] = bb;
          return [Lb, "string" === typeof Qb ? Qb : this.translate(Qb.translationKey)]
        })))
      }
    }
    var WY = Qb(717),
      DY = Qb(1534),
      UY = Qb(111);
    const ZY = "skyblockAutographsView";

    function nY(bb) {
      const Lb = WY.i[bb];
      return {
        label: Lb.chatTag.map((bb => bb.str)).join(""),
        icon: Lb.icon,
        colour: Lb.mainRGB
      }
    }
    class vY extends mb {
      constructor(bb) {
        let Lb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "en-GB";
        super(bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {}, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {}), this.locale = Lb, this.signatures = null, this.snapshot = {
          enabled: !1,
          open: !1,
          entries: [],
          total: 0,
          rankTotal: 0
        }
      }
      JF(bb) {
        this.signatures = bb.autographSignatures, bb.autographOpen ? this.show() : this.emit()
      }
      setTranslator(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.locale;
        this.locale = Lb, this.emit()
      }
      dispose() {
        this.signatures = null, super.dispose()
      }
      isEnabled() {
        return null !== this.signatures
      }
      buildSnapshot() {
        var bb;
        const Lb = null !== (bb = this.signatures) && void 0 !== bb ? bb : [],
          Qb = new Intl.DateTimeFormat(this.locale, {
            dateStyle: "medium"
          }),
          Yb = [...Lb].sort(((bb, Lb) => Number(null !== Lb.autographRank) - Number(null !== bb.autographRank) || Lb.autographSignedAtMs - bb.autographSignedAtMs)).map((bb => ({
            key: `${bb.autographSignedAtMs}|${bb.autographSignerName}`,
            name: (0, DY.d)(bb.autographSignerName, !UY.featureFlags.canSeeRealPlayerNames),
            rank: null === bb.autographRank ? null : nY(bb.autographRank),
            signedOn: Qb.format(bb.autographSignedAtMs)
          })));
        return {
          enabled: this.isEnabled(),
          open: this.open,
          entries: Yb,
          total: Yb.length,
          rankTotal: Yb.filter((bb => null !== bb.rank)).length
        }
      }
    }
    const RY = "skyblockHudView",
      dY = () => {},
      bV = {
        getItem: () => null,
        setItem: dY,
        removeItem: dY
      };
    class LV {
      constructor(bb) {
        let {
          translate: Lb,
          translateWithIcons: Qb,
          setMenuOpen: Yb = dY,
          dismissMenu: Vb = () => {
            Yb(!1)
          },
          publishSkills: Hb = dY,
          publishQuests: Sb = dY,
          publishQuestNotification: rb = dY,
          publishDungeons: fb = dY,
          publishCollections: mb = dY,
          publishMap: Ab = dY,
          publishHud: wb = dY,
          publishPortalTransit: Xb = dY,
          publishDailyReward: Gb = dY,
          publishMailbox: Tb = dY,
          publishQuestGraph: kb = dY,
          publishForge: ib = dY,
          publishSmuggler: ab = dY,
          publishKeepersChair: lb = dY,
          publishReachLog: Nb = dY,
          publishLampLight: sb = dY,
          publishMagmaward: zb = dY,
          publishGlowtide: Pb = dY,
          publishGlowMeter: gb = dY,
          publishHushWait: Jb = dY,
          publishPassage: eb = dY,
          publishTideCharts: Kb = dY,
          publishRegulars: pb = dY,
          publishHiddenWaters: Mb = dY,
          publishDialogue: ob = dY,
          publishAutographs: jb = dY,
          isLoadingScreenUp: Ib = () => !1,
          onDailyRewardCoinLanded: Eb = dY,
          onDailyRewardStarted: Ob = dY,
          onDailyRewardFinished: Bb = dY,
          onDailyRewardItemLanded: hb = dY,
          onMailboxStarted: tb = dY,
          journeyStorage: Cb = bV,
          requestTracking: qb = dY,
          requestTravel: ub = dY,
          requestDungeonEnter: cb = dY,
          requestQuestJump: yb = dY,
          requestQuestArrive: Wb = dY,
          requestForge: Db = dY,
          requestSmuggle: Ub = dY,
          requestKeepersChairAim: Zb = dY,
          requestReachLogOpen: nb = dY,
          requestLampLight: vb = dY,
          requestDialogue: Rb = dY
        } = bb;
        this.navigation = void 0, this.map = void 0, this.compass = new xb, this.skills = void 0, this.quests = void 0, this.dungeons = void 0, this.collections = void 0, this.questGraph = void 0, this.forge = void 0, this.smuggler = void 0, this.keepersChair = void 0, this.reachLog = void 0, this.lampLight = void 0, this.passage = void 0, this.tideCharts = void 0, this.regulars = void 0, this.hiddenWaters = void 0, this.autographs = void 0, this.portalTransit = void 0, this.dailyReward = void 0, this.mailbox = void 0, this.magmaward = void 0, this.glowtide = void 0, this.glowMeter = void 0, this.hushWait = void 0, this.dialogue = void 0, this.panels = void 0, this.setMenuOpen = void 0, this.hudSnapshot = null, this.openingPanel = null, this.publishHud = void 0, this.resolveItemName = bb => bb, this.close = () => {
          for (const bb of this.panels) bb.close()
        }, this.setMenuOpen = Yb, this.publishHud = wb, this.portalTransit = new xQ(Xb, Cb), this.magmaward = new NY(zb), this.glowtide = new xY(Pb), this.glowMeter = new PY(gb), this.hushWait = new JY(Jb), this.dailyReward = new gQ(Gb, (() => Ib() || null !== this.portalTransit.getSnapshot() || null !== this.quests.getNotificationSnapshot() || null !== this.mailbox.getSnapshot()), (bb => {
          this.quests.setNotificationsHeld(bb)
        }), (() => {
          null !== this.hudSnapshot && this.publishHud(this.getHudSnapshot())
        }), Eb, Ob, Bb, hb);
        const db = bb => {
          this.panels.some((bb => bb.isOpen())) || (bb ? Vb() : this.setMenuOpen(!1))
        };
        this.skills = new cL(Hb, Date.now, (() => {
          this.beforePanelOpen(this.skills)
        }), Lb, void 0, void 0, db), this.quests = new ZL(Sb, qb, Lb, (() => {
          this.beforePanelOpen(this.quests)
        }), void 0, void 0, db, rb), this.dungeons = new RL(fb, Lb, (() => {
          this.beforePanelOpen(this.dungeons)
        }), void 0, db, cb), this.collections = new lQ(mb, Lb, (() => {
          this.beforePanelOpen(this.collections)
        }), db), this.map = new Fb(Ab, ub, Lb, (() => {
          this.beforePanelOpen(this.map)
        }), db), this.questGraph = new EQ(kb, Lb, (() => {
          this.beforePanelOpen(this.questGraph)
        }), db, yb, Wb, Cb), this.forge = new bY(ib, Lb, (() => {
          this.beforePanelOpen(this.forge)
        }), db, Db), this.smuggler = new YY(ab, Lb, (() => {
          this.beforePanelOpen(this.smuggler)
        }), db, Ub), this.lampLight = new aY(sb, Lb, vb), this.keepersChair = new AY(lb, Lb, (() => {
          this.beforePanelOpen(this.keepersChair)
        }), (bb => {
          this.lampLight.onChairClosed(), db(bb)
        }), Zb), this.reachLog = new kY(Nb, Lb, (() => {
          this.beforePanelOpen(this.reachLog)
        }), db, nb), this.passage = new fY(eb, Lb, (() => {
          this.beforePanelOpen(this.passage)
        }), db), this.tideCharts = new EY(Kb, Lb, (() => {
          this.beforePanelOpen(this.tideCharts)
        }), db), this.regulars = new CY(pb, Lb, (() => {
          this.beforePanelOpen(this.regulars)
        }), (bb => {
          this.regulars.takeReturnToReachLog() && !bb && null === this.openingPanel && this.reachLog.isOpen() && this.reachLog.close(), db(bb)
        })), this.hiddenWaters = new uY(Mb), this.dialogue = new yY(ob, Lb, (() => {
          this.beforePanelOpen(this.dialogue)
        }), db, Rb), this.autographs = new vY(jb, (() => {
          this.beforePanelOpen(this.autographs)
        }), db), this.mailbox = new pQ(Tb, (() => Ib() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), tb), this.quests.translateWithIcons = null !== Qb && void 0 !== Qb ? Qb : null, this.skills.onLevelUp = bb => {
          this.quests.notify(bb)
        }, this.panels = [this.map, this.skills, this.quests, this.dungeons, this.collections, this.questGraph, this.forge, this.smuggler, this.keepersChair, this.reachLog, this.passage, this.tideCharts, this.regulars, this.dialogue, this.autographs], this.navigation = new qL(this.map, this.quests, this.compass, Lb)
      }
      getHudSnapshot() {
        const bb = this.hudSnapshot,
          Lb = this.dailyReward.getHeldCoins();
        return null === bb || Lb <= 0 || !("hudPurseCoins" in bb) ? bb : {
          ...bb,
          hudPurseCoins: Math.max(0, bb.hudPurseCoins - Lb)
        }
      }
      receiveHud(bb) {
        this.hudSnapshot = bb, this.publishHud(this.getHudSnapshot())
      }
      beforePanelOpen(bb) {
        this.setMenuOpen(!0);
        const Lb = bb === this.regulars && this.regulars.isOverReachLog();
        this.openingPanel = bb;
        for (const Qb of this.panels) Qb === bb || Lb && Qb === this.reachLog || Qb.close();
        this.openingPanel = null
      }
      setTranslator(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lb => this.resolveItemName(Lb, bb);
        this.quests.translateWithIcons = null !== Qb && void 0 !== Qb ? Qb : null, this.navigation.setTranslator(bb, Lb), this.lampLight.setTranslator(bb, Lb), this.mailbox.setItemName(Yb);
        for (const Vb of this.panels) Vb.setTranslator(bb, Lb, Yb)
      }
      dispose() {
        this.navigation.dispose(), this.compass.dispose(), this.portalTransit.dispose(), this.dailyReward.dispose(), this.mailbox.dispose(), this.magmaward.dispose(), this.glowtide.dispose(), this.glowMeter.dispose(), this.hushWait.dispose(), this.lampLight.dispose();
        for (const bb of this.panels) bb.dispose()
      }
    }
    var QV = Qb(1385),
      YV = Qb.n(QV),
      VV = Qb(23),
      HV = Qb(40172),
      SV = Qb(5472),
      rV = Qb(2556),
      fV = Qb(2367),
      mV = Qb(36869),
      AV = Qb(1477),
      FV = Qb(1804),
      wV = Qb(1569);

    function XV(bb) {
      let {
        controller: Lb,
        minimap: Qb,
        children: Yb
      } = bb;
      const Vb = (0, FV.h)(RY, Lb.getHudSnapshot()),
        [Hb, Sb] = (0, Pb.useState)(Lb.skills.getSnapshot().overallLevel);
      (0, FV.d)(uL, (bb => {
        Sb(bb.overallLevel)
      }));
      const rb = (0, Pb.useRef)(null);
      (0, FV.d)(PQ, (bb => {
        ! function(bb, Lb) {
          if (null === bb || "function" !== typeof bb.animate) return;
          const Qb = Lb ? 1.35 : 1.15;
          bb.animate([{
            transform: "scale(1)"
          }, {
            transform: `scale(${Qb})`
          }, {
            transform: "scale(1)"
          }], {
            duration: Lb ? 320 : 160,
            easing: "ease-out"
          }), bb.classList.toggle("Receiving", !Lb), Lb && (bb.classList.remove("Shine"), bb.offsetWidth, bb.classList.add("Shine"))
        }(rb.current, bb)
      }));
      const {
        t: fb
      } = (0, AV.F)(), {
        isTouchScreen: mb
      } = (0, VV.m)(["isTouchScreen"]), [Ab, Fb] = (0, Pb.useState)(null);
      return (0, SV.n)(Ab, ".SkyblockRightHud"), null !== Vb || Qb ? (0, wV.jsx)(HV.e, {
        placement: "topRight",
        children: (0, wV.jsxs)("div", {
          className: YV()("SkyblockRightHud", {
            TouchScreen: mb
          }),
          children: [Qb, null !== Vb && (0, wV.jsxs)("div", {
            ref: Fb,
            className: "SkyblockRightHudCard",
            children: ["hudHelpText" in Vb ? (0, wV.jsx)("div", {
              className: "SkyblockHudHelp",
              children: Vb.hudHelpText
            }) : (0, wV.jsxs)(wV.Fragment, {
              children: [(0, wV.jsxs)("div", {
                className: "SkyblockHudStatus",
                children: [(0, wV.jsxs)("span", {
                  className: "SkyblockHudIdentity",
                  children: [(0, wV.jsx)("strong", {
                    style: {
                      color: wb.G.cyanUiText
                    },
                    children: fb(Vb.hudZoneNameKey)
                  }), null !== Hb && (0, wV.jsx)("span", {
                    style: {
                      color: wb.G.goldUiText
                    },
                    children: fb("skyblockGame:level", {
                      level: (0, mV.i)(Hb)
                    })
                  })]
                }), (0, wV.jsxs)("span", {
                  className: "SkyblockHudCoins",
                  ref: rb,
                  children: [(0, wV.jsx)("span", {
                    "aria-hidden": "true",
                    children: (0, wV.jsx)(rV.c, {
                      itemName: "Gold Coin",
                      amount: 0
                    })
                  }), (0, mV.i)(Vb.hudPurseCoins)]
                })]
              }), Vb.hudClockText.length > 0 && (0, wV.jsx)("div", {
                className: "SkyblockHudClock",
                children: (0, wV.jsx)(fV.d, {
                  text: Vb.hudClockText
                })
              })]
            }), Yb, "hudZoneNameKey" in Vb && (0, wV.jsx)("div", {
              className: "SkyblockHudAddress",
              children: "www.bloxd.io"
            })]
          })]
        })
      }) : null
    }
    var GV = Qb(42211);

    function TV(bb) {
      let {
        controller: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)();
      return (0, wV.jsx)("div", {
        className: "SkyblockMapPlayer",
        ref: Lb.display.mountPlayer,
        title: Qb("skyblockGame:mapYouAreHere"),
        children: (0, wV.jsx)(GV.e, {
          icon: "player"
        })
      })
    }
    const kV = Qb(42220),
      iV = Object.fromEntries(kV.keys().map((bb => [bb.replace(/^\.\/(.*)\.png$/, "$1"), kV(bb)])));

    function aV(bb, Lb) {
      var Qb;
      return null !== (Qb = iV[bb]) && void 0 !== Qb ? Qb : iV[Lb]
    }

    function lV(bb) {
      let {
        imageKey: Lb,
        fallbackImageKey: Qb,
        geometryKey: Yb,
        alt: Vb,
        className: Hb
      } = bb;
      const [Sb, rb] = (0, Pb.useState)((() => function(bb, Lb) {
        return [{
          id: 0,
          imageKey: bb,
          geometryKey: Lb,
          phase: "shown"
        }]
      }(Lb, Yb))), fb = function(bb, Lb, Qb) {
        const Yb = bb[bb.length - 1];
        if (Yb.imageKey === Lb && Yb.geometryKey === Qb) return bb;
        const Vb = {
          id: Yb.id + 1,
          imageKey: Lb,
          geometryKey: Qb,
          phase: "entering"
        };
        return Yb.geometryKey === Qb ? [{
          ...Yb,
          phase: "leaving"
        }, Vb] : [Vb]
      }(Sb, Lb, Yb);
      return fb !== Sb && rb(fb), (0, wV.jsx)(wV.Fragment, {
        children: fb.map((bb => (0, wV.jsx)("img", {
          className: YV()("SkyblockMapTerrainImage", Hb, {
            Entering: "entering" === bb.phase,
            Leaving: "leaving" === bb.phase
          }),
          src: aV(bb.imageKey, Qb),
          alt: "leaving" === bb.phase ? "" : Vb,
          onAnimationEnd: () => {
            rb((Lb => function(bb, Lb) {
              return bb.flatMap((bb => bb.id !== Lb ? [bb] : "leaving" === bb.phase ? [] : [{
                ...bb,
                phase: "shown"
              }]))
            }(Lb, bb.id)))
          }
        }, bb.id)))
      })
    }
    var NV = Qb(6106),
      sV = Qb(1811);

    function xV(bb) {
      if ("Tab" !== bb.key) return;
      const Lb = Array.from(bb.currentTarget.querySelectorAll('[role="button"][tabindex="0"], button:not(:disabled)')),
        Qb = Lb.indexOf(document.activeElement);
      var Yb;
      if (bb.shiftKey && Qb <= 0) bb.preventDefault(), null === (Yb = Lb.at(-1)) || void 0 === Yb || Yb.focus();
      else if (!bb.shiftKey && (-1 === Qb || Qb === Lb.length - 1)) {
        var Vb;
        bb.preventDefault(), null === (Vb = Lb[0]) || void 0 === Vb || Vb.focus()
      }
    }

    function zV() {
      const bb = (0, Pb.useRef)(null);
      return (0, Pb.useCallback)((Lb => {
        var Qb;
        Lb ? (bb.current = document.activeElement, Lb.focus()) : null === (Qb = bb.current) || void 0 === Qb || Qb.focus()
      }), [])
    }

    function PV(bb) {
      let {
        percent: Lb,
        label: Qb,
        levelUpToken: Yb,
        colour: Vb
      } = bb;
      return (0, wV.jsxs)("div", {
        className: "SkillProgressBar",
        role: "progressbar",
        "aria-label": Qb,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Lb,
        "aria-valuetext": Qb,
        children: [(0, wV.jsx)("div", {
          className: "SkillProgressBarFill",
          style: {
            transform: `scaleX(${Lb/100})`
          }
        }), null !== Yb && void 0 !== Yb && (0, wV.jsx)("div", {
          className: "SkillProgressBarLevelUp",
          style: {
            "--skill-colour": Vb
          }
        }, Yb)]
      })
    }

    function gV(bb) {
      let {
        mount: Lb
      } = bb;
      return (0, wV.jsx)("div", {
        className: "SkyblockSearchArea",
        ref: Lb,
        hidden: !0,
        children: (0, wV.jsxs)("svg", {
          viewBox: "0 0 100 100",
          preserveAspectRatio: "none",
          children: [(0, wV.jsx)("path", {
            className: "SkyblockSearchAreaShadow"
          }), (0, wV.jsx)("path", {
            className: "SkyblockSearchAreaDashes"
          })]
        })
      })
    }

    function JV(bb, Lb, Qb, Yb) {
      (0, Pb.useLayoutEffect)((() => {
        const Vb = bb.current;
        if (!Qb || null === Lb || void 0 === Lb || !Lb.local || !Vb) return;
        const Hb = Array.from(Vb.querySelectorAll(".SkyblockMapNode")),
          Sb = [...Lb.points, ...Lb.portals],
          rb = () => {
            const bb = Vb.clientWidth,
              Qb = Vb.clientHeight,
              rb = Hb.map(((Vb, Hb) => {
                const rb = Sb[Hb];
                return {
                  id: rb.id,
                  portal: Hb >= Lb.points.length,
                  x: rb.position[0] * bb / 100,
                  y: rb.position[1] * Qb / 100,
                  width: Vb.offsetWidth / Yb,
                  height: Vb.offsetHeight / Yb
                }
              })),
              fb = new Map(Sb.map(((bb, Lb) => [bb.id, Hb[Lb]])));
            for (const Lb of function(bb, Lb, Qb) {
                const Yb = [],
                  Vb = [...bb].sort(((bb, Lb) => Number(Lb.portal) - Number(bb.portal) || bb.id.localeCompare(Lb.id)));
                for (const Hb of Vb) {
                  const bb = bb => Math.max(Hb.width / 2, Math.min(Lb - Hb.width / 2, bb)),
                    Vb = bb => Math.max(Hb.height / 2, Math.min(Qb - Hb.height / 2, bb)),
                    Sb = [bb(Hb.x)],
                    rb = [Vb(Hb.y)];
                  for (const Lb of Yb) Sb.push(bb(Lb.x - (Lb.width + Hb.width) / 2 - 4), bb(Lb.x + (Lb.width + Hb.width) / 2 + 4)), rb.push(Vb(Lb.y - (Lb.height + Hb.height) / 2 - 4), Vb(Lb.y + (Lb.height + Hb.height) / 2 + 4));
                  let fb = {
                      ...Hb,
                      x: Sb[0],
                      y: rb[0]
                    },
                    mb = 1 / 0,
                    Ab = 1 / 0;
                  for (const Lb of new Set(Sb))
                    for (const bb of new Set(rb)) {
                      let Qb = 0;
                      for (const Sb of Yb) Qb += Math.max(0, (Hb.width + Sb.width) / 2 + 4 - Math.abs(Lb - Sb.x)) * Math.max(0, (Hb.height + Sb.height) / 2 + 4 - Math.abs(bb - Sb.y));
                      const Vb = (Lb - Hb.x) ** 2 + (bb - Hb.y) ** 2;
                      (Qb < mb || Qb === mb && Vb < Ab) && (fb = {
                        ...Hb,
                        x: Lb,
                        y: bb
                      }, mb = Qb, Ab = Vb)
                    }
                  Yb.push(fb)
                }
                return Yb
              }(rb, bb, Qb)) {
              const bb = fb.get(Lb.id);
              bb.style.left = `${Lb.x}px`, bb.style.top = `${Lb.y}px`
            }
          };
        rb();
        const fb = new ResizeObserver(rb);
        fb.observe(Vb);
        for (const bb of Hb) fb.observe(bb);
        return () => {
          fb.disconnect()
        }
      }), [bb, Lb, Qb, Yb])
    }
    var eV = Qb(42297),
      KV = Qb(42309);

    function pV(bb) {
      var Lb, Qb, Yb, Vb;
      let {
        controller: Hb,
        navigation: Sb
      } = bb;
      const rb = (0, FV.h)(Ab, Hb.getSnapshot()),
        {
          t: fb
        } = (0, AV.F)(),
        mb = zV(),
        Fb = rb.presentation,
        wb = (0, Pb.useRef)(null),
        Xb = (0, Pb.useRef)(null),
        Gb = Boolean(rb.open && (null === Fb || void 0 === Fb ? void 0 : Fb.local) && Fb.background),
        Tb = (0, eV.e)(wb, Gb, `${rb.open}|${rb.tab}|${null===Fb||void 0===Fb||null===(Lb=Fb.background)||void 0===Lb?void 0:Lb.geometryKey}`, null !== (Qb = null === Fb || void 0 === Fb || null === (Yb = Fb.background) || void 0 === Yb ? void 0 : Yb.ratio) && void 0 !== Qb ? Qb : 2);
      if (JV(Xb, Fb, rb.open, Tb.view.zoom), !Fb || !rb.open) return null;
      const kb = Fb.local ? Fb.background : null,
        ib = {
          "--map-ratio": String(null !== (Vb = null === kb || void 0 === kb ? void 0 : kb.ratio) && void 0 !== Vb ? Vb : 2),
          backgroundColor: null === kb || void 0 === kb ? void 0 : kb.colour
        },
        ab = {
          "--map-zoom": String(Tb.view.zoom),
          transform: `translate(${100*Tb.view.x}%, ${100*Tb.view.y}%) scale(${Tb.view.zoom})`
        };
      return (0, wV.jsx)(NV.d, {
        show: rb.open,
        close: Hb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockMapPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockMapTitle",
          tabIndex: -1,
          ref: mb,
          onKeyDown: xV,
          children: [(0, wV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wV.jsxs)("div", {
              className: "SkyblockMapTitle",
              children: [(0, wV.jsx)("h2", {
                id: "skyblockMapTitle",
                children: fb("skyblockGame:map")
              }), Fb.minimap && (0, wV.jsx)("p", {
                children: Fb.minimap.caption
              })]
            }), (0, wV.jsx)("div", {
              className: "SkyblockMapTabs",
              "data-pad-tabs": "1",
              children: ["local", "world"].map((bb => (0, wV.jsx)("button", {
                type: "button",
                "data-pad-tab": !0,
                "data-pad-selected": bb === rb.tab ? "true" : void 0,
                className: YV()({
                  Selected: bb === rb.tab
                }),
                "aria-pressed": bb === rb.tab,
                onClick: () => {
                  Hb.selectTab(bb)
                },
                children: fb("local" === bb ? "skyblockGame:mapLocal" : "skyblockGame:mapWorld")
              }, bb)))
            }), (0, wV.jsx)(sV.j, {
              padIgnore: !0,
              onClick: Hb.dismiss
            })]
          }), (0, wV.jsx)("div", {
            className: "SkyblockMapBody",
            children: (0, wV.jsxs)("div", {
              ref: wb,
              className: YV()("SkyblockMapCanvas", {
                Local: Fb.local,
                Overview: !Fb.local,
                Zoomed: Tb.view.zoom > 1
              }),
              style: ib,
              children: [(0, wV.jsx)("div", {
                className: "SkyblockMapZoomLayer",
                style: Gb ? ab : void 0,
                children: (0, wV.jsxs)("div", {
                  className: "SkyblockMapArea",
                  ref: Xb,
                  children: [kb && (0, wV.jsx)(lV, {
                    className: "SkyblockMapTerrain",
                    imageKey: kb.imageKey,
                    fallbackImageKey: kb.fallbackImageKey,
                    geometryKey: kb.geometryKey,
                    alt: kb.label
                  }), Fb.local && (0, wV.jsx)(gV, {
                    mount: Sb.display.mountMapSearchArea
                  }), !Fb.local && (0, wV.jsx)("svg", {
                    className: "SkyblockMapConnections",
                    viewBox: "0 0 100 100",
                    preserveAspectRatio: "none",
                    "aria-hidden": "true",
                    children: Fb.connections.map((bb => (0, wV.jsx)("line", {
                      className: YV()({
                        Explored: bb.explored
                      }),
                      x1: bb.start[0],
                      y1: bb.start[1],
                      x2: bb.end[0],
                      y2: bb.end[1]
                    }, bb.id)))
                  }), Fb.points.map((bb => {
                    const Lb = !Fb.local && bb.thumbnail ? iV[bb.thumbnail] : void 0;
                    return (0, wV.jsxs)("div", {
                      className: YV()("SkyblockMapNode", {
                        Current: bb.current
                      }),
                      style: {
                        left: `${bb.position[0]}%`,
                        top: `${bb.position[1]}%`
                      },
                      children: [(0, wV.jsxs)(sV.e, {
                        className: YV()("SkyblockMapPin", {
                          Unknown: !bb.visited,
                          Current: bb.current
                        }),
                        disabled: rb.pending,
                        onClick: () => {
                          Hb.travel(bb.travelKind, bb.travelId)
                        },
                        children: [Lb && (0, wV.jsx)("img", {
                          className: "SkyblockMapZoneThumbnail",
                          src: Lb,
                          alt: ""
                        }), !Lb && (0, wV.jsx)("span", {
                          className: "SkyblockMapPinSymbol",
                          "aria-hidden": "true",
                          children: (0, wV.jsx)(GV.e, {
                            icon: bb.icon
                          })
                        }), (0, wV.jsx)("span", {
                          className: "SkyblockMapPinName",
                          children: bb.name
                        })]
                      }), bb.current && (0, wV.jsx)("span", {
                        className: YV()("SkyblockMapHereBadge", {
                          Above: bb.position[1] > 50
                        }),
                        children: fb("skyblockGame:mapYouAreHere")
                      })]
                    }, bb.id)
                  })), Fb.portals.map((bb => (0, wV.jsx)("div", {
                    className: "SkyblockMapNode",
                    style: {
                      left: `clamp(3rem, ${bb.position[0]}%, calc(100% - 3rem))`,
                      top: `clamp(2rem, ${bb.position[1]}%, calc(100% - 2rem))`
                    },
                    children: (0, wV.jsxs)(sV.e, {
                      className: "SkyblockMapPin",
                      disabled: rb.pending,
                      onClick: () => {
                        Hb.travel(bb.travelKind, bb.travelId)
                      },
                      children: [(0, wV.jsx)("span", {
                        className: "SkyblockMapPinSymbol",
                        style: {
                          color: bb.colour
                        },
                        "aria-hidden": "true",
                        children: (0, wV.jsx)(GV.e, {
                          icon: bb.icon
                        })
                      }), (0, wV.jsx)("span", {
                        className: "SkyblockMapPinName",
                        children: bb.name
                      })]
                    })
                  }, bb.id))), Fb.local && (0, wV.jsx)(TV, {
                    controller: Sb
                  })]
                })
              }), Gb && (0, wV.jsx)(KV.b, {
                zoom: Tb,
                zoomInLabel: fb("skyblockGame:mapZoomIn"),
                zoomOutLabel: fb("skyblockGame:mapZoomOut")
              }), (0, wV.jsx)("div", {
                className: "SkyblockMapFeedback",
                role: "status",
                "aria-live": "polite",
                children: rb.feedback
              })]
            })
          }), (0, wV.jsxs)("footer", {
            className: "SkyblockMapFooter",
            children: [Fb.progress && (0, wV.jsxs)("div", {
              className: "SkyblockMapProgress",
              children: [(0, wV.jsx)("span", {
                children: Fb.progress
              }), (0, wV.jsx)(PV, {
                percent: Fb.percent,
                label: Fb.progress
              })]
            }), Fb.noLandmarks && (0, wV.jsx)("span", {
              children: fb("skyblockGame:mapNoLandmarks")
            }), Fb.canTravel && (0, wV.jsx)("span", {
              className: "SkyblockMapHint",
              children: fb("skyblockGame:mapTravelHint")
            })]
          })]
        })
      })
    }

    function MV(bb) {
      let {
        view: Lb,
        controller: Qb,
        navigation: Yb
      } = bb;
      const {
        t: Vb
      } = (0, AV.F)(), {
        isTouchScreen: Hb
      } = (0, VV.m)(["isTouchScreen"]);
      return (0, wV.jsxs)("aside", {
        className: "SkyblockMinimap",
        "aria-label": Vb("skyblockGame:mapLocal"),
        children: [Hb && (0, wV.jsx)(sV.e, {
          className: "SkyblockMinimapOpen",
          onClick: Qb.showLocal,
          children: Vb("skyblockGame:map")
        }), (0, wV.jsxs)("div", {
          className: "SkyblockMinimapFrame",
          style: {
            backgroundColor: Lb.colour
          },
          children: [(0, wV.jsxs)("div", {
            className: "SkyblockMinimapTerrain",
            ref: Yb.display.mountTerrain,
            style: {
              width: Lb.width,
              height: Lb.height
            },
            children: [(0, wV.jsx)(lV, {
              imageKey: Lb.imageKey,
              fallbackImageKey: Lb.fallbackImageKey,
              geometryKey: Lb.geometryKey,
              alt: Lb.label
            }), (0, wV.jsx)(gV, {
              mount: Yb.display.mountMinimapSearchArea
            }), Lb.markers.map((bb => (0, wV.jsx)("span", {
              className: "SkyblockMinimapLandmark",
              style: {
                left: `${bb.position[0]}%`,
                top: `${bb.position[1]}%`,
                color: bb.colour
              },
              title: bb.name,
              children: (0, wV.jsx)(GV.e, {
                icon: bb.icon
              })
            }, bb.id)))]
          }), (0, wV.jsx)("div", {
            className: "SkyblockMinimapPlayer",
            title: Vb("skyblockGame:mapYouAreHere"),
            children: (0, wV.jsx)(GV.e, {
              icon: "player"
            })
          })]
        }), (0, wV.jsx)("div", {
          className: "SkyblockMinimapCaption",
          children: Lb.caption
        })]
      })
    }

    function oV(bb) {
      let {
        controller: Lb
      } = bb;
      return (0, wV.jsxs)("div", {
        className: "SkyblockCompass",
        ref: Lb.display.mountCompass,
        children: [(0, wV.jsx)("span", {
          className: "SkyblockCompassArrow",
          "aria-hidden": "true",
          children: "\u25bc"
        }), (0, wV.jsx)("div", {
          className: "SkyblockCompassTrack",
          "aria-hidden": "true"
        }), (0, wV.jsx)("div", {
          className: "SkyblockCompassLabel"
        })]
      })
    }

    function jV(bb) {
      let {
        controller: Lb,
        surface: Qb
      } = bb;
      const {
        t: Yb
      } = (0, AV.F)(), Vb = (0, FV.h)(uL, Lb.getSnapshot()), Hb = zV();
      return Vb.enabled ? (0, wV.jsxs)(wV.Fragment, {
        children: ["hud" === Qb && (0, wV.jsx)(HV.e, {
          placement: "statBars",
          children: Vb.hud && (0, wV.jsxs)("div", {
            className: "SkyblockSkillsHudCompact",
            style: {
              "--skill-colour": Vb.hud.colour
            },
            children: [(0, wV.jsx)(PV, {
              percent: Vb.hud.skill.percent,
              label: Vb.hud.skill.xp,
              levelUpToken: Vb.hud.levelUpToken,
              colour: Vb.hud.colour
            }), (0, wV.jsxs)("div", {
              className: "SkyblockSkillsHudCompactText SmallTextBold",
              children: [(0, wV.jsxs)("span", {
                children: [Vb.hud.skill.label, " \xb7 ", Vb.hud.skill.level]
              }), (0, wV.jsx)("span", {
                children: Vb.hud.gain
              })]
            })]
          })
        }), "hud" === Qb && (0, wV.jsx)(HV.e, {
          children: Vb.hud && (0, wV.jsxs)("div", {
            className: "SkyblockSkillsHud",
            children: [(0, wV.jsxs)("div", {
              className: "SkyblockSkillsHudHeading",
              children: [(0, wV.jsx)("strong", {
                children: Vb.hud.skill.label
              }), (0, wV.jsx)("span", {
                children: Vb.hud.gain
              })]
            }), (0, wV.jsx)(PV, {
              percent: Vb.hud.skill.percent,
              label: Vb.hud.skill.xp,
              levelUpToken: Vb.hud.levelUpToken,
              colour: Vb.hud.colour
            }), (0, wV.jsxs)("div", {
              className: "SkyblockSkillsHudProgress",
              children: [(0, wV.jsx)("span", {
                children: Vb.hud.skill.level
              }), (0, wV.jsx)("span", {
                children: Vb.hud.skill.xp
              })]
            })]
          })
        }), "menu" === Qb && (0, wV.jsx)(NV.d, {
          show: Vb.open,
          close: Lb.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, wV.jsxs)("section", {
            className: "SkyblockSkillsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockSkillsTitle",
            tabIndex: -1,
            ref: Hb,
            onKeyDown: xV,
            children: [(0, wV.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, wV.jsxs)("div", {
                children: [(0, wV.jsx)("h2", {
                  id: "skyblockSkillsTitle",
                  children: Yb("skyblockGame:skills")
                }), (0, wV.jsx)("p", {
                  children: Yb("skyblockGame:skillsIntro")
                })]
              }), (0, wV.jsx)(sV.j, {
                padIgnore: !0,
                onClick: Lb.dismiss
              })]
            }), (0, wV.jsxs)("div", {
              className: "SkyblockSkillsBody",
              children: [(0, wV.jsx)("div", {
                className: "SkyblockSkillsList",
                "data-pad-select-on-focus": !0,
                children: Vb.skills.map((bb => (0, wV.jsxs)(sV.e, {
                  className: YV()("SkyblockSkillCard", {
                    Selected: bb.selected
                  }),
                  ariaPressed: bb.selected,
                  onClick: () => {
                    Lb.select(bb.id)
                  },
                  children: [(0, wV.jsx)("div", {
                    className: "SkyblockSkillIcon",
                    children: (0, wV.jsx)(rV.c, {
                      itemName: bb.icon,
                      amount: 0
                    })
                  }), (0, wV.jsxs)("div", {
                    className: "SkyblockSkillSummary",
                    children: [(0, wV.jsxs)("div", {
                      className: "SkyblockSkillTitle",
                      children: [(0, wV.jsx)("strong", {
                        children: bb.label
                      }), (0, wV.jsx)("span", {
                        children: bb.level
                      })]
                    }), (0, wV.jsx)(PV, {
                      percent: bb.percent,
                      label: `${bb.label}: ${bb.xp}`
                    }), (0, wV.jsx)("span", {
                      className: "SkyblockSkillXp",
                      children: bb.xp
                    })]
                  })]
                }, bb.id)))
              }), Vb.detail && (0, wV.jsxs)("div", {
                className: "SkyblockSkillDetail",
                children: [(0, wV.jsx)("div", {
                  className: "SkyblockSkillDetailIcon",
                  children: (0, wV.jsx)(rV.c, {
                    itemName: Vb.detail.icon,
                    amount: 0
                  })
                }), (0, wV.jsx)("h3", {
                  children: Vb.detail.label
                }), (0, wV.jsx)("strong", {
                  className: "SkyblockSkillDetailLevel",
                  children: Vb.detail.level
                }), (0, wV.jsx)("p", {
                  children: Vb.detail.description
                }), (0, wV.jsxs)("div", {
                  className: "SkyblockSkillBenefit",
                  children: [(0, wV.jsx)("strong", {
                    children: Yb("skyblockGame:currentBenefit")
                  }), (0, wV.jsx)("span", {
                    children: Vb.detail.benefit
                  })]
                }), (0, wV.jsx)(PV, {
                  percent: Vb.detail.percent,
                  label: Vb.detail.xp
                }), (0, wV.jsx)("p", {
                  children: Vb.detail.xp
                }), (0, wV.jsx)("h4", {
                  children: Yb("skyblockGame:earnXp")
                }), (0, wV.jsx)("ul", {
                  children: Vb.detail.sources.map((bb => (0, wV.jsx)("li", {
                    children: bb
                  }, bb)))
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var IV = Qb(1710),
      EV = Qb(6864),
      OV = Qb(430);

    function BV(bb) {
      let {
        item: Lb
      } = bb;
      return (0, wV.jsx)("span", {
        className: "SkyblockQuestStepIcon",
        "aria-hidden": "true",
        children: (0, wV.jsx)(rV.c, {
          itemName: Lb,
          amount: 0
        })
      })
    }

    function hV(bb) {
      let {
        name: Lb,
        percent: Qb,
        progress: Yb
      } = bb;
      return (0, wV.jsxs)("span", {
        className: "SkyblockQuestStepBar",
        children: [(0, wV.jsx)(PV, {
          percent: Qb,
          label: `${(0,OV.wb)(Lb)}: ${Yb}`
        }), (0, wV.jsx)("span", {
          className: "SkyblockQuestStepBarLabel",
          children: Yb
        })]
      })
    }

    function tV(bb) {
      let {
        subquests: Lb,
        showDescriptions: Qb = !1
      } = bb;
      return (0, wV.jsx)("ul", {
        className: "SkyblockQuestChecklist",
        children: Lb.map((bb => {
          const Lb = Qb && "completed" === bb.status,
            Yb = (0, wV.jsxs)("li", {
              className: YV()("SkyblockQuestStep", bb.status, {
                JustFinished: bb.justFinished,
                JustUnlocked: bb.justUnlocked
              }),
              tabIndex: Lb ? 0 : void 0,
              children: [null !== bb.iconItem && (0, wV.jsx)(BV, {
                item: bb.iconItem
              }), null === bb.iconItem && (0, wV.jsx)("span", {
                className: "SkyblockQuestStepMark",
                "aria-hidden": "true",
                children: "completed" === bb.status ? "\u2713" : "skipped" === bb.status ? "\u2212" : "\u25cb"
              }), (0, wV.jsxs)("span", {
                className: "SkyblockQuestStepBody",
                children: [(0, wV.jsx)("strong", {
                  children: (0, wV.jsx)(EV.e, {
                    text: bb.name
                  })
                }), Qb && !Lb && (0, wV.jsx)("span", {
                  children: (0, wV.jsx)(EV.e, {
                    text: bb.description
                  })
                }), null !== bb.barPercent && (0, wV.jsx)(hV, {
                  name: bb.name,
                  percent: bb.barPercent,
                  progress: bb.progress
                }), null === bb.barPercent && !Lb && (0, wV.jsx)("span", {
                  className: "SkyblockQuestStepStatus",
                  children: bb.statusLabel
                })]
              })]
            }, bb.id);
          return Lb ? (0, wV.jsx)(IV.d, {
            delayShow: 200,
            tooltipInner: (0, wV.jsxs)("div", {
              className: "SkyblockQuestStepTooltip",
              children: [(0, wV.jsx)("span", {
                children: (0, wV.jsx)(EV.e, {
                  text: bb.description
                })
              }), (0, wV.jsx)("strong", {
                children: bb.statusLabel
              })]
            }),
            children: Yb
          }, bb.id) : Yb
        }))
      })
    }

    function CV(bb) {
      let {
        quest: Lb,
        select: Qb
      } = bb;
      const {
        t: Yb
      } = (0, AV.F)(), Vb = Lb.focusStep;
      return (0, wV.jsxs)(sV.e, {
        className: YV()("SkyblockQuestCard", {
          Selected: Lb.selected,
          Tracked: Lb.tracked
        }),
        onClick: () => {
          Qb(Lb.id)
        },
        children: [(0, wV.jsxs)("div", {
          className: "SkyblockQuestCardTitle",
          children: [(0, wV.jsx)("strong", {
            children: (0, wV.jsx)(EV.e, {
              text: Lb.name
            })
          }), Lb.tracked && (0, wV.jsx)("span", {
            className: "SkyblockQuestTrackingBadge",
            children: Yb("skyblockGame:currentQuest")
          })]
        }), Vb && (0, wV.jsxs)("div", {
          className: "SkyblockQuestCardStep",
          children: [null !== Vb.iconItem && (0, wV.jsx)(BV, {
            item: Vb.iconItem
          }), (0, wV.jsx)(hV, {
            name: Vb.name,
            percent: Vb.barPercent,
            progress: Vb.progress
          })]
        }), (0, wV.jsx)("span", {
          className: "SkyblockQuestProgress",
          children: Lb.progress
        })]
      })
    }

    function qV(bb) {
      let {
        controller: Lb,
        surface: Qb
      } = bb;
      const Yb = (0, FV.h)(DL, Lb.getSnapshot()),
        {
          t: Vb
        } = (0, AV.F)(),
        Hb = zV();
      return Yb.enabled ? (0, wV.jsxs)(wV.Fragment, {
        children: ["hud" === Qb && (0, wV.jsx)(wV.Fragment, {
          children: Yb.tracked && (0, wV.jsx)("div", {
            className: "SkyblockQuestTracker",
            style: WL,
            children: (0, wV.jsxs)("div", {
              className: "SkyblockQuestTrackerBody",
              children: [Yb.trackedStepPulse > 0 && (0, wV.jsx)("span", {
                className: "SkyblockQuestTrackerPulse",
                "aria-hidden": "true"
              }, Yb.trackedStepPulse), (0, wV.jsx)("span", {
                className: "SkyblockQuestEyebrow",
                children: Vb("skyblockGame:currentQuest")
              }), (0, wV.jsxs)("span", {
                className: "SkyblockQuestTrackerTitle",
                children: [(0, wV.jsx)("strong", {
                  children: (0, wV.jsx)(EV.e, {
                    text: Yb.tracked.name
                  })
                }), null !== Yb.tracked.clock && (0, wV.jsx)("span", {
                  className: "SkyblockQuestClock",
                  children: Yb.tracked.clock
                })]
              }), (0, wV.jsx)(tV, {
                subquests: Yb.tracked.subquests
              })]
            })
          })
        }), "menu" === Qb && (0, wV.jsx)(NV.d, {
          show: Yb.open,
          close: Lb.dismiss,
          togglePointerLock: !1,
          className: "SkyblockSkillsOverlay",
          children: (0, wV.jsxs)("section", {
            className: "SkyblockSkillsPanel SkyblockQuestsPanel",
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": "skyblockQuestsTitle",
            tabIndex: -1,
            ref: Hb,
            onKeyDown: xV,
            children: [(0, wV.jsxs)("header", {
              className: "SkyblockSkillsHeader",
              children: [(0, wV.jsx)("div", {
                children: (0, wV.jsx)("h2", {
                  id: "skyblockQuestsTitle",
                  children: Vb("skyblockGame:quests")
                })
              }), (0, wV.jsx)(sV.j, {
                padIgnore: !0,
                onClick: Lb.dismiss
              })]
            }), (0, wV.jsxs)("div", {
              className: "SkyblockSkillsBody SkyblockQuestsBody",
              children: [(0, wV.jsxs)("div", {
                className: "SkyblockQuestList",
                children: [(0, wV.jsx)("h3", {
                  children: Vb("skyblockGame:current")
                }), 0 === Yb.active.length && (0, wV.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Vb("skyblockGame:noActiveQuests")
                }), Yb.active.map((bb => (0, wV.jsx)(CV, {
                  quest: bb,
                  select: Lb.select
                }, bb.id))), (0, wV.jsx)("h3", {
                  children: (0, wV.jsxs)("button", {
                    type: "button",
                    className: YV()("SkyblockQuestSectionToggle", {
                      Expanded: Yb.completedExpanded
                    }),
                    "aria-expanded": Yb.completedExpanded,
                    onClick: Lb.toggleCompleted,
                    children: [(0, wV.jsx)("span", {
                      className: "SkyblockQuestSectionCaret",
                      "aria-hidden": "true"
                    }), Vb("skyblockGame:completed"), (0, wV.jsx)("span", {
                      className: "SkyblockQuestSectionCount",
                      children: Yb.completed.length
                    })]
                  })
                }), Yb.completedExpanded && 0 === Yb.completed.length && (0, wV.jsx)("p", {
                  className: "SkyblockQuestEmpty",
                  children: Vb("skyblockGame:noCompletedQuests")
                }), Yb.completedExpanded && Yb.completed.map((bb => (0, wV.jsx)(CV, {
                  quest: bb,
                  select: Lb.select
                }, bb.id)))]
              }), Yb.detail && (0, wV.jsxs)("div", {
                className: "SkyblockQuestDetail",
                children: [Yb.detail.completed && (0, wV.jsx)("span", {
                  className: "SkyblockQuestEyebrow",
                  children: Vb("skyblockGame:completedQuest")
                }), (0, wV.jsx)("h3", {
                  children: (0, wV.jsx)(EV.e, {
                    text: Yb.detail.name
                  })
                }), (0, wV.jsx)("p", {
                  className: "SkyblockQuestDescription",
                  children: (0, wV.jsx)(EV.e, {
                    text: Yb.detail.description
                  })
                }), (0, wV.jsxs)("p", {
                  className: "SkyblockQuestProgress",
                  children: [Yb.detail.progress, null !== Yb.detail.clock && (0, wV.jsx)("span", {
                    className: "SkyblockQuestClock",
                    children: Yb.detail.clock
                  })]
                }), (0, wV.jsx)(tV, {
                  subquests: Yb.detail.subquests,
                  showDescriptions: !0
                }), Yb.detail.tracked && (0, wV.jsx)("p", {
                  className: "SkyblockQuestTrackingStatus",
                  children: Yb.detail.trackLabel
                }), !Yb.detail.completed && !Yb.detail.tracked && (0, wV.jsx)(sV.m, {
                  onClick: Lb.trackSelected,
                  disabled: !Yb.detail.canTrack,
                  children: Yb.detail.trackLabel
                }), Yb.detail.canViewDialogue && (0, wV.jsx)(sV.e, {
                  className: "SkyblockQuestViewDialogue",
                  onClick: Lb.viewDialogue,
                  children: Vb("skyblockDialogue:viewDialogue")
                })]
              })]
            })]
          })
        })]
      }) : null
    }
    var uV = Qb(1729),
      cV = Qb(4332);

    function yV(bb, Lb, Qb, Yb, Vb) {
      const Hb = bb => "linear" === Vb ? bb : {
          AV: Vb,
          point: bb
        },
        Sb = {};
      for (const [rb, fb] of Yb)
        for (const [Lb, Qb] of Object.entries(bb(rb, fb, Hb))) Sb[Lb] ??= {
          timeline: []
        }, Sb[Lb].timeline.push(Qb);
      return {
        HV: Lb,
        loop: Qb,
        rV: Sb
      }
    }
    const WV = .547,
      DV = .022,
      UV = {
        drop: -.03,
        torso: -.28,
        nod: -.4,
        arms: -2.85,
        spread: .18
      },
      ZV = {
        drop: .22,
        torso: .7,
        nod: -.25,
        legs: [-.35, .25],
        arms: -1.05,
        spread: .12
      };

    function nV(bb, Lb, Qb) {
      const {
        drop: Yb = 0,
        shift: Vb = 0,
        torso: Hb = 0,
        nod: Sb = 0,
        tilt: rb = 0,
        legs: fb = [0, 0],
        arms: mb = 0,
        spread: Ab = 0
      } = Lb, Fb = WV * Math.cos(Hb) - DV * Math.sin(Hb), wb = WV * Math.sin(Hb) + DV * Math.cos(Hb), Xb = Qb([0, -Yb, Vb]);
      return {
        LowerBody: {
          timeFraction: bb,
          position: Xb,
          rotation: Qb([0, 0, 0])
        },
        UpperBody: {
          timeFraction: bb,
          position: Xb,
          rotation: Qb([Hb, 0, rb])
        },
        HeadMesh: {
          timeFraction: bb,
          position: Qb([0, Fb - WV - Yb, wb - DV + Vb]),
          rotation: Qb([Hb + Sb, 0, rb])
        },
        LegLeftMesh: {
          timeFraction: bb,
          rotation: Qb([fb[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: bb,
          rotation: Qb([fb[1], 0, 0])
        },
        ArmLeftMesh: {
          timeFraction: bb,
          rotation: Qb([mb, 0, Ab])
        },
        ArmRightMesh: {
          timeFraction: bb,
          rotation: Qb([mb, 0, -Ab])
        }
      }
    }

    function vV(bb, Lb, Qb) {
      return yV(nV, bb, Lb, Qb, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
    }

    function RV(bb) {
      return "number" === typeof bb ? [bb, bb] : bb
    }

    function dV(bb, Lb, Qb) {
      const {
        rise: Yb = 0,
        shift: Vb = 0,
        torso: Hb = 0,
        twist: Sb = 0,
        tilt: rb = 0,
        nod: fb = 0,
        cock: mb = 0,
        arms: Ab = 0,
        spread: Fb = 0
      } = Lb, [wb, Xb] = RV(Ab), [Gb, Tb] = RV(Fb);
      return {
        TorsoNode: {
          timeFraction: bb,
          position: Qb([0, Yb, Vb]),
          rotation: Qb([Hb, Sb, rb])
        },
        HeadMesh: {
          timeFraction: bb,
          rotation: Qb([fb, 0, mb])
        },
        ArmLeftMesh: {
          timeFraction: bb,
          rotation: Qb([wb, 0, Gb])
        },
        ArmRightMesh: {
          timeFraction: bb,
          rotation: Qb([Xb, 0, -Tb])
        }
      }
    }
    const bH = [1.0625, -1, 0];

    function LH(bb) {
      return "number" === typeof bb ? [bb, bb] : bb
    }

    function QH(bb, Lb, Qb) {
      const {
        drop: Yb = 0,
        shift: Vb = 0,
        torso: Hb = 0,
        tilt: Sb = 0,
        nod: rb = 0,
        cock: fb = 0,
        legs: mb = [0, 0],
        arms: Ab = 0,
        spread: Fb = 0
      } = Lb, [wb, Xb] = LH(Ab), [Gb, Tb] = LH(Fb), kb = -Hb, ib = -Sb, [ab, lb, Nb] = function(bb, Lb) {
        const [Qb, Yb, Vb] = [-bH[0], bH[1], -bH[2]], Hb = Qb * Math.cos(Lb) - Yb * Math.sin(Lb), Sb = Qb * Math.sin(Lb) + Yb * Math.cos(Lb);
        return [Hb - Qb, -(Sb * Math.cos(bb) - Vb * Math.sin(bb) - Yb), Sb * Math.sin(bb) + Vb * Math.cos(bb) - Vb]
      }(kb, ib), sb = Qb([0, -Yb, Vb]);
      return {
        TorsoNode: {
          timeFraction: bb,
          position: Qb([ab, lb - Yb, Nb + Vb]),
          rotation: Qb([kb, 0, ib])
        },
        HeadMesh: {
          timeFraction: bb,
          rotation: Qb([-rb, 0, -fb])
        },
        ArmLeftMesh: {
          timeFraction: bb,
          rotation: Qb([-wb, 0, -Gb])
        },
        ArmRightMesh: {
          timeFraction: bb,
          rotation: Qb([-Xb, 0, Tb])
        },
        LegLeftMesh: {
          timeFraction: bb,
          position: sb,
          rotation: Qb([-mb[0], 0, 0])
        },
        LegRightMesh: {
          timeFraction: bb,
          position: sb,
          rotation: Qb([-mb[1], 0, 0])
        }
      }
    }
    var YH = Qb(40692),
      VH = Qb(42060),
      HH = Qb(42316);

    function SH(bb, Lb, Qb) {
      var Yb, Vb;
      const Hb = function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          return bb + ((arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) - bb) * Qb
        },
        [Sb, rb] = null !== (Yb = bb.legs) && void 0 !== Yb ? Yb : [0, 0],
        [fb, mb] = null !== (Vb = Lb.legs) && void 0 !== Vb ? Vb : [0, 0];
      return {
        drop: Hb(bb.drop, Lb.drop),
        shift: Hb(bb.shift, Lb.shift),
        torso: Hb(bb.torso, Lb.torso),
        nod: Hb(bb.nod, Lb.nod),
        tilt: Hb(bb.tilt, Lb.tilt),
        legs: [Hb(Sb, fb), Hb(rb, mb)],
        arms: Hb(bb.arms, Lb.arms),
        spread: Hb(bb.spread, Lb.spread)
      }
    }
    const rH = {
        drop: .1,
        torso: .22,
        nod: -.32,
        legs: [-.2, .18],
        arms: -.75,
        spread: .32
      },
      fH = vV(4400, !0, [
        [0, rH],
        [.16, {
          ...rH,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.3, rH],
        [.44, {
          ...rH,
          drop: .06,
          torso: .16,
          arms: -.85
        }],
        [.56, SH(rH, UV, .7)],
        [.66, SH(rH, UV, .78)],
        [.74, SH(rH, ZV, .65)],
        [.86, {
          ...rH,
          drop: .14
        }],
        [1, rH]
      ], "catmull-rom-spline"),
      mH = {
        ...rH,
        drop: .14,
        torso: .3,
        spread: .4
      },
      AH = {
        rise: .15,
        torso: .15,
        nod: -.25,
        arms: -.6,
        spread: .35
      },
      FH = {
        drop: .06,
        torso: .18,
        nod: -.25,
        legs: [-.12, .1],
        arms: -.45,
        spread: .45
      },
      wH = {
        caveGolem: fH,
        magmaGolem: vV(3600, !0, [
          [0, mH],
          [.12, {
            ...mH,
            tilt: .08,
            drop: .11
          }],
          [.26, {
            ...mH,
            tilt: -.08
          }],
          [.4, {
            ...mH,
            tilt: .06,
            drop: .11
          }],
          [.52, SH(mH, UV, .9)],
          [.62, SH(mH, ZV, .8)],
          [.7, SH(mH, ZV, .45)],
          [.78, SH(mH, ZV, .85)],
          [.9, {
            ...mH,
            drop: .17
          }],
          [1, mH]
        ], "catmull-rom-spline"),
        frostWraith: function(bb, Lb, Qb) {
          return yV(dV, bb, Lb, Qb, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4800, !0, [
          [0, AH],
          [.14, {
            ...AH,
            rise: .25,
            tilt: .06
          }],
          [.28, {
            ...AH,
            rise: .12,
            tilt: -.04
          }],
          [.42, {
            ...AH,
            rise: .24,
            tilt: .04
          }],
          [.54, {
            ...AH,
            rise: .22,
            twist: .2,
            arms: [-.3, -1.6],
            spread: [.4, .05]
          }],
          [.64, {
            ...AH,
            rise: .26,
            twist: .2,
            torso: .05,
            arms: [-.3, -1.9],
            spread: [.4, .05]
          }],
          [.72, {
            ...AH,
            rise: .1,
            twist: .22,
            torso: .35,
            nod: -.1,
            arms: [-.25, -1.1],
            spread: [.4, -.05]
          }],
          [.86, {
            ...AH,
            rise: .16,
            tilt: -.04
          }],
          [1, AH]
        ], "catmull-rom-spline"),
        tikiTerror: function(bb, Lb, Qb) {
          return yV(QH, bb, Lb, Qb, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "linear")
        }(4400, !0, [
          [0, FH],
          [.16, {
            ...FH,
            drop: .02,
            torso: .12,
            arms: -.55,
            spread: .52
          }],
          [.3, FH],
          [.44, {
            ...FH,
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
            ...FH,
            drop: .1
          }],
          [1, FH]
        ], "catmull-rom-spline")
      },
      XH = {
        golem: "caveGolem",
        wraith: "frostWraith",
        tiki: "tikiTerror"
      },
      GH = {
        "Cave Golem": "caveGolem",
        "Magma Golem": "magmaGolem"
      },
      TH = Object.fromEntries(Object.entries(wH).map((bb => {
        let [Lb, Qb] = bb;
        return [Lb, (0, HH.d)((0, YH.g)(Qb), Lb)]
      })));

    function kH(bb) {
      const Lb = function(bb) {
        var Lb;
        const Qb = (0, VH.e)(bb).poseRig;
        return null !== (Lb = GH[bb]) && void 0 !== Lb ? Lb : void 0 === Qb ? null : XH[Qb]
      }(bb);
      return null === Lb ? null : TH[Lb]
    }

    function iH(bb) {
      return {
        "--difficulty-colour": bb
      }
    }
    const aH = (0, Pb.lazy)((() => (0, cV.d)(Qb.e(250).then((() => Qb(57170))), (bb => bb.MobPreview))));

    function lH(bb) {
      var Lb, Qb, Yb;
      let {
        picker: Vb,
        controller: Hb
      } = bb;
      const {
        t: Sb
      } = (0, AV.F)(), rb = zV(), {
        page: fb
      } = Vb;
      return (0, wV.jsxs)("section", {
        className: "SkyblockSkillsPanel SkyblockBossPicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "skyblockBossPickerTitle",
        tabIndex: -1,
        ref: rb,
        onKeyDown: bb => {
          "ArrowLeft" === bb.key ? (bb.preventDefault(), bb.stopPropagation(), Hb.previous()) : "ArrowRight" === bb.key ? (bb.preventDefault(), bb.stopPropagation(), Hb.next()) : xV(bb)
        },
        style: iH(fb.colour),
        children: [(0, wV.jsxs)("header", {
          className: "SkyblockSkillsHeader",
          children: [(0, wV.jsx)("h2", {
            id: "skyblockBossPickerTitle",
            children: Vb.dungeonName
          }), (0, wV.jsx)(sV.j, {
            padIgnore: !0,
            onClick: Hb.dismiss
          })]
        }), (0, wV.jsxs)("div", {
          className: "SkyblockBossPickerBody",
          children: [(0, wV.jsxs)("div", {
            className: "SkyblockBossPickerStage",
            children: [(0, wV.jsx)(sV.e, {
              className: "SkyblockBossPickerTurn Previous",
              disabled: !Vb.canPrevious,
              onClick: Hb.previous,
              children: (0, wV.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, wV.jsx)(uV.b, {
                  name: "angle-up"
                })
              })
            }), (0, wV.jsxs)("div", {
              className: YV()("SkyblockBossPickerBoss", {
                Locked: !fb.unlocked
              }),
              children: [null !== fb.bossMobType && (0, wV.jsx)(Pb.Suspense, {
                fallback: (0, wV.jsx)("div", {
                  className: "SkyblockBossPickerModel"
                }),
                children: (0, wV.jsx)(aH, {
                  className: "SkyblockBossPickerModel",
                  mobType: fb.bossMobType,
                  variation: fb.bossMobVariation,
                  animation: null !== (Lb = kH(fb.bossMobType)) && void 0 !== Lb ? Lb : void 0
                })
              }), null === fb.bossMobType && (0, wV.jsx)("div", {
                className: "SkyblockBossPickerModel SkyblockBossPickerUnknown",
                "aria-hidden": "true",
                children: "?"
              })]
            }), (0, wV.jsx)(sV.e, {
              className: "SkyblockBossPickerTurn Next",
              disabled: !Vb.canNext,
              onClick: Hb.next,
              children: (0, wV.jsx)("span", {
                className: "SkyblockBossPickerChevron",
                children: (0, wV.jsx)(uV.b, {
                  name: "angle-up"
                })
              })
            })]
          }), (0, wV.jsxs)("div", {
            className: "SkyblockBossPickerCaption",
            children: [(0, wV.jsxs)("span", {
              className: "SkyblockBossPickerDifficulty",
              children: [fb.beaten && (0, wV.jsx)("span", {
                "aria-hidden": "true",
                children: "\u2713 "
              }), fb.label]
            }), (0, wV.jsx)("strong", {
              className: "SkyblockBossPickerName",
              children: null !== (Qb = fb.bossName) && void 0 !== Qb ? Qb : "???"
            }), (0, wV.jsxs)("span", {
              className: YV()("SkyblockBossPickerRecord", {
                Locked: null !== fb.lockedHint
              }),
              children: [null !== fb.lockedHintHighlight && (0, wV.jsxs)(wV.Fragment, {
                children: [fb.lockedHintHighlight.before, (0, wV.jsxs)("span", {
                  className: "SkyblockDifficulty",
                  style: iH(fb.lockedHintHighlight.colour),
                  children: [null !== fb.lockedHintHighlight.icon && (0, wV.jsx)("span", {
                    className: "SkyblockBossPickerHintIcon",
                    "aria-hidden": "true",
                    children: (0, wV.jsx)(rV.c, {
                      itemName: fb.lockedHintHighlight.icon,
                      amount: 0
                    })
                  }), fb.lockedHintHighlight.name]
                }), fb.lockedHintHighlight.after]
              }), null === fb.lockedHintHighlight && (null !== (Yb = fb.lockedHint) && void 0 !== Yb ? Yb : fb.summary)]
            })]
          }), (0, wV.jsx)("div", {
            className: "SkyblockBossPickerDots",
            "aria-hidden": "true",
            children: Vb.pages.map((bb => (0, wV.jsx)("span", {
              className: YV()("SkyblockBossPickerDot", {
                Current: bb.current,
                Locked: !bb.unlocked
              }),
              style: iH(bb.colour)
            }, bb.difficulty)))
          }), (0, wV.jsx)(sV.t, {
            className: "SkyblockBossPickerFight",
            disabled: !fb.unlocked,
            onClick: Hb.enter,
            children: Sb("skyblockGame:dungeonFight")
          })]
        })]
      })
    }

    function NH(bb) {
      let {
        dungeon: Lb,
        select: Qb
      } = bb;
      return (0, wV.jsxs)(sV.e, {
        className: YV()("SkyblockDungeonCard", {
          Selected: Lb.selected
        }),
        onClick: () => {
          Qb(Lb.id)
        },
        children: [(0, wV.jsxs)("div", {
          className: "SkyblockDungeonCardTitle",
          children: [(0, wV.jsx)("strong", {
            children: Lb.name
          }), (0, wV.jsx)("span", {
            children: Lb.beatenSummary
          })]
        }), (0, wV.jsx)("div", {
          className: "SkyblockDungeonChips",
          children: Lb.difficulties.map((bb => (0, wV.jsxs)("span", {
            className: YV()("SkyblockDungeonChip", "SkyblockDifficulty", {
              Beaten: bb.beaten
            }),
            style: iH(bb.colour),
            title: bb.summary,
            children: [bb.beaten && (0, wV.jsx)("span", {
              "aria-hidden": "true",
              children: "\u2713 "
            }), bb.label]
          }, bb.difficulty)))
        })]
      })
    }

    function sH(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(vL, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, AV.F)(),
        Vb = zV();
      return Qb.enabled ? (0, wV.jsxs)(NV.d, {
        show: Qb.open,
        close: Lb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: [Qb.picker && (0, wV.jsx)(lH, {
          picker: Qb.picker,
          controller: Lb
        }), !Qb.picker && (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDungeonsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDungeonsTitle",
          tabIndex: -1,
          ref: Vb,
          onKeyDown: xV,
          children: [(0, wV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockDungeonsTitle",
                children: Yb("skyblockGame:dungeons")
              }), (0, wV.jsx)("p", {
                children: Yb("skyblockGame:dungeonsIntro")
              })]
            }), (0, wV.jsx)(sV.j, {
              padIgnore: !0,
              onClick: Lb.dismiss
            })]
          }), (0, wV.jsxs)("div", {
            className: "SkyblockSkillsBody SkyblockDungeonsBody",
            children: [(0, wV.jsx)("div", {
              className: "SkyblockDungeonList",
              children: Qb.dungeons.map((bb => (0, wV.jsx)(NH, {
                dungeon: bb,
                select: Lb.select
              }, bb.id)))
            }), Qb.detail && (0, wV.jsxs)("div", {
              className: "SkyblockDungeonDetail",
              children: [(0, wV.jsx)("h3", {
                children: Qb.detail.name
              }), (0, wV.jsx)("ul", {
                className: "SkyblockDungeonRecords",
                children: Qb.detail.difficulties.map((bb => (0, wV.jsxs)("li", {
                  className: YV()("SkyblockDungeonRecord", {
                    Beaten: bb.beaten
                  }),
                  children: [(0, wV.jsxs)("span", {
                    className: "SkyblockDungeonRecordName SkyblockDifficulty",
                    style: iH(bb.colour),
                    children: [bb.beaten && (0, wV.jsx)("span", {
                      "aria-hidden": "true",
                      children: "\u2713 "
                    }), bb.label]
                  }), (0, wV.jsx)("span", {
                    className: "SkyblockDungeonRecordSummary",
                    children: bb.summary
                  })]
                }, bb.difficulty)))
              })]
            })]
          })]
        })]
      }) : null
    }

    function xH(bb) {
      let {
        collection: Lb,
        select: Qb
      } = bb;
      return (0, wV.jsxs)(sV.e, {
        className: YV()("SkyblockSkillCard", "SkyblockCollectionCard", {
          Selected: Lb.selected,
          Locked: Lb.locked
        }),
        ariaPressed: Lb.selected,
        onClick: () => {
          Qb(Lb.id)
        },
        children: [(0, wV.jsx)("div", {
          className: "SkyblockSkillIcon",
          children: (0, wV.jsx)(rV.c, {
            itemName: Lb.icon,
            amount: 0
          })
        }), (0, wV.jsxs)("div", {
          className: "SkyblockSkillSummary",
          children: [(0, wV.jsxs)("div", {
            className: "SkyblockSkillTitle",
            children: [(0, wV.jsx)("strong", {
              children: Lb.name
            }), (0, wV.jsx)("span", {
              children: Lb.tier
            })]
          }), (0, wV.jsx)(PV, {
            percent: Lb.percent,
            label: `${Lb.name}: ${Lb.progress}`
          }), (0, wV.jsx)("span", {
            className: "SkyblockSkillXp",
            children: Lb.progress
          })]
        })]
      })
    }

    function zH(bb) {
      let {
        collection: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)();
      return (0, wV.jsxs)("div", {
        className: "SkyblockSkillDetail SkyblockCollectionDetail",
        children: [(0, wV.jsx)("div", {
          className: "SkyblockSkillDetailIcon",
          children: (0, wV.jsx)(rV.c, {
            itemName: Lb.icon,
            amount: 0
          })
        }), (0, wV.jsx)("h3", {
          children: Lb.name
        }), (0, wV.jsx)("strong", {
          className: "SkyblockSkillDetailLevel",
          children: Lb.tier
        }), (0, wV.jsx)("p", {
          children: Lb.locked ? Qb("skyblockGame:collectionLocked") : Lb.count
        }), null !== Lb.nextReward && (0, wV.jsxs)("div", {
          className: "SkyblockSkillBenefit",
          children: [(0, wV.jsx)("strong", {
            children: Qb("skyblockGame:collectionNextReward")
          }), (0, wV.jsx)("span", {
            children: Lb.nextReward
          })]
        }), (0, wV.jsx)(PV, {
          percent: Lb.percent,
          label: Lb.progress
        }), (0, wV.jsx)("p", {
          children: Lb.progress
        })]
      })
    }

    function PH(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(aQ, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, AV.F)(),
        Vb = zV();
      return Qb.enabled ? (0, wV.jsx)(NV.d, {
        show: Qb.open,
        close: Lb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockCollectionsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockCollectionsTitle",
          tabIndex: -1,
          ref: Vb,
          onKeyDown: xV,
          children: [(0, wV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockCollectionsTitle",
                children: Yb("skyblockGame:collections")
              }), (0, wV.jsxs)("p", {
                children: [Yb("skyblockGame:collectionsIntro"), " ", Qb.tiersUnlocked]
              })]
            }), (0, wV.jsx)(sV.j, {
              padIgnore: !0,
              onClick: Lb.dismiss
            })]
          }), (0, wV.jsx)("div", {
            className: "SkyblockCollectionCategories",
            "data-pad-tabs": "1",
            children: Qb.categories.map((bb => (0, wV.jsxs)(sV.e, {
              className: YV()("SkyblockCollectionCategory", {
                Selected: bb.selected
              }),
              ariaPressed: bb.selected,
              padTabSelected: bb.selected,
              onClick: () => {
                Lb.selectCategory(bb.id)
              },
              children: [(0, wV.jsx)("span", {
                className: "SkyblockCollectionCategoryIcon",
                children: (0, wV.jsx)(rV.c, {
                  itemName: bb.icon,
                  amount: 0
                })
              }), (0, wV.jsxs)("span", {
                className: "SkyblockCollectionCategoryText",
                children: [(0, wV.jsx)("strong", {
                  children: bb.label
                }), (0, wV.jsx)("span", {
                  children: bb.tiers
                })]
              })]
            }, bb.id)))
          }), (0, wV.jsxs)("div", {
            className: "SkyblockSkillsBody",
            children: [(0, wV.jsx)("div", {
              className: "SkyblockSkillsList",
              "data-pad-select-on-focus": !0,
              children: Qb.collections.map((bb => (0, wV.jsx)(xH, {
                collection: bb,
                select: Lb.select
              }, bb.id)))
            }), Qb.detail && (0, wV.jsx)(zH, {
              collection: Qb.detail
            })]
          })]
        })
      }) : null
    }
    const gH = ["completed", "active", "available", "locked"],
      JH = ["prerequisite", "acceptFirst", "sends", "awaits"];

    function eH(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(MQ, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, AV.F)(),
        Vb = zV();
      return Qb.enabled ? (0, wV.jsx)(NV.d, {
        show: Qb.open,
        close: Lb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockQuestGraphPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockQuestGraphTitle",
          tabIndex: -1,
          ref: Vb,
          onKeyDown: xV,
          children: [(0, wV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockQuestGraphTitle",
                children: Yb("skyblockDevQuests:title")
              }), (0, wV.jsx)("p", {
                children: Yb("skyblockDevQuests:intro")
              })]
            }), (0, wV.jsx)(sV.j, {
              onClick: Lb.dismiss
            })]
          }), (0, wV.jsxs)("div", {
            className: "SkyblockQuestGraphLegend",
            children: [gH.map((bb => (0, wV.jsx)("span", {
              className: YV()("SkyblockQuestGraphLegendState", bb),
              children: Yb(`skyblockDevQuests:state_${bb}`)
            }, bb))), JH.map((bb => (0, wV.jsxs)("span", {
              className: "SkyblockQuestGraphLegendEdge",
              children: [(0, wV.jsx)("svg", {
                width: "28",
                height: "8",
                "aria-hidden": "true",
                children: (0, wV.jsx)("line", {
                  className: YV()("SkyblockQuestGraphEdge", bb),
                  x1: "0",
                  y1: "4",
                  x2: "28",
                  y2: "4"
                })
              }), Yb(`skyblockDevQuests:edge_${bb}`)]
            }, bb)))]
          }), (0, wV.jsx)("div", {
            className: "SkyblockQuestGraphScroll",
            children: (0, wV.jsxs)("div", {
              className: YV()("SkyblockQuestGraphCanvas", {
                Planning: Qb.planning
              }),
              style: {
                width: Qb.width,
                height: Qb.height
              },
              children: [(0, wV.jsxs)("svg", {
                className: "SkyblockQuestGraphEdges",
                width: Qb.width,
                height: Qb.height,
                "aria-hidden": "true",
                children: [(0, wV.jsx)("defs", {
                  children: (0, wV.jsx)("marker", {
                    id: "skyblockQuestGraphArrow",
                    viewBox: "0 0 8 8",
                    refX: "7",
                    refY: "4",
                    markerWidth: "6",
                    markerHeight: "6",
                    orient: "auto-start-reverse",
                    children: (0, wV.jsx)("path", {
                      className: "SkyblockQuestGraphArrow",
                      d: "M 0 0 L 8 4 L 0 8 z"
                    })
                  })
                }), Qb.edges.map((bb => (0, wV.jsx)("path", {
                  className: YV()("SkyblockQuestGraphEdge", bb.kind, {
                    InPlan: bb.inPlan
                  }),
                  d: bb.path,
                  markerEnd: "url(#skyblockQuestGraphArrow)"
                }, bb.key)))]
              }), Qb.nodes.map((bb => (0, wV.jsxs)("button", {
                type: "button",
                className: YV()("SkyblockQuestGraphNode", bb.state, {
                  InPlan: bb.inPlan,
                  Hovered: bb.hovered
                }),
                style: {
                  left: bb.left,
                  top: bb.top,
                  width: 190,
                  height: 52
                },
                title: bb.id,
                onMouseEnter: () => {
                  Lb.hover(bb.id)
                },
                onMouseLeave: () => {
                  Lb.hover(null)
                },
                onFocus: () => {
                  Lb.hover(bb.id)
                },
                onBlur: () => {
                  Lb.hover(null)
                },
                onClick: () => {
                  Lb.jump(bb.id)
                },
                children: [(0, wV.jsx)("strong", {
                  children: bb.name
                }), (0, wV.jsx)("span", {
                  children: bb.detail
                })]
              }, bb.id)))]
            })
          })]
        })
      }) : null
    }
    const KH = ["skyblockGame:forgeStatPower", "skyblockGame:forgeStatDamage", "skyblockGame:forgeStatSpeed", "skyblockGame:forgeStatKnockback"],
      pH = {
        "--impact": "250ms",
        "--hold": "50ms",
        "--pop-at": `${yQ}ms`,
        "--forge-duration": "2150ms"
      },
      MH = Array.from({
        length: 18
      }, ((bb, Lb) => ({
        "--ember-left": `${(4+92*(.618034*Lb%1)).toFixed(1)}%`,
        "--ember-size": 3 + Lb % 3 * 2 + "px",
        "--ember-drift": 14 * (Lb % 5 - 2) + "px",
        "--ember-duration": `${(5.5+7*Lb%5*.9).toFixed(1)}s`,
        "--ember-delay": `${(-1.37*Lb%8).toFixed(2)}s`
      })));

    function oH(bb) {
      if (bb.style.removeProperty("--part-size"), null === bb.parentElement || "wrap" === getComputedStyle(bb.parentElement).flexWrap) return;
      const Lb = [...bb.children],
        Qb = getComputedStyle(bb),
        Yb = parseFloat(Qb.getPropertyValue("--part-size")) * parseFloat(getComputedStyle(document.documentElement).fontSize),
        Vb = (bb.clientHeight - parseFloat(Qb.rowGap) * (Lb.length - 1)) / Lb.length,
        Hb = Lb.map((bb => {
          const Lb = getComputedStyle(bb),
            Qb = bb.querySelector("h3"),
            Hb = bb.querySelector(".SkyblockForgeParts");
          if (null === Qb || null === Hb) return Yb;
          const Sb = Vb - parseFloat(Lb.paddingTop) - parseFloat(Lb.paddingBottom) - Qb.offsetHeight - parseFloat(getComputedStyle(Qb).marginBottom),
            rb = parseFloat(getComputedStyle(Hb).columnGap),
            fb = Hb.children.length;
          let mb = 0;
          for (let Yb = 1; Yb <= fb; Yb++) {
            const bb = Math.ceil(fb / Yb);
            mb = Math.max(mb, Math.min((Hb.clientWidth - rb * (Yb - 1)) / Yb, (Sb - rb * (bb - 1)) / bb))
          }
          return mb
        }));
      bb.style.setProperty("--part-size", `${Math.floor(Math.max(Yb,Math.min(...Hb)))}px`)
    }

    function jH(bb) {
      var Lb, Qb, Yb, Vb, Hb;
      let {
        controller: Sb
      } = bb;
      const rb = (0, FV.h)(RQ, Sb.getSnapshot()),
        {
          t: fb
        } = (0, AV.F)(),
        mb = zV(),
        Ab = function() {
          const bb = (0, Pb.useRef)(null),
            Lb = (0, Pb.useRef)(null);
          return (0, Pb.useLayoutEffect)((() => {
            null !== bb.current && oH(bb.current)
          })), (0, Pb.useCallback)((Qb => {
            var Yb;
            null === (Yb = Lb.current) || void 0 === Yb || Yb.disconnect(), Lb.current = null, bb.current = Qb, null !== Qb && (Lb.current = new ResizeObserver((() => {
              oH(Qb)
            })), Lb.current.observe(Qb))
          }), [])
        }(),
        Fb = function(bb) {
          const Lb = (0, Pb.useRef)(null);
          return (0, Pb.useLayoutEffect)((() => {
            const bb = Lb.current;
            if (null !== bb) {
              bb.style.removeProperty("font-size");
              for (let Lb = 1.7; Lb > 1.1 && bb.scrollWidth > bb.clientWidth; Lb -= .1) bb.style.fontSize = Lb - .1 + "rem"
            }
          }), [bb]), (0, Pb.useCallback)((bb => {
            Lb.current = bb
          }), [])
        }(null === (Lb = rb.preview) || void 0 === Lb ? void 0 : Lb.name),
        Xb = (0, Pb.useRef)(null),
        Gb = (0, Pb.useRef)({}),
        Tb = rb.forging,
        kb = null !== (Qb = null === Tb || void 0 === Tb ? void 0 : Tb.preview.tier) && void 0 !== Qb ? Qb : 0,
        ib = null !== (Yb = null === Tb || void 0 === Tb ? void 0 : Tb.preview.named) && void 0 !== Yb && Yb,
        ab = (0, Pb.useMemo)((() => {
          return null === Tb ? null : {
            flames: (bb = kb, Lb = ib, Array.from({
              length: 26 + 6 * bb + (Lb ? 20 : 0)
            }, ((bb, Lb) => {
              const Qb = Lb < 6,
                Yb = Math.random() * Math.PI * 2,
                Vb = Qb ? 5 + 3 * Math.random() : 6 + Math.random() ** 1.3 * 8,
                Hb = Math.cos(Yb) * Vb,
                Sb = Math.sin(Yb) * Vb - 2 - 3 * Math.random(),
                rb = Math.random(),
                [fb, mb, Ab] = Qb ? ["var(--ember-glow)", .8 + .2 * Math.random(), 1100 + 200 * Math.random()] : rb < .15 ? ["#fff6c2", .3 + .2 * Math.random(), 350 + 150 * Math.random()] : rb < .45 ? ["var(--tier)", .35 + .45 * Math.random(), 500 + 300 * Math.random()] : [rb < .7 ? "var(--ember)" : "var(--ember-glow)", .35 + .5 * Math.random(), 500 + 300 * Math.random()];
              return {
                "--c": fb,
                "--x0": `${(.15*Hb).toFixed(2)}rem`,
                "--y0": `${(.15*Sb).toFixed(2)}rem`,
                "--x": `${Hb.toFixed(2)}rem`,
                "--y": `${Sb.toFixed(2)}rem`,
                "--spin": `${Math.round(360*(Math.random()-.5))}deg`,
                "--size": `${mb.toFixed(2)}rem`,
                "--duration": `${Math.round(Ab)}ms`,
                "--delay": `${Math.round(80*Math.random())}ms`
              }
            }))),
            sparks: UQ(kb, ib)
          };
          var bb, Lb
        }), [null === Tb || void 0 === Tb ? void 0 : Tb.id]);
      if (!rb.enabled) return null;
      const lb = rb.preview,
        Nb = rb.arriving,
        sb = null !== Nb && !Nb.sameSword,
        xb = null !== lb && (0, wV.jsx)(rV.c, {
          itemName: lb.baseSword,
          amount: 0,
          enchantmentTier: lb.enchantmentTier
        });
      return (0, wV.jsx)(NV.d, {
        show: rb.open,
        close: Sb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockForgePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockForgeTitle",
          tabIndex: -1,
          ref: mb,
          onKeyDown: xV,
          children: [(0, wV.jsx)("div", {
            className: "SkyblockForgeEmbers",
            "aria-hidden": "true",
            children: MH.map(((bb, Lb) => (0, wV.jsx)("span", {
              style: bb
            }, Lb)))
          }), (0, wV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockForgeTitle",
                children: fb("skyblockGame:forgeTitle")
              }), (0, wV.jsx)("p", {
                children: fb("skyblockGame:forgeIntro")
              })]
            }), (0, wV.jsx)(sV.j, {
              onClick: Sb.dismiss
            })]
          }), (0, wV.jsxs)("div", {
            className: "SkyblockForgeBody",
            children: [(0, wV.jsx)("div", {
              ref: Ab,
              className: YV()("SkyblockForgeSlots", {
                Locked: null !== Tb
              }),
              children: rb.slots.map((bb => (0, wV.jsxs)("div", {
                className: "SkyblockForgeSlot",
                children: [(0, wV.jsx)("h3", {
                  children: bb.label
                }), (0, wV.jsx)("div", {
                  className: "SkyblockForgeParts",
                  children: bb.parts.map((Lb => (0, wV.jsx)("button", {
                    type: "button",
                    className: YV()("SkyblockForgePart", {
                      Selected: Lb.selected,
                      Missing: Lb.placeholder
                    }),
                    disabled: Lb.placeholder,
                    title: Lb.placeholder ? fb("skyblockGame:forgePickParts") : Lb.itemName,
                    "aria-pressed": Lb.selected,
                    onClick: () => {
                      Sb.select(bb.kind, Lb.material)
                    },
                    children: (0, wV.jsx)(rV.c, {
                      itemName: Lb.itemName,
                      amount: Lb.owned
                    })
                  }, Lb.material)))
                })]
              }, bb.kind)))
            }), (0, wV.jsxs)("div", {
              className: YV()("SkyblockForgeAnvil", {
                Named: null === lb || void 0 === lb ? void 0 : lb.named
              }),
              style: {
                "--tier": null === lb ? "transparent" : wb.tb[lb.enchantmentTier]
              },
              children: [(0, wV.jsxs)("div", {
                className: YV()("SkyblockForgeAltar", {
                  Forging: null !== Tb
                }),
                style: null === Tb ? void 0 : pH,
                children: [(0, wV.jsxs)("div", {
                  className: YV()("SkyblockForgeMount", {
                    Arrive: null !== Nb
                  }),
                  children: [null === lb && (0, wV.jsx)("div", {
                    className: "SkyblockForgeSword Unformed",
                    children: (0, wV.jsx)(rV.c, {
                      itemName: rb.unformedSword,
                      amount: 0
                    })
                  }), null !== lb && (0, wV.jsx)("div", {
                    className: "SkyblockForgeGlow"
                  }), null !== lb && null === Tb && (0, wV.jsx)("div", {
                    ref: Xb,
                    className: "SkyblockForgeFloat",
                    children: (0, wV.jsx)("div", {
                      className: "SkyblockForgeSword",
                      children: xb
                    })
                  }), null !== lb && (0, wV.jsx)("div", {
                    className: "SkyblockForgeAura",
                    "aria-hidden": "true",
                    children: DQ.map(((bb, Lb) => (0, wV.jsx)("span", {
                      className: YV()({
                        Rune: "" !== bb.rune
                      }),
                      style: bb.style,
                      children: bb.rune
                    }, Lb)))
                  }), null !== Tb && null !== ab && (0, wV.jsxs)(wV.Fragment, {
                    children: [(0, wV.jsx)("div", {
                      className: "SkyblockForgeFlash"
                    }), (0, wV.jsx)("div", {
                      className: "SkyblockForgeFlames",
                      children: ab.flames.map(((bb, Lb) => (0, wV.jsx)("span", {
                        style: bb
                      }, Lb)))
                    }), (0, wV.jsx)("div", {
                      className: "SkyblockForgeSettle",
                      style: Gb.current,
                      children: (0, wV.jsx)("div", {
                        className: "SkyblockForgeSword",
                        children: xb
                      })
                    }), (0, wV.jsx)("div", {
                      className: "SkyblockForgeHitFlash"
                    }), (0, wV.jsx)("div", {
                      className: "SkyblockForgeShock"
                    }), (kb >= 4 || ib) && (0, wV.jsx)("div", {
                      className: "SkyblockForgeShock Echo"
                    }), (0, wV.jsx)("div", {
                      className: "SkyblockForgeSparks",
                      children: ab.sparks.map(((bb, Lb) => (0, wV.jsx)("span", {
                        style: bb
                      }, Lb)))
                    }), (0, wV.jsx)("div", {
                      className: "SkyblockForgeSwing"
                    })]
                  })]
                }), (0, wV.jsx)("p", {
                  className: YV()("SkyblockForgeStatus", null === (Vb = rb.status) || void 0 === Vb ? void 0 : Vb.tone),
                  children: null === (Hb = rb.status) || void 0 === Hb ? void 0 : Hb.text
                })]
              }), null === lb && (0, wV.jsx)("p", {
                className: YV()("SkyblockForgeName Waiting", {
                  ArriveText: sb
                }),
                children: fb(rb.anyParts ? "skyblockGame:forgePickToPreview" : "skyblockGame:forgePickParts")
              }), null !== lb && (0, wV.jsx)("h3", {
                ref: Fb,
                className: YV()("SkyblockForgeName", {
                  ArriveText: sb
                }),
                title: lb.name,
                children: lb.name
              }), (null === lb || void 0 === lb ? void 0 : lb.named) && (0, wV.jsx)("span", {
                className: "SkyblockForgeSecret",
                children: fb("skyblockGame:forgeSecret")
              }), (0, wV.jsxs)(sV.t, {
                className: "SkyblockForgeButton",
                disabled: !rb.canForge,
                title: null === lb ? void 0 : fb("skyblockGame:forgeCoalOwned", {
                  owned: String(rb.coalOwned)
                }),
                onClick: () => {
                  Gb.current = function(bb) {
                    const Lb = null === bb ? "none" : getComputedStyle(bb).transform,
                      Qb = new DOMMatrixReadOnly("none" === Lb ? void 0 : Lb);
                    return {
                      "--settle-y": `${Qb.f.toFixed(2)}px`,
                      "--settle-turn": `${(180*Math.atan2(Qb.b,Qb.a)/Math.PI).toFixed(2)}deg`
                    }
                  }(Xb.current), vQ(), Sb.forge(!(0, jL.d)())
                },
                children: [fb("skyblockGame:forgeButton"), null !== lb && (0, wV.jsxs)("span", {
                  className: YV()("SkyblockForgeCost", {
                    Short: lb.coalShort
                  }),
                  children: [(0, wV.jsx)("span", {
                    className: "SkyblockForgeCoal",
                    children: (0, wV.jsx)(rV.c, {
                      itemName: OQ.c,
                      amount: 0
                    })
                  }), lb.coalCost]
                })]
              })]
            }), (0, wV.jsxs)("div", {
              className: YV()("SkyblockForgeDetails", {
                Named: null === lb || void 0 === lb ? void 0 : lb.named
              }),
              children: [(0, wV.jsx)("p", {
                className: YV()("SkyblockForgeLore", {
                  ArriveText: sb
                }),
                title: null === lb || void 0 === lb ? void 0 : lb.lore,
                children: null === lb || void 0 === lb ? void 0 : lb.lore
              }), (0, wV.jsxs)("dl", {
                className: YV()("SkyblockForgeStats", {
                  ArriveText: sb
                }),
                children: [null === lb && KH.map((bb => (0, wV.jsxs)("div", {
                  className: "SkyblockForgeStat Empty",
                  children: [(0, wV.jsx)("dt", {
                    children: fb(bb)
                  }), (0, wV.jsx)("dd", {
                    children: "\u2013"
                  })]
                }, bb))), null === lb || void 0 === lb ? void 0 : lb.stats.map((bb => (0, wV.jsxs)("div", {
                  className: YV()("SkyblockForgeStat", {
                    Better: bb.better
                  }),
                  children: [(0, wV.jsx)("dt", {
                    children: bb.label
                  }), (0, wV.jsx)("dd", {
                    children: bb.value
                  })]
                }, bb.label)))]
              }), (0, wV.jsx)("ul", {
                className: YV()("SkyblockForgeEffects", {
                  ArriveText: sb
                }),
                children: null === lb || void 0 === lb ? void 0 : lb.effects.map((bb => (0, wV.jsx)("li", {
                  children: bb
                }, bb)))
              })]
            })]
          })]
        })
      })
    }
    var IH = Qb(42323);

    function EH(bb) {
      let {
        itemName: Lb,
        amount: Qb,
        owned: Yb
      } = bb;
      return (0, wV.jsxs)("span", {
        className: YV()("SmugglerPackPrice", {
          Short: Qb > Yb
        }),
        children: [(0, wV.jsx)("span", {
          className: "SmugglerPackPriceIcon",
          children: (0, wV.jsx)(rV.c, {
            itemName: Lb,
            amount: 0
          })
        }), (0, wV.jsx)("span", {
          children: (0, mV.i)(Qb)
        })]
      })
    }

    function OH(bb, Lb) {
      return Lb.justBought ? bb.justBought : Lb.soldOut ? bb.soldOut : bb.buy
    }

    function BH(bb) {
      let {
        keys: Lb,
        deal: Qb,
        pending: Yb,
        boughtCount: Vb,
        onBuy: Hb
      } = bb;
      const {
        t: Sb
      } = (0, AV.F)(), rb = function(bb) {
        return bb.prices.every((bb => {
          let {
            amount: Lb,
            owned: Qb
          } = bb;
          return Lb <= Qb
        }))
      }(Qb);
      return (0, wV.jsxs)("div", {
        className: YV()("SmugglerPackPocket", {
          Bought: Qb.justBought,
          Unaffordable: !rb,
          SoldOut: Qb.soldOut && !Qb.justBought
        }),
        children: [(0, wV.jsx)("span", {
          className: "SmugglerPackBuckle",
          "aria-hidden": "true"
        }), (0, wV.jsxs)("div", {
          className: "SmugglerPackGoods",
          children: [(0, wV.jsx)(rV.c, {
            itemName: Qb.itemName,
            amount: 0,
            enchantmentTier: Qb.enchantmentTier
          }), Qb.amount > 1 && (0, wV.jsx)("span", {
            className: "SmugglerPackAmount",
            children: Sb(Lb.amount, {
              amount: Qb.amount
            })
          })]
        }), (0, wV.jsx)("h3", {
          children: Qb.displayName
        }), (0, wV.jsxs)("div", {
          className: "SmugglerPackDeal",
          children: [(0, wV.jsx)("div", {
            className: "SmugglerPackPrices",
            children: Qb.prices.map((bb => (0, wV.jsx)(EH, {
              ...bb
            }, bb.itemName)))
          }), (0, wV.jsx)(sV.e, {
            className: "SmugglerPackBuy",
            disabled: Qb.soldOut || !rb || Yb,
            onClick: () => {
              Hb(Qb.slot)
            },
            children: Sb(OH(Lb, Qb))
          })]
        })]
      }, Qb.justBought ? Vb : 0)
    }

    function hH(bb) {
      let {
        keys: Lb,
        open: Qb,
        onDismiss: Yb,
        wallet: Vb,
        deals: Hb,
        rotatesAtMs: Sb,
        status: rb,
        pending: fb,
        boughtCount: mb,
        onBuy: Ab,
        panelRef: Fb,
        onKeyDown: wb
      } = bb;
      const {
        t: Xb
      } = (0, AV.F)(), Gb = (0, IH.b)(Lb, Sb, Qb);
      return (0, wV.jsx)(NV.d, {
        show: Qb,
        close: Yb,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "SmugglerPackOverlay",
        children: (0, wV.jsxs)("section", {
          className: "SmugglerPackPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "smugglerPackTitle",
          tabIndex: -1,
          ref: Fb,
          onKeyDown: wb,
          children: [(0, wV.jsx)("span", {
            className: "SmugglerPackStrap Left",
            "aria-hidden": "true"
          }), (0, wV.jsx)("span", {
            className: "SmugglerPackStrap Right",
            "aria-hidden": "true"
          }), (0, wV.jsxs)("header", {
            className: "SmugglerPackFlap",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "smugglerPackTitle",
                children: Xb(Lb.title)
              }), (0, wV.jsx)("p", {
                children: Xb(Lb.intro)
              })]
            }), (0, wV.jsxs)("div", {
              className: "SmugglerPackFlapActions",
              children: [(0, wV.jsx)("div", {
                className: "SmugglerPackWallet",
                children: Vb.map((bb => {
                  let {
                    itemName: Lb,
                    amount: Qb
                  } = bb;
                  return (0, wV.jsx)(EH, {
                    itemName: Lb,
                    amount: Qb,
                    owned: Qb
                  }, Lb)
                }))
              }), (0, wV.jsx)(sV.j, {
                onClick: Yb
              })]
            })]
          }), (0, wV.jsx)("div", {
            className: "SmugglerPackPockets",
            children: Hb.map((bb => (0, wV.jsx)(BH, {
              keys: Lb,
              deal: bb,
              pending: fb,
              boughtCount: mb,
              onBuy: Ab
            }, bb.slot)))
          }), (0, wV.jsxs)("footer", {
            className: "SmugglerPackBedroll",
            children: [(0, wV.jsx)("span", {
              className: "SmugglerPackRotates",
              children: Gb
            }), null !== rb && (0, wV.jsx)("span", {
              className: YV()("SmugglerPackStatus", rb.tone),
              children: rb.text
            })]
          })]
        })
      })
    }
    const tH = "Doom Rivet",
      CH = "Doom Crest",
      qH = {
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

    function uH(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(LY, Lb.getSnapshot()),
        Yb = zV();
      return Qb.enabled ? (0, wV.jsx)(hH, {
        keys: qH,
        open: Qb.open,
        onDismiss: Lb.dismiss,
        wallet: [{
          itemName: tH,
          amount: Qb.rivetsOwned
        }, {
          itemName: CH,
          amount: Qb.crestsOwned
        }],
        deals: Qb.deals.map((bb => ({
          ...bb,
          prices: [{
            itemName: tH,
            amount: bb.rivets,
            owned: Qb.rivetsOwned
          }, {
            itemName: CH,
            amount: bb.crests,
            owned: Qb.crestsOwned
          }].filter((bb => {
            let {
              amount: Lb
            } = bb;
            return Lb > 0
          }))
        }))),
        rotatesAtMs: Qb.rotatesAtMs,
        status: Qb.status,
        pending: Qb.pending,
        boughtCount: Qb.boughtCount,
        onBuy: Lb.buy,
        panelRef: Yb,
        onKeyDown: xV
      }) : null
    }

    function cH(bb) {
      let {
        phase: Lb,
        className: Qb
      } = bb;
      return (0, wV.jsx)("span", {
        className: YV()("SkyblockMoon", `Moon-${Lb}`, Qb),
        "aria-hidden": "true"
      })
    }

    function yH(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(VY, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, AV.F)();
      return Qb.enabled ? (0, wV.jsx)(HV.e, {
        placement: "statBars",
        children: (0, wV.jsx)("button", {
          type: "button",
          tabIndex: -1,
          className: YV()("SkyblockPassageChip", Qb.open && "Open"),
          "aria-label": Yb("skyblockGame:passageChipLabel", {
            phase: Qb.phaseName
          }),
          title: Yb("skyblockGame:passageChipLabel", {
            phase: Qb.phaseName
          }),
          onMouseDown: bb => {
            bb.preventDefault()
          },
          onClick: Lb.toggle,
          children: (0, wV.jsx)(cH, {
            phase: Qb.phase
          }, Qb.phase)
        })
      }) : null
    }

    function WH(bb) {
      let {
        fish: Lb
      } = bb;
      return (0, wV.jsxs)("li", {
        className: "SkyblockPassageFish",
        children: [(0, wV.jsx)("span", {
          className: "SkyblockPassageFishIcon",
          children: (0, wV.jsx)(rV.c, {
            itemName: Lb.itemName,
            amount: 0
          })
        }), (0, wV.jsxs)("span", {
          className: "SkyblockPassageFishText",
          children: [(0, wV.jsx)("span", {
            className: "SkyblockPassageFishName",
            children: Lb.displayName
          }), (0, wV.jsx)("span", {
            className: "SkyblockPassageFishWhere",
            children: Lb.where
          })]
        })]
      })
    }

    function DH(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(VY, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, AV.F)(),
        Vb = zV();
      return Qb.enabled ? (0, wV.jsx)(NV.d, {
        show: Qb.open,
        close: Lb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockPassagePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockPassageTitle",
          tabIndex: -1,
          ref: Vb,
          onKeyDown: xV,
          children: [(0, wV.jsxs)("header", {
            className: "SkyblockPassageHeader",
            children: [(0, wV.jsx)(cH, {
              phase: Qb.phase,
              className: "SkyblockPassageHeaderMoon"
            }), (0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockPassageTitle",
                children: Yb("skyblockGame:passageTitle")
              }), (0, wV.jsx)("p", {
                className: "SkyblockPassagePhase",
                children: Qb.phaseName
              })]
            }), (0, wV.jsx)(sV.j, {
              padIgnore: !0,
              onClick: Lb.dismiss
            })]
          }), (0, wV.jsx)("p", {
            className: "SkyblockPassageIntro",
            children: Yb("skyblockGame:passageIntro")
          }), (0, wV.jsxs)("div", {
            className: "SkyblockPassageBody",
            children: [(0, wV.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [(0, wV.jsx)("h3", {
                children: Yb("skyblockGame:passageVisiting")
              }), (0, wV.jsx)("ul", {
                className: "SkyblockPassageList",
                children: Qb.visitors.map((bb => (0, wV.jsx)(WH, {
                  fish: bb
                }, bb.itemName)))
              })]
            }), (0, wV.jsxs)("section", {
              className: "SkyblockPassageColumn",
              children: [null !== Qb.resting && (0, wV.jsxs)(wV.Fragment, {
                children: [(0, wV.jsx)("h3", {
                  children: Yb("skyblockGame:passageResting")
                }), (0, wV.jsx)("ul", {
                  className: "SkyblockPassageList Resting",
                  children: (0, wV.jsx)(WH, {
                    fish: Qb.resting
                  })
                })]
              }), (0, wV.jsxs)("p", {
                className: "SkyblockPassageNext",
                children: [(0, wV.jsx)(cH, {
                  phase: Qb.nextPhase
                }), (0, wV.jsx)("span", {
                  children: Qb.next
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function UH() {
      return (0, wV.jsx)("span", {
        className: "SkyblockLampLightSparkle",
        "aria-hidden": "true",
        children: [0, 1, 2, 3, 4, 5].map((bb => (0, wV.jsx)("i", {
          style: {
            "--sparkle-index": bb
          }
        }, bb)))
      })
    }

    function ZH(bb) {
      var Lb;
      let {
        charm: Qb,
        view: Yb,
        controller: Vb
      } = bb;
      const {
        t: Hb
      } = (0, AV.F)(), Sb = Yb.shop, rb = (null === (Lb = Yb.sparkle) || void 0 === Lb ? void 0 : Lb.id) === Qb.id;
      return (0, wV.jsxs)("li", {
        className: YV()("SkyblockLampLightCharm", Qb.owned && "Owned", Qb.socketed && "Socketed"),
        children: [rb && (0, wV.jsx)(UH, {}, Yb.sparkle.count), (0, wV.jsx)("h4", {
          children: Qb.name
        }), (0, wV.jsx)("p", {
          className: "SkyblockLampLightEffect",
          children: Qb.effect
        }), (0, wV.jsx)("ul", {
          className: "SkyblockLampLightOdds",
          children: Qb.lines.map((bb => (0, wV.jsxs)("li", {
            className: YV()("SkyblockLampLightOddsLine", "better" === bb.tone ? "Better" : "worse" === bb.tone ? "Worse" : "Same"),
            children: [(0, wV.jsx)("span", {
              className: "Before",
              children: bb.before
            }), (0, wV.jsx)("span", {
              className: "Arrow",
              children: "\u2192"
            }), (0, wV.jsx)("span", {
              className: "After",
              children: bb.after
            })]
          }, bb.label)))
        }), (0, wV.jsx)("div", {
          className: "SkyblockLampLightCharmAction",
          children: Qb.owned ? Qb.socketed ? (0, wV.jsxs)(wV.Fragment, {
            children: [(0, wV.jsx)("span", {
              className: "SkyblockLampLightBadge",
              children: Hb("skyblockGame:lampLightSocketed")
            }), (0, wV.jsx)(sV.ab, {
              disabled: !Yb.canCommand,
              ariaLabel: Hb("skyblockGame:lampLightRemoveLabel", {
                charm: Qb.name
              }),
              onClick: () => {
                Vb.socket(null)
              },
              children: Hb("skyblockGame:lampLightRemove")
            })]
          }) : (0, wV.jsx)(sV.e, {
            disabled: !Yb.canCommand || !Sb.heldRod,
            ariaLabel: Hb("skyblockGame:lampLightSocketLabel", {
              charm: Qb.name
            }),
            onClick: () => {
              Vb.socket(Qb.id)
            },
            children: Hb("skyblockGame:lampLightSocket")
          }) : (0, wV.jsx)(sV.e, {
            disabled: !Yb.canCommand || !Qb.affordable,
            ariaLabel: Hb("skyblockGame:lampLightBuyLabel", {
              item: Qb.name,
              cost: Qb.cost
            }),
            onClick: () => {
              Vb.buy(Qb.id)
            },
            children: Qb.cost
          })
        })]
      })
    }

    function nH(bb) {
      var Lb;
      let {
        tint: Qb,
        view: Yb,
        controller: Vb
      } = bb;
      const {
        t: Hb
      } = (0, AV.F)();
      return (0, wV.jsxs)("li", {
        className: YV()("SkyblockLampLightTint", Qb.wearing && "Wearing"),
        style: {
          "--tint-colour": Qb.colour
        },
        children: [(null === (Lb = Yb.sparkle) || void 0 === Lb ? void 0 : Lb.id) === Qb.id && (0, wV.jsx)(UH, {}, Yb.sparkle.count), (0, wV.jsx)("span", {
          className: "SkyblockLampLightSwatch",
          "aria-hidden": "true"
        }), (0, wV.jsx)("span", {
          className: "SkyblockLampLightTintName",
          children: Qb.name
        }), Qb.wearing ? (0, wV.jsx)("span", {
          className: "SkyblockLampLightBadge",
          children: Hb("skyblockGame:lampLightWearing")
        }) : (0, wV.jsx)(sV.e, {
          disabled: !Yb.canCommand || !Qb.owned && !Qb.affordable,
          ariaLabel: Qb.owned ? Hb("skyblockGame:lampLightWearLabel", {
            tint: Qb.name
          }) : Hb("skyblockGame:lampLightBuyLabel", {
            item: Qb.name,
            cost: Qb.cost
          }),
          onClick: () => {
            Qb.owned ? Vb.wearTint(Qb.id) : Vb.buy(Qb.id)
          },
          children: Qb.owned ? Hb("skyblockGame:lampLightWear") : Qb.cost
        })]
      })
    }

    function vH(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(iY, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, AV.F)(),
        Vb = Qb.shop;
      return (0, wV.jsxs)("div", {
        className: "SkyblockLampLightTab",
        children: [(0, wV.jsxs)("div", {
          className: "SkyblockLampLightTop",
          children: [(0, wV.jsx)("span", {
            className: "SkyblockLampLightBalance",
            children: Qb.balance
          }), (0, wV.jsxs)("button", {
            type: "button",
            role: "switch",
            "aria-checked": Qb.releasing,
            className: YV()("SkyblockLampLightSwitch", Qb.releasing && "On"),
            disabled: Qb.releasing ? "ready" !== Qb.status : !Qb.canCommand,
            onClick: () => {
              Lb.setRelease(!Qb.releasing)
            },
            children: [(0, wV.jsx)("span", {
              className: "SkyblockLampLightSwitchTrack",
              "aria-hidden": "true",
              children: (0, wV.jsx)("span", {
                className: "SkyblockLampLightSwitchKnob"
              })
            }), Yb("skyblockGame:lampLightRelease")]
          }), (0, wV.jsx)("span", {
            className: "SkyblockLampLightHint",
            children: Yb("skyblockGame:lampLightReleaseHint")
          })]
        }), null !== Qb.notice && (0, wV.jsx)("p", {
          className: "SkyblockLampLightNotice",
          role: "status",
          children: Qb.notice
        }), null !== Vb && (0, wV.jsxs)(wV.Fragment, {
          children: [(0, wV.jsxs)("div", {
            className: "SkyblockLampLightSectionHead",
            children: [(0, wV.jsx)("h3", {
              children: Yb("skyblockGame:lampLightCharms")
            }), (0, wV.jsx)("span", {
              className: "SkyblockLampLightOddsFor",
              children: Vb.oddsFor
            }), (0, wV.jsx)("div", {
              className: "SkyblockLampLightSituations",
              role: "group",
              children: ["open", "bloom"].map((bb => (0, wV.jsx)("button", {
                type: "button",
                "aria-pressed": Qb.situation === bb,
                className: YV()("SkyblockLampLightSituation", Qb.situation === bb && "Selected"),
                onClick: () => {
                  Lb.setSituation(bb)
                },
                children: Yb("open" === bb ? "skyblockGame:lampLightOpenWater" : "skyblockGame:lampLightInBloom")
              }, bb)))
            })]
          }), !Vb.heldRod && (0, wV.jsx)("p", {
            className: "SkyblockLampLightHoldRod",
            children: Yb("skyblockGame:lampLightHoldRod")
          }), (0, wV.jsx)("ul", {
            className: "SkyblockLampLightCharms",
            children: Vb.charms.map((bb => (0, wV.jsx)(ZH, {
              charm: bb,
              view: Qb,
              controller: Lb
            }, bb.id)))
          }), (0, wV.jsx)("div", {
            className: "SkyblockLampLightSectionHead",
            children: (0, wV.jsx)("h3", {
              children: Yb("skyblockGame:lampLightTints")
            })
          }), (0, wV.jsxs)("ul", {
            className: "SkyblockLampLightTints",
            children: [(0, wV.jsxs)("li", {
              className: YV()("SkyblockLampLightTint", "Islands", Vb.wearingIslandColours && "Wearing"),
              children: [(0, wV.jsx)("span", {
                className: "SkyblockLampLightSwatch",
                "aria-hidden": "true"
              }), (0, wV.jsx)("span", {
                className: "SkyblockLampLightTintName",
                children: Yb("skyblockGame:lampLightIslandColours")
              }), Vb.wearingIslandColours ? (0, wV.jsx)("span", {
                className: "SkyblockLampLightBadge",
                children: Yb("skyblockGame:lampLightWearing")
              }) : (0, wV.jsx)(sV.e, {
                disabled: !Qb.canCommand,
                ariaLabel: Yb("skyblockGame:lampLightWearLabel", {
                  tint: Yb("skyblockGame:lampLightIslandColours")
                }),
                onClick: () => {
                  Lb.wearTint(null)
                },
                children: Yb("skyblockGame:lampLightWear")
              })]
            }), Vb.tints.map((bb => (0, wV.jsx)(nH, {
              tint: bb,
              view: Qb,
              controller: Lb
            }, bb.id)))]
          })]
        })]
      })
    }

    function RH(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(iY, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, AV.F)();
      return Qb.releasing ? (0, wV.jsx)(HV.e, {
        children: (0, wV.jsxs)("button", {
          type: "button",
          className: "SkyblockLampLightPill",
          onClick: () => {
            Lb.setRelease(!1)
          },
          children: [(0, wV.jsx)("span", {
            className: "SkyblockLampLightPillOrb",
            "aria-hidden": "true"
          }), (0, wV.jsxs)("span", {
            className: "SkyblockLampLightPillText SmallTextBold",
            children: [Yb("skyblockGame:lampLightReleasing"), " \xb7 ", Qb.balance]
          }), (0, wV.jsx)("span", {
            className: "SkyblockLampLightPillStop SmallTextBold",
            children: Yb("skyblockGame:lampLightKeepCatches")
          }), null !== Qb.gained && (0, wV.jsx)("span", {
            className: "SkyblockLampLightPillGain SmallTextBold",
            "aria-hidden": "true",
            children: Qb.gained.text
          }, Qb.gained.count)]
        })
      }) : null
    }

    function dH(bb) {
      let {
        island: Lb,
        view: Qb,
        aim: Yb
      } = bb;
      const {
        t: Vb
      } = (0, AV.F)(), Hb = Lb.featuredFish;
      return (0, wV.jsxs)("li", {
        className: YV()("SkyblockKeepersChairIsland", `Island-${Lb.id}`, Lb.favoured && "Aimed", !Lb.relit && "Dark"),
        children: [(0, wV.jsx)("h3", {
          children: Lb.name
        }), Lb.relit && null !== Hb ? (0, wV.jsxs)("div", {
          className: "SkyblockKeepersChairNotice",
          children: [(0, wV.jsx)("span", {
            className: "SkyblockKeepersChairNoticeLabel",
            children: Vb("skyblockGame:keepersChairTideNotice")
          }), (0, wV.jsx)("span", {
            className: "SkyblockKeepersChairFish",
            children: (0, wV.jsx)(rV.c, {
              itemName: Hb.itemName,
              amount: 0
            })
          }), (0, wV.jsx)("span", {
            className: "SkyblockKeepersChairFishName",
            children: Hb.displayName
          })]
        }) : (0, wV.jsx)("div", {
          className: "SkyblockKeepersChairNotice",
          children: (0, wV.jsx)("span", {
            className: "SkyblockKeepersChairDarkLens",
            children: Vb("skyblockGame:keepersChairDark")
          })
        }), Lb.relit && (Lb.favoured ? (0, wV.jsx)("span", {
          className: "SkyblockKeepersChairAimedBadge",
          children: Vb("skyblockGame:keepersChairAimed")
        }) : (0, wV.jsx)(sV.e, {
          className: "SkyblockKeepersChairAim",
          disabled: !Qb.canAim,
          ariaLabel: Vb("skyblockGame:keepersChairAimLabel", {
            island: Lb.name
          }),
          onClick: () => {
            Yb(Lb.id)
          },
          children: Vb("skyblockGame:keepersChairAim")
        }))]
      }, Lb.favoured ? Qb.aimedCount : 0)
    }

    function bS(bb) {
      let {
        controller: Lb,
        lampLight: Qb
      } = bb;
      const Yb = (0, FV.h)(mY, Lb.getSnapshot()),
        Vb = (0, FV.h)(iY, Qb.getSnapshot()),
        [Hb, Sb] = (0, Pb.useState)("lamp"),
        {
          t: rb
        } = (0, AV.F)(),
        fb = zV();
      if (!Yb.enabled) return null;
      const mb = "light" === Hb && Vb.enabled;
      return (0, wV.jsx)(NV.d, {
        show: Yb.open,
        close: Lb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wV.jsxs)("section", {
          className: YV()("SkyblockSkillsPanel", "SkyblockKeepersChairPanel", mb && "OnLampLight"),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockKeepersChairTitle",
          tabIndex: -1,
          ref: fb,
          onKeyDown: xV,
          children: [(0, wV.jsxs)("header", {
            className: "SkyblockKeepersChairHeader",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockKeepersChairTitle",
                children: rb("skyblockGame:keepersChairTitle")
              }), (0, wV.jsx)("p", {
                children: rb(mb ? "skyblockGame:keeperWickLampLightWelcome" : "skyblockGame:keeperWickKeepersChairWelcome")
              })]
            }), (0, wV.jsx)(sV.j, {
              padIgnore: !0,
              ariaLabel: rb("skyblockGame:keepersChairClose"),
              onClick: Lb.dismiss
            })]
          }), Vb.enabled && (0, wV.jsx)("div", {
            className: "SkyblockKeepersChairTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: ["lamp", "light"].map((bb => (0, wV.jsxs)("button", {
              type: "button",
              role: "tab",
              "aria-selected": "light" === bb === mb,
              "data-pad-tab": !0,
              "data-pad-selected": "light" === bb === mb ? "true" : void 0,
              className: YV()("SkyblockKeepersChairTab", "light" === bb === mb && "Selected"),
              onClick: () => {
                Sb(bb)
              },
              children: [rb("lamp" === bb ? "skyblockGame:lampLightChairTab" : "skyblockGame:lampLightTab"), "light" === bb && (0, wV.jsx)("span", {
                className: "SkyblockKeepersChairTabBalance",
                children: Vb.balance
              })]
            }, bb)))
          }), mb ? (0, wV.jsx)(vH, {
            controller: Qb
          }) : (0, wV.jsx)(LS, {
            view: Yb,
            controller: Lb
          })]
        })
      })
    }

    function LS(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, AV.F)();
      return (0, wV.jsxs)(wV.Fragment, {
        children: [(0, wV.jsx)("ul", {
          className: "SkyblockKeepersChairIslands",
          children: Lb.islands.map((bb => (0, wV.jsx)(dH, {
            island: bb,
            view: Lb,
            aim: Qb.aim
          }, bb.id)))
        }), null !== Lb.almanac && (0, wV.jsxs)("div", {
          className: "SkyblockKeepersChairAlmanac",
          children: [(0, wV.jsx)("span", {
            className: "SkyblockKeepersChairAlmanacLabel",
            children: Yb("skyblockGame:passageTitle")
          }), (0, wV.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek",
            children: [(0, wV.jsx)(cH, {
              phase: Lb.almanac.phase
            }), Lb.almanac.phaseName]
          }), (0, wV.jsxs)("span", {
            className: "SkyblockKeepersChairAlmanacWeek Next",
            children: [(0, wV.jsx)(cH, {
              phase: Lb.almanac.nextPhase
            }), Lb.almanac.next]
          })]
        }), (0, wV.jsxs)("footer", {
          className: "SkyblockKeepersChairFooter",
          children: [(0, wV.jsx)("span", {
            className: "SkyblockKeepersChairFavour",
            children: Yb("skyblockGame:keepersChairFavour")
          }), Lb.aimed && (0, wV.jsx)(sV.ab, {
            className: "SkyblockKeepersChairRest",
            disabled: !Lb.canAim,
            onClick: () => {
              Qb.aim(null)
            },
            children: Yb("skyblockGame:keepersChairRest")
          })]
        }), null !== Lb.status && (0, wV.jsx)("p", {
          className: YV()("SkyblockKeepersChairStatus", "refused" === Lb.status.tone ? "Refused" : "Shines"),
          role: "status",
          children: Lb.status.text
        })]
      })
    }

    function QS(bb) {
      let {
        controller: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)(), Yb = (0, FV.h)(FY, Lb.getSnapshot());
      if (!Yb.enabled) return null;
      const Vb = Yb.freshCount > 0 ? Qb("skyblockGame:reachLogOpenNews", {
        count: Yb.freshCount
      }) : Qb("skyblockGame:reachLogOpen");
      return (0, wV.jsx)(HV.e, {
        placement: "statBars",
        children: (0, wV.jsxs)("button", {
          type: "button",
          className: YV()("SkyblockReachLogButton", Yb.freshCount > 0 && "HasNews", Yb.pending && "Pending"),
          "aria-label": Vb,
          title: Vb,
          onClick: Lb.ask,
          children: [Yb.news && (0, wV.jsx)("span", {
            className: "SkyblockReachLogPulse",
            "aria-hidden": "true"
          }, `pulse:${Yb.newsToken}`), (0, wV.jsx)("span", {
            className: YV()("SkyblockReachLogIcon", Yb.news && "Jump"),
            "aria-hidden": "true",
            children: (0, wV.jsx)(rV.c, {
              itemName: XY,
              amount: 0
            })
          }, `icon:${Yb.newsToken}`), Yb.freshCount > 0 && (0, wV.jsx)("span", {
            className: "SkyblockReachLogBadge",
            children: Yb.freshCount
          })]
        })
      })
    }

    function YS(bb) {
      let {
        gift: Lb
      } = bb;
      return (0, wV.jsx)("li", {
        className: YV()("SkyblockRegularsGift", Lb.given && "Given"),
        children: Lb.text
      })
    }

    function VS(bb) {
      let {
        regular: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)();
      return (0, wV.jsxs)("li", {
        className: YV()("SkyblockRegularsCard", Lb.tagged ? "Tagged" : "Untagged", Lb.resting && "Resting"),
        children: [(0, wV.jsxs)("div", {
          className: "SkyblockRegularsCardTop",
          children: [(0, wV.jsx)("span", {
            className: "SkyblockRegularsIcon",
            title: Lb.fishName,
            children: (0, wV.jsx)(rV.c, {
              itemName: Lb.itemName,
              amount: 0
            })
          }), (0, wV.jsxs)("div", {
            className: "SkyblockRegularsNames",
            children: [(0, wV.jsx)("h3", {
              children: Lb.name
            }), (0, wV.jsx)("span", {
              className: "SkyblockRegularsFish",
              children: Lb.fishName
            })]
          })]
        }), (0, wV.jsx)("p", {
          className: "SkyblockRegularsLine",
          children: Lb.line
        }), (0, wV.jsxs)("p", {
          className: "SkyblockRegularsStats",
          children: [(0, wV.jsx)("span", {
            className: "SkyblockRegularsSize",
            children: Lb.size
          }), Lb.tagged && (0, wV.jsx)("span", {
            className: "SkyblockRegularsMeetings",
            children: Lb.resting ? Qb("skyblockGame:regularsResting") : Lb.meetings
          })]
        }), (0, wV.jsx)("p", {
          className: "SkyblockRegularsChance",
          children: Lb.chance
        }), (0, wV.jsx)("ul", {
          className: "SkyblockRegularsGifts",
          children: Lb.gifts.map((bb => (0, wV.jsx)(YS, {
            gift: bb
          }, bb.text)))
        }), Lb.history.length > 0 && (0, wV.jsx)("ul", {
          className: "SkyblockRegularsHistory",
          children: Lb.history.map(((bb, Lb) => (0, wV.jsx)("li", {
            children: bb
          }, Lb)))
        })]
      })
    }

    function HS(bb) {
      let {
        controller: Lb,
        island: Qb
      } = bb;
      const {
        t: Yb
      } = (0, AV.F)(), Vb = (0, FV.h)(OY, Lb.getSnapshot()), Hb = Vb.islands.find((bb => bb.id === Qb));
      if (!Vb.enabled || void 0 === Hb) return null;
      const Sb = Yb("skyblockGame:regularsOpen");
      return (0, wV.jsxs)("button", {
        type: "button",
        className: "SkyblockRegularsStrip",
        "aria-label": Sb,
        title: Sb,
        onClick: () => {
          Lb.openIsland(Qb)
        },
        children: [(0, wV.jsx)("span", {
          className: "SkyblockRegularsStripTitle",
          children: Yb("skyblockGame:regularsTitle")
        }), Hb.regulars.map((bb => (0, wV.jsx)("span", {
          className: YV()("SkyblockRegularsStripIcon", bb.tagged && "Tagged"),
          title: bb.name,
          children: (0, wV.jsx)(rV.c, {
            itemName: bb.itemName,
            amount: 0
          })
        }, bb.id)))]
      })
    }

    function SS(bb) {
      var Lb;
      let {
        controller: Qb
      } = bb;
      const Yb = (0, FV.h)(OY, Qb.getSnapshot()),
        {
          t: Vb
        } = (0, AV.F)(),
        Hb = zV();
      if (!Yb.enabled) return null;
      const Sb = null !== (Lb = Yb.islands.find((bb => bb.id === Yb.selected))) && void 0 !== Lb ? Lb : null;
      return (0, wV.jsx)(NV.d, {
        show: Yb.open,
        close: Qb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel SkyblockRegularsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockRegularsTitle",
          tabIndex: -1,
          ref: Hb,
          onKeyDown: xV,
          children: [(0, wV.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockRegularsTitle",
                children: Vb("skyblockGame:regularsTitle")
              }), (0, wV.jsx)("p", {
                children: Vb("skyblockGame:pimRegularsLedgerWelcome")
              })]
            }), (0, wV.jsx)(sV.j, {
              padIgnore: !0,
              onClick: Qb.dismiss
            })]
          }), (0, wV.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Yb.islands.map((bb => {
              const Lb = bb.id === Yb.selected;
              return (0, wV.jsx)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Lb,
                "data-pad-tab": !0,
                "data-pad-selected": Lb ? "true" : void 0,
                className: YV()("SkyblockReachLogTab", `Island-${bb.id}`, Lb && "Selected", bb.charm.given && "GoldPage"),
                onClick: () => {
                  Qb.selectIsland(bb.id)
                },
                children: (0, wV.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: bb.name
                })
              }, bb.id)
            }))
          }), (0, wV.jsxs)("div", {
            className: YV()("SkyblockRegularsPage", null !== Sb && `Island-${Sb.id}`),
            role: "tabpanel",
            children: [(0, wV.jsx)("p", {
              className: "SkyblockRegularsHow",
              children: Vb("skyblockGame:regularsHow")
            }), null !== Sb && (0, wV.jsx)("ul", {
              className: "SkyblockRegularsGrid",
              children: Sb.regulars.map((bb => (0, wV.jsx)(VS, {
                regular: bb
              }, bb.id)))
            })]
          }), null !== Sb && (0, wV.jsx)("footer", {
            className: "SkyblockRegularsFooter",
            children: (0, wV.jsx)("span", {
              className: YV()("SkyblockRegularsCharm", Sb.charm.given && "Given"),
              children: Sb.charm.text
            })
          })]
        })
      })
    }
    const rS = [{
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
      fS = Array.from({
        length: 6
      }, ((bb, Lb) => ({
        "--x": `${(88*(.618034*Lb%1)).toFixed(1)}%`,
        "--y": `${(10+37*Lb%70).toFixed(1)}%`,
        "--size": 7 + Lb % 3 * 3 + "rem",
        "--drift-x": 3 * (Lb % 3 - 1) + "rem",
        "--drift-y": 2 * (Lb % 2 === 0 ? -1 : 1) + "rem",
        "--duration": 14 + Lb % 4 * 3 + "s",
        "--delay": 2.5 * -Lb + "s"
      }))),
      mS = Array.from({
        length: 14
      }, ((bb, Lb) => ({
        "--left": `${(3+94*((.618034*Lb+.3)%1)).toFixed(1)}%`,
        "--size": 4 + Lb % 4 * 2 + "px",
        "--sway": Lb % 3 * 3 + 3 + "px",
        "--duration": `${(8+7*Lb%6*1.1).toFixed(1)}s`,
        "--delay": `${(-1.73*Lb%12).toFixed(2)}s`
      }))),
      AS = (0, Pb.memo)((function(bb) {
        let {
          island: Lb
        } = bb;
        return (0, wV.jsxs)("div", {
          className: YV()("SkyblockReachLogDepths", null !== Lb && `Island-${Lb}`),
          "aria-hidden": "true",
          children: [rS.map(((bb, Lb) => (0, wV.jsx)("span", {
            className: "SkyblockReachLogShaft",
            style: bb
          }, `shaft${Lb}`))), fS.map(((bb, Lb) => (0, wV.jsx)("span", {
            className: YV()("SkyblockReachLogMote", Lb % 2 === 1 && "Violet"),
            style: bb
          }, `mote${Lb}`))), mS.map(((bb, Lb) => (0, wV.jsx)("span", {
            className: "SkyblockReachLogBubble",
            style: bb
          }, `bubble${Lb}`)))]
        })
      })),
      FS = 100;

    function wS(bb) {
      let {
        view: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)();
      if (null === Lb || 0 === Lb.total) return null;
      const Yb = FS * Lb.aspect,
        Vb = Qb("skyblockGame:hiddenWatersCount", {
          found: Lb.found,
          total: Lb.total
        });
      return (0, wV.jsxs)("div", {
        className: "SkyblockHiddenWatersStrip",
        title: `${Qb("skyblockGame:hiddenWatersTitle")}: ${Vb}`,
        children: [(0, wV.jsxs)("svg", {
          className: "SkyblockHiddenWatersOutline",
          viewBox: `0 0 100 ${Yb}`,
          "aria-hidden": "true",
          children: [Lb.islands.map(((bb, Lb) => (0, wV.jsx)("ellipse", {
            className: "SkyblockHiddenWatersIsland",
            cx: (bb.left + bb.width / 2) * FS,
            cy: (bb.top + bb.height / 2) * Yb,
            rx: bb.width / 2 * FS,
            ry: bb.height / 2 * Yb
          }, Lb))), Lb.pins.map(((bb, Lb) => (0, wV.jsx)("circle", {
            className: "SkyblockHiddenWatersPin",
            cx: bb.left * FS,
            cy: bb.top * Yb,
            r: 13
          }, Lb)))]
        }), (0, wV.jsxs)("span", {
          className: "SkyblockHiddenWatersText",
          children: [(0, wV.jsx)("span", {
            className: "SkyblockHiddenWatersTitle",
            children: Qb("skyblockGame:hiddenWatersTitle")
          }), (0, wV.jsx)("span", {
            className: Lb.found === Lb.total ? "SkyblockHiddenWatersCount AllFound" : "SkyblockHiddenWatersCount",
            children: Vb
          })]
        })]
      })
    }

    function XS(bb) {
      let {
        view: Lb,
        island: Qb
      } = bb;
      const {
        t: Yb
      } = (0, AV.F)(), Vb = null === Lb || void 0 === Lb ? void 0 : Lb.glimpses.get(Qb);
      return void 0 === Vb || 0 === Vb.length ? null : (0, wV.jsxs)("div", {
        className: "SkyblockHiddenWatersGlimpses",
        children: [(0, wV.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesTitle",
          children: Yb("skyblockGame:hiddenWatersGlimpsed")
        }), (0, wV.jsx)("span", {
          className: "SkyblockHiddenWatersGlimpsesRow",
          children: Vb.map((bb => (0, wV.jsx)("span", {
            className: "SkyblockHiddenWatersSilhouette",
            "aria-hidden": "true",
            children: (0, wV.jsx)(rV.c, {
              itemName: bb,
              amount: 0
            })
          }, bb)))
        })]
      })
    }
    const GS = ["Bronze", "Silver", "Gold"],
      TS = [{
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
      kS = TS.slice(0, 2);

    function iS(bb) {
      return bb ? TS : kS
    }

    function aS(bb) {
      let {
        fish: Lb,
        letGoShown: Qb
      } = bb;
      const {
        t: Yb
      } = (0, AV.F)();
      return (0, wV.jsxs)("span", {
        className: "SkyblockReachLogMarks",
        children: [GS.map(((bb, Qb) => {
          const Vb = Qb < Lb.marks;
          return (0, wV.jsx)("span", {
            className: YV()("SkyblockReachLogPip", bb, Vb && "Earned", Vb && Lb.fresh && Qb === Lb.marks - 1 && "Newest"),
            title: Yb(wY[Qb])
          }, bb)
        })), (0, wV.jsx)("span", {
          className: "SkyblockReachLogDivider"
        }), iS(Qb).map(((bb, Qb) => (0, wV.jsx)("span", {
          className: YV()("SkyblockReachLogRibbon", bb.className, !0 === Lb.ribbons[Qb] && "Earned"),
          title: Yb(bb.titleKey)
        }, bb.className)))]
      })
    }

    function lS(bb) {
      let {
        letGoShown: Lb,
        haloShown: Qb
      } = bb;
      const {
        t: Yb
      } = (0, AV.F)();
      return (0, wV.jsxs)("span", {
        className: "SkyblockReachLogLegend",
        children: [(0, wV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Yb("skyblockGame:reachLogMarks"),
          children: [(0, wV.jsx)("span", {
            className: "SkyblockReachLogPip Gold Earned"
          }), Yb("skyblockGame:reachLogLegendMarks")]
        }), iS(Lb).map((bb => (0, wV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Yb(bb.titleKey),
          children: [(0, wV.jsx)("span", {
            className: YV()("SkyblockReachLogRibbon", bb.className, "Earned")
          }), Yb(bb.legendKey)]
        }, bb.className))), (0, wV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Yb("skyblockGame:reachLogGlimmerTitle"),
          children: [(0, wV.jsx)("span", {
            className: "SkyblockReachLogGlimmer"
          }), Yb("skyblockGame:reachLogLegendGlimmer")]
        }), Qb && (0, wV.jsxs)("span", {
          className: "SkyblockReachLogLegendItem",
          title: Yb("skyblockGame:reachLogHaloTitle"),
          children: [(0, wV.jsx)("span", {
            className: "SkyblockReachLogHalo"
          }), Yb("skyblockGame:reachLogLegendHalo")]
        })]
      })
    }

    function NS(bb) {
      let {
        returner: Lb
      } = bb;
      return (0, wV.jsxs)("div", {
        className: YV()("SkyblockReachLogReturner", Lb.back && "Back"),
        children: [(0, wV.jsx)("span", {
          className: "SkyblockReachLogReturnerIcon",
          "aria-hidden": "true",
          children: (0, wV.jsx)(rV.c, {
            itemName: Lb.itemName,
            amount: 0
          })
        }), (0, wV.jsx)("span", {
          className: "SkyblockReachLogReturnerLine",
          children: Lb.line
        })]
      })
    }

    function sS(bb) {
      let {
        fish: Lb,
        letGoShown: Qb
      } = bb;
      const {
        t: Yb
      } = (0, AV.F)();
      return (0, wV.jsxs)("li", {
        className: YV()("SkyblockReachLogCard", Lb.caught ? "Caught" : "Unknown", Lb.marks >= 3 && "GoldCard", Lb.fresh && "Fresh", Lb.visitor && "Visitor"),
        children: [Lb.visitor && (0, wV.jsx)("span", {
          className: "SkyblockReachLogVisitorTag",
          children: Yb("skyblockGame:reachLogVisitor")
        }), Lb.fresh && Array.from({
          length: 4
        }, ((bb, Lb) => (0, wV.jsx)("span", {
          className: "SkyblockReachLogSparkle"
        }, Lb))), (0, wV.jsxs)("span", {
          className: "SkyblockReachLogFishIcon",
          "aria-hidden": "true",
          children: [Lb.halo && (0, wV.jsx)("span", {
            className: "SkyblockReachLogHalo",
            title: Yb("skyblockGame:reachLogHaloTitle")
          }), (0, wV.jsx)(rV.c, {
            itemName: Lb.itemName,
            amount: 0
          }), Lb.glimmer && (0, wV.jsx)("span", {
            className: "SkyblockReachLogGlimmer",
            title: Yb("skyblockGame:reachLogGlimmerTitle")
          })]
        }), (0, wV.jsx)("span", {
          className: "SkyblockReachLogFishName",
          children: Lb.name
        }), (0, wV.jsx)("span", {
          className: "SkyblockReachLogFishChance",
          children: Lb.chance
        }), (0, wV.jsx)("span", {
          className: "SkyblockReachLogFishBest",
          children: Lb.best
        }), (0, wV.jsx)(aS, {
          fish: Lb,
          letGoShown: Qb
        })]
      })
    }

    function xS(bb) {
      let {
        page: Lb,
        letGoShown: Qb,
        hiddenWaters: Yb
      } = bb;
      const {
        t: Vb
      } = (0, AV.F)();
      return Lb.awake ? (0, wV.jsx)("ul", {
        className: "SkyblockReachLogGrid",
        children: Lb.fish.map((bb => (0, wV.jsx)(sS, {
          fish: bb,
          letGoShown: Qb
        }, bb.itemName)))
      }) : (0, wV.jsxs)(wV.Fragment, {
        children: [(0, wV.jsx)("p", {
          className: "SkyblockReachLogAsleep",
          children: Vb("skyblockGame:reachLogAsleep")
        }), (0, wV.jsx)(XS, {
          view: Yb,
          island: Lb.id
        })]
      })
    }

    function zS(bb) {
      var Lb, Qb;
      let {
        controller: Yb,
        regulars: Vb,
        hiddenWaters: Hb
      } = bb;
      const Sb = (0, FV.h)(FY, Yb.getSnapshot()),
        rb = function(bb) {
          return (0, FV.h)(qY, bb.getSnapshot())
        }(Hb),
        fb = (0, FV.h)(OY, Vb.getSnapshot()),
        {
          t: mb
        } = (0, AV.F)(),
        Ab = zV();
      if (!Sb.enabled) return null;
      const Fb = null !== (Lb = Sb.pages.find((bb => bb.id === Sb.selected))) && void 0 !== Lb ? Lb : null;
      return (0, wV.jsx)(NV.d, {
        show: Sb.open,
        close: Yb.dismiss,
        togglePointerLock: !1,
        className: YV()("SkyblockSkillsOverlay", fb.open && "SkyblockReachLogUnderLedger"),
        children: (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockReachLogPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockReachLogTitle",
          tabIndex: -1,
          ref: Ab,
          onKeyDown: xV,
          children: [(0, wV.jsx)(AS, {
            island: null !== (Qb = null === Fb || void 0 === Fb ? void 0 : Fb.id) && void 0 !== Qb ? Qb : null
          }), (0, wV.jsxs)("header", {
            className: "SkyblockReachLogHeader",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockReachLogTitle",
                children: mb("skyblockGame:reachLogTitle")
              }), (0, wV.jsx)("p", {
                children: mb("skyblockGame:keeperWickReachLogWelcome")
              })]
            }), (0, wV.jsx)(wS, {
              view: rb
            }), (0, wV.jsx)(sV.j, {
              padIgnore: !0,
              onClick: Yb.dismiss
            })]
          }), (0, wV.jsx)("nav", {
            className: "SkyblockReachLogTabs",
            role: "tablist",
            "data-pad-tabs": "1",
            children: Sb.pages.map((bb => {
              const Lb = bb.id === Sb.selected,
                Qb = bb.fish.some((bb => bb.fresh));
              return (0, wV.jsxs)("button", {
                type: "button",
                role: "tab",
                "aria-selected": Lb,
                "data-pad-tab": !0,
                "data-pad-selected": Lb ? "true" : void 0,
                className: YV()("SkyblockReachLogTab", `Island-${bb.id}`, Lb && "Selected", !bb.awake && "Asleep", bb.gold && "GoldPage", Qb && "HasNews"),
                onClick: () => {
                  Yb.selectPage(bb.id)
                },
                children: [(0, wV.jsx)("span", {
                  className: "SkyblockReachLogTabName",
                  children: bb.name
                }), bb.awake && (0, wV.jsx)("span", {
                  className: "SkyblockReachLogTabCount",
                  children: mb("skyblockGame:reachLogCaughtCount", {
                    caught: bb.caught,
                    total: bb.total
                  })
                })]
              }, bb.id)
            }))
          }), (0, wV.jsxs)("div", {
            className: YV()("SkyblockReachLogPage", null !== Fb && `Island-${Fb.id}`),
            role: "tabpanel",
            children: [null !== Fb && (0, wV.jsx)(xS, {
              page: Fb,
              letGoShown: Sb.letGoShown,
              hiddenWaters: rb
            }), !0 === (null === Fb || void 0 === Fb ? void 0 : Fb.awake) && null !== Fb.returner && (0, wV.jsx)(NS, {
              returner: Fb.returner
            }), !0 === (null === Fb || void 0 === Fb ? void 0 : Fb.awake) && (0, wV.jsx)(HS, {
              controller: Vb,
              island: Fb.id
            })]
          }), (0, wV.jsx)("footer", {
            className: YV()("SkyblockReachLogFooter", null !== Fb && `Island-${Fb.id}`, !0 === (null === Fb || void 0 === Fb ? void 0 : Fb.gold) && "GoldPage"),
            children: !0 === (null === Fb || void 0 === Fb ? void 0 : Fb.gold) ? (0, wV.jsx)("span", {
              className: "SkyblockReachLogGoldLine",
              children: mb("skyblockGame:keeperWickReachLogPageGold")
            }) : (0, wV.jsxs)(wV.Fragment, {
              children: [(0, wV.jsx)(lS, {
                letGoShown: Sb.letGoShown,
                haloShown: !0 === (null === Fb || void 0 === Fb ? void 0 : Fb.fish.some((bb => bb.halo)))
              }), (0, wV.jsx)("span", {
                className: "SkyblockReachLogReward",
                children: mb("skyblockGame:reachLogPageReward")
              })]
            })
          })]
        })
      })
    }
    var PS = Qb(6861);

    function gS(bb) {
      let {
        conversation: Lb,
        completedLabel: Qb
      } = bb;
      return (0, wV.jsxs)("article", {
        className: "SkyblockDialogueConversation",
        children: [(0, wV.jsxs)("header", {
          children: [(0, wV.jsx)("h3", {
            children: Lb.questName
          }), Lb.completed && (0, wV.jsx)("span", {
            className: "SkyblockDialogueCompleted",
            children: Qb
          })]
        }), Lb.lines.map((bb => (0, wV.jsx)(PS.c, {
          display: bb.display
        }, bb.key)))]
      })
    }

    function JS(bb) {
      let {
        controller: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)(), Yb = (0, FV.h)(cY, Lb.getSnapshot()), Vb = zV();
      if (!Yb.enabled) return null;
      const Hb = !Yb.loading && 0 === Yb.conversations.length;
      return (0, wV.jsx)(NV.d, {
        show: Yb.open,
        close: Lb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockDialoguePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockDialogueTitle",
          tabIndex: -1,
          ref: Vb,
          onKeyDown: xV,
          children: [(0, wV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockDialogueTitle",
                children: Qb("skyblockDialogue:title")
              }), (0, wV.jsx)("p", {
                children: Qb("skyblockDialogue:intro")
              })]
            }), (0, wV.jsx)(sV.j, {
              padIgnore: !0,
              onClick: Lb.dismiss
            })]
          }), (0, wV.jsxs)("div", {
            className: YV()("SkyblockDialogueBody", {
              SingleColumn: null !== Yb.questFocus || 0 === Yb.characters.length
            }),
            children: [null === Yb.questFocus && Yb.characters.length > 0 && (0, wV.jsx)("nav", {
              className: "SkyblockDialogueCharacters",
              children: Yb.characters.map((bb => (0, wV.jsx)(sV.e, {
                className: YV()("SkyblockDialogueCharacter", {
                  Selected: bb.selected
                }),
                onClick: () => {
                  Lb.selectCharacter(bb.id)
                },
                children: (0, wV.jsx)(fV.d, {
                  text: bb.styling
                })
              }, bb.id)))
            }), (0, wV.jsxs)("div", {
              className: "SkyblockDialogueConversations",
              children: [null !== Yb.questFocus && (0, wV.jsx)(sV.e, {
                className: "SkyblockDialogueBack",
                onClick: Lb.showCharacters,
                children: Qb("skyblockDialogue:allCharacters")
              }), Yb.loading && (0, wV.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Qb("skyblockDialogue:loading")
              }), Hb && (0, wV.jsx)("p", {
                className: "SkyblockDialogueEmpty",
                children: Qb(null === Yb.questFocus ? "skyblockDialogue:empty" : "skyblockDialogue:questEmpty")
              }), Yb.conversations.map((bb => (0, wV.jsx)(gS, {
                conversation: bb,
                completedLabel: Yb.completedLabel
              }, bb.questId)))]
            })]
          })]
        })
      })
    }

    function eS(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(ZY, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, AV.F)(),
        Vb = zV();
      return Qb.enabled ? (0, wV.jsx)(NV.d, {
        show: Qb.open,
        close: Lb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockAutographsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockAutographsTitle",
          tabIndex: -1,
          ref: Vb,
          onKeyDown: xV,
          children: [(0, wV.jsxs)("header", {
            className: "SkyblockSkillsHeader",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockAutographsTitle",
                children: Yb("skyblockGame:autographBook")
              }), (0, wV.jsx)("p", {
                children: Yb("skyblockGame:autographBookIntro")
              })]
            }), (0, wV.jsx)(sV.j, {
              padIgnore: !0,
              onClick: Lb.dismiss
            })]
          }), (0, wV.jsxs)("div", {
            className: "SkyblockAutographsBody",
            children: [(0, wV.jsxs)("div", {
              className: "SkyblockAutographTotals",
              children: [(0, wV.jsxs)("div", {
                className: "SkyblockAutographTotal",
                children: [(0, wV.jsx)("strong", {
                  children: Qb.total
                }), (0, wV.jsx)("span", {
                  children: Yb("skyblockGame:autographTotal")
                })]
              }), (0, wV.jsxs)("div", {
                className: "SkyblockAutographTotal Ranked",
                children: [(0, wV.jsx)("strong", {
                  children: Qb.rankTotal
                }), (0, wV.jsx)("span", {
                  children: Yb("skyblockGame:autographRankTotal")
                })]
              })]
            }), 0 === Qb.entries.length ? (0, wV.jsx)("p", {
              className: "SkyblockAutographsEmpty",
              children: Yb("skyblockGame:autographBookEmpty")
            }) : (0, wV.jsx)("ul", {
              className: "SkyblockAutographList",
              children: Qb.entries.map((bb => (0, wV.jsxs)("li", {
                className: YV()("SkyblockAutograph", {
                  Ranked: null !== bb.rank
                }),
                style: null === bb.rank ? void 0 : {
                  color: bb.rank.colour
                },
                children: [null !== bb.rank && (0, wV.jsx)(uV.b, {
                  className: "SkyblockAutographRankIcon",
                  name: bb.rank.icon,
                  kit: (0, uV.f)(bb.rank.icon)
                }), (0, wV.jsxs)("div", {
                  className: "SkyblockAutographText",
                  children: [(0, wV.jsx)("span", {
                    className: "SkyblockAutographName",
                    children: bb.name
                  }), (0, wV.jsxs)("span", {
                    className: "SkyblockAutographDetails",
                    children: [null !== bb.rank && (0, wV.jsx)("span", {
                      className: "SkyblockAutographRank",
                      children: bb.rank.label
                    }), (0, wV.jsx)("span", {
                      className: "SkyblockAutographDate",
                      children: bb.signedOn
                    })]
                  })]
                })]
              }, bb.key)))
            })]
          })]
        })
      }) : null
    }
    const KS = (0, Pb.memo)((function(bb) {
        let {
          controller: Lb
        } = bb;
        return (0, wV.jsxs)("div", {
          className: "SkyblockQuestWaypoint",
          ref: Lb.display.mountWaypoint,
          children: [(0, wV.jsx)("div", {
            className: "SkyblockQuestWaypointMarker"
          }), (0, wV.jsx)("div", {
            className: "SkyblockQuestWaypointTextClip",
            children: (0, wV.jsxs)("div", {
              className: "SkyblockQuestWaypointText",
              children: [(0, wV.jsx)("span", {
                className: "SkyblockQuestWaypointLabel"
              }), (0, wV.jsx)("span", {
                className: "SkyblockQuestWaypointDistance"
              }), (0, wV.jsx)("span", {
                className: "SkyblockQuestWaypointHint",
                hidden: !0
              })]
            })
          })]
        })
      })),
      pS = {
        started: "!",
        quest: "\u2605",
        step: "\u2713",
        skillLevel: "\u25b2",
        landmark: "\u25c6",
        npcNote: "\u2709\ufe0e"
      };

    function MS(bb) {
      return "next" === bb.phase ? "\u2192" : pS[bb.kind]
    }
    const oS = (0, Pb.memo)((function(bb) {
      let {
        controller: Lb,
        display: Qb
      } = bb;
      const Yb = (0, FV.h)(UL, Lb.getNotificationSnapshot()),
        [Vb, Hb] = (0, Pb.useState)(!1);
      return (0, FV.d)("qteStateUpdated", (bb => {
        Hb(bb.isActive)
      })), (0, wV.jsxs)("div", {
        className: "SkyblockQuestNotificationAnchor" + (Vb ? " UnderQte" : ""),
        role: "status",
        "aria-live": "polite",
        "aria-atomic": "true",
        children: [Yb && (0, wV.jsxs)("div", {
          className: `SkyblockQuestNotification ${Yb.kind} ${Yb.phase}`,
          style: {
            "--quest-notification-duration": `${Yb.durationMs}ms`,
            ...Yb.accent && {
              "--quest-notification-accent": Yb.accent
            }
          },
          children: [(0, wV.jsxs)("div", {
            className: "SkyblockQuestNotificationSymbols" + (Yb.iconItem ? " WithIcon" : ""),
            "aria-hidden": "true",
            children: [(0, wV.jsx)("span", {
              className: "SkyblockQuestNotificationMark",
              children: MS(Yb)
            }), Yb.iconItem && (0, wV.jsx)("span", {
              className: "SkyblockQuestNotificationIcon",
              children: (0, wV.jsx)(rV.c, {
                itemName: Yb.iconItem,
                amount: 0
              })
            })]
          }), (0, wV.jsxs)("div", {
            className: "SkyblockQuestNotificationText",
            children: [(0, wV.jsx)("span", {
              className: "SkyblockQuestNotificationTitle",
              children: Yb.title
            }), (0, wV.jsx)("strong", {
              className: "SkyblockQuestNotificationName",
              children: (0, wV.jsx)(EV.e, {
                text: Yb.name
              })
            }), Yb.description && (0, wV.jsx)("span", {
              className: "SkyblockQuestNotificationDescription",
              children: (0, wV.jsx)(EV.e, {
                text: Yb.description
              })
            }), Yb.reward && (0, wV.jsx)("span", {
              className: "SkyblockQuestNotificationReward",
              children: (0, wV.jsx)(EV.e, {
                text: Yb.reward
              })
            })]
          })]
        }, Yb.token), (null === Yb || void 0 === Yb ? void 0 : Yb.waypointNameKey) && (0, wV.jsx)("div", {
          className: "SkyblockQuestNotificationWaypointOrigin",
          "data-waypoint-name-key": Yb.waypointNameKey,
          "data-notification-token": Yb.token,
          ref: Qb.mountWaypointOrigin,
          "aria-hidden": "true"
        }, `waypoint-${Yb.token}`)]
      })
    }));

    function jS(bb) {
      const Lb = parseInt(bb.replace("#", ""), 16);
      return `${Lb>>16&255}, ${Lb>>8&255}, ${255&Lb}`
    }
    const IS = (0, Pb.memo)((function(bb) {
      let {
        controller: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)(), Yb = (0, FV.h)(NQ, Lb.getSnapshot());
      if (!Yb) return null;
      const Vb = "arrival" === Yb.phase;
      return (0, wV.jsxs)("div", {
        className: YV()("SkyblockPortalTransit", {
          Departure: !Vb,
          Arrival: Vb
        }),
        style: {
          "--portal-rgb": jS(Yb.colour),
          "--portal-duration": `${Yb.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, wV.jsx)("div", {
          className: "SkyblockPortalTransitVeil",
          "aria-hidden": "true"
        }), (0, wV.jsx)("div", {
          className: "SkyblockPortalTransitRim",
          "aria-hidden": "true",
          onAnimationEnd: () => {
            Lb.finishArrival(Yb.token)
          }
        }), (0, wV.jsxs)("div", {
          className: "SkyblockPortalTransitTitle",
          children: [(0, wV.jsx)("div", {
            className: "SkyblockPortalTransitBand",
            "aria-hidden": "true"
          }), !Vb && (0, wV.jsx)("span", {
            className: "SkyblockPortalTransitEyebrow",
            children: Qb("skyblockGame:portalTransitHeading")
          }), (0, wV.jsx)("strong", {
            className: "SkyblockPortalTransitZone",
            children: Qb(Yb.zoneNameKey)
          })]
        })]
      }, Yb.token)
    }));

    function ES() {
      const bb = document.querySelector(".SkyblockHudCoins"),
        Lb = null === bb || void 0 === bb ? void 0 : bb.getBoundingClientRect();
      return Lb && Lb.width > 0 ? {
        x: Lb.left + Math.min(Lb.width, 24) / 2,
        y: Lb.top + Lb.height / 2
      } : {
        x: window.innerWidth - 48,
        y: 48
      }
    }

    function OS(bb) {
      return {
        x: bb.left + bb.width / 2,
        y: bb.top + bb.height / 2
      }
    }

    function BS() {
      var bb;
      const Lb = null === (bb = document.querySelector(".HotBar")) || void 0 === bb ? void 0 : bb.getBoundingClientRect();
      return Lb && Lb.width > 0 ? OS(Lb) : {
        x: window.innerWidth / 2,
        y: window.innerHeight - 40
      }
    }

    function hS(bb) {
      let {
        items: Lb,
        origins: Qb,
        target: Yb
      } = bb;
      return (0, wV.jsx)("div", {
        className: "SkyblockDailyRewardFlyingItems",
        children: Lb.map(((bb, Lb) => {
          const Vb = Qb[Lb];
          return (0, wV.jsx)("span", {
            className: "SkyblockDailyRewardFlyingItem",
            style: {
              left: `${Vb.x}px`,
              top: `${Vb.y}px`,
              "--item-dx": Yb.x - Vb.x + "px",
              "--item-dy": Yb.y - Vb.y + "px",
              "--item-delay": 2e3 + 160 * Lb + "ms",
              "--item-flight": "700ms"
            },
            children: (0, wV.jsx)(rV.c, {
              itemName: bb.dailyRewardItemName,
              amount: 0
            })
          }, bb.dailyRewardItemName)
        }))
      })
    }

    function tS(bb, Lb) {
      const Qb = -Math.PI / 2 + 1.25 * (bb / (Lb - 1) * 2 - 1),
        Yb = 70 + bb % 3 * 22;
      return {
        x: Math.cos(Qb) * Yb,
        y: Math.sin(Qb) * Yb * .7
      }
    }

    function CS(bb) {
      let {
        origin: Lb,
        target: Qb,
        count: Yb
      } = bb;
      const Vb = [];
      for (let Hb = 0; Hb < Yb; Hb++) {
        const bb = tS(Hb, Yb);
        Vb.push((0, wV.jsx)("span", {
          className: "SkyblockDailyRewardCoin",
          style: {
            left: `${Lb.x}px`,
            top: `${Lb.y}px`,
            "--coin-bx": `${bb.x}px`,
            "--coin-by": `${bb.y}px`,
            "--coin-dx": Qb.x - Lb.x + "px",
            "--coin-dy": Qb.y - Lb.y + "px",
            "--coin-delay": `${JQ(Hb,Yb)}ms`,
            "--coin-flight": "650ms"
          },
          children: (0, wV.jsx)(rV.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }, Hb))
      }
      return (0, wV.jsx)("div", {
        className: "SkyblockDailyRewardCoins",
        children: Vb
      })
    }

    function qS(bb) {
      let {
        day: Lb
      } = bb;
      const Qb = gb[Lb - 1];
      return (0, wV.jsxs)(wV.Fragment, {
        children: [(0, wV.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, wV.jsx)(rV.c, {
            itemName: "Gold Coin",
            amount: 0
          }), (0, mV.i)(Qb.dailyRewardCoins)]
        }), Qb.dailyRewardItems.map((bb => (0, wV.jsxs)("span", {
          className: "SkyblockDailyRewardFooterReward",
          children: [(0, wV.jsx)(rV.c, {
            itemName: bb.dailyRewardItemName,
            amount: 0
          }), "\xd7", bb.dailyRewardItemAmount]
        }, bb.dailyRewardItemName)))]
      })
    }

    function uS(bb) {
      let {
        day: Lb
      } = bb;
      const Qb = eb(Lb);
      return (0, wV.jsx)("ol", {
        className: "SkyblockDailyRewardStrip",
        children: gb.map(((bb, Yb) => {
          const Vb = Yb + 1;
          return (0, wV.jsxs)("li", {
            className: YV()("SkyblockDailyRewardTile", {
              Claimed: Vb < Lb && Vb !== Qb,
              Today: Vb === Lb,
              Tomorrow: Vb === Qb,
              Jackpot: Vb === Jb
            }),
            children: [(0, wV.jsx)("span", {
              className: "SkyblockDailyRewardTileDay",
              children: Vb
            }), (0, wV.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward SkyblockDailyRewardTileCoins",
              children: [(0, wV.jsx)(rV.c, {
                itemName: "Gold Coin",
                amount: 0
              }), (0, mV.i)(bb.dailyRewardCoins)]
            }), bb.dailyRewardItems.map((bb => (0, wV.jsxs)("span", {
              className: "SkyblockDailyRewardTileReward",
              children: [(0, wV.jsx)(rV.c, {
                itemName: bb.dailyRewardItemName,
                amount: 0
              }), "\xd7", bb.dailyRewardItemAmount]
            }, bb.dailyRewardItemName)))]
          }, Vb)
        }))
      })
    }

    function cS(bb) {
      let {
        view: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)(), Yb = (0, Pb.useRef)(null), Vb = (0, Pb.useRef)(null), [Hb, Sb] = (0, Pb.useState)(null);
      (0, Pb.useLayoutEffect)((() => {
        var bb;
        const Lb = null === (bb = Yb.current) || void 0 === bb ? void 0 : bb.getBoundingClientRect();
        if (Lb) {
          var Qb, Hb;
          const bb = Array.from(null !== (Qb = null === (Hb = Vb.current) || void 0 === Hb ? void 0 : Hb.children) && void 0 !== Qb ? Qb : [], (bb => OS(bb.getBoundingClientRect())));
          Sb({
            origin: OS(Lb),
            target: ES(),
            itemOrigins: bb,
            itemTarget: BS()
          })
        }
      }), []);
      const rb = eb(Lb.day),
        fb = function(bb, Lb) {
          const [Qb, Yb] = (0, Pb.useState)((() => (0, jL.d)() ? bb : 0));
          return (0, Pb.useEffect)((() => {
            if ((0, jL.d)()) return;
            const Qb = performance.now();
            let Vb = 0;
            const Hb = Sb => {
              const rb = Math.min(Math.max((Sb - Qb) / Lb, 0), 1);
              Yb(Math.round(bb * (1 - (1 - rb) ** 3))), rb < 1 && (Vb = requestAnimationFrame(Hb))
            };
            return Vb = requestAnimationFrame(Hb), () => {
              cancelAnimationFrame(Vb)
            }
          }), [bb, Lb]), Qb
        }(Lb.coins, 450);
      return (0, wV.jsxs)("div", {
        className: YV()("SkyblockDailyReward", {
          Jackpot: Lb.day === Jb
        }),
        style: {
          "--daily-duration": `${Lb.durationMs}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, wV.jsx)("div", {
          className: "SkyblockDailyRewardGlow",
          "aria-hidden": "true"
        }), (0, wV.jsxs)("div", {
          className: "SkyblockDailyRewardCard",
          children: [(0, wV.jsxs)("div", {
            className: "SkyblockDailyRewardHeading",
            children: [(0, wV.jsx)("span", {
              className: "SkyblockDailyRewardTitle",
              children: Qb("skyblockGame:dailyRewardTitle")
            }), (0, wV.jsx)("span", {
              className: "SkyblockDailyRewardDay",
              children: Qb("skyblockGame:dailyRewardDay", {
                day: String(Lb.day)
              })
            })]
          }), (0, wV.jsxs)("div", {
            className: "SkyblockDailyRewardAmount",
            ref: Yb,
            children: [(0, wV.jsx)(rV.c, {
              itemName: "Gold Coin",
              amount: 0
            }), (0, wV.jsxs)("span", {
              children: ["+", (0, mV.i)(fb)]
            })]
          }), Lb.items.length > 0 && (0, wV.jsx)("div", {
            className: "SkyblockDailyRewardItems",
            ref: Vb,
            children: Lb.items.map((bb => (0, wV.jsxs)("span", {
              className: "SkyblockDailyRewardItem",
              children: [(0, wV.jsx)(rV.c, {
                itemName: bb.dailyRewardItemName,
                amount: 0
              }), "\xd7", bb.dailyRewardItemAmount]
            }, bb.dailyRewardItemName)))
          }), (0, wV.jsx)(uS, {
            day: Lb.day
          }), (0, wV.jsxs)("div", {
            className: "SkyblockDailyRewardFooter",
            children: [Qb("skyblockGame:dailyRewardComeBack"), (0, wV.jsx)(qS, {
              day: rb
            })]
          })]
        }), null !== Hb && (0, wV.jsx)(CS, {
          origin: Hb.origin,
          target: Hb.target,
          count: Lb.flyingCoins
        }), null !== Hb && Hb.itemOrigins.length === Lb.items.length && (0, wV.jsx)(hS, {
          items: Lb.items,
          origins: Hb.itemOrigins,
          target: Hb.itemTarget
        })]
      })
    }
    const yS = (0, Pb.memo)((function(bb) {
        let {
          controller: Lb
        } = bb;
        const Qb = (0, FV.h)(zQ, Lb.getSnapshot());
        return Qb ? (0, wV.jsx)(cS, {
          view: Qb
        }, Qb.token) : null
      })),
      WS = "Gold Coin";

    function DS(bb) {
      return 650 + 220 * bb
    }

    function US(bb) {
      return {
        "--letter-delay": `${DS(bb)}ms`,
        "--letter-land": `${DS(bb)+300}ms`
      }
    }

    function ZS(bb) {
      let {
        letterCount: Lb
      } = bb;
      return (0, wV.jsxs)("div", {
        className: "SkyblockMailboxArt",
        "aria-hidden": "true",
        children: [(0, wV.jsx)("img", {
          className: "SkyblockMailboxFrame",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, wV.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
          alt: ""
        }), (0, wV.jsx)("img", {
          className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
          alt: ""
        }), Array.from({
          length: Lb
        }, ((bb, Lb) => (0, wV.jsx)("img", {
          className: "SkyblockMailboxFlyingLetter",
          style: US(Lb),
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoCX4jwOjgP//fx1AwZ+y/f/fcNTHUPz/w+NDKBikaJ6WEnaFa7qCwBhZA0ETcSkEKybGM9QDAOtbYxX7UuH5AAAAAElFTkSuQmCC",
          alt: ""
        }, Lb)))]
      })
    }

    function nS(bb) {
      var Lb, Qb, Yb;
      let {
        letter: Vb,
        index: Hb
      } = bb;
      const {
        t: Sb
      } = (0, AV.F)(), rb = null !== (Lb = null === (Qb = Vb.items[0]) || void 0 === Qb ? void 0 : Qb.itemName) && void 0 !== Lb ? Lb : WS;
      return (0, wV.jsxs)("li", {
        className: "SkyblockMailboxLetter",
        style: US(Hb),
        children: [(0, wV.jsx)("div", {
          className: "SkyblockMailboxStamp",
          "aria-hidden": "true",
          children: (0, wV.jsx)(rV.c, {
            itemName: rb,
            amount: 0
          })
        }), (0, wV.jsx)("div", {
          className: "SkyblockMailboxReason",
          children: Sb(Vb.reasonKey, null !== (Yb = Vb.reasonParams) && void 0 !== Yb ? Yb : void 0)
        }), (0, wV.jsxs)("div", {
          className: "SkyblockMailboxContents",
          children: [Vb.coins > 0 && (0, wV.jsxs)("span", {
            className: "SkyblockMailboxGift SkyblockMailboxCoins",
            children: [(0, wV.jsx)(rV.c, {
              itemName: WS,
              amount: 0
            }), "+", (0, mV.i)(Vb.coins)]
          }), Vb.items.map(((bb, Lb) => (0, wV.jsxs)("span", {
            className: "SkyblockMailboxGift",
            children: [(0, wV.jsx)(rV.c, {
              itemName: bb.itemName,
              amount: 0
            }), bb.label, " \xd7", bb.amount]
          }, Lb)))]
        })]
      })
    }

    function vS(bb) {
      let {
        view: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)();
      return (0, wV.jsx)("div", {
        className: "SkyblockMailbox",
        style: {
          "--mail-duration": `${Lb.durationMs}ms`,
          "--flag-up": "300ms",
          "--door-open": "500ms",
          "--more-land": `${DS(Lb.letters.length)+300}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: (0, wV.jsxs)("div", {
          className: "SkyblockMailboxCard",
          children: [(0, wV.jsxs)("div", {
            className: "SkyblockMailboxHeading",
            children: [(0, wV.jsx)(ZS, {
              letterCount: Lb.letters.length
            }), (0, wV.jsx)("span", {
              className: "SkyblockMailboxTitle",
              children: Qb("skyblockGame:mailboxTitle")
            })]
          }), (0, wV.jsx)("ol", {
            className: "SkyblockMailboxLetters",
            children: Lb.letters.map(((bb, Lb) => (0, wV.jsx)(nS, {
              letter: bb,
              index: Lb
            }, Lb)))
          }), Lb.more > 0 && (0, wV.jsx)("div", {
            className: "SkyblockMailboxMore",
            children: Qb("skyblockGame:mailboxMore", {
              count: String(Lb.more)
            })
          })]
        })
      })
    }
    const RS = (0, Pb.memo)((function(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(KQ, Lb.getSnapshot());
      return Qb ? (0, wV.jsx)(vS, {
        view: Qb
      }, Qb.token) : null
    }));

    function dS(bb) {
      let {
        controller: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)(), Yb = (0, FV.h)(lY, Lb.getSnapshot());
      if (null === Yb) return null;
      const Vb = Yb.fullSet ? "empty" === Yb.fuelState ? {
        text: Qb("skyblockGame:magmawardHudNoFuel"),
        tone: "empty"
      } : null : {
        text: Qb("skyblockGame:magmawardHudFullSet", {
          worn: String(Yb.wornCount)
        }),
        tone: "partial"
      };
      return (0, wV.jsx)(HV.e, {
        placement: "statBars",
        children: (0, wV.jsxs)("div", {
          className: YV()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${Yb.fuelState}`, {
            "SkyblockMagmawardHud-partial": !Yb.fullSet,
            "SkyblockMagmawardHud-armed": Yb.fullSet && "empty" !== Yb.fuelState
          }),
          children: [null !== Yb.flare && (0, wV.jsx)("div", {
            className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${Yb.flare}`
          }, `flare:${Yb.flareToken}`), (0, wV.jsx)("div", {
            className: YV()("SkyblockMagmawardPieces", {
              SkyblockMagmawardPiecesComplete: Yb.setLit
            }),
            children: Yb.pieces.map(((bb, Lb) => (0, wV.jsx)("div", {
              className: YV()("SkyblockMagmawardPiece", {
                SkyblockMagmawardPieceWorn: bb.worn,
                SkyblockMagmawardPieceJustWorn: bb.justWorn
              }),
              children: (0, wV.jsx)(rV.c, {
                itemName: bb.itemName,
                amount: 0
              })
            }, `${Lb}:${bb.wornToken}`)))
          }, `pieces:${Yb.setLitToken}`), (0, wV.jsxs)("div", {
            className: "SkyblockMagmawardFuel",
            children: [(0, wV.jsx)("div", {
              className: "SkyblockMagmawardLowGlow"
            }), (0, wV.jsxs)("div", {
              className: YV()("SkyblockMagmawardFuelCounter", Yb.pulse && `SkyblockMagmawardFuelCounter-${Yb.pulse}`),
              children: [(0, wV.jsx)("div", {
                className: "SkyblockMagmawardFuelIcon",
                children: (0, wV.jsx)(rV.c, {
                  itemName: "Magmaward Fuel",
                  amount: 0
                })
              }), (0, wV.jsx)("span", {
                className: "SkyblockMagmawardFuelCount SmallTextBold",
                children: Yb.fuel
              })]
            }, `counter:${Yb.pulseToken}`), "burn" === Yb.pulse && (0, wV.jsx)("span", {
              className: "SkyblockMagmawardEmber SmallTextBold",
              children: "-1"
            }, `ember:${Yb.pulseToken}`)]
          }), Vb && (0, wV.jsx)("div", {
            className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${Vb.tone} SmallTextBold`,
            children: Vb.text
          })]
        })
      })
    }

    function br(bb) {
      let {
        controller: Lb
      } = bb;
      const {
        t: Qb,
        selectedLanguage: Yb
      } = (0, AV.F)(), Vb = (0, FV.h)(sY, Lb.getSnapshot());
      return null === Vb ? null : (0, wV.jsx)(HV.e, {
        placement: "statBars",
        children: (0, wV.jsxs)("div", {
          className: YV()("SkyblockGlowtideChip", {
            SkyblockGlowtideChipInRange: Vb.inRange
          }),
          style: {
            "--glowtide-colour": Vb.colour
          },
          "aria-label": Qb("skyblockGame:glowtideChipLabel"),
          children: [(0, wV.jsx)("div", {
            className: "SkyblockGlowtideChipOrb"
          }), Vb.inRange ? (0, wV.jsx)("span", {
            className: "SkyblockGlowtideChipCall SmallTextBold",
            children: Qb("skyblockGame:glowtideChipInRange")
          }, `call:${Vb.inRangeToken}`) : (0, wV.jsxs)(wV.Fragment, {
            children: [(0, wV.jsx)("div", {
              ref: Lb.mountArrow,
              className: "SkyblockGlowtideChipArrow"
            }), (0, wV.jsx)("span", {
              className: "SkyblockGlowtideChipDistance SmallTextBold",
              children: Qb("skyblockGame:waypointDistance", {
                distance: sb(Vb.distance, Yb.code)
              })
            })]
          })]
        })
      })
    }

    function Lr(bb) {
      let {
        controller: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)(), Yb = (0, FV.h)(zY, Lb.getSnapshot());
      return null === Yb ? null : (0, wV.jsx)(HV.e, {
        placement: "statBars",
        children: (0, wV.jsxs)("div", {
          className: YV()("SkyblockGlowMeter", {
            SkyblockGlowMeterFull: Yb.full
          }),
          "aria-label": Qb("skyblockGame:glowMeterLabel", {
            fill: String(Yb.fill),
            capacity: String(Yb.capacity)
          }),
          children: [Yb.burst && (0, wV.jsx)("div", {
            className: "SkyblockGlowMeterBurst"
          }, `burst:${Yb.burstToken}`), (0, wV.jsxs)("div", {
            className: "SkyblockGlowMeterVial",
            children: [(0, wV.jsx)("div", {
              className: "SkyblockGlowMeterLiquid",
              style: {
                transform: `scaleX(${Yb.ratio})`
              }
            }), Yb.gained && (0, wV.jsx)("div", {
              className: "SkyblockGlowMeterGlint"
            }, `gain:${Yb.gainToken}`), Yb.full && Array.from({
              length: 5
            }, ((bb, Lb) => (0, wV.jsx)("span", {
              className: "SkyblockGlowMeterSparkle"
            }, Lb)))]
          }), Yb.full && Yb.rares.map((bb => (0, wV.jsx)("div", {
            className: "SkyblockGlowMeterRare",
            children: (0, wV.jsx)(rV.c, {
              itemName: bb,
              amount: 0
            })
          }, bb))), Yb.ready && (0, wV.jsx)("div", {
            className: "SkyblockGlowMeterReady SmallTextBold",
            children: (0, wV.jsx)("span", {
              children: Qb("skyblockGame:glowMeterReady")
            })
          }, `ready:${Yb.fullToken}`)]
        })
      })
    }

    function Qr(bb) {
      let {
        controller: Lb
      } = bb;
      const {
        t: Qb
      } = (0, AV.F)(), Yb = (0, FV.h)(gY, Lb.getSnapshot());
      if (null === Yb) return null;
      const Vb = "waiting" === Yb.phase,
        Hb = {
          animationDuration: `${Yb.waitMs}ms`,
          animationDelay: -Yb.elapsedMs + "ms"
        },
        Sb = Vb ? void 0 : {
          animationDuration: `${Yb.waitMs}ms`
        };
      return (0, wV.jsxs)("div", {
        className: Vb ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
        children: [Vb && (0, wV.jsxs)("div", {
          className: "SkyblockHushWaitRing",
          children: [Array.from({
            length: 3
          }, ((bb, Lb) => (0, wV.jsx)("span", {
            className: "SkyblockHushWaitRipple"
          }, Lb))), (0, wV.jsx)("span", {
            className: "SkyblockHushWaitClosing",
            style: Hb
          }), (0, wV.jsxs)("svg", {
            className: "SkyblockHushWaitProgress",
            viewBox: "0 0 100 100",
            children: [(0, wV.jsx)("circle", {
              className: "SkyblockHushWaitTrack",
              cx: "50",
              cy: "50",
              r: 46
            }), (0, wV.jsx)("circle", {
              className: "SkyblockHushWaitArc",
              cx: "50",
              cy: "50",
              r: 46,
              pathLength: 100,
              style: Hb
            })]
          }), (0, wV.jsx)("span", {
            className: "SkyblockHushWaitMoon"
          })]
        }), (0, wV.jsx)("div", {
          className: "SkyblockHushWaitLine SmallTextBold",
          style: Sb,
          children: Qb(Yb.line)
        }, Yb.lineIndex)]
      }, Yb.token)
    }

    function Yr(bb) {
      let {
        chart: Lb,
        showHere: Qb,
        className: Yb
      } = bb;
      return (0, wV.jsx)("div", {
        className: YV()("SkyblockTideChartGrid", Yb, null !== Lb.pictureName && "Complete"),
        "aria-hidden": "true",
        children: Lb.cells.map(((bb, Yb) => {
          const Vb = 0 !== (Lb.pulseCells & 1 << Yb),
            Hb = Lb.castCell === Yb;
          return (0, wV.jsx)("span", {
            className: YV()("SkyblockTideChartCell", `Cell-${bb}`, Vb && "Pulse", Hb && "Cast", Qb && Lb.hereCell === Yb && "Here")
          }, `${Yb}:${Vb?`p${Lb.pulseToken}`:""}:${Hb?`c${Lb.castToken}`:""}`)
        }))
      })
    }

    function Vr(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(eY, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, AV.F)(),
        Vb = Qb.chip;
      if (!Qb.enabled || null === Vb) return null;
      const Hb = Yb("skyblockGame:tideChartsChipLabel", {
        island: Vb.islandName,
        lit: String(Vb.lit),
        ink: String(Vb.ink)
      });
      return (0, wV.jsx)(HV.e, {
        placement: "statBars",
        children: (0, wV.jsxs)("button", {
          type: "button",
          tabIndex: -1,
          className: YV()("SkyblockTideChartsChip", Qb.open && "Open", null !== Vb.pictureName && "Complete"),
          "aria-label": Hb,
          title: Hb,
          onMouseDown: bb => {
            bb.preventDefault()
          },
          onClick: Lb.toggle,
          children: [(0, wV.jsx)(Yr, {
            chart: Vb,
            showHere: !1,
            className: "Mini"
          }), (0, wV.jsxs)("span", {
            className: "SkyblockTideChartsChipCount SmallTextBold",
            children: [Vb.lit, "/", Vb.ink]
          })]
        })
      })
    }

    function Hr(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, FV.h)(eY, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, AV.F)(),
        Vb = zV(),
        Hb = Qb.card;
      return Qb.enabled && null !== Hb ? (0, wV.jsx)(NV.d, {
        show: Qb.open,
        close: Lb.dismiss,
        togglePointerLock: !1,
        className: "SkyblockSkillsOverlay",
        children: (0, wV.jsxs)("section", {
          className: "SkyblockSkillsPanel SkyblockTideChartsPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "skyblockTideChartsTitle",
          tabIndex: -1,
          ref: Vb,
          onKeyDown: xV,
          children: [(0, wV.jsxs)("header", {
            className: "SkyblockTideChartsHeader",
            children: [(0, wV.jsxs)("div", {
              children: [(0, wV.jsx)("h2", {
                id: "skyblockTideChartsTitle",
                children: Yb("skyblockGame:tideChartsTitle")
              }), (0, wV.jsx)("p", {
                className: "SkyblockTideChartsIntro",
                children: Yb("skyblockGame:tideChartsIntro")
              })]
            }), (0, wV.jsx)(sV.j, {
              padIgnore: !0,
              ariaLabel: Yb("skyblockGame:tideChartsClose"),
              onClick: Lb.dismiss
            })]
          }), Qb.tabs.length > 1 && (0, wV.jsx)("div", {
            className: "SkyblockTideChartsTabs",
            role: "group",
            "aria-label": Yb("skyblockGame:tideChartsIslands"),
            children: Qb.tabs.map((bb => (0, wV.jsx)("button", {
              type: "button",
              className: YV()("SkyblockTideChartsTab", bb.selected && "Selected"),
              "aria-pressed": bb.selected,
              onClick: () => {
                Lb.wX(bb.island)
              },
              children: bb.name
            }, bb.island)))
          }), (0, wV.jsxs)("div", {
            className: "SkyblockTideChartsBody",
            children: [(0, wV.jsx)("div", {
              className: "SkyblockTideChartsMap",
              role: "img",
              "aria-label": Hb.gridLabel,
              children: (0, wV.jsx)(Yr, {
                chart: Hb,
                showHere: !0,
                className: "Large"
              })
            }), (0, wV.jsxs)("div", {
              className: "SkyblockTideChartsInfo",
              children: [(0, wV.jsx)("h3", {
                children: Hb.islandName
              }), (0, wV.jsx)("p", {
                className: "SkyblockTideChartsLit",
                children: Hb.litText
              }), null === Hb.pictureName ? (0, wV.jsx)("p", {
                className: "SkyblockTideChartsPicture",
                children: Yb("skyblockGame:tideChartsPictureHidden")
              }) : (0, wV.jsx)("p", {
                className: "SkyblockTideChartsPicture Revealed",
                children: Yb("skyblockGame:tideChartsPictureRevealed", {
                  picture: Hb.pictureName
                })
              }, Hb.pictureName), (0, wV.jsxs)("ul", {
                className: "SkyblockTideChartsLegend",
                "aria-hidden": "true",
                children: [(0, wV.jsxs)("li", {
                  children: [(0, wV.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-lit"
                  }), Yb("skyblockGame:tideChartsLegendLit")]
                }), (0, wV.jsxs)("li", {
                  children: [(0, wV.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-clear"
                  }), Yb("skyblockGame:tideChartsLegendClear")]
                }), null !== Hb.hereCell && (0, wV.jsxs)("li", {
                  children: [(0, wV.jsx)("span", {
                    className: "SkyblockTideChartCell Cell-water Here"
                  }), Yb("skyblockGame:tideChartsLegendHere")]
                })]
              }), (0, wV.jsxs)("p", {
                className: "SkyblockTideChartsFooter",
                children: [(0, wV.jsx)("span", {
                  children: Qb.turnsText
                }), (0, wV.jsx)("span", {
                  children: Qb.bookText
                })]
              })]
            })]
          })]
        })
      }) : null
    }

    function Sr(bb) {
      var Lb;
      let {
        controller: Qb
      } = bb;
      const {
        selectedLanguage: Yb
      } = (0, AV.F)(), Vb = Yb.code;
      (0, Pb.useEffect)((() => {
        Qb.setTranslator(((bb, Lb) => (0, AV.A)(Vb, bb, Lb)), Vb, ((bb, Lb) => (0, AV.w)(Vb, bb, Lb)))
      }), [Qb, Vb]);
      const Hb = (0, FV.h)(Ab, Qb.map.getSnapshot()),
        {
          openInGameMenuName: Sb
        } = (0, VV.m)(["openInGameMenuName"]);
      return (0, wV.jsxs)(wV.Fragment, {
        children: [(0, wV.jsx)(oS, {
          controller: Qb.quests,
          display: Qb.navigation.display
        }), Hb.enabled && !Sb && (0, wV.jsx)(oV, {
          controller: Qb.navigation
        }), (0, wV.jsx)(XV, {
          controller: Qb,
          minimap: Hb.enabled && (null === (Lb = Hb.presentation) || void 0 === Lb ? void 0 : Lb.minimap) && (0, wV.jsx)(MV, {
            view: Hb.presentation.minimap,
            navigation: Qb.navigation,
            controller: Qb.map
          }),
          children: (0, wV.jsx)(qV, {
            controller: Qb.quests,
            surface: "hud"
          })
        }), (0, wV.jsx)(KS, {
          controller: Qb.navigation
        }), (0, wV.jsx)(IS, {
          controller: Qb.portalTransit
        }), (0, wV.jsx)(yS, {
          controller: Qb.dailyReward
        }), (0, wV.jsx)(RS, {
          controller: Qb.mailbox
        }), (0, wV.jsx)(dS, {
          controller: Qb.magmaward
        }), (0, wV.jsx)(br, {
          controller: Qb.glowtide
        }), (0, wV.jsx)(yH, {
          controller: Qb.passage
        }), (0, wV.jsx)(Vr, {
          controller: Qb.tideCharts
        }), (0, wV.jsx)(Lr, {
          controller: Qb.glowMeter
        }), (0, wV.jsx)(QS, {
          controller: Qb.reachLog
        }), (0, wV.jsx)(Qr, {
          controller: Qb.hushWait
        }), (0, wV.jsx)(RH, {
          controller: Qb.lampLight
        }), (0, wV.jsx)(jV, {
          controller: Qb.skills,
          surface: "hud"
        })]
      })
    }

    function rr(bb) {
      let {
        controller: Lb
      } = bb;
      return (0, wV.jsxs)(wV.Fragment, {
        children: [(0, wV.jsx)(pV, {
          controller: Lb.map,
          navigation: Lb.navigation
        }), (0, wV.jsx)(jV, {
          controller: Lb.skills,
          surface: "menu"
        }), (0, wV.jsx)(qV, {
          controller: Lb.quests,
          surface: "menu"
        }), (0, wV.jsx)(sH, {
          controller: Lb.dungeons
        }), (0, wV.jsx)(PH, {
          controller: Lb.collections
        }), (0, wV.jsx)(eH, {
          controller: Lb.questGraph
        }), (0, wV.jsx)(jH, {
          controller: Lb.forge
        }), (0, wV.jsx)(uH, {
          controller: Lb.smuggler
        }), (0, wV.jsx)(bS, {
          controller: Lb.keepersChair,
          lampLight: Lb.lampLight
        }), (0, wV.jsx)(zS, {
          controller: Lb.reachLog,
          regulars: Lb.regulars,
          hiddenWaters: Lb.hiddenWaters
        }), (0, wV.jsx)(SS, {
          controller: Lb.regulars
        }), (0, wV.jsx)(DH, {
          controller: Lb.passage
        }), (0, wV.jsx)(Hr, {
          controller: Lb.tideCharts
        }), (0, wV.jsx)(JS, {
          controller: Lb.dialogue
        }), (0, wV.jsx)(eS, {
          controller: Lb.autographs
        })]
      })
    }
    var fr = Qb(39763);
    const mr = BQ + yQ;

    function Ar(bb, Lb) {
      const Qb = [{
        sound: "rpgKnifeSlice1",
        beat: BQ,
        lead: 260,
        volume: .5,
        rate: 1
      }, {
        sound: "sweep6",
        beat: BQ,
        lead: 140,
        volume: .35,
        rate: .85
      }, {
        sound: "rpgMetalPot1",
        beat: BQ,
        lead: 100,
        volume: 1,
        rate: .78 + .04 * Math.random()
      }, {
        sound: "hit1",
        beat: BQ,
        lead: 0,
        volume: .8,
        rate: .7
      }, {
        sound: "lowDrum1",
        beat: BQ,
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
        wX: !0,
        beat: 420,
        lead: 160,
        volume: .25,
        rate: 1.4,
        cutAfter: 500
      }, {
        sound: "fireBurn",
        beat: mr + 150,
        lead: 400,
        volume: .6,
        rate: 1.2
      }, {
        sound: "bigDrumSwish",
        wX: !0,
        beat: mr + 80,
        lead: 480,
        volume: .35,
        rate: 1,
        cutAfter: 1400
      }, {
        sound: "magicAccent2",
        beat: mr + 60,
        lead: 180,
        volume: .5 + .06 * bb,
        rate: .82 + .07 * bb
      }];
      return bb >= 4 && Qb.push({
        sound: "exp_levelup",
        beat: mr + 120,
        lead: 60,
        volume: .35,
        rate: 1
      }), Lb && Qb.push({
        sound: "trumpetFlare",
        beat: mr + 40,
        lead: 20,
        volume: .8,
        rate: 1
      }), Qb.push({
        sound: "harp_pling",
        beat: hQ,
        lead: 40,
        volume: .2,
        rate: 1.5
      }), Qb
    }
    class Fr {
      constructor(bb) {
        this.deps = bb, this.pending = new Map, this.localHook = null
      }
      hookWaiting(bb, Lb) {
        this.pending.delete(bb);
        const Qb = this.deps.now();
        if (null === Lb) {
          var Yb;
          if ((null === (Yb = this.localHook) || void 0 === Yb ? void 0 : Yb.hookId) === bb) {
            const bb = Qb >= this.localHook.biteAtMs - 300;
            this.localHook = null, this.deps.onLocalWaitEnded(bb)
          }
          return
        }
        const Vb = Qb + Lb;
        this.settle(bb, Vb) || (this.pending.size >= 16 && this.pending.delete(this.pending.keys().next().value), this.pending.set(bb, {
          untilMs: Qb + 1e3,
          biteAtMs: Vb
        }))
      }
      getLocalHook() {
        var bb, Lb;
        return null !== (bb = null === (Lb = this.localHook) || void 0 === Lb ? void 0 : Lb.hookId) && void 0 !== bb ? bb : null
      }
      afterRender() {
        if (0 === this.pending.size) return;
        const bb = this.deps.now();
        for (const [Lb, {
            untilMs: Qb,
            biteAtMs: Yb
          }] of this.pending)(this.settle(Lb, Yb) || bb > Qb) && this.pending.delete(Lb)
      }
      dispose() {
        this.pending.clear(), this.localHook = null
      }
      settle(bb, Lb) {
        const Qb = this.deps.getLineOwner(bb);
        if (null === Qb) return !1;
        if (!this.deps.isLocalPlayer(Qb)) return !0;
        if (this.localHook = {
            hookId: bb,
            biteAtMs: Lb
          }, !this.deps.isHushWaiting()) {
          const [Lb, Qb] = this.deps.getHookPosition(bb);
          this.deps.onCastLanded(Lb, Qb)
        }
        return this.deps.onLocalHookSettled(), !0
      }
    }
    var wr = Qb(3524);
    const Xr = {
        0: [15],
        1: [40, 60, 40],
        2: [40, 60, 40, 60, 60],
        3: [30, 50, 30, 50, 90]
      },
      Gr = {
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
    class Tr {
      constructor(bb) {
        this.deps = bb, this.tell = null
      }
      receiveTell(bb) {
        let {
          biteTellTier: Lb
        } = bb;
        this.tell = {
          tier: Lb,
          atMs: this.deps.now(),
          burst: !1
        }, this.burstAtHook()
      }
      onLocalHookSettled() {
        null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
      }
      onLocalWaitEnded(bb) {
        const Lb = this.tell;
        if (this.tell = null, !bb) return;
        const Qb = null !== Lb && this.deps.now() - Lb.atMs <= 3e3 ? Lb.tier : 0;
        this.deps.vibrate(Xr[Qb])
      }
      burstAtHook() {
        const bb = this.tell,
          Lb = this.deps.getLocalHookPosition();
        null === bb || bb.burst || null === Lb || (bb.burst = !0, this.deps.playParticles(function(bb, Lb) {
          let [Qb, Yb, Vb] = Lb;
          const {
            count: Hb,
            rise: Sb,
            colour: rb
          } = Gr[bb], [fb, mb, Ab] = rb;
          return {
            texture: "glint",
            pos1: [Qb - .3, Yb, Vb - .3],
            pos2: [Qb + .3, Yb + .2, Vb + .3],
            dir1: [-.6, Sb, -.6],
            dir2: [.6, 1.4 * Sb, .6],
            minLifeTime: .5,
            maxLifeTime: .9,
            minEmitPower: 1,
            maxEmitPower: 1.6,
            minSize: .12,
            maxSize: .3,
            manualEmitCount: Hb,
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
              minColor: [fb, mb, Ab, 1],
              maxColor: [255, 255, 255, 1]
            }, {
              timeFraction: 1,
              minColor: [fb, mb, Ab, 0],
              maxColor: [fb, mb, Ab, 0]
            }],
            blendMode: wr.g.Add,
            hideDist: 48
          }
        }(bb.tier, Lb)))
      }
    }
    var kr = Qb(1518),
      ir = Qb(2421),
      ar = Qb(40),
      lr = Qb(42331),
      Nr = Qb(901);
    const sr = Nr.f.Xi * Nr.f.playerEyeToHeightRatio;
    class xr {
      constructor(bb) {
        this.host = bb, this.lava = [], this.loop = null, this.nextUpdateAt = 0
      }
      get listsLava() {
        return this.lava.length > 0
      }
      JF(bb) {
        this.lava = bb, this.nextUpdateAt = 0
      }
      pF() {
        var bb;
        const Lb = this.host.now();
        if (Lb < this.nextUpdateAt) return;
        this.nextUpdateAt = Lb + 250;
        const Qb = this.host.playerPosition(),
          Yb = Qb && this.findNearest([Qb[0], Qb[1] + sr, Qb[2]]);
        if (!Yb || Yb.distance >= 40) return void this.stop();
        const Vb = .5 * Math.min(1, (40 - Yb.distance) / 8);
        this.loop ? this.loop.setRelativeVolume(Vb) : this.loop = this.host.play("lavaFlow", Vb, Yb.position, 40 + sr, 9, !0), null === (bb = this.loop) || void 0 === bb || bb.setPosition(Yb.position)
      }
      dispose() {
        this.stop(), this.lava = []
      }
      stop() {
        var bb;
        null === (bb = this.loop) || void 0 === bb || bb.stop(), this.loop = null
      }
      findNearest(bb) {
        let Lb = -1,
          Qb = 1 / 0;
        for (let Yb = 0; Yb < this.lava.length; Yb += 3) {
          const Vb = this.lava[Yb] - bb[0],
            Hb = this.lava[Yb + 1] - bb[1],
            Sb = this.lava[Yb + 2] - bb[2],
            rb = Vb * Vb + Hb * Hb + Sb * Sb;
          rb < Qb && (Qb = rb, Lb = Yb)
        }
        return Lb < 0 ? null : {
          position: [this.lava[Lb], this.lava[Lb + 1], this.lava[Lb + 2]],
          distance: Math.sqrt(Qb)
        }
      }
    }
    var zr = Qb(2551),
      Pr = Qb(42339);
    const gr = {
      "Grey Portal": "Gray"
    };
    for (const jr of wb.Sc) gr[`${jr} Portal`] = jr;
    const Jr = Object.keys(gr),
      er = Object.fromEntries(Jr.map((bb => [bb, (0, wb.U)(wb.G[`${(0,wb.xe)(gr[bb])}Team`])])));
    Object.fromEntries(Jr.map((bb => [bb, wb.G[`${(0,wb.xe)(gr[bb])}UiText`]])));
    class Kr {
      constructor(bb, Lb) {
        this.presentation = bb, this.portal = Lb, this.unlocked = void 0
      }
      JF(bb) {
        const Lb = !1 === this.unlocked && bb;
        this.unlocked = bb, this.pF();
        const {
          min: Qb,
          max: Yb,
          unlockedBlock: Vb
        } = this.portal;
        if (Lb && this.presentation.hasChunk(...Qb)) {
          const [bb, Lb, Hb] = er[Vb];
          this.presentation.playParticles({
            pos1: [...Qb],
            pos2: Yb.map((bb => bb + 1)),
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
              minColor: [bb, Lb, Hb, 1],
              maxColor: [Math.min(255, bb + 55), Math.min(255, Lb + 55), Math.min(255, Hb + 90), 1]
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
      pF() {
        var bb;
        const Lb = this.unlocked ? this.portal.unlockedBlock : null !== (bb = this.portal.lockedBlock) && void 0 !== bb ? bb : "Light Gray Portal",
          {
            min: Qb,
            max: Yb
          } = this.portal;
        for (let Vb = Qb[0]; Vb <= Yb[0]; Vb++)
          for (let bb = Qb[1]; bb <= Yb[1]; bb++)
            for (let Hb = Qb[2]; Hb <= Yb[2]; Hb++) this.presentation.hasChunk(Vb, bb, Hb) && this.presentation.bJ(Vb, bb, Hb) !== Lb && this.presentation.Dk(Vb, bb, Hb, Lb)
      }
    }
    var pr = Qb(42204);
    Qb(42189);
    const Mr = {
        farming_1: {
          raises: bb => "NPC" === bb.type && "chef" === bb.variation,
          rise: .4
        },
        fishing_1: {
          raises: bb => "Draugr Warper" === bb.type,
          rise: .4
        }
      },
      or = (bb, Lb, Qb, Yb) => {
        let {
          localPlayerId: Hb
        } = Yb;
        const Sb = new LV({
          translate: (bb, Lb) => (0, AV.A)(kr.f.get().getCurrentLanguageCode(), bb, Lb),
          translateWithIcons: (bb, Lb) => (0, AV.w)(kr.f.get().getCurrentLanguageCode(), bb, Lb),
          setMenuOpen: bb => {
            bb ? (0, Db.B)() : (0, Db.m)()
          },
          dismissMenu: Db.o,
          publishSkills: bb => {
            Ub.i.YF(uL, bb, !0)
          },
          publishQuests: bb => {
            Ub.i.YF(DL, bb, !0)
          },
          publishQuestNotification: bb => {
            Ub.i.YF(UL, bb, !0)
          },
          publishDungeons: bb => {
            Ub.i.YF(vL, bb, !0)
          },
          publishCollections: bb => {
            Ub.i.YF(aQ, bb, !0)
          },
          publishMap: bb => {
            Ub.i.YF(Ab, bb, !0)
          },
          publishHud: bb => {
            Ub.i.YF(RY, bb, !0)
          },
          publishPortalTransit: bb => {
            Ub.i.YF(NQ, bb, !0)
          },
          isLoadingScreenUp: () => VV.c.get("loadingOverlayVisible"),
          publishDailyReward: bb => {
            Ub.i.YF(zQ, bb, !0)
          },
          publishMailbox: bb => {
            Ub.i.YF(KQ, bb, !0)
          },
          publishQuestGraph: bb => {
            Ub.i.YF(MQ, bb, !0)
          },
          publishForge: bb => {
            Ub.i.YF(RQ, bb, !0)
          },
          publishSmuggler: bb => {
            Ub.i.YF(LY, bb, !0)
          },
          publishKeepersChair: bb => {
            Ub.i.YF(mY, bb, !0)
          },
          publishReachLog: bb => {
            Ub.i.YF(FY, bb, !0)
          },
          publishLampLight: bb => {
            Ub.i.YF(iY, bb, !0)
          },
          publishMagmaward: bb => {
            Ub.i.YF(lY, bb, !0)
          },
          publishGlowtide: bb => {
            Ub.i.YF(sY, bb, !0)
          },
          publishGlowMeter: bb => {
            Ub.i.YF(zY, bb, !0)
          },
          publishHushWait: bb => {
            Ub.i.YF(gY, bb, !0)
          },
          publishPassage: bb => {
            Ub.i.YF(VY, bb, !0)
          },
          publishTideCharts: bb => {
            Ub.i.YF(eY, bb, !0)
          },
          publishRegulars: bb => {
            Ub.i.YF(OY, bb, !0)
          },
          publishHiddenWaters: bb => {
            Ub.i.YF(qY, bb, !0)
          },
          publishDialogue: bb => {
            Ub.i.YF(cY, bb, !0)
          },
          publishAutographs: bb => {
            Ub.i.YF(ZY, bb, !0)
          },
          onDailyRewardStarted: bb => {
            Mb.playSound(Hb, bb.day === Jb ? "trumpetFlare" : "chestOpen", .8, 1)
          },
          onDailyRewardCoinLanded: (bb, Lb) => {
            Mb.playSound(Hb, "exp_collect", .35, 1 + .6 * bb / (Lb - 1)), Ub.i.YF(PQ, bb === Lb - 1)
          },
          onDailyRewardItemLanded: bb => {
            Mb.playSound(Hb, "pickUp", .6, 1 + .15 * bb)
          },
          onMailboxStarted: () => {
            Mb.playSound(Hb, "rpgMetalClick", .6, 1), Mb.playSound(Hb, "rpgBookFlip1", .7, 1)
          },
          onDailyRewardFinished: () => {
            Mb.sendMessageToServer("skyblockDailyRewardDone", null)
          },
          journeyStorage: ar.m,
          requestTracking: bb => {
            Mb.sendMessageToServer("skyblockQuestTrack", {
              questTrackId: bb
            })
          },
          requestDungeonEnter: (bb, Lb) => {
            Mb.sendMessageToServer("skyblockDungeonEnter", {
              dungeonEnterId: bb,
              dungeonEnterDifficulty: Lb
            })
          },
          requestQuestJump: bb => {
            Mb.sendMessageToServer(jb, {
              devQuestsAction: "jump",
              devQuestsQuestId: bb
            })
          },
          requestQuestArrive: (bb, Lb) => {
            Mb.sendMessageToServer(jb, {
              devQuestsAction: "arrive",
              devQuestsQuestId: bb,
              devQuestsCompletes: Lb
            })
          },
          requestForge: bb => {
            let {
              blade: Lb,
              guard: Qb,
              handle: Yb
            } = bb;
            Mb.sendMessageToServer("skyblockForgeSword", {
              forgeBlade: Lb,
              forgeGuard: Qb,
              forgeHandle: Yb
            })
          },
          requestDialogue: () => {
            Mb.sendMessageToServer("skyblockQuestDialogue", null)
          },
          requestSmuggle: (bb, Lb) => {
            Mb.sendMessageToServer("skyblockSmugglerBuy", {
              smugglerDay: bb,
              smugglerSlot: Lb
            })
          },
          requestKeepersChairAim: bb => {
            Mb.sendMessageToServer("skyblockKeepersChairAim", {
              keepersChairAimIsland: bb
            })
          },
          requestReachLogOpen: () => {
            Mb.sendMessageToServer("skyblockReachLogOpen", null)
          },
          requestLampLight: bb => {
            Mb.sendMessageToServer("skyblockLampLightCommand", bb)
          },
          requestTravel: bb => {
            Mb.sendMessageToServer("skyblockMapTravel", bb)
          }
        });
        let rb, fb, mb, Fb, Xb, Gb, lb, Nb, sb, xb, gb, eb, pb, Mb, ob = null;
        const Ib = Mr[null !== Qb && void 0 !== Qb ? Qb : ""],
          hb = (bb, Lb) => {
            null !== Ib && void 0 !== Ib && Ib.raises(Lb) && Mb.setNametagOffset(bb, Ib.rise)
          },
          qb = new Tr({
            getLocalHookPosition: () => {
              const bb = ub.getLocalHook();
              return null !== bb && Mb.checkValid(bb) ? Mb.KJ(bb) : null
            },
            playParticles: bb => {
              Mb.playParticleEffect(bb)
            },
            vibrate: bb => {
              Zb.e.play("fishBite", bb)
            },
            now: () => performance.now()
          }),
          ub = new Fr({
            getLineOwner: bb => Mb.checkValid(bb) ? Mb.getLineOwner(bb) : null,
            isLocalPlayer: bb => Mb.isLocalPlayer(bb),
            getHookPosition: bb => {
              const [Lb, , Qb] = Mb.KJ(bb);
              return [Lb, Qb]
            },
            isHushWaiting: () => {
              var bb;
              return "waiting" === (null === (bb = Sb.hushWait.getSnapshot()) || void 0 === bb ? void 0 : bb.phase)
            },
            onCastLanded: (bb, Lb) => {
              Sb.tideCharts.castLanded(bb, Lb)
            },
            onLocalHookSettled: () => {
              qb.onLocalHookSettled()
            },
            onLocalWaitEnded: bb => {
              qb.onLocalWaitEnded(bb)
            },
            now: () => performance.now()
          }),
          nb = new xr({
            now: () => performance.now(),
            playerPosition: () => Mb.checkValid(Hb) ? Mb.KJ(Hb) : null,
            play: (bb, Lb, Qb, Yb, Vb, Sb) => Mb.playSound(Hb, bb, Lb, 1, {
              Jb: Qb,
              maxHearDist: Yb,
              refDistance: Vb
            }, Sb)
          }),
          vb = new Map;
        let Rb;
        return {
          plugins: {
            lavaParticles: (0, Wb.d)(Hb, (() => !nb.listsLava))
          },
          onCreate: bb => {
            Mb = bb, ob = new Pr.SkyblockEntityFacing(bb, Ib ? hb : null), Sb.portalTransit.resumeArrival(null !== Qb && void 0 !== Qb ? Qb : null), (null !== Qb && void 0 !== Qb ? Qb : Vb) === Vb && (Rb = Ub.i.subscribe("toggleMenu", (bb => {
              "inventory|Workbench" === bb && "cross_to_hub" === Sb.quests.getTrackedQuestId() && Mb.sendMessageToServer("skyblockWorkbenchOpened", null)
            })));
            for (const [Yb, Vb] of Object.entries(null !== (Lb = Eb[null !== Qb && void 0 !== Qb ? Qb : ""]) && void 0 !== Lb ? Lb : {})) {
              var Lb;
              vb.set(Yb, new Kr({
                hasChunk: (Lb, Qb, Yb) => bb.isBlockInLoadedChunk(Lb, Qb, Yb),
                bJ: (Lb, Qb, Yb) => bb.blockIdToBlockName(bb.getBlockId(Lb, Qb, Yb)),
                Dk: (Lb, Qb, Yb, Vb) => {
                  bb.Dk(Lb, Qb, Yb, Vb)
                },
                playParticles: Lb => {
                  bb.playParticleEffect(Lb)
                }
              }, Vb))
            }
            pb = (0, zr.d)((bb => (0, JL.g)(bb) ? (0, JL.e)(bb) : null)), Sb.resolveItemName = (Lb, Qb) => {
              const Yb = bb.getItemStat(Hb, Lb, "displayName");
              return Yb && "object" === typeof Yb && "translationKey" in Yb ? Qb(Yb.translationKey, (0, AV.t)(Yb.params, ir.c.shown)) : "string" === typeof Yb ? Qb(Yb) : Lb
            }, Sb.quests.notifications.onShown = bb => {
              "quest" === bb ? Mb.playSound(Hb, "magicAccent1", 1, 1) : "skillLevel" === bb ? Mb.playSound(Hb, "magicAccent1", 1, .6) : "landmark" === bb ? Mb.playSound(Hb, "trumpetFlare", 1, .6) : "npcNote" === bb ? Mb.playSound(Hb, "magicAccent2", .8, 1.1) : "started" === bb ? Mb.playSound(Hb, (0, fr.e)("bigDrumSwish"), 1, 1) : Mb.playSound(Hb, (0, fr.e)("rpgHandleSmallLeather"), 1, 1)
            }, Sb.forge.onPartSelected = () => {
              Mb.playSound(Hb, "rpgMetalClick", .6, .9 + .2 * Math.random())
            }, Sb.forge.onOpened = () => {
              ! function(bb) {
                bb.preloadSounds(Ar(4, !0).map((bb => bb.sound)))
              }(bb)
            }, Sb.forge.onForgeStarted = (Lb, Qb, Yb) => function(bb, Lb, Qb, Yb, Vb) {
              const Hb = [],
                Sb = [],
                rb = Qb => {
                  const Yb = bb.playSound(Lb, Qb.wX ? (0, fr.e)(Qb.sound) : Qb.sound, Qb.volume, Qb.rate);
                  Yb && (Sb.push(Yb), void 0 !== Qb.cutAfter && Hb.push(setTimeout((() => {
                    Yb.fade(Yb.getVolume(), 0, 300)
                  }), Qb.cutAfter)))
                };
              for (const fb of Ar(Qb, Yb)) Vb ? Hb.push(setTimeout((() => {
                rb(fb)
              }), Math.max(0, fb.beat - fb.lead / fb.rate))) : fb.beat !== BQ && "magicAccent2" !== fb.sound && "trumpetFlare" !== fb.sound || rb(fb);
              return () => {
                for (const bb of Hb) clearTimeout(bb);
                for (const bb of Sb) bb.fade(bb.getVolume(), 0, 120)
              }
            }(bb, Hb, Lb, Qb, Yb), Sb.smuggler.onBought = () => {
              (0, lr.b)(Mb, Hb)
            }, Sb.compass.register(new Tb(Sb.map, !0)), Sb.compass.register(new Tb(Sb.map, !1)), Sb.compass.register(new ib(Sb.map)), Sb.compass.register(new ab((() => Sb.quests.getSnapshot().compassTarget)));
            for (const Qb of ["enemy", "npc"]) Sb.compass.register(new kb(Sb.map, Qb, (Lb => bb.checkValid(Lb) ? bb.KJ(Lb) : void 0), (Lb => bb.isAlive(Lb))))
          },
          onAfterRender: (bb, Lb) => {
            const Qb = Mb.checkValid(Hb) ? Mb.KJ(Hb) : null;
            Sb.navigation.afterRender(Qb, performance.now(), Lb), Sb.glowtide.afterRender(Qb, Lb.cameraHeading), Sb.tideCharts.afterRender(Qb), ub.afterRender()
          },
          onClose: () => {
            var bb, Lb, Qb, Yb, Vb, Hb, Ab, wb, Gb, Tb, kb, ib, ab, zb, Pb;
            Rb && Ub.i.unsubscribe(Rb), null === (bb = pb) || void 0 === bb || bb(), nb.dispose(), null === (Lb = ob) || void 0 === Lb || Lb.dispose(), ub.dispose(), Sb.dispose(), null === (Qb = rb) || void 0 === Qb || Qb(), null === (Yb = fb) || void 0 === Yb || Yb(), null === (Vb = mb) || void 0 === Vb || Vb(), null === (Hb = Fb) || void 0 === Hb || Hb(), null === (Ab = Xb) || void 0 === Ab || Ab(), null === (wb = lb) || void 0 === wb || wb(), null === (Gb = undefined) || void 0 === Gb || Gb(), null === (Tb = Nb) || void 0 === Tb || Tb(), null === (kb = sb) || void 0 === kb || kb(), null === (ib = xb) || void 0 === ib || ib(), null === (ab = gb) || void 0 === ab || ab(), null === (zb = undefined) || void 0 === zb || zb(), null === (Pb = eb) || void 0 === Pb || Pb()
          },
          onPlayerChangeBlock: (bb, Lb, Yb, Vb, rb, fb) => {
            if (bb === Hb && "Air" === fb) {
              const bb = Mb.getClientOption(Hb, "creative");
              Sb.skills.predictBlock([Lb, Yb, Vb], rb, bb);
              const fb = function(bb, Lb) {
                  if ("hub" === Lb || "farming_1" === Lb || "mining_1" === Lb) return !tb.has(bb) || "hub" !== Lb && "mining_1" !== Lb ? Object.hasOwn(Bb, bb) ? Bb[bb] : void 0 : Ob
                }(rb, Qb),
                mb = ("hub" === Qb || "mining_1" === Qb) && (wb.xd.some((bb => bb === rb)) || Object.hasOwn(Cb, rb) || "mining_1" === Qb && "Block of Coal" === rb);
              bb || void 0 === fb && !mb || Mb.Dk(Lb, Yb, Vb, null !== fb && void 0 !== fb ? fb : Ob)
            }
          },
          onPlayerAttackEntity: (bb, Lb) => {
            if (bb !== Hb || "Player" !== Mb.getEntityType(Lb)) return;
            const [Qb, Yb, Vb] = Mb.KJ(Lb);
            Mb.burstParticlePreset("critical", [Qb, Yb + 1, Vb], 10)
          },
          onChangeBlockFail: bb => {
            for (const {
                mL: Lb
              }
              of bb) Sb.skills.rejectBlock(Lb)
          },
          onReceivedMessageFromServer: (bb, Lb) => {
            if ("skyblockGatedPortal" === bb) {
              var Qb;
              const [bb, Yb] = Lb;
              return void(null === (Qb = vb.get(bb)) || void 0 === Qb || Qb.JF(Yb))
            }
            if ("skyblockDailyReward" === bb) return void Sb.dailyReward.JF(Lb);
            if ("skyblockMailbox" === bb) return void Sb.mailbox.JF(Lb);
            if ("skyblockPortalTransit" === bb) return void Sb.portalTransit.JF(Lb);
            if ("skyblockLava" === bb) return void nb.JF(Lb);
            if ("skyblockForge" === bb) return void Sb.forge.JF(Lb);
            if ("skyblockMagmaward" === bb) return void Sb.magmaward.JF(Lb);
            if ("skyblockGlowtide" === bb) return void Sb.glowtide.JF(Lb);
            if ("skyblockGlowMeter" === bb) return void Sb.glowMeter.JF(Lb);
            if ("skyblockHushWait" === bb) return void Sb.hushWait.JF(Lb);
            if ("skyblockPassage" === bb) {
              const bb = Lb;
              return Sb.passage.JF(bb), Sb.reachLog.receivePassagePhase(bb.passagePhase), xb ??= (0, zb.v)({
                id: "skyblockPassage",
                order: 5,
                labelKey: "skyblockGame:passageButton",
                icon: {
                  kind: "item",
                  name: "Moonfish"
                },
                panel: !0,
                onClick: Sb.passage.show
              }), void Sb.keepersChair.receivePassage({
                keepersChairPassagePhase: bb.passagePhase,
                keepersChairPassageNextPhase: bb.passageNextPhase,
                keepersChairPassageTurnsInMs: bb.passageTurnsInMs
              })
            }
            if ("skyblockTideCharts" === bb) {
              const bb = Lb;
              return Sb.tideCharts.JF(bb), void(bb.tideCharts.length > 0 && (gb ??= (0, zb.v)({
                id: "skyblockTideCharts",
                order: 8,
                labelKey: "skyblockGame:tideChartsTitle",
                icon: {
                  kind: "item",
                  name: "Chunk Map"
                },
                panel: !0,
                onClick: Sb.tideCharts.show
              })))
            }
            if (bb === cb.z) {
              var Yb;
              const {
                hookId: bb,
                waiting: Qb
              } = Lb;
              return void ub.hookWaiting(bb, null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.remainingMs) && void 0 !== Yb ? Yb : null)
            }
            if ("skyblockBiteTell" === bb) return void qb.receiveTell(Lb);
            if ("skyblockSmuggler" === bb) return void Sb.smuggler.JF(Lb);
            if ("skyblockKeepersChair" === bb) return Sb.keepersChair.JF(Lb), void Sb.lampLight.setAtChair(Sb.keepersChair.isAtChair());
            if ("skyblockLampLight" === bb) {
              const bb = Lb;
              var Vb;
              if (Sb.lampLight.JF(bb), bb.lampLightReleasing) sb ??= (0, zb.v)({
                id: "skyblockLampLightKeepCatches",
                order: 7,
                labelKey: "skyblockGame:lampLightKeepCatches",
                icon: {
                  kind: "item",
                  name: "Bucket"
                },
                onClick: () => {
                  Sb.lampLight.setRelease(!1)
                }
              });
              else null === (Vb = sb) || void 0 === Vb || Vb(), sb = void 0;
              return
            }
            if ("skyblockRegulars" === bb) return void Sb.regulars.JF(Lb);
            if ("skyblockHiddenWaters" === bb) return void Sb.hiddenWaters.JF(Lb);
            if ("skyblockReachLog" === bb) return Sb.reachLog.JF(Lb), void(Nb ??= (0, zb.v)({
              id: "skyblockReachLog",
              order: 6,
              labelKey: "skyblockGame:reachLogTitle",
              icon: {
                kind: "item",
                name: XY
              },
              onClick: Sb.reachLog.ask
            }));
            if ("skyblockBurrowDoor" === bb) {
              for (const [bb, Qb, Yb, Vb] of Lb) Mb.Dk(bb, Qb, Yb, Vb);
              return
            }
            if ("skyblockHud" === bb) Sb.receiveHud(Lb);
            else if ("skyblockMap" === bb) Sb.map.JF(Lb);
            else if (bb === yb.e) Sb.skills.JF(Lb);
            else if (bb === Kb && "dialogue" === Lb.kind) Sb.dialogue.JF(Lb);
            else if (bb === Kb) Sb.quests.JF(Lb);
            else if ("skyblockDungeons" === bb) Sb.dungeons.JF(Lb);
            else if ("sbCollections" === bb) Sb.collections.JF(Lb);
            else if ("skyblockQuestGraph" === bb) Sb.questGraph.JF(Lb);
            else {
              if ("skyblockAutographs" !== bb) return;
              Sb.autographs.JF(Lb)
            }
            if (!fb && Sb.map.getSnapshot().enabled) {
              const bb = (0, zb.v)({
                  id: "skyblockMap",
                  order: 3,
                  labelKey: "skyblockGame:map",
                  icon: {
                    kind: "item",
                    name: "Compass"
                  },
                  panel: !0,
                  onClick: Sb.map.show
                }),
                Lb = (0, Db.H)(Sb.map.show);
              fb = () => {
                bb(), Lb()
              }
            }!mb && Sb.skills.getSnapshot().enabled && (mb = (0, zb.v)({
              id: "skyblockSkills",
              order: 0,
              labelKey: "skyblockGame:skills",
              icon: {
                kind: "item",
                name: "Iron Sword"
              },
              panel: !0,
              onClick: Sb.skills.show
            })), !lb && Sb.collections.getSnapshot().enabled && (lb = (0, zb.v)({
              id: "skyblockCollections",
              order: 2.5,
              labelKey: "skyblockGame:collections",
              icon: {
                kind: "item",
                name: "Coal"
              },
              panel: !0,
              onClick: Sb.collections.show
            })), !Fb && Sb.quests.getSnapshot().enabled && (Fb = (0, zb.v)({
              id: "skyblockQuests",
              order: 1,
              labelKey: "skyblockGame:quests",
              icon: {
                kind: "item",
                name: "Book"
              },
              panel: !0,
              onClick: Sb.quests.show
            })), !eb && Sb.autographs.getSnapshot().enabled && (eb = (0, zb.v)({
              id: "skyblockAutographs",
              order: 5,
              labelKey: "skyblockGame:autographs",
              icon: {
                kind: "item",
                name: "Name Tag"
              },
              panel: !0,
              onClick: Sb.autographs.show
            }));
            const Hb = Sb.dungeons.getSnapshot().enabled;
            var Ab;
            (mb || Fb || Hb) && Gb !== Hb && (Gb = Hb, null === (Ab = Xb) || void 0 === Ab || Ab(), Xb = (0, zb.v)({
              id: "skyblockDungeons",
              order: 2,
              labelKey: "skyblockGame:dungeons",
              icon: {
                kind: "image",
                src: pr
              },
              disabled: !Hb,
              panel: !0,
              onClick: Sb.dungeons.show
            }));
            rb || (rb = (0, Db.J)((0, Pb.createElement)(Sr, {
              controller: Sb
            }), {
              content: (0, Pb.createElement)(rr, {
                controller: Sb
              }),
              onClose: Sb.close
            }))
          },
          pF: () => {
            var bb;
            for (const Lb of vb.values()) Lb.pF();
            nb.pF(), null === (bb = ob) || void 0 === bb || bb.pF(), Sb.skills.pF(), Sb.quests.pF(), Sb.dailyReward.pF(), Sb.mailbox.pF(), Sb.map.pF()
          }
        }
      }
  },
  42160: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      f: () => Vb
    });
    var Yb = Qb(445);
    const Vb = (0, Yb.Nb)([0, 0, -1]),
      Hb = [{
        name: "S",
        bearing: (0, Yb.Nb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, Yb.Nb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: Vb
      }, {
        name: "W",
        bearing: (0, Yb.Nb)([1, 0, 0])
      }]
  },
  42156: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      g: () => Hb
    });
    var Yb = Qb(42160);

    function Vb(bb, Lb, Qb) {
      return [100 * (Qb.mapMaxX - bb) / (Qb.mapMaxX - Qb.mapMinX), 100 * (Lb - Qb.mapMinZ) / (Qb.mapMaxZ - Qb.mapMinZ)]
    }

    function Hb(bb, Lb, Qb, Hb) {
      const [Sb, rb] = Vb(bb, Lb, Hb), fb = Yb.f - Qb;
      return {
        rotation: fb,
        transform: `rotate(${fb}rad) translate(-${Sb}%, -${rb}%)`
      }
    }
  },
  42169: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => cb
    });
    var Yb = Qb(954),
      Vb = Qb(111),
      Hb = Qb(3524),
      Sb = Qb(41369),
      rb = Qb(42176),
      fb = Qb(901),
      mb = Qb(39763),
      Ab = Qb(30);
    const Fb = [.5, .75],
      wb = [.9, 1.1],
      Xb = fb.f.Xi * fb.f.playerEyeToHeightRatio;
    class Gb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kb;
        this.localPlayerId = bb, this.ambientLoops = Lb, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Jb: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var bb, Lb;
          null === (bb = this.loops[0]) || void 0 === bb || bb.setRelativeVolume(this.levels[0]), null === (Lb = this.loops[1]) || void 0 === Lb || Lb.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(bb, Lb, Qb) {
        lb(this.ear, bb[0], bb[1] + Xb, bb[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - Lb, .001)), this.upStretch = Math.max(1, 9 / Math.max(Qb + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(bb, Lb, Qb, Yb) {
        if (!this.loopsOn) return;
        const Vb = this.earSq(bb + .5, Lb + 1, Qb + .5);
        Vb < this.nearestSq && (this.nearestSq = Vb, lb(this.nearest, bb + .5, Lb + 1, Qb + .5), lb(this.nearestCell, bb, Lb, Qb), this.nearestId = Yb)
      }
      endSweep(bb, Lb, Qb) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && ib(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < ib(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), ab(this.secondCell, this.firstCell), this.secondId = this.firstId, ab(this.second, this.placed[1])), this.place(bb, 0, this.nearest), ab(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(bb, Lb, Qb) ? this.place(bb, 1, this.second) : this.stopLoop(1))
      }
      pop(bb, Lb) {
        var Qb;
        if (ib(Lb[0], Lb[1], Lb[2], this.ear) > 36) return;
        const Yb = (0, mb.e)("lavaPop");
        Yb && (ab(this.popAt, Lb), null === (Qb = bb.playSound(this.localPlayerId, Yb, Nb(Fb), Nb(wb), this.popSettings)) || void 0 === Qb || Qb.setPannerAttr(Tb))
      }
      loopAt(bb) {
        return this.loops[bb] ? this.placed[bb] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (Ab.i.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (Ab.i.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(bb, Lb, Qb) {
        let {
          xs: Yb,
          ys: Vb,
          zs: Hb,
          blockIds: Sb
        } = Lb, rb = -1, fb = 81;
        for (let Tb = 0; Tb < Qb; Tb++) {
          const bb = Yb[Tb] + .5,
            Lb = Vb[Tb] + 1,
            Qb = Hb[Tb] + .5;
          if (ib(bb, Lb, Qb, this.nearest) < 25) continue;
          const Sb = this.earSq(bb, Lb, Qb);
          Sb < fb && (fb = Sb, rb = Tb)
        }
        const [mb, Ab, Fb] = this.secondCell, [wb, Xb, Gb] = this.second;
        return !!(this.loops[1] && bb.getBlockId(mb, Ab, Fb) === this.secondId && 0 === bb.getBlockId(mb, Ab + 1, Fb) && ib(wb, Xb, Gb, this.nearest) >= 25 && Math.sqrt(this.earSq(wb, Xb, Gb)) < Math.min(9, Math.sqrt(fb) + 2)) || !(rb < 0) && (lb(this.secondCell, Yb[rb], Vb[rb], Hb[rb]), this.secondId = Sb[rb], lb(this.second, Yb[rb] + .5, Vb[rb] + 1, Hb[rb] + .5), !0)
      }
      place(bb, Lb, Qb) {
        const Yb = Math.sqrt(this.earSq(Qb[0], Qb[1], Qb[2])),
          Vb = Math.max(0, Math.min(1, (9 - Yb) / 5)),
          Hb = Math.sqrt(ib(Qb[0], Qb[1] + Xb, Qb[2], this.ear)),
          Sb = .6 * Vb * Math.min(1, 4 / Hb);
        ab(this.placed[Lb], Qb);
        const rb = this.loops[Lb];
        rb ? Math.abs(Sb - this.levels[Lb]) > .002 && (this.levels[Lb] = Sb, rb.setRelativeVolume(Sb)) : (this.levels[Lb] = Sb, this.loops[Lb] = bb.playSound(this.localPlayerId, "lavaNear", Sb, 1, void 0, !0), this.volumeWatch ??= Ab.i.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= Ab.i.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(bb, Lb, Qb) {
        const Yb = Lb - this.ear[1];
        return (bb - this.ear[0]) ** 2 + (Yb * (Yb > 0 ? this.upStretch : this.downStretch)) ** 2 + (Qb - this.ear[2]) ** 2
      }
      stopLoop(bb) {
        var Lb;
        null === (Lb = this.loops[bb]) || void 0 === Lb || Lb.stop(), this.loops[bb] = null
      }
    }
    const Tb = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function kb() {
      return !0
    }

    function ib(bb, Lb, Qb, Yb) {
      return (bb - Yb[0]) ** 2 + (Lb - Yb[1]) ** 2 + (Qb - Yb[2]) ** 2
    }

    function ab(bb, Lb) {
      bb[0] = Lb[0], bb[1] = Lb[1], bb[2] = Lb[2]
    }

    function lb(bb, Lb, Qb, Yb) {
      bb[0] = Lb, bb[1] = Qb, bb[2] = Yb
    }

    function Nb(bb) {
      let [Lb, Qb] = bb;
      return Lb + Math.random() * (Qb - Lb)
    }
    const sb = 17,
      xb = Math.ceil(4.25),
      zb = 64,
      Pb = 6 - .3 * Math.SQRT2,
      gb = {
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
        blendMode: Hb.g.Add,
        soft: !1
      },
      Jb = {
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
        blendMode: Hb.g.Add,
        soft: !1
      },
      eb = {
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
        blendMode: Hb.g.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Kb = {
        ...eb,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      pb = [.45, 0, .45],
      Mb = [.04, 0, .04],
      ob = [.08, 0, .08],
      jb = [.35, 0, .35];

    function Ib(bb, Lb) {
      return Math.ceil((Lb * bb.life[1] + 1) * bb.count)
    }
    const Eb = Ib(gb, 4),
      Ob = Ib(Jb, .5),
      Bb = Ib(eb, .5),
      hb = Ib(Kb, .6);

    function tb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      bb.xs[Lb] = Qb, bb.ys[Lb] = Yb, bb.zs[Lb] = Vb, bb.blockIds[Lb] = Hb, bb.surfaceYs[Lb] = Sb
    }

    function Cb() {
      return {
        xs: new Int32Array(zb),
        ys: new Int32Array(zb),
        zs: new Int32Array(zb),
        blockIds: new Uint16Array(zb),
        surfaceYs: new Float32Array(zb)
      }
    }
    class qb {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = bb, this.sounds = Lb, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Sb.k)(), this.embers = new rb.e(gb, Eb, pb), this.pops = new rb.e(Jb, Ob, Mb), this.popSmoke = new rb.e(eb, Bb, ob), this.smoke = new rb.e(Kb, hb, jb), this.live = Cb(), this.count = 0, this.next = Cb(), this.seen = 0, this.nearLive = Cb(), this.nearCount = 0, this.nearNext = Cb(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(xb * sb), this.heights = new Int32Array(xb * sb), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const Qb of (0, Sb.f)("lava")) this.lava[Qb] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(bb, Lb) {
        this.frame++;
        const Qb = bb.particlesEnabled();
        if (Qb || this.sounds) {
          if (this.band < 4) this.sweepBand(bb);
          else {
            const Lb = performance.now();
            if (Lb - this.lastSweepMs >= 500) {
              const Qb = bb.getPositionView(this.localPlayerId);
              if (!Qb) return void this.reset();
              this.lastSweepMs = Lb, this.startSweep(Qb), this.sweepBand(bb)
            }
          }
          this.emit(bb, Math.min(Lb, 250) / 1e3, Qb)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var bb;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (bb = this.sounds) || void 0 === bb || bb.stop()
      }
      startSweep(bb) {
        var Lb;
        this.x0 = Math.floor(bb[0]) - 8, this.y0 = Math.floor(bb[1]) - 5, this.z0 = Math.floor(bb[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = bb[0], this.ear[1] = bb[1] + Xb, this.ear[2] = bb[2], this.feetY = bb[1], this.band = 0, null === (Lb = this.sounds) || void 0 === Lb || Lb.beginSweep(bb, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(bb) {
        const {
          ids: Lb,
          heights: Qb,
          next: Yb,
          nearNext: Vb,
          ear: Hb,
          x0: rb,
          y0: fb
        } = this, mb = this.z0 + this.band * xb, Ab = Math.min(mb + xb, this.z0 + sb), Fb = (Ab - mb) * sb;
        bb.readColumnTops(rb, mb, rb + sb, Ab, fb, fb + 5 + 3 + 1, this.lava, Lb, Qb);
        const wb = bb.drawsLoweredFluidTops();
        for (let Tb = 0; Tb < Fb; Tb++) {
          var Xb;
          const fb = Lb[Tb];
          if (0 === fb) continue;
          const Ab = rb + Tb % sb,
            Fb = Qb[Tb],
            Gb = mb + Math.floor(Tb / sb);
          if (!bb.isBlockInLoadedChunk(Ab, Fb + 1, Gb) || 0 !== bb.getBlockId(Ab, Fb + 1, Gb)) continue;
          null === (Xb = this.sounds) || void 0 === Xb || Xb.offer(Ab, Fb, Gb, fb), this.seen++;
          const kb = this.seen <= zb ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            ib = Fb + 1 - (wb ? (this.fluidColumn[fb] & Sb.c) / 16 : 0);
          kb < zb && tb(Yb, kb, Ab, Fb, Gb, fb, ib);
          const ab = Ab + .5 - Hb[0],
            lb = Gb + .5 - Hb[2],
            Nb = Math.max(Math.abs(ib - Hb[1]), Math.abs(ib - this.feetY));
          if (ab * ab + Nb * Nb + lb * lb <= Pb * Pb) {
            this.nearSeen++;
            const bb = this.nearSeen <= zb ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            bb < zb && tb(Vb, bb, Ab, Fb, Gb, fb, ib)
          }
        }
        var Gb;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, zb), this.next = this.live, this.live = Yb, this.nearCount = Math.min(this.nearSeen, zb), this.nearNext = this.nearLive, this.nearLive = Vb, null === (Gb = this.sounds) || void 0 === Gb || Gb.endSweep(bb, Yb, this.count))
      }
      emit(bb, Lb, Qb) {
        const Yb = this.count;
        if (0 === Yb) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Vb;
        (this.emberBudget = ub(this.emberBudget, Yb, 3, 4, Lb), this.popBudget = ub(this.popBudget, this.nearCount, 14, .5, Lb), this.smokeBudget = ub(this.smokeBudget, Yb, 6, .6, Lb), Qb && this.emberBudget >= 1 && this.pickCell(bb, this.live, Yb, 0) && this.embers.emit(bb, this.centre, this.frame) && this.emberBudget--, Qb && this.smokeBudget >= 1 && this.pickCell(bb, this.live, Yb, 0) && this.smoke.emit(bb, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(bb, this.nearLive, this.nearCount, .3) && (!Qb || this.pops.emit(bb, this.centre, this.frame))) && (Qb && this.popSmoke.emit(bb, this.centre, this.frame), null === (Vb = this.sounds) || void 0 === Vb || Vb.pop(bb, this.centre), this.popBudget--)
      }
      pickCell(bb, Lb, Qb, Yb) {
        const Vb = Math.floor(Math.random() * Qb),
          Hb = Lb.xs[Vb],
          Sb = Lb.ys[Vb],
          rb = Lb.zs[Vb];
        if (bb.getBlockId(Hb, Sb, rb) !== Lb.blockIds[Vb] || 0 !== bb.getBlockId(Hb, Sb + 1, rb)) return !1;
        const fb = this.centre;
        return fb[0] = Hb + .5 + Yb * (2 * Math.random() - 1), fb[1] = Lb.surfaceYs[Vb], fb[2] = rb + .5 + Yb * (2 * Math.random() - 1), !0
      }
    }

    function ub(bb, Lb, Qb, Yb, Vb) {
      return Math.min(bb + Math.min(Lb / Qb, Yb) * Vb, 2)
    }

    function cb(bb, Lb) {
      let Qb;
      const Hb = new qb(bb, new Gb(bb, Lb));
      return {
        onCreate(bb) {
          Qb = bb,
            function() {
              return "undefined" !== typeof window && (bb = (0, Vb.isMobile)(), Lb = (0, Yb.d)(), bb && null !== Lb && yb.has(Lb));
              var bb, Lb
            }() && Hb.drawNoParticles()
        },
        onAfterRender(bb) {
          Hb.onAfterRender(Qb, bb)
        },
        onClose() {
          Hb.dispose()
        }
      }
    }
    const yb = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  39619: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      e: () => Yb
    });
    const Yb = "skyblockSkills",
      Vb = "skills_test_gym"
  },
  42228: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/combat_1.72ac23641446e4f80923.png"
  },
  42232: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
  },
  42239: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
  },
  42248: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
  },
  42252: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/dungeons.6836b40c30687755a545.png"
  },
  42259: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
  },
  42264: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/fishing_1.c63e97744abce5bb9af7.png"
  },
  42266: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/hub.2531ead8f8a327f34b1c.png"
  },
  42271: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/island.205bb9973a65f87b60a3.png"
  },
  42274: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/mining_1.98c7a7e3424532a89b98.png"
  },
  42276: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/mining_1_bridge.65d4e676030492359993.png"
  },
  42282: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/mining_1_gallery.f9f2baffc0a921cd9ffe.png"
  },
  42289: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
  },
  42295: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);